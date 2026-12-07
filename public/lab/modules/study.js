import {nav,footer,settings,wireSettings,viewport,mountStudy,controls,held,studies,reduced} from './runtime.js';
const id=new URLSearchParams(location.search).get('id');const study=studies.find(s=>s.id===id)||studies[0];document.title=`${study.title} · Scroll study`;
const app=document.getElementById('app');app.innerHTML=nav('studies')+`<section class="wide-intro"><div class="eyebrow">${study.id} / ${study.technique}</div><h1>${study.title}</h1><p>${study.from} → ${study.to}. ${study.description}</p>${settings()}</section><div class="study-controls"><span class="mono">Scroll to transform · reverse to restore</span><button id="source">Source</button><button id="destination">Destination</button><a class="mono" href="/lab/recordings/${study.id}.mp4" target="_blank">MP4 ↗</a></div><div class="study-scroll"><div class="study-sticky" id="stage-wrap"></div></div><div class="study-footer"><p class="lineage-note">One synthetic session. Event names follow the supplied test export. Behavior groupings and the learning signal are illustrative; they are not study findings.</p></div>`+footer;
const wrap=document.getElementById('stage-wrap'),{stage}=viewport(wrap),renderer=await mountStudy(stage,study);renderer.render(0);const ctl=controls(wrap,study.id,p=>renderer.render(held(p)));const cap=document.createElement('div');cap.className='study-caption';cap.innerHTML=`<h2>${study.caption}</h2><p>${study.boundary==='behaviors'||study.boundary==='prediction'?'What the spring study tests · illustrative':'Every visible mark carries its source into the next layer.'}</p>`;wrap.append(cap);wireSettings((key,value)=>{if(key==='pace')document.querySelector('.study-scroll').style.height=value==='fast'?'190vh':'280vh';});let pending=false;
function scroll(){pending=false;const track=document.querySelector('.study-scroll'),r=track.getBoundingClientRect();const p=Math.max(0,Math.min(1,-r.top/(track.clientHeight-innerHeight)));ctl.stop();ctl.set(reduced?(p<.5?0:1):p);}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(scroll);}},{passive:true});document.getElementById('source').onclick=()=>ctl.set(0);document.getElementById('destination').onclick=()=>ctl.set(1);
window.lab={ready:true,id:study.id,setProgress:p=>ctl.set(p),render:p=>renderer.render(p),lineage:()=>[...stage.querySelectorAll('[data-lineage]')].map(e=>e.dataset.lineage)};
if(new URLSearchParams(location.search).has('capture')){
 document.body.classList.add('capture-mode');
 app.querySelectorAll('.topbar,.wide-intro,.study-controls,.study-footer,.collection-footer').forEach(n=>n.remove());
 document.querySelector('.study-scroll').style.height='auto';
 wrap.style.cssText='position:relative;top:auto;width:100%;max-width:1160px;margin:0 auto';
 const label=document.createElement('div');label.className='capture-label';label.innerHTML=`<span>${study.id.toUpperCase()} / ${study.technique}</span><span>${study.from} → ${study.to}</span>`;wrap.prepend(label);
 app.style.cssText='padding:26px 50px;width:100%;max-width:none';
 wrap.querySelector('.progress-row').style.display='none';
 document.querySelector('.viewport').style.maxHeight='none';
}
