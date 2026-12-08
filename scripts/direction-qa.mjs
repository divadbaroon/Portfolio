import {chromium,firefox,webkit} from '/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
const base=process.env.DIRECTION_QA_BASE||'http://localhost:3018';
const results=[];
for(const [engine,type]of Object.entries({chromium,firefox,webkit})){
 const browser=await type.launch({headless:true});
 for(const mobile of [false,true])for(const reduced of [false,true])for(const version of ['a','b','d']){
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},reducedMotion:reduced?'reduce':'no-preference'}),errors=[],failed=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))failed.push([r.status(),r.url()])});
  const path=version==='d'?'/research/lab/dataset':'/research/lab/linear/'+version;
  try{
   const response=await page.goto(base+path);assert.equal(response.status(),200);
   const f=page.frames()[1];await f.waitForSelector('html[data-ready="true"]');await f.evaluate(()=>document.fonts.ready);
   assert.equal(await f.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'No horizontal document overflow');
   if(version!=='d'){
    assert.match(await f.locator('.setup').textContent(),/Trio is already installed\. Press RUN to run your code; printed output appears in the OUTPUT tab\./);
    assert.equal(await f.locator('.board-column').count(),5);assert.equal(await f.locator('.plot-point').count(),72);
    assert.equal(await f.evaluate(()=>[...document.querySelectorAll('section')].every(e=>!['fixed','sticky'].includes(getComputedStyle(e).position))),true);
    const before=await f.evaluate(()=>{window.__qaNodes=window.__direction.nodes.slice();return window.__qaNodes.map(e=>e.dataset.eventId)});assert.equal(new Set(before).size,12);
    await f.evaluate(()=>scrollTo(0,document.getElementById('signal').offsetTop));await page.waitForTimeout(200);
    if(version==='b'&&!reduced){assert.equal(await f.evaluate(()=>window.__direction.state),'board');assert.equal(await f.evaluate(()=>window.__qaNodes.every((e,i)=>e===window.__direction.nodes[i]&&e.parentElement===window.__direction.slots[i])),true,'Same objects reach correct slots');assert.equal(await f.locator('.event-node').count(),12)}
    await f.evaluate(()=>scrollTo(0,document.getElementById('telemetry').offsetTop-100));await page.waitForTimeout(200);
    if(version==='b'&&!reduced){assert.equal(await f.evaluate(()=>window.__direction.state),'field');assert.equal(await f.evaluate(()=>window.__qaNodes.every(e=>e.parentElement.id==='row-field')),true,'Reverse scrolling restores original objects')}
    if(!mobile){const geometry=await f.evaluate(()=>{const h=document.querySelector('.hero-heading'),p=document.querySelector('.hero-product'),chat=document.querySelector('.conversation'),issue=document.querySelector('.issue-slot');return {heading:h.offsetTop,product:p.offsetTop,width:p.offsetWidth,height:p.offsetHeight,headline:getComputedStyle(document.querySelector('.hero-heading .line')).fontSize,chat:[chat.offsetWidth,chat.offsetHeight],card:[issue.offsetWidth,issue.offsetHeight]}});assert.deepEqual(geometry,{heading:272,product:526,width:1320,height:740,headline:'64px',chat:[480,559],card:[300,96]})}
    await f.evaluate(()=>scrollTo(0,0));await f.locator('#tab-tests').click();assert.equal(await f.locator('#console-tests').isVisible(),true);await f.locator('#tab-tests').press('ArrowRight');assert.equal(await f.locator('#tab-output').getAttribute('aria-selected'),'true');
    if(reduced)assert.equal(await f.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0,'No active reduced-motion animation');
   }else{
    assert.equal(await f.locator('.download-file').count(),16);assert.equal(await f.locator('.dataset-stats>div').count(),7);
    assert.equal(await f.locator('.download-file pre code').count(),28); // 16 examples plus 12 CSV-column disclosures
   }
   assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
   results.push({engine,mobile,reduced,version,passed:true});
  }catch(error){results.push({engine,mobile,reduced,version,passed:false,error:error.message,errors,failed});}
  await page.close();
 }
 await browser.close();
}
await fs.writeFile('refs/linear/direction/qa.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results.filter(x=>!x.passed),null,2));console.log(`${results.filter(x=>x.passed).length}/${results.length} passed`);if(results.some(x=>!x.passed))process.exitCode=1;
