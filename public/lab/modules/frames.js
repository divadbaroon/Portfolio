import {node,text,rect,place,ease,span,mix,studyLabel} from './primitives.js';
import {mountMaterial,mountIDE} from './material.js';
import {mountSignal} from './signal.js';
export function mountStack(stage){
 const root=node(stage,'stack-frame');root.style.cssText='position:absolute;inset:0;perspective:1400px';
 const names=['Applications','Prediction','Behaviors','Telemetry','Interface'];const sheets=names.map((name,i)=>{const n=rect(root,0,0,700,300);n.style.cssText+=';border:1px solid #a3a39b;background:'+['#262625','#62625c','#a2a299','#d3d3ca','#f8f8f4'][i]+';transform-origin:50% 50%;color:'+(i<2?'#eee':'#333');n.dataset.lineage=`layer-${4-i}`;text(n,`0${5-i} / ${name}`,24,260,14,'mono');return n;});
 const title=text(root,'From a coding session\nto evidence of learning.',100,44,27);const note=text(root,'Five views of the same work.',100,530,15,'scene-detail');
 function render(p=0){const t=ease(p);sheets.forEach((n,i)=>{n.style.transform=`translate3d(${mix(150,90,t)}px,${mix(220-(i*35),82,t)}px,${mix(i*12,0,t)}px) rotateX(${52*(1-t)}deg) rotateZ(${-20*(1-t)}deg) scale(${mix(1,820/700,t)},${mix(1,436/300,t)})`;n.style.opacity=String(i===4?1:1-span(p,.2,.8));n.firstChild.style.opacity=String(1-span(p,.3,.8));});title.style.opacity=String(1-span(p,0,.4));note.style.opacity=String(1-span(p,0,.4));}
 render(0);return{render,destroy:()=>root.remove()};
}
export function mountClose(stage){const root=node(stage,'close-frame');root.style.cssText='position:absolute;inset:0';const stack=mountStack(root);stack.render(0);root.querySelectorAll('.scene-text').forEach(n=>{if(n.textContent.startsWith('From a coding'))n.textContent='David Barron';if(n.textContent==='Five views of the same work.')n.textContent='PhD student at Virginia Tech · AI and education';});const links=text(root,'davidbarron.dev      Research      GitHub',100,555,12,'mono');return{render(){},destroy:()=>root.remove()};}
export function mountFrame(stage,beat){if(beat===0)return mountStack(stage);if(beat===1){const r=mountIDE(stage);r.render(1);return r;}if(beat===2){const r=mountMaterial(stage,'interface',0);r.render(1);return r;}if(beat===3){const r=mountMaterial(stage,'telemetry',0);r.render(1);return r;}if(beat===4){const r=mountSignal(stage,'behaviors',0);r.render(1);return r;}if(beat===5){const r=mountSignal(stage,'prediction',2);r.render(1);return r;}return mountClose(stage);}
export {mountIDE};
