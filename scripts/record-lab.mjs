import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs');
const base=process.env.LAB_URL||'http://localhost:3018';
const mode=process.argv[2]||'studies';
const all=['it','tb','bp','pa'].flatMap(g=>[1,2,3,4,5].map(i=>`${g}-${i}`));
const ids=process.argv[3]?process.argv[3].split(','):mode==='animatics'?['a','b','c']:all;
await fs.mkdir('evidence/raw-video',{recursive:true});await fs.mkdir('public/lab/recordings',{recursive:true});
const browser=await chromium.launch({headless:true});
async function record(id){
 const context=await browser.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,recordVideo:{dir:'evidence/raw-video',size:{width:1280,height:900}}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const url=mode==='animatics'?`${base}/lab/animatics.html?capture=${id}`:`${base}/lab/study.html?id=${id}&capture=1`;
 await page.goto(url);await page.waitForFunction(()=>window.lab?.ready);await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(200);
 await page.evaluate(async({id,mode})=>{
  const set=p=>mode==='animatics'?window.lab.setProgress(id,p):window.lab.setProgress(p);set(0);
  await new Promise(done=>{const start=performance.now(),total=mode==='animatics'?62000:12000;function tick(now){const elapsed=now-start;let p;if(mode==='animatics')p=Math.max(0,Math.min(1,(elapsed-1000)/60000));else p=elapsed<1000?0:elapsed<7000?(elapsed-1000)/6000:elapsed<8000?1:elapsed<11000?1-(elapsed-8000)/3000:0;set(p);if(elapsed<total)requestAnimationFrame(tick);else done();}requestAnimationFrame(tick);});
 },{id,mode});
 const video=page.video();await context.close();const raw=await video.path();const filename=mode==='animatics'?`animatic-${id}.mp4`:`${id}.mp4`;const output=path.join('public/lab/recordings',filename);
 await new Promise((resolve,reject)=>{const p=spawn('ffmpeg',['-y','-v','error','-i',raw,'-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-an',output],{stdio:'inherit'});p.on('close',code=>code?reject(new Error('ffmpeg '+code)):resolve());});
 const stat=await fs.stat(output);console.log(filename,stat.size,'bytes',errors.length?'ERRORS '+errors.join(';'):'OK');return {id,file:filename,bytes:stat.size,errors};
}
const results=[];
// Two independent browser contexts; recordings are not performance measurements.
for(let i=0;i<ids.length;i+=2)results.push(...await Promise.all(ids.slice(i,i+2).map(record)));
await browser.close();let prior=[];try{prior=JSON.parse(await fs.readFile(`evidence/recordings-${mode}.json`)).results.filter(r=>!ids.includes(r.id));}catch{}await fs.writeFile(`evidence/recordings-${mode}.json`,JSON.stringify({method:'Playwright compositor video, H.264 transcode at native capture cadence. Studies:1s hold,6s forward,1s hold,3s reverse,1s hold. Animatics:60s sequence with1s endpoint holds.',results:[...prior,...results]},null,2));
