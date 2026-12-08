import {ROW_CAMERA_KEYS,relativeCamera,cameraCSS} from './camera-motion.js';
import {MOTION,clamp,mix,bezier} from './motion.js';
// Own geometry and motion, rebuilt from observation. No reference assets or code.
// Abbreviated, synthetic Homework 1 excerpt. IDs E01–E12 are local display IDs.
const EVENTS = [
  ['E01','00:00.032','PANEL_SCROLL','description · top 0',0,2052],
  ['E02','00:00.039','EDITOR_SELECTION','caret · anchor 0',0,2062],
  ['E03','00:19.579','FOCUS_CHANGE','target · chat-input',4,2136],
  ['E04','00:19.597','CHAT_TYPE','composing a question',4,2144],
  ['E05','00:19.793','CHAT_QUERY','What does a nursery wait for?',4,2315],
  ['E06','00:22.262','CHAT_RESPONSE','child tasks finish or cancel',4,2626],
  ['E07','00:28.920','FOCUS_CHANGE','target · editor',1,2651],
  ['E08','00:28.958','CODE_TYPE','timer + delayed_hello',1,2660],
  ['E09','00:28.961','EDITOR_SELECTION','caret · anchor 141',1,2678],
  ['E10','00:37.088','RUN_REQUEST','main.py · Trio',2,2756],
  ['E11','00:49.528','RUN_RESULT','exit 0 · 2,598 ms',2,4125],
  ['E12','00:49.535','TEST_CASE_RESULT','4 / 4 tests passed',2,4283],
].map(([id,time,type,detail,group,sourceSeq])=>({id,time,type,detail,group,sourceSeq}));
const GROUPS=['Thinking','Implementing','Testing','Debugging','Seeking help'];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ease=t=>bezier(t,MOTION.intake.settleEase);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=motion.matches;
const ns='http://www.w3.org/2000/svg';
const svg=(tag,attrs={},parent)=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(parent)parent.append(e);return e};
const iso=(x,y,z)=>[(x-y)*.86,(x+y)*.5-z];
const points=a=>a.map(p=>iso(...p).join(',')).join(' ');
function plate(parent,x,y,z,w,d,h,light=false){
 const g=svg('g',{},parent), stroke=light?'#c1cbd4':'#434c55';
 svg('polygon',{points:points([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]]),fill:'#0f1318',stroke},g);
 svg('polygon',{points:points([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]]),fill:'#0c1015',stroke},g);
 svg('polygon',{points:points([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]]),fill:'#10151b',stroke,'stroke-width':light?1:.5},g);return g;
}
function line(parent,pts,color='#53616e'){return svg('polyline',{points:points(pts),fill:'none',stroke:color},parent)}
function drawing(kind){
 const s=svg('svg',{viewBox:'-100 -95 220 205','aria-hidden':'true'}),g=svg('g',{'stroke-width':'.5','stroke-linejoin':'round',class:'plate-art'},s);
 if(kind===0){plate(g,0,0,0,110,78,7,true);line(g,[[7,8,7.2],[103,8,7.2]]);line(g,[[50,8,7.2],[50,70,7.2]]);line(g,[[7,46,7.2],[50,46,7.2]]);line(g,[[57,52,7.2],[103,52,7.2]]);for(let i=0;i<5;i++)line(g,[[57,17+i*6,7.3],[90-i%3*8,17+i*6,7.3]]);for(let i=0;i<3;i++)line(g,[[12,17+i*8,7.3],[39,17+i*8,7.3]]);line(g,[[12,57,7.3],[36,57,7.3]],'#c6d2dc');}
 if(kind===1){const micro=svg('g',{class:'plate-micro'},g);for(let k=0;k<4;k++)svg('circle',{cx:12+k*3,cy:-45,r:.7,fill:'#aab4bf'},micro);for(let i=0;i<5;i++){const z=i*12;plate(g,0,0,z,110,70,2,i===4);for(let k=0;k<4;k++)line(g,[[12,12+k*13,z+2.1],[96,12+k*13,z+2.1]],i===4?'#aebdca':'#394752');}for(const [x,y] of [[0,0],[110,0],[110,70]])line(g,[[x,y,0],[x,y,51]],'#4c5964');}
 if(kind===2){plate(g,0,0,0,110,76,3);[20,35,27,6,45].forEach((h,i)=>{plate(g,7+i*20,10,3,13,53,h,i===4);line(g,[[10+i*20,16,h+3.2],[17+i*20,16,h+3.2]],'#a9bac8')});}
 if(kind===3){plate(g,0,0,0,110,76,3);for(let i=0;i<6;i++){const x=15+(i%3)*32,y=15+Math.floor(i/3)*30;line(g,[[x,y,3],[55,38,35]],'#364652');}plate(g,45,28,36,20,20,7,true);for(let i=0;i<3;i++)line(g,[[44+i*11,78,0],[44+i*11,78,17+i*9]],'#718694');}
 return s;
}
const plateCopy=[['Interface','The task, editor, Cosmo and the run.'],['Telemetry','Timestamped events from that work.'],['Behaviors','Five ways to read the event sequence.'],['Signal','A reason to check more closely.']];
plateCopy.forEach(([title,desc],i)=>{const a=document.createElement('article');a.className='plate';a.innerHTML=`<div class="plate-number"><span>FIG. 0${i+1}</span><span ${i===0?'data-anchor="how"':''}>${i===0?'':''}</span></div>`;a.append(drawing(i));a.insertAdjacentHTML('beforeend',`<h3>${title}</h3><p>${desc}</p>`);$('#plates').append(a)});
const diagram=svg('svg',{viewBox:'-95 -100 230 175'},$('#layer-diagram'));const dg=svg('g',{'stroke-width':'.6'},diagram);plate(dg,0,0,-20,100,60,5);plate(dg,0,0,30,100,60,5,true);for(const [x,y]of[[0,0],[100,0],[100,60]])line(dg,[[x,y,-15],[x,y,30]],'#556574');for(let i=0;i<4;i++)line(dg,[[12,13+i*10,35.1],[88,13+i*10,35.1]],'#8395a4');
// Main plate geometry and labels are stationary, as in the measured reference.


