import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';
const require=createRequire(import.meta.url);
const { chromium }=require('/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright');
const root=path.resolve('refs');
const candidates=JSON.parse(await fs.readFile(path.join(root,'candidates.json'),'utf8'));
const selected=process.argv[2]?candidates.filter(r=>r.id.includes(process.argv[2])):candidates;
const browser=await chromium.launch({headless:true});
const run=(bin,args)=>new Promise((resolve,reject)=>{let p=spawn(bin,args,{stdio:['ignore','ignore','pipe']});let e='';p.stderr.on('data',d=>e+=d);p.on('exit',c=>c?reject(Error(e.slice(-500))):resolve())});
async function capture(r){
const context=await browser.newContext({viewport:{width:1280,height:800},deviceScaleFactor:1,recordVideo:{dir:path.join(root,'.raw-video'),size:{width:960,height:600}},locale:'en-US',ignoreHTTPSErrors:true});
const page=await context.newPage(); let error=null; let status=null;
try{const response=await page.goto(r.captureUrl||r.url,{waitUntil:'domcontentloaded',timeout:25000});status=response?.status();}catch(e){error=e.message.split('\n')[0]}
await page.waitForTimeout(r.wait||2400);
const info=await page.evaluate(()=>({title:document.title,url:location.href,headings:Array.from(document.querySelectorAll('h1,h2')).map(x=>x.textContent.trim()).filter(Boolean).slice(0,16),text:document.body.innerText.slice(0,1200),height:document.documentElement.scrollHeight,canvas:document.querySelectorAll('canvas').length,videos:document.querySelectorAll('video').length})).catch(()=>({}));
await page.screenshot({path:path.join(root,'captures',r.id+'.jpg'),quality:78,type:'jpeg',timeout:12000}).catch(e=>error=e.message.split('\n')[0]);
if(r.click){await page.waitForTimeout(800);await page.locator(r.click).click();}
const max=Math.max(0,(info.height||800)-800);const travel=Math.min(max,r.travel??6200);
for(let step=0;step<=65;step++){await page.evaluate(y=>window.scrollTo(0,y),travel*Math.min(1,step/55));await page.waitForTimeout(100);}

await page.screenshot({path:path.join(root,'captures',r.id+'-detail.jpg'),quality:78,type:'jpeg',timeout:12000}).catch(()=>{});
await page.waitForTimeout(600);
const video=page.video();await context.close();const videoPath=await video.path();
await run('ffmpeg',['-hide_banner','-loglevel','error','-sseof',String(-(r.clipSeconds||8)),'-i',videoPath,'-an','-c:v','libx264','-preset','veryfast','-crf','29','-pix_fmt','yuv420p','-movflags','+faststart','-threads','1','-y',path.join(root,'clips',r.id+'.mp4')]);
await fs.unlink(videoPath);
const record={...r,observedAt:new Date().toISOString(),capture:{status,error,...info,screenshot:'captures/'+r.id+'.jpg',detail:'captures/'+r.id+'-detail.jpg',clip:'clips/'+r.id+'.mp4',clipMethod:'8-second browser viewport capture, smooth scroll up to 6,200 px; 960 × 600; H.264. Includes a final hold.'}};
await fs.writeFile(path.join(root,'evidence',r.id+'.json'),JSON.stringify(record,null,2));console.log(r.id,status,info.title,info.url);
}
let i=0;await Promise.all([0,1].map(async()=>{while(i<selected.length){const r=selected[i++];try{await capture(r)}catch(e){console.log('FAILED',r.id,e.message)}}}));
await browser.close();
