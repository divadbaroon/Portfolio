import { chromium, firefox, webkit } from '/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';import assert from 'node:assert/strict';
const output='refs/linear/qa';await fs.mkdir(output,{recursive:true});let results=[];
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true});
 for(const [layout,width,height]of [['desktop',1440,900],['mobile',390,844]])for(const reduce of [false,true]){
  if(process.argv[2]==='reduced'&&!reduce)continue;
  const tag=`${engine}-${layout}-${reduce?'reduced':'motion'}`;const page=await browser.newPage({viewport:{width,height},reducedMotion:reduce?'reduce':'no-preference'});let errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://localhost:3020/'))external.push(r.url())});
  await page.goto('http://localhost:3020/linear/index.html');await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');await page.waitForTimeout(1500);
  await page.evaluate(()=>window.__before=[...document.querySelectorAll('.event')]);
  const positions=await page.evaluate(()=>({how:document.querySelector('#how').offsetTop-80,telemetry:document.querySelector('#telemetry').offsetTop,behaviors:document.querySelector('#telemetry').offsetTop+(matchMedia('(prefers-reduced-motion: reduce)').matches?document.querySelector('.behavior-heading').offsetTop-80:1220),signal:document.querySelector('#signal').offsetTop+160,applications:document.querySelector('#applications').offsetTop-60}));
  for(const [scene,y]of Object.entries(positions)){
   await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(scene==='signal'?800:scene==='behaviors'&&!reduce?4300:120);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${tag}/${scene} horizontal overflow`);
   if(['telemetry','behaviors','signal'].includes(scene))await page.screenshot({path:`${output}/${tag}-${scene}.png`});
  }
  const state=await page.evaluate(()=>{const nodes=[...document.querySelectorAll('.event')];return{same:nodes.length===12&&nodes.every((e,i)=>e===window.__before[i]),ids:nodes.map(e=>e.dataset.id),groups:[...document.querySelectorAll('.board-lane')].map(e=>e.firstChild.textContent),setup:document.querySelector('.setup').textContent,warning:document.querySelector('.illustrative').textContent,events:nodes.map(n=>({id:n.dataset.id,detail:n.querySelector('.event-detail').textContent})),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,dotsMoving:document.getAnimations().filter(a=>a.playState==='running').length}});
  assert.equal(state.same,true,`${tag} replaced or dropped event nodes`);assert.equal(new Set(state.ids).size,12);assert.equal(state.groups.length,5);assert.ok(state.warning.startsWith('Illustrative. No study results'));assert.ok(state.setup.startsWith('Trio is already installed.'));
  if(reduce)assert.equal(state.dotsMoving,0,`${tag} animating under reduced motion`);
  assert.equal(errors.length,0,`${tag} runtime errors`);assert.equal(external.length,0,`${tag} external requests`);
  await page.evaluate(()=>scrollTo(0,500));await page.getByRole('tab',{name:'TESTS',exact:true}).click();assert.equal(await page.locator('#console-tests').isVisible(),true);await page.getByRole('tab',{name:'TESTS',exact:true}).press('ArrowRight');assert.equal(await page.locator('#console-output').isVisible(),true);
  results.push({tag,errors,external,identicalEventNodes:state.same,events:12,groups:5,noHorizontalOverflow:true,reducedMotion:reduce,consoleControls:true});console.log(tag,'passed');await page.close();
 }
 await browser.close();
}
await fs.writeFile(output+(process.argv[2]==='reduced'?'/reduced-final.json':'/results.json'),JSON.stringify(results,null,2));
