import {nav,footer,viewport,controls,mountStudy,held,studies,plans} from './runtime.js';
import {node,text,place,mix,ease,span,clamp,rect} from './primitives.js';
import {mountStack,mountClose,mountFrame,mountIDE} from './frames.js';
const app=document.getElementById('app');const capture=new URLSearchParams(location.search).get('capture');
app.innerHTML=capture?'':nav('animatics')+`<section class="wide-intro"><div class="eyebrow">Phase A / Three rough edits</div><h1>Feel the whole <em>sequence.</em></h1><p>Opening stack, complete session, four transformations, then a return to the stack. Each rough animatic lasts one minute. Play or scrub to compare the flow.</p></section>`;
const handles=new Map();
for(const plan of plans.filter(p=>!capture||p.id===capture)){
 const article=document.createElement('article');article.className='animatic-card';article.innerHTML=`<div class="eyebrow muted">${plan.format} / 60 seconds</div><h2>${plan.name}</h2><p>${plan.description}</p>`;app.append(article);const v=viewport(article);if(plan.palette==='dark'){v.stage.classList.add('palette-dark');v.stage.style.background='#171716';}const player=await mountAnimatic(v.stage,plan);const ctl=controls(article,'animatic-'+plan.id,p=>player.render(p),{duration:60000});const meta=document.createElement('div');meta.className='animatic-meta';meta.innerHTML=`<span class="mono muted">${plan.sequence.join(' → ')}</span><a class="mono" href="/lab/recordings/animatic-${plan.id}.mp4" target="_blank">Recording ↗</a>`;article.append(meta);handles.set(plan.id,{player,ctl,stage:v.stage});player.render(0);
 if(capture){document.body.classList.add('capture-mode');app.style.cssText='padding:24px 50px';article.style.cssText='padding:0;border:0';article.querySelector('h2').style.cssText='font-size:22px;margin:2px 0 14px';article.querySelector('p').remove();article.querySelector('.progress-row').style.display='none';v.box.style.maxWidth='1160px';}
}
if(!capture)app.insertAdjacentHTML('beforeend',footer);
window.lab={ready:true,ids:[...handles.keys()],setProgress:(id,p)=>handles.get(id).ctl.set(p),render:(id,p)=>handles.get(id).player.render(p)};

async function mountAnimatic(stage,plan){
 const layers=[];function layer(){const n=node(stage,'animatic-layer');n.style.cssText='position:absolute;inset:0;transform-origin:0 0';layers.push(n);return n;}
 const opening=layer();opening.style.perspective='1400px';opening.style.transformStyle='preserve-3d';
 const layerNames=['Interface','Telemetry','Behaviors','Prediction','Applications'];const openingSheets=[],openingLabels=[];
 for(let j=4;j>=0;j--){const sheet=node(opening);sheet.style.cssText='position:absolute;inset:0;transform-origin:50% 50%;background:#f6f6f2;border:1px solid #c8c8c0;backface-visibility:hidden';sheet.dataset.lineage='layer-'+j;const r=j===0?mountIDE(sheet):mountFrame(sheet,j+1);if(j===0)r.render(0);const labelWrap=node(sheet);labelWrap.style.cssText='position:absolute;inset:0';rect(labelWrap,0,543,1000,57);labelWrap.lastChild.style.background='#f6f6f2';text(labelWrap,`0${j+1} / ${layerNames[j]}`,40,563,15,'mono').style.color='#333';openingLabels[j]=labelWrap;openingSheets[j]=sheet;}

 const replayLayer=layer(),replay=mountIDE(replayLayer);
 const transitionRenderers=[];for(const id of plan.sequence){const n=layer();transitionRenderers.push(await mountStudy(n,studies.find(s=>s.id===id)));}
 const closing=layer();closing.style.perspective='1400px';closing.style.transformStyle='preserve-3d';const closingSheets=[];
 for(let j=0;j<5;j++){const sheet=node(closing);sheet.style.cssText='position:absolute;inset:0;transform-origin:50% 50%;background:#f6f6f2;border:1px solid #c8c8c0;backface-visibility:hidden';sheet.dataset.lineage='layer-'+j;if(j===4){const r=await mountStudy(sheet,studies.find(s=>s.id===plan.sequence[3]));r.render(1);}else mountFrame(sheet,j+1);const bar=rect(sheet,0,543,1000,57);bar.style.background='#f6f6f2';text(sheet,`0${j+1} / ${layerNames[j]}`,40,563,15,'mono').style.color='#333';closingSheets[j]=sheet;}
 const end=layer();const endTitle=text(end,'David Barron',100,80,42);text(end,'PhD student at Virginia Tech',100,145,17);text(end,'AI and education',100,176,17);text(end,'davidbarron.dev     Research     GitHub',100,522,13,'mono');

 const caption=text(stage,'',70,565,13,'animatic-beat-label mono');
 const durations=[4,18,7,7,7,7,6,4],names=['The five layers','A student works through the Trio task','Every action becomes an event','Events become a pattern of work','A pattern becomes a signal to check','People decide how to use it','Return to the same layers','David Barron · AI and education'];
 function render(p){
  const seconds=clamp(p)*60;let at=0,index=7,local=1;for(let i=0;i<durations.length;i++){if(seconds<at+durations[i]){index=i;local=(seconds-at)/durations[i];break;}at+=durations[i];}
  layers.forEach((n,i)=>{n.style.opacity=i===index?'1':'0';n.style.pointerEvents='none';});
  if(caption.textContent!==names[index])caption.textContent=names[index];caption.style.opacity=index===7?'0':'1';
  if(index===0){const t=ease(held(local));openingSheets.forEach((sheet,j)=>{sheet.style.transform=`translate3d(0,${mix((j-2)*36,j===0?0:720+j*40,t)}px,${-j*20*(1-t)}px) rotateX(${52*(1-t)}deg) rotateZ(${-20*(1-t)}deg) scale(${mix(.66,1,t)})`;sheet.style.opacity=String(j===0?1:1-span(local,.4,.88));openingLabels[j].style.opacity=String(1-span(local,.25,.6));});}
  else if(index===1)replay.render(local);
  else if(index<6)transitionRenderers[index-2].render(held(local));
  else {const t=index===7?1:ease(held(local));closingSheets.forEach((sheet,j)=>{const rank=j===4?0:j+1;sheet.style.transform=`translate3d(0,${(rank-2)*36*t}px,${-rank*20*t}px) rotateX(${52*t}deg) rotateZ(${-20*t}deg) scale(${mix(1,.66,t)})`;sheet.style.opacity='1';sheet.children[sheet.children.length-1].style.opacity=String(t);sheet.children[sheet.children.length-2].style.opacity=String(t);});const finish=index===7?1:span(local,.78,1);closing.style.opacity='1';closing.style.transform=`translate(${280*finish}px,${90*finish}px) scale(${mix(1,.58,finish)})`;end.style.opacity=String(finish);}
 }

 return{render};
}
