// Keep all reference/comparison media private. Run from the Portfolio root.
import { chromium } from '/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';import {execFileSync} from 'node:child_process';
const pass=Number(process.argv[2]||1);if(!Number.isInteger(pass)||pass<1)throw Error('Pass must be a positive integer');
const out=`refs/linear/passes/pass-${pass}`;await fs.mkdir(out+'/source',{recursive:true});for(const file of ['index.html','style.css','story.js','motion.js','camera-motion.js'])await fs.copyFile('public/linear/'+file,out+'/source/'+file);
const browser=await chromium.launch({headless:false});const manifest=[];
const header=await browser.newPage({viewport:{width:1440,height:36}});await header.setContent(`<style>body{margin:0;background:#0b0d10;color:white;font:14px system-ui;display:grid;grid-template-columns:1fr 1fr}div{padding:8px 18px}</style><div>Linear reference · 70 px / second</div><div>Ours · pass ${pass} · 70 px / second</div>`);await header.screenshot({path:out+'/labels.png'});await header.close();
for(const [id,scene]of [['01-interface','interface'],['02-figures','how'],['03-telemetry','telemetry'],['04-behaviors','behaviors'],['05-signal','signal']]){
 const ctx=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:out+'/raw',size:{width:1440,height:900}}});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://localhost:3020/linear/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.dataset.ready==='true');
 if(scene!=='interface')await p.waitForTimeout(1550);
 const y=await p.evaluate(scene=>{const top=id=>document.getElementById(id).offsetTop;return scene==='interface'?0:scene==='how'?top('how')-160:scene==='telemetry'?top('telemetry'):scene==='behaviors'?top('telemetry')+560:top('signal')-240},scene);
 await p.evaluate(y=>scrollTo(0,y),y);const start=Date.now();
 await p.evaluate(y=>{const start=performance.now();window.__drive=[];const tick=t=>{const ms=t-start;scrollTo(0,y+Math.max(0,Math.min(560,(ms-1000)*.07)));if(!window.__drive.length||ms-window.__drive.at(-1).t>100)window.__drive.push({t:ms,y:scrollY});if(ms<11000)requestAnimationFrame(tick)};requestAnimationFrame(tick)},y);
 for(const [i,sec] of [0,.6,1.8,4.5,7.5,10.8].entries()){await p.waitForTimeout(Math.max(0,start+sec*1000-Date.now()));await p.screenshot({path:`${out}/${id}-frame-${i+1}.png`});}
 await p.waitForTimeout(Math.max(0,start+11000-Date.now()));const drive=await p.evaluate(()=>window.__drive);const vid=p.video();await ctx.close();const raw=await vid.path();const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',raw],{encoding:'utf8'}));
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-ss',Math.max(0,duration-11.15).toFixed(3),'-i',raw,'-t','11','-an','-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p',`${out}/${id}-ours.mp4`]);
 const filter='[0:v]scale=720:450,setsar=1[a];[1:v]scale=720:450,setsar=1[b];[a][b]hstack[body];[2:v][body]vstack[v]';
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',`refs/linear/reference/${id}.mp4`,'-i',`${out}/${id}-ours.mp4`,'-loop','1','-framerate','25','-i',out+'/labels.png','-filter_complex',filter,'-map','[v]','-t','11','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',`${out}/${id}-side-by-side.mp4`]);
 manifest.push({scene,id,pass,viewport:[1440,900],startY:y,endY:y+560,speed:70,duration:11,errors,drive});console.log(`Pass ${pass}: ${id} comparison saved`);
}
await fs.writeFile(out+'/manifest.json',JSON.stringify(manifest,null,2));await browser.close();
