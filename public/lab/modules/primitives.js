export const W=1000, H=600;
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const mix=(a,b,t)=>a+(b-a)*t;
export const ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
export const span=(t,a,b)=>ease((t-a)/(b-a));
export function node(parent,cls='',text=''){const n=document.createElement('div');n.className=cls;n.textContent=text;parent.append(n);return n;}
export function text(parent,str,x,y,size=16,cls=''){const n=node(parent,'scene-text '+cls,str);Object.assign(n.style,{left:x+'px',top:y+'px',fontSize:size+'px'});return n;}
export function rect(parent,x,y,w,h,cls=''){const n=node(parent,'scene-rect '+cls);Object.assign(n.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});return n;}
export function place(n,x,y,sx=1,sy=sx,rot=0,opacity=1){n.style.transform=`translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${sx},${sy})`;n.style.opacity=String(clamp(opacity));}
export function pose(n,a,b,t){place(n,mix(a.x,b.x,t),mix(a.y,b.y,t),mix(a.sx??1,b.sx??1,t),mix(a.sy??1,b.sy??1,t),mix(a.r??0,b.r??0,t),mix(a.o??1,b.o??1,t));}
export const eventNames=['KEYSTROKE','CODE_TYPE','CODE_TYPE','RUN_REQUEST','RUN_RESULT','CHAT_QUERY','CHAT_RESPONSE','CODE_TYPE','CODE_PASTE','RUN_REQUEST','TEST_CASE_RESULT','WINDOW_BLUR'];
export const behaviorNames=['Implementing','Testing','Seeking help','Debugging','Pause · unclassified'];
export const eventGroups=[0,0,0,1,1,2,2,3,3,1,1,4];
export const eventTimes=['00:02.140','00:03.260','00:07.510','00:12.030','00:14.630','00:19.790','00:22.260','00:27.420','00:30.100','00:38.020','00:40.620','00:44.000'];
export const studyLabel='What the spring study tests · illustrative';
