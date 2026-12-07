import {clamp,mix,ease,span,eventNames,eventGroups,behaviorNames,studyLabel} from './primitives.js';

// All twelve evidence atoms are conserved. Their surface can shrink, rotate,
// stretch, or unfold; no destination evidence is introduced during render().
const COLORS=['#262626','#4a4a4a','#737373','#969696','#b8b8b8'];
const COUNTS=[3,4,2,2,1];
const TITLES=['Convergence','Gauge pour','Axes rotation','Lens','Ribbon fold'];
const APP_TITLES=['Point to card','Camera pullback','Triptych','Folio','Continuous corridor'];
const SIGNAL_POS={x:500,y:290};
const lineages=eventNames.map((_,i)=>`e${i}`);
function add(parent,cls,content=''){const n=document.createElement('div');n.className=cls;n.textContent=content;parent.append(n);return n;}
function label(root,content,cls=''){return add(root,`sg-label ${cls}`,content);}
function move(n,x,y,opacity=1,scaleX=1,scaleY=scaleX,rot=0,rotY=0,rotX=0,z=0){n.style.transform=`translate3d(${x}px,${y}px,${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotate(${rot}deg) scale(${scaleX},${scaleY})`;n.style.opacity=String(clamp(opacity));}
function shape(n,w,h){n.style.transform=`scale(${w/100},${h/28})`;}
function setup(stage){
  if(!document.querySelector('link[data-signal-styles]')){const l=document.createElement('link');l.rel='stylesheet';l.href='/lab/modules/signal.css';l.dataset.signalStyles='';document.head.append(l);}
  const root=add(stage,'sg-root');root.dataset.module='signal';
  const top=label(root,'ONE SESSION / FIVE BEHAVIOR BANDS','sg-mono sg-muted sg-overline');
  const study=label(root,studyLabel,'sg-study');study.dataset.lineage='study-annotation';
  move(top,180,64);move(study,180,548);
  return {root,top,study};
}
function sourcePos(i){const g=eventGroups[i],ordinal=eventGroups.slice(0,i).filter(v=>v===g).length;return {x:180+ordinal*640/COUNTS[g],y:140+g*65,w:640/COUNTS[g]-2,h:28,g,ordinal};}
function signalPos(i){return {x:SIGNAL_POS.x-12+(i%3)*8,y:SIGNAL_POS.y-12+Math.floor(i/3)*6,w:8,h:6};}
function atom(root,i){
 const a=add(root,'sg-atom');a.dataset.lineage=`e${i}`;a.dataset.event=eventNames[i];a.dataset.behavior=behaviorNames[eventGroups[i]];
 const surface=add(a,'sg-surface');Object.assign(surface.style,{width:'100px',height:'28px',background:`var(--evidence-g${eventGroups[i]},${COLORS[eventGroups[i]]})`});
 const ord=add(a,'sg-ordinal',String(i+1).padStart(2,'0'));ord.style.color=eventGroups[i]===4?'#222':'#fff';
 return {a,surface,ord};
}
function groupLabel(root,g){
 const a=label(root,behaviorNames[g],'sg-band-label');a.dataset.lineage=eventGroups.flatMap((v,i)=>v===g?[`e${i}`]:[]).join(' ');
 const c=label(root,`${COUNTS[g]} ${COUNTS[g]===1?'mark':'marks'}`,'sg-mono sg-muted');
 return {a,c};
}
function endpointLabels(root){
 const heading=label(root,'A signal to check.','sg-heading');
 const caption=label(root,'Illustrative signal · closer look','sg-signal-caption');
 const check=label(root,'To be checked in a later exam without AI.','sg-footer');
 for(const n of [heading,caption,check])n.dataset.lineage=lineages.join(' ');
 return {heading,caption,check};
}
function renderEndpointLabels(labels,t,source=true){
 const q=span(t,.63,.92);
 move(labels.heading,mix(180,280,q),mix(117,351,q),q);
 move(labels.caption,mix(180,300,q),mix(247,402,q),q);
 move(labels.check,mix(180,300,q),mix(312,446,q),q);
}
function behaviorTrajectory(i,t,variant){
 const a=sourcePos(i),b=signalPos(i),q=ease(t),g=a.g;
 let x=mix(a.x,b.x,q),y=mix(a.y,b.y,q),w=mix(a.w,b.w,q),h=mix(a.h,b.h,q),r=0,ry=0,rx=0,z=0;
 if(variant===0){
   // Five aligned bands compress horizontally before their centers converge.
   const gather=span(t,0,.61),fall=span(t,.23,1);
   x=mix(a.x,b.x,gather);w=mix(a.w,b.w,gather);y=mix(a.y,b.y,fall);h=mix(a.h,b.h,fall);
 }else if(variant===1){
   // The evidence first makes a twelve-tick dial; the dial contracts to a point.
   const s=span(t,0,.65),k=span(t,.5,1),angle=(-145+i*23)*Math.PI/180;
   const px=500+125*Math.cos(angle),py=290+125*Math.sin(angle);
   x=mix(mix(a.x,px,s),b.x,k);y=mix(mix(a.y,py,s),b.y,k);
   w=mix(mix(a.w,5,s),b.w,k);h=mix(mix(a.h,23,s),b.h,k);r=mix((angle*180/Math.PI+90)*s,0,k);
 }else if(variant===2){
   // Each row contributes an orthogonal ruler, then folds back to the signal.
   const s=span(t,0,.57),k=span(t,.52,1),axis=i%2;
   const px=axis?310:310+i*30,py=axis?155+i*18:385;
   x=mix(mix(a.x,px,s),b.x,k);y=mix(mix(a.y,py,s),b.y,k);
   w=mix(mix(a.w,axis?36:39,s),b.w,k);h=mix(mix(a.h,3,s),b.h,k);r=mix(axis?-90*s:0,0,k);
 }else if(variant===3){
   // A continuous magnification lens: five bands bend around the same center.
   const s=span(t,0,.66),k=span(t,.44,1),angle=(i/12*Math.PI*2)-Math.PI/2;
   const radius=154+(g-2)*6,px=500+Math.cos(angle)*radius,py=290+Math.sin(angle)*radius;
   x=mix(mix(a.x,px,s),b.x,k);y=mix(mix(a.y,py,s),b.y,k);
   w=mix(mix(a.w,38,s),b.w,k);h=mix(mix(a.h,7,s),b.h,k);r=mix((angle*180/Math.PI+90)*s,0,k);
   z=Math.sin(Math.PI*t)*44;
 }else{
   // Five evidence ribbons fold into depth, retaining a legible leading edge.
   const s=span(t,0,.65),k=span(t,.43,1);
   x=mix(mix(a.x,350+a.ordinal*72,s),b.x,k);y=mix(mix(a.y,220+g*25,s),b.y,k);
   w=mix(mix(a.w,68,s),b.w,k);h=mix(mix(a.h,15,s),b.h,k);
   ry=Math.sin(Math.PI*t)*(-58+g*4);rx=Math.sin(Math.PI*t)*14;z=Math.sin(Math.PI*t)*(g-2)*35;
 }
 return {x,y,w,h,r,ry,rx,z};
}
function mountBehaviors(stage,variant){
 const {root,top,study}=setup(stage);root.dataset.technique=TITLES[variant];
 const topEnd=label(root,'ONE SESSION / ONE ILLUSTRATIVE SIGNAL','sg-mono sg-muted sg-overline');
 const atoms=eventNames.map((_,i)=>atom(root,i)),groups=behaviorNames.map((_,g)=>groupLabel(root,g));
 const note=label(root,'Illustrative classifications · event marks remain traceable','sg-footer scene-detail');
 const end=endpointLabels(root);
 function render(raw){
  const t=clamp(raw),q=ease(t),fade=1-span(t,.12,.43);
  move(top,180,64,1-span(t,.4,.6));move(topEnd,180,64,span(t,.4,.6));move(study,180,548,1);
  atoms.forEach(({a,surface,ord},i)=>{const p=behaviorTrajectory(i,t,variant);move(a,p.x,p.y,1,1,1,p.r,p.ry,p.rx,p.z);shape(surface,p.w,p.h);ord.style.opacity=String(1-span(t,.05,.35));});
  groups.forEach(({a,c},g)=>{move(a,mix(180,495,q),mix(117+g*65,284,q),fade);move(c,mix(790,505,q),mix(117+g*65,294,q),fade);});
  move(note,180,mix(486,466,q),1-span(t,0,.5));
  renderEndpointLabels(end,t);
 }
 render(0);return {render,destroy(){root.remove();}};
}

