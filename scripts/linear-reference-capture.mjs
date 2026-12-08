// Observation only: screenshots, recordings, computed dimensions and animation timing.
// No reference code, paths, artwork or media are extracted into the public app.
import { chromium } from '/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const base='refs/linear';
const specs=[['01-interface','https://linear.app/',0],['02-figures','https://linear.app/',1320],['03-telemetry','https://linear.app/build',0],['04-behaviors','https://linear.app/',2490],['05-signal','https://linear.app/',3720],['03b-diagram','https://linear.app/build',6250]];
const browser=await chromium.launch({headless:false});
for(const [id,url,y] of specs){
 await fs.mkdir(`${base}/frames/${id}`,{recursive:true});
 const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:`${base}/raw`,size:{width:1440,height:900}}});
 await context.addInitScript(()=>{window.__motion=[];const t=performance.now();const interval=setInterval(()=>{const targets=[...document.querySelectorAll('h1 span,h1,main>div,video')];window.__motion.push({t:Math.round(performance.now()-t),nodes:targets.filter(e=>e.getBoundingClientRect().width>1).slice(0,24).map(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return{tag:e.tagName,filter:s.filter,opacity:s.opacity,transform:s.transform,width:r.width,height:r.height,transition:s.transition,animation:e.getAnimations().map(a=>a.effect.getTiming()),media:e.tagName==='VIDEO'?{duration:e.duration,time:e.currentTime,paused:e.paused}:null}})});if(performance.now()-t>9000)clearInterval(interval)},50)});
 const p=await context.newPage();
 await p.goto(url,{waitUntil:'domcontentloaded'});
 if(y) {await p.waitForTimeout(1400);await p.evaluate(y=>scrollTo(0,y),y);}
 const start=Date.now();
 await p.evaluate(({y})=>{const t=performance.now();window.__scrollLog=[];const frame=n=>{const dt=n-t;const pos=y+Math.max(0,Math.min(560,(dt-1000)*.07));scrollTo(0,pos);if(!window.__scrollLog.length||dt-window.__scrollLog.at(-1).t>200)window.__scrollLog.push({t:Math.round(dt),y:scrollY});if(dt<11000)requestAnimationFrame(frame)};requestAnimationFrame(frame)},{y});
 for(const [i,sec] of [0,.6,1.8,4.5,7.5,10.8].entries()) {await p.waitForTimeout(Math.max(0,start+sec*1000-Date.now()));await p.screenshot({path:`${base}/frames/${id}/${i+1}.png`});}
 await p.waitForTimeout(Math.max(0,start+11000-Date.now()));
 const measure=await p.evaluate(()=>({samples:window.__motion,scroll:window.__scrollLog,animations:document.getAnimations().slice(0,40).map(a=>({target:a.effect.target.tagName,cls:a.effect.target.getAttribute('class'),timing:a.effect.getTiming()})),strokes:[...new Set([...document.querySelectorAll('svg *')].filter(e=>{const r=e.getBoundingClientRect();return r.top<900&&r.bottom>0}).map(e=>{let c=getComputedStyle(e);return c.stroke+' / '+c.strokeWidth}))].slice(0,25)}));
 await fs.writeFile(`${base}/measurements/${id}.json`,JSON.stringify(measure,null,2));
 const vid=p.video();await context.close();const raw=await vid.path();
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',raw],{encoding:'utf8'}));
 const trim=Math.max(0,duration-11.15);
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss',trim.toFixed(3),'-i',raw,'-t','11','-an','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',`${base}/reference/${id}.mp4`]);
 console.log(id,'recorded 11 s; scroll 560 px at 70 px/s');
}
await browser.close();