for(const side of ['up','down']){const clip=document.createElement('div');clip.className='layer-flow '+side;clip.innerHTML='<div>'+Array.from({length:7},()=>'<i></i>').join('')+'</div>';$('#layer-diagram').append(clip)}

const eventCamera=document.createElement('div');eventCamera.className='event-camera';const eventLayer=$('#event-layer');eventLayer.parentNode.insertBefore(eventCamera,eventLayer);eventCamera.append(eventLayer);

const counts=GROUPS.map((_,i)=>EVENTS.filter(e=>e.group===i).length);
GROUPS.forEach((g,i)=>{const e=document.createElement('div');e.className='board-lane';e.innerHTML=`${g}<span>${counts[i]}</span>${i===3?'<small>No debugging episode in this excerpt.</small>':''}`;$('#board-lanes').append(e)});
// Reduced motion presents the telemetry end state as a readable table as well as the final groups.
const staticTrace=document.createElement('div');staticTrace.className='reduced-telemetry';staticTrace.innerHTML='<table><caption>S01 · the same twelve source events</caption><thead><tr><th>Event / time</th><th>Type</th></tr></thead><tbody>'+EVENTS.map(e=>`<tr><td>${e.id} · ${e.time}</td><td>${e.type}</td></tr>`).join('')+'</tbody></table>';$('#telemetry .trace-stage').append(staticTrace);
const slots=[0,0,0,0,0];
const nodes=EVENTS.map(e=>{const n=document.createElement('div');n.className='event';n.dataset.id=e.id;n.dataset.type=e.type;n.dataset.group=GROUPS[e.group];n.setAttribute('role','listitem');n.setAttribute('aria-label',`${e.id}, ${e.time}, ${e.type}, ${e.detail}. Illustrative group: ${GROUPS[e.group]}.`);n.innerHTML=`<div class="event-surface"><i class="edge top"></i><i class="edge right"></i><i class="edge bottom"></i><i class="edge left"></i></div><span class="event-key"></span><span class="event-id">${e.id} · ${e.time}</span><span class="event-type">${e.type}</span><span class="event-detail">${e.detail}</span>`;$('#event-layer').append(n);return{e,n,slot:slots[e.group]++,surface:n.children[0],key:n.children[1],id:n.children[2],type:n.children[3],detail:n.children[4]}});
EVENTS.forEach(e=>{const p=document.createElement('i');p.dataset.event=e.id;p.title=e.id+' · '+e.type;$('#sequence-pieces').append(p)});
// Schematic context, deliberately balanced. Not participant data or an empirical distribution.
const dots=Array.from({length:72},(_,i)=>{const el=document.createElement('i');el.className='dot context'+(i%5===0?' outline':'');el.dataset.schematic='true';$('#dots').append(el);return{el,i}});
const trace=$('#telemetry'), stage=$('.trace-stage'), surface=$('#trace-surface'), signal=$('#signal'), field=$('#signal-field');
let sizes={},dirty=true,frame=0,dotsStarted=false,dotAnimations=[],traceStarted=null,behaviorStarted=null,sortActive=false;
const highlightNodes=nodes.map(({n})=>{const e=document.createElement('i');e.className='event-highlight';n.append(e);return e});
function cache(){
 const W=surface.clientWidth,mobile=innerWidth<=700;
 const left=mobile?20:W<1100?280:360,edge=mobile?20:56;
 sizes={W,mobile,left,edge,cardW:mobile?(W-52)/2:(W-left-edge-32)/5,cardH:mobile?64:96,traceTop:trace.offsetTop,signalTop:signal.offsetTop,appsTop:$('#applications').offsetTop,fieldW:field.clientWidth,fieldH:field.clientHeight};
 dotsStarted=false;dotAnimations.forEach(a=>a.cancel());dotAnimations=[];
 const ys=[486,585,756,926,987];
 $$('.board-lane').forEach((el,i)=>{el.style.left=`${mobile?20:left+i*(sizes.cardW+8)}px`;el.style.top=`${mobile?ys[i]:278}px`;el.style.width=`${mobile?W-40:sizes.cardW}px`});
 dots.forEach(({el,i})=>{const col=i%2,x=sizes.fieldW*(col?.74:.26)+(Math.sin(i*2.399)*23),y=(mobile?87:100)+((i*47)% (mobile?178:224));el.dataset.endX=x;el.dataset.endY=y;el.style.transform=`translate3d(${x}px,${y}px,0) scale(${reduced?1:MOTION.dots.fromScale})`;el.style.opacity=reduced?'.72':'0'});;
 dirty=true;schedule();
}
function traceFrame(){
 const {W,mobile,left,edge,cardW,cardH}=sizes,p=scrollY-sizes.traceTop;
 const show= reduced?1:clamp((p-(mobile?580:550))/70);
 const turn=reduced?1:ease((p-560)/160);
 const collapse=(reduced||mobile)?0:ease((p-1440)/180);
 const now=performance.now();
 if(p>-300&&traceStarted===null)traceStarted=now;
 if(p<480)behaviorStarted=null;
 if(show>.5&&behaviorStarted===null)behaviorStarted=now;
 const elapsed=behaviorStarted===null?0:now-behaviorStarted;
 const cameraT=traceStarted===null?0:Math.min(MOTION.rows.cut1,(now-traceStarted))/1000;
 sortActive=!reduced&&p>-300&&p<1700&&((traceStarted!==null&&now-traceStarted<MOTION.rows.duration)||(behaviorStarted!==null&&elapsed<5200));
 $('#event-layer').style.transform=`rotateY(${(1-turn)*MOTION.rows.ry}deg) rotateX(${(1-turn)*(mobile?40:MOTION.rows.rx)}deg) rotateZ(${(1-turn)*MOTION.rows.rz}deg)`;
 eventCamera.style.transform=cameraCSS(relativeCamera(ROW_CAMERA_KEYS,cameraT,1),1-turn,W/1440);
 $('.telemetry-heading').style.opacity=reduced?'1':String((1-show)**3);
 $('.telemetry-heading').style.transform=`translateY(${-show*12}px)`;
 $('.behavior-heading').style.opacity=String(show);
 $('.behavior-heading').style.transform=`translateY(${(1-show)*12}px)`;
 $('#thread').style.opacity=String(show*(1-collapse));$('#thread').style.transform='none';
 $('#board-lanes').style.opacity=String(show*(1-collapse));$('.board-note').style.opacity=String(show*(1-collapse));
 const ys=[486,585,756,926,987];
 nodes.forEach(({e,n,slot,surface:back,key,id,type,detail},i)=>{
  const sortTime=elapsed-MOTION.intake.responseDelay-e.group*6-slot*3;
  // This persistent-node move is our narrative bridge; 800ms is the measured button settle.
  const s=reduced||p>1320?1:ease(sortTime/MOTION.intake.buttonSettle),birth=reduced?1:ease((p+560-i*12)/300);
  const rx=mobile?32:W*.48,ry=mix(mobile?470:48,mobile?486:326,show)+i*(mobile?43:54);
  const bx=mobile?20+(slot%2)*(cardW+12):left+e.group*(cardW+8),by=mobile?ys[e.group]+27+Math.floor(slot/2)*70:326+slot*104;
  const x=mix(mix(mobile?W*.3:W*.25,rx,birth),bx,s),y=mix(mix(mobile?430:540,ry,birth),by,s);
  const finalX=W*.26,finalY=mobile?1120:780;
  const scale=mix(1,.038,collapse);
  n.style.transform=`translate3d(${mix(x,finalX,collapse)}px,${mix(y,finalY,collapse)}px,0) scale(${scale})`;
  n.style.opacity=String(mix(.25,1,birth));
  const flash=sortTime-MOTION.intake.buttonSettle;highlightNodes[i].style.opacity=String(reduced||flash<0||p>1320?0:.12*(1-bezier(flash/MOTION.intake.highlightDuration,[0,0,.58,1]))*(1-collapse));
  const sx=mix((mobile?440:650)/176,cardW/176,s),sy=mix(46/96,cardH/96,s);back.style.transform=`scale(${sx},${sy})`;highlightNodes[i].style.transform=`scale(${sx},${sy})`;[...back.children].forEach((edge,i)=>edge.style.transform=i%2===0?`scaleY(${1/sy})`:`scaleX(${1/sx})`);
  id.style.transform=`translate3d(${mix(13,10,s)}px,${mix(17,11,s)}px,0)`;
  type.style.transform=`translate3d(${mix(mobile?125:155,10,s)}px,${mix(16,mobile?27:34,s)}px,0) scale(${mix(1.2,1,s)})`;
  detail.style.transform=`translate3d(${mix(mobile?290:335,10,s)}px,${mix(16,mobile?43:59,s)}px,0)`;
  [id,type,detail].forEach(t=>t.style.opacity=String(1-collapse));key.style.opacity=String(collapse);
 });
 if(p>=550&&p<trace.offsetHeight)$$('.masthead nav a').forEach(a=>a.setAttribute('aria-current',String(a.hash==='#behaviors')));
 $('#trace-status').textContent=collapse>.2?'Twelve events → one session':show>.5?'Illustrative TutorTrace grouping':'Recorded events';
}
function settleDots(){
 if(dotsStarted||reduced)return;dotsStarted=true;
 dots.forEach(({el,i})=>{const at=`translate3d(${el.dataset.endX}px,${el.dataset.endY}px,0)`;const a=el.animate([{transform:`${at} scale(${MOTION.dots.fromScale})`,opacity:0},{transform:`${at} scale(1)`,opacity:.72}],{duration:MOTION.dots.duration,delay:Math.floor(i/2)*MOTION.dots.dotStagger+(i%2)*MOTION.dots.columnStagger,easing:`cubic-bezier(${MOTION.dots.easing})`,fill:'forwards'});dotAnimations.push(a)});
}
function signalFrame(){
 const p=scrollY-sizes.signalTop;
 if(p> -150)settleDots();
 const t=reduced?1:ease((p+180)/340);
 $$('#sequence-pieces i').forEach((e,i)=>{e.style.transform=`translate(${t*(sizes.fieldW*.26-52-i*(sizes.mobile?9:15))}px,${t*(sizes.mobile?170:210)}px) scale(${1-t*.75})`;e.style.opacity=String(1-t)});
 $('#sequence').style.opacity=String(reduced?1:1-t);
 $('.tracked-label').style.opacity=String(t);
 const appStart=sizes.appsTop-innerHeight*.7;
 const appT=reduced?1:ease((scrollY-appStart)/320);
 $$('.application').forEach((e,i)=>{const t=reduced?1:ease((scrollY-appStart-i*35)/320);e.style.opacity=String(t);e.style.transform=`translateY(${(1-t)*(i===0?-48:24)}px) scale(${i===0?.12+.88*t:.96+.04*t})`});
}
function anchor(name){const el=$(`[data-anchor="${name}"]`),r=el.getBoundingClientRect();return{x:name==='interface'?r.right-42:r.left+4,y:r.top+r.height/2}}
function cursorFrame(){
 if(reduced)return;const p=scrollY-sizes.traceTop,sr=stage.getBoundingClientRect();
 const pts=[{start:0,name:'interface'},{start:$('#how').offsetTop-400,name:'how'},{start:sizes.traceTop-360,name:'telemetry'},{start:sizes.traceTop+600,name:'behaviors'},{start:sizes.traceTop+(sizes.mobile?2200:1620),point:{x:sizes.W*.26,y:sr.top+(sizes.mobile?1120:780)}},{start:sizes.signalTop-360,name:'signal'},{start:sizes.appsTop-420,name:'applications'}];
 let idx=0;for(let i=1;i<pts.length;i++)if(scrollY>=pts[i].start)idx=i;
 const curr=pts[idx],next=pts[Math.min(idx+1,pts.length-1)];
 const from=curr.point||anchor(curr.name),to=next.point||anchor(next.name);
 const t=idx===pts.length-1?0:ease(clamp((scrollY-(next.start-320))/320));
 const cursor=$('#session-cursor');cursor.style.transform=`translate3d(${mix(from.x,to.x,t)}px,${mix(from.y,to.y,t)-7}px,0)`;cursor.style.opacity='1';cursor.querySelector('span').style.opacity=(['telemetry','behaviors'].includes(curr.name)||(scrollY>sizes.signalTop-100&&scrollY<sizes.appsTop-500))?'0':'1';
}
function render(){frame=0;if(!dirty)return;dirty=false;traceFrame();signalFrame();cursorFrame();if(sortActive)schedule()}
function schedule(){dirty=true;if(!frame)frame=requestAnimationFrame(render)}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',cache,{passive:true});
motion.addEventListener('change',()=>{reduced=motion.matches;cache()});
// Genuine small controls on the IDE; the sample code is never executed.
const tabs=$$('[data-tab]');function selectTab(name){tabs.forEach(b=>{const active=b.dataset.tab===name;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$('#console-'+b.dataset.tab).hidden=!active})}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>selectTab(b.dataset.tab));b.addEventListener('keydown',ev=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){ev.preventDefault();let ix=ev.key==='Home'?0:ev.key==='End'?2:(i+(ev.key==='ArrowRight'?1:2))%3;selectTab(tabs[ix].dataset.tab);tabs[ix].focus()}})});selectTab('output');
let runTimer;$('#run').addEventListener('click',()=>{clearTimeout(runTimer);selectTab('output');$('#console-output').textContent='Starting…';$('#run-meta').textContent='Replaying the synthetic output…';$('#run').disabled=true;runTimer=setTimeout(()=>{$('#console-output').textContent='Starting…\n1s\n2s\nHello, World!\nCompleted!';$('#run-meta').textContent='Synthetic run · 2,598 ms · E10–E12';$('#run').disabled=false},reduced?0:2598)});
const navObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){$$('.masthead nav a').forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+e.target.id))) }},{rootMargin:'-15% 0px -65% 0px'});$$('main>section').forEach(e=>navObserver.observe(e));
cache();document.fonts.ready.then(cache);
window.__linear={events:EVENTS,groups:GROUPS,counts,motion:MOTION,version:'baseline-8',get state(){return{reduced,dotsStarted,sizes}}};
document.documentElement.dataset.ready='true';
