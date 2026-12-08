import {chromium} from '/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const version=process.argv[2]||'a',mode=process.argv[3]||'desktop',mobile=mode==='mobile';
const size=mobile?{width:390,height:844}:{width:1440,height:900};
const root='public/direction/media',evidence='refs/linear/direction';
await fs.mkdir(root,{recursive:true});await fs.mkdir(evidence+'/raw',{recursive:true});
const browser=await chromium.launch({headless:false});
const context=await browser.newContext({viewport:size,recordVideo:{dir:evidence+'/raw',size}});
const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
if(version==='d')await page.route('http://localhost:3018/direction/media/**',route=>route.continue({url:route.request().url().replace('localhost:3018','localhost:3020')}));
const path=version==='d'?'/research/lab/dataset':version==='c'?'/research/lab/linear':'/research/lab/linear/'+version;
await page.goto('http://localhost:3018'+path);const frame=await page.locator('iframe').contentFrame();await frame.locator('html[data-ready="true"]').waitFor();
const f=page.frames()[1];await f.evaluate(()=>document.fonts.ready);
const positions=await f.evaluate(()=>Object.fromEntries([...document.querySelectorAll('section[id]')].map(e=>[e.id,e.getBoundingClientRect().top+scrollY])));
const max=await f.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
await page.waitForTimeout(3500);await page.screenshot({path:`${root}/${version}-${mode}-${version==='d'?'top':'interface'}.png`});
const rows=[];let started=Date.now();
async function step(id,y,duration=3.2,hold=1.5){await f.evaluate(async({y,duration})=>{const from=scrollY,begin=performance.now();await new Promise(resolve=>{function run(now){const q=Math.min(1,(now-begin)/duration),p=q*q*(3-2*q);scrollTo(0,from+(y-from)*p);if(q<1)requestAnimationFrame(run);else resolve()}requestAnimationFrame(run)})},{y:Math.max(0,Math.min(max,y)),duration:duration*1000});await page.waitForTimeout(hold*1000);if(id)await page.screenshot({path:`${root}/${version}-${mode}-${id}.png`});rows.push({scene:id,scroll:y,elapsed:((Date.now()-started)/1000).toFixed(2)});}
if(version==='d'){
 for(const id of ['abstract','dataset','collection','representation','uses','downloads']){
  await step(id,positions[id]+(mobile?30:40),3.5,1.6);
  if(id==='collection')await step(null,positions[id]+(mobile?600:700),2.8,1.2);
  if(id==='representation')await step(null,positions[id]+(mobile?1100:700),3,1.2);
  if(id==='uses')await step(null,positions[id]+(mobile?1150:650),3,1.8);
 }
 const files=await f.evaluate(()=>[...document.querySelectorAll('.download-family')].map(e=>e.getBoundingClientRect().top+scrollY));
 for(let i=0;i<files.length;i++)await step(i===0?'download-record':null,files[i]-100,i===0?2.5:4,1.2);
 await step('repo',max,4,2);
}else if(version==='c'){
 await step('ide',mobile?650:430,2.5,1.5);
 if(mobile)await step('code',1250,2.5,1.2);
 await step('how',positions.how-80,3.5,2);
 await step('telemetry',positions.telemetry+(mobile?440:260),3.5,2);
 await step('behaviors',positions.telemetry+(mobile?800:760),3.5,3.6);
 await step('board',positions.telemetry+(mobile?1850:1250),3.5,1.8);
 await step('handoff',positions.telemetry+(mobile?2250:1620),3.5,1);
 await step('signal',positions.signal+(mobile?110:120),4,2.5);
 await step('applications',positions.applications-80,3.8,2);
 await step('close',max,4,2);
}else{
 await step('ide',mobile?640:440,2.8,1.5);
 if(mobile)await step('code',1250,3,1.5);
 await step('how',positions.how-100,3.8,2);
 await step('telemetry',positions.telemetry-100,1.8,.35);
 if(version==='a')await page.waitForTimeout(11600);else await page.waitForTimeout(1900);
 if(version==='b'){await step('handoff',positions.behaviors-(mobile?150:460),2.7,.8)}
 await step('behaviors',positions.behaviors-100,4.2,2);
 if(mobile){const y=await f.locator('.issue-board').evaluate(e=>e.getBoundingClientRect().top+scrollY-120);await step('board',y,4,2)}
 await f.locator('.issue-board').evaluate(async e=>{const start=e.scrollLeft,to=e.scrollWidth-e.clientWidth,t=performance.now();await new Promise(resolve=>{function run(now){const q=Math.min(1,(now-t)/2200);e.scrollLeft=start+(to-start)*q;if(q<1)requestAnimationFrame(run);else resolve()}requestAnimationFrame(run)})});await page.waitForTimeout(1000);await page.screenshot({path:`${root}/${version}-${mode}-board-right.png`});
 await step('signal',positions.signal-100,4.2,2);
 if(mobile)await step('signal-dots',positions.signal+450,3,2);
 await step('applications',positions.applications-100,4,2);
 await step('close',max,4,2);
}
const video=page.video();await context.close();const raw=await video.path();
execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',raw,'-an','-c:v','libx264','-preset','fast','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',`${root}/${version}-${mode}.mp4`]);
await fs.writeFile(`${evidence}/${version}-${mode}-capture.json`,JSON.stringify({version,mode,size,path,errors,steps:rows},null,2));await browser.close();console.log(`${version} ${mode}: recording and screenshots saved; ${errors.length} errors`);
