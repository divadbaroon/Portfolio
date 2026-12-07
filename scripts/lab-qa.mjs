import fs from 'node:fs/promises';
const pw=await import(process.env.PLAYWRIGHT_MODULE||'/Users/divadbaroon/Projects/berkeley-research/node_modules/playwright/index.mjs');
const base=process.env.LAB_URL||'http://localhost:3018';
const ids=['it','tb','bp','pa'].flatMap(g=>[1,2,3,4,5].map(i=>`${g}-${i}`));
const report={date:new Date().toISOString(),base,browsers:{},content:{},routes:{}};
for(const name of ['chromium','firefox','webkit']){
 const browser=await pw[name].launch({headless:true});const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));const rows=[];
 for(const id of ids){await page.goto(`${base}/lab/study.html?id=${id}&capture=1`);await page.waitForFunction(()=>window.lab?.ready);await page.evaluate(()=>document.fonts.ready);
  rows.push(await page.evaluate(async id=>{
   const atoms=()=>[...document.querySelectorAll('.mat-token[data-lineage],.sg-atom[data-lineage]')].filter(n=>/^e\d+$/.test(n.dataset.lineage));
   window.lab.render(.25);const nodes=atoms();const before=nodes.map(n=>n.style.cssText);window.lab.render(1);window.lab.render(.25);const same=nodes.every((n,i)=>n===atoms()[i]&&n.style.cssText===before[i]);
   const intervals=[],cost=[];let last;await new Promise(done=>{let f=0;function tick(t){if(last)intervals.push(t-last);last=t;const a=performance.now();window.lab.render(f/120);cost.push(performance.now()-a);if(++f<121)requestAnimationFrame(tick);else done();}requestAnimationFrame(tick);});
   intervals.sort((a,b)=>a-b);cost.sort((a,b)=>a-b);
   return {id,atoms:nodes.length,reversible:same,finite:atoms().every(n=>!/(NaN|Infinity)/.test(n.style.transform)),frameMedian:intervals[Math.floor(intervals.length*.5)],frameP95:intervals[Math.floor(intervals.length*.95)],over25ms:intervals.filter(x=>x>25).length,renderP95:cost[Math.floor(cost.length*.95)]};
  },id));
 }
 report.browsers[name]={studies:rows,errors};console.log(name,rows.length,'studies',rows.every(r=>r.atoms===12&&r.reversible&&r.finite)?'PASS':'FAIL','errors',errors.length);await browser.close();
}
await fs.writeFile('evidence/qa-results.json',JSON.stringify(report,null,2));
const browser=await pw.chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:390,height:844}});
for(const route of ['/research/lab','/research/lab/content','/research/lab/animatics','/research/lab/prototype/it-1']){const r=await page.goto(base+route);const frame=page.frames().find(f=>f.parentFrame()&&f.url().includes('/lab/'));if(frame){await frame.waitForFunction(()=>window.lab?.ready);report.routes[route]={status:r.status(),width:await frame.evaluate(()=>document.documentElement.scrollWidth),viewport:390};}else report.routes[route]={status:r.status(),missingFrame:true};}
await page.goto(base+'/lab/content.html');await page.waitForFunction(()=>window.lab?.ready);
for(const f of ['A','B','C'])for(const d of ['minimal','rich']){await page.evaluate(([f,d])=>{window.lab.setFormat(f);window.lab.setDetail(d);},[f,d]);report.content[f+'-'+d]={frames:await page.locator('.keyframe').count(),width:await page.evaluate(()=>document.documentElement.scrollWidth)};}
await page.evaluate(()=>window.lab.setFormat('C'));const requests=[];page.on('request',r=>requests.push(r.url()));await page.locator('#demo-code').fill('import trio\nasync with trio.open_nursery() as nursery:\n    nursery.start_soon(timer)');await page.locator('#demo-run').click();report.content.local={output:await page.locator('#demo-output').textContent(),requests:[...requests]};await page.locator('#demo-reset').click();report.content.local.resetEvents=await page.locator('.local-event').count();
await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'/lab/study.html?id=it-1&capture=1');await page.waitForFunction(()=>window.lab?.ready);await page.locator('button[aria-label="Play it-1"]').evaluate(n=>n.click());report.reducedMotion={progress:await page.locator('output').textContent()};
await browser.close();await fs.writeFile('evidence/qa-results.json',JSON.stringify(report,null,2));
if(Object.values(report.browsers).some(b=>b.errors.length||b.studies.some(s=>s.atoms!==12||!s.reversible||!s.finite)))process.exitCode=1;
if(Object.values(report.routes).some(r=>r.status!==200||r.width>390||r.missingFrame))process.exitCode=1;
console.log('Saved evidence/qa-results.json');