const appData=[
 {name:'Sophia',eyebrow:'01 / Oral check',question:'“Why does the nursery wait?”',small:'The student explains the work in their own words.',field:'An invitation to explain. The student decides.',pill:'Explain the nursery'},
 {name:'Instructor',eyebrow:'02 / Closer look',question:'A signal while work is still in progress.',small:'Review the sequence before deciding who to check in with.',field:'Illustrative session · review suggested',pill:'Inspect the evidence'},
 {name:'Student',eyebrow:'03 / Reflection',question:'See your own pattern.',small:'An edit. A question. Another test. The sequence stays visible.',field:'Implement → ask → edit → test',pill:'Review my session'}
];
function appPos(i){
 const card=Math.floor(i/4),part=i%4,x=70+card*295,y=155;
 if(part===0)return {x,y,w:270,h:300,card,part};
 if(part===1)return {x:x+24,y:y+245,w:222,h:1,card,part};
 if(part===2)return {x:x+24,y:y+28,w:6,h:6,card,part};
 return {x:x+24,y:y+269,w:74,h:3,card,part};
}
function appAtom(root,i){
 const a=atom(root,i),target=appPos(i);
 const skin=add(a.a,'sg-surface '+(target.part===0?'sg-card-skin':target.part===1?'sg-quiet-line':'sg-card-fill'));
 Object.assign(skin.style,{width:target.w+'px',height:target.h+'px'});
 a.a.dataset.application=appData[target.card].name;
 return {...a,skin,target};
}
function appCopy(root,c){
 const wrap=add(root,'sg-copy');wrap.dataset.lineage=lineages.slice(c*4,c*4+4).join(' ');
 Object.assign(wrap.style,{width:'222px',height:'230px'});
 const d=appData[c];
 add(wrap,'sg-eyebrow',d.eyebrow);
 const h=document.createElement('h3');h.textContent=d.name;wrap.append(h);
 const p=document.createElement('p');p.className='sg-question';p.textContent=d.question;wrap.append(p);
 const small=document.createElement('p');small.className='sg-small scene-detail';small.textContent=d.small;wrap.append(small);
 // Supplemental copy is fixed in the card and revealed from its conserved surface.
 return wrap;
}
function appTrajectory(i,t,variant){
 const a=signalPos(i),b=appPos(i),q=ease(t),c=b.card;
 let x=mix(a.x,b.x,q),y=mix(a.y,b.y,q),w=mix(a.w,b.w,q),h=mix(a.h,b.h,q),r=0,ry=0,rx=0,z=0;
 if(variant===0){
   // Open the signal first as one large sheet, then separate its three leaves.
   const s=span(t,0,.57),k=span(t,.35,1),part=b.part;
   const px=part===0?365:389,py=part===0?155:part===1?400:part===2?183:424;
   const pw=part===0?270:part===1?222:part===2?6:74,ph=part===0?300:part===1?1:part===2?6:3;
   x=mix(mix(a.x,px,s),b.x,k);y=mix(mix(a.y,py,s),b.y,k);w=mix(a.w,pw,s);h=mix(a.h,ph,s);
 }else if(variant===1){
   // The point is a small feature in a much larger view; the camera pulls back.
   const s=span(t,0,.6),k=span(t,.3,1),zoom=mix(2.15,1,k);
   const tx=500+(b.x-500)*zoom,ty=290+(b.y-290)*zoom;
   x=mix(a.x,tx,s);y=mix(a.y,ty,s);w=mix(a.w,b.w*zoom,s);h=mix(a.h,b.h*zoom,s);
 }else if(variant===2){
   // Three branches unfold together like the leaves of a triptych.
   const grow=span(t,0,.73),open=span(t,.18,1);
   x=mix(a.x,b.x,open);y=mix(a.y,b.y,grow);w=mix(a.w,b.w,grow);h=mix(a.h,b.h,grow);
   ry=(c-1)*Math.sin(Math.PI*t)*63;z=(1-Math.abs(c-1))*Math.sin(Math.PI*t)*45;
 }else if(variant===3){
   // The flag becomes a layered folio, which is laid flat for reading.
   const s=span(t,0,.58),k=span(t,.38,1);
   const px=365+c*22+(b.part===0?0:24),py=140+c*22+(b.y-155);
   x=mix(mix(a.x,px,s),b.x,k);y=mix(mix(a.y,py,s),b.y,k);w=mix(a.w,b.w,s);h=mix(a.h,b.h,s);
   r=Math.sin(Math.PI*t)*(c-1)*8;rx=Math.sin(Math.PI*t)*28;z=Math.sin(Math.PI*t)*c*40;
 }else{
   // One camera looks down three panels, then aligns their reading surfaces.
   const s=span(t,0,.7),k=span(t,.3,1),distance=(c-1)*165;
   x=mix(a.x,b.x,s);y=mix(a.y,b.y,s)+Math.sin(Math.PI*t)*distance*.21;
   w=mix(a.w,b.w,s);h=mix(a.h,b.h,s);ry=Math.sin(Math.PI*t)*(c-1)*44;z=Math.sin(Math.PI*t)*(2-c)*105;
 }
 return {x,y,w,h,r,ry,rx,z};
}
function mountPrediction(stage,variant){
 const {root,top,study}=setup(stage);root.dataset.technique=APP_TITLES[variant];
 top.textContent='ONE SESSION / ONE ILLUSTRATIVE SIGNAL';
 const topEnd=label(root,'ONE SIGNAL / THREE APPLICATIONS','sg-mono sg-muted sg-overline');
 const atoms=eventNames.map((_,i)=>appAtom(root,i)),end=endpointLabels(root),copies=appData.map((_,c)=>appCopy(root,c));
 const destination=label(root,'One signal. Three ways to look closer.','sg-heading');destination.dataset.lineage=lineages.join(' ');
 const notes=appData.map((d,c)=>{const n=label(root,d.field,'sg-footer scene-detail');n.style.fontSize='10px';n.dataset.lineage=lineages.slice(c*4,c*4+4).join(' ');return n;});
 const desc=label(root,'The system informs. People decide.','sg-footer');desc.dataset.lineage=lineages.join(' ');
 function render(raw){
  // The carried panels establish distinct reading surfaces before their copy
  // resolves. This avoids ghost text when the leaves still overlap in depth.
  const t=clamp(raw),q=ease(t),content=span(t,.82,.98),old=1-span(t,0,.34);
  move(top,180,64,1-span(t,.4,.6));move(topEnd,180,64,span(t,.4,.6));
  move(end.heading,280,mix(351,310,q),old);move(end.caption,300,mix(402,320,q),old);move(end.check,300,mix(446,330,q),old);
  atoms.forEach(({a,surface,ord,skin,target},i)=>{const p=appTrajectory(i,t,variant);move(a,p.x,p.y,1,1,1,p.r,p.ry,p.rx,p.z);shape(surface,p.w,p.h);skin.style.transform=`scale(${p.w/target.w},${p.h/target.h})`;surface.style.opacity=String(1-span(t,.18,.57));skin.style.opacity=String(span(t,.18,.57));ord.style.opacity='0';});
  copies.forEach((n,c)=>{const p=appTrajectory(c*4,t,variant);move(n,p.x+24,p.y+24,content,1,1,p.r,p.ry,p.rx,p.z);});
  notes.forEach((n,c)=>move(n,94+c*295,428,content));
  move(destination,180,mix(351,100,span(t,0,.75)),span(t,.78,.94));
  move(desc,180,mix(446,500,q),content);move(study,180,548,1);
 }
 render(0);return {render,destroy(){root.remove();}};
}

export function mountSignal(stage,boundary,variant=0){
 variant=clamp(Math.floor(variant),0,4);
 if(boundary==='behaviors')return mountBehaviors(stage,variant);
 if(boundary==='prediction')return mountPrediction(stage,variant);
 throw new Error(`Unknown signal boundary: ${boundary}`);
}
