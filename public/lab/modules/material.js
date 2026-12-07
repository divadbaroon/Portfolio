import {node,text,rect,place,mix,ease,span,clamp,eventNames,eventTimes,eventGroups,behaviorNames} from './primitives.js';

const GROUP_COLORS=['#262626','#4a4a4a','#737373','#969696','#b8b8b8'];
const COUNTS=[3,4,2,2,1];
const ordinals=eventGroups.map((g,i)=>eventGroups.slice(0,i).filter(v=>v===g).length);
const sourceRects=[
 [693,178,9,17],[530,153,223,17],[548,195,250,17],[842,401,52,24],
 [530,447,222,17],[151,375,290,25],[151,409,290,38],[548,280,310,17],
 [548,301,300,17],[842,401,52,24],[530,471,193,17],[94,222,22,30],
];
const snippets=['▏','await trio.sleep(1)','seconds += 1','RUN','Starting… 1s 2s','What does a nursery wait for?','It waits for its child tasks.','async with trio.open_nursery():','nursery.start_soon(timer)','RUN','4 / 4 tests passed','↗'];
const details=['editor · insert','editor · 23 characters','editor · 12 characters','main.py','exitCode: 1','Cosmo · question','Cosmo · answer','editor · revise','editor · paste','main.py','passed_count: 4','window · focus lost'];
const ideCode=[
 'import trio','',
 'async def timer():','    seconds = 1','    while True:',
 '        await trio.sleep(1)','        print(f"{seconds}s")','        seconds += 1','',
 'async def delayed_hello():','    await trio.sleep(2.1)','    print("Hello, World!")','',
 'async def task1():','    print("Starting...")','    with trio.move_on_after(2.5):',
 '        async with trio.open_nursery() as nursery:',
 '            nursery.start_soon(timer)',
 '            nursery.start_soon(delayed_hello)',
 '    print("Completed!")'
];

function addStyles(){
 if(document.getElementById('material-styles'))return;
 const s=document.createElement('style');s.id='material-styles';s.textContent=`
 .mat{position:absolute;inset:0;overflow:hidden;font-family:Inter,Arial,sans-serif;color:var(--scene-ink,#242424);perspective:1500px;--mat-paper:#f8f8f6;--mat-line:#d2d2ce;--mat-muted:#777770;}
 .mat *{box-sizing:border-box}.mat .scene-text,.mat .scene-rect,.mat .mat-group{position:absolute;transform-origin:0 0;will-change:transform,opacity}.mat .scene-text{white-space:pre;line-height:1.35;margin:0}.mat .mono{font-family:'IBM Plex Mono','SFMono-Regular',Consolas,monospace;letter-spacing:-.025em}.mat .muted{color:var(--mat-muted)}.mat .mat-frame{border:1px solid var(--mat-line);background:var(--mat-paper);border-radius:3px}.mat .mat-dark{background:#171717;color:#eee}.mat .mat-task{background:#fff;color:#202020}.mat .mat-task-content{color:#202020!important;--mat-muted:#777770;--mat-paper:#f8f8f6;--mat-line:#d2d2ce}.mat .mat-divider{background:#ddd}.mat .mat-token{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform,opacity}.mat .mat-token-bg{background:#ededeb}.mat .mat-outline{background:var(--mat-paper);border:1px solid var(--mat-line)}.mat .mat-source{color:#e0e0da}.mat .mat-rowname{font-weight:500}.mat .mat-source-light{color:#222}.mat .mat-tile{background:#868680}.mat .mat-lineage{color:#6a6a66}.mat .mat-behavior-label{font-weight:500}.mat .mat-ide-code{color:#d2d2ce}.mat .mat-ide-comment{color:#6b6b66}.mat .mat-top{font-weight:500;letter-spacing:.035em}.mat .mat-button{border:1px solid #777;color:#fafaf7;background:#353533}.mat .mat-scan{background:#161616}.mat .mat-top-rule{background:#a1a19a}.mat .mat-desc{white-space:normal;line-height:1.5}.mat .mat-tickline{background:#b9b9b1}.mat .mat-origin-dot{background:#777}.palette-dark .mat{--mat-paper:#222;--mat-line:#42423f;--mat-muted:#a2a29c;color:#ededeb}.palette-dark .mat .mat-token-bg{background:#333;border-color:#555}.palette-dark .mat .mat-scan{background:#ddd}.palette-dark .mat .mat-rowname{color:#eee}.palette-dark .mat .mat-lineage{color:#bdbdb5}.density-minimal .mat .scene-detail{visibility:hidden}
 `;document.head.append(s);
}
function container(parent,cls=''){return node(parent,'mat-group '+cls);}
function setRect(n,x,y,w,h,opacity=1,r=0){place(n,x,y,w,h,r,opacity);}
function unit(parent,cls){return rect(parent,0,0,1,1,cls)}
function put(n,x,y,opacity=1,scale=1){place(n,x,y,scale,scale,0,opacity)}

function createIDE(parent){
 const shell=container(parent), top=container(shell), task=container(shell),editor=container(shell),rail=container(shell),consoleGroup=container(shell);
 [top,editor,rail,consoleGroup].forEach(n=>n.style.color='#deded8');task.classList.add('mat-task-content');
 rect(top,90,82,820,31,'mat-dark');text(top,'HOMEWORK 1',107,91,10,'mono mat-top');text(top,'Concurrent execution',240,90,11,'mat-top');text(top,'Python 3 · Trio',788,91,10,'mono');
 rect(rail,90,113,35,405,'mat-dark');text(rail,'DESC',96,144,7,'mono muted');text(rail,'AI',103,185,8,'mono muted');rect(rail,101,132,10,10,'mat-top-rule');rect(rail,101,172,10,9,'mat-top-rule');
 rect(task,125,113,367,405,'mat-task');
 rect(task,141,129,335,99,'mat-frame');text(task,'WHAT THIS TASK IS PRACTISING',152,140,9,'mono muted');
 ['Make a program do several things at once.','Wait for two tasks to finish.','Start a job without stopping everything.','Read the order of printed output.'].forEach((t,i)=>text(task,`${i+1}   ${t}`,152,160+i*15,10));
 text(task,'Asynchronous Programming with Trio',141,242,13,'mat-behavior-label');text(task,'Task 1: Concurrent Execution',141,267,11);
 const setup=text(task,'Trio is already installed. Press RUN to run your code; printed output appears in the OUTPUT tab.',141,287,10,'mat-desc');setup.style.width='332px';
 rect(task,125,332,367,1,'mat-divider');text(task,'AI ASSISTANT',141,343,9,'mono muted');
 const questionBg=rect(task,141,369,335,32,'mat-frame');const question=text(task,'What does a Trio nursery wait for?',151,379,11);
 const answer=text(task,'A nursery waits for its child tasks to finish\nor be cancelled. Start both tasks inside it.',151,414,11);answer.style.lineHeight='1.5';
 rect(task,141,477,335,27,'mat-frame');text(task,'Ask Cosmo…',151,484,10,'muted');text(task,'Send',439,484,10);
 rect(editor,492,113,418,282,'mat-dark');rect(editor,492,113,418,24,'mat-dark');text(editor,'main.py',505,121,10,'mono');
 const codeNodes=[];
 // The small editor uses the exact Trio constructs, at a readable miniature scale.
 ideCode.forEach((line,i)=>{const n=text(editor,String(i+1).padStart(2,' ')+'   '+line,502,145+i*11.5,9,'mono mat-ide-code');if(!line)n.style.opacity='.3';codeNodes.push(n);});
 rect(consoleGroup,492,395,418,123,'mat-dark');rect(consoleGroup,492,395,418,1,'mat-top-rule');text(consoleGroup,'TESTS    OUTPUT    TERMINAL',506,408,9,'mono');rect(consoleGroup,842,401,52,24,'mat-button');text(consoleGroup,'RUN',858,407,10,'mono');
 const output=text(consoleGroup,'Starting…\n1s   2s   Hello, World!\nCompleted!',510,442,11,'mono mat-ide-code');const tests=text(consoleGroup,'4 / 4 tests passed',730,484,10,'mono');
 return {shell,top,task,editor,rail,consoleGroup,codeNodes,question,questionBg,answer,output,tests};
}
function createRows(parent){
 return eventNames.map((name,i)=>{
  const g=container(parent,'mat-token');g.dataset.lineage='e'+i;g.dataset.event=name;g.dataset.group=eventGroups[i];
  const bg=unit(g,'mat-token-bg');const number=text(g,String(i+1).padStart(2,'0'),0,0,10,'mono muted');
  const tm=text(g,eventTimes[i],0,0,11,'mono mat-lineage');const nameNode=text(g,name,0,0,12,'mono mat-rowname');
  const detail=text(g,details[i],0,0,11,'mono muted scene-detail');
  const source=text(g,snippets[i],0,0,i===0?17:10,'mono mat-source'+([5,6].includes(i)?' mat-source-light':''));
  const tiles=Array.from({length:7},()=>unit(g,'mat-tile'));
  return {g,bg,number,tm,name:nameNode,detail,source,tiles};
 });
}
function rowAt(item,x,y,w,h,t,opacity=1){
 put(item.g,x,y,opacity);setRect(item.bg,0,0,w,h,1);put(item.number,10,7,t);put(item.tm,46,6,t);put(item.name,185,5,t);put(item.detail,422,6,t);
 put(item.source,3,1,1-t);item.tiles.forEach(n=>n.style.opacity='0');
}

function interfaceStudy(stage,variant){
 const root=container(stage,'mat');const camera=container(root);const outline=rect(camera,0,0,820,450,'mat-outline');
 const ide=createIDE(camera);const rows=createRows(camera);
 const scan=unit(camera,'mat-scan');const header=text(camera,'THE SESSION, AS EVENTS',110,51,11,'mono muted');
 const footer=text(camera,'Synthetic demonstration · exact event names from the test export',110,527,12,'muted scene-detail');
 const cursor=container(camera);const cursorLine=unit(cursor,'mat-dark');setRect(cursorLine,0,0,2,19);const cursorDot=unit(cursor,'mat-dark');setRect(cursorDot,0,18,14,2);
 function render(p){
  p=clamp(p);const t=ease(p),clear=span(p,.08,.44),label=span(p,.3,.68);
  place(outline,90,mix(82,72,t),1,mix(436,450,t)/450,0,.9);
  const cam=variant===3?1+2.15*Math.sin(Math.PI*t):1;
  const cx=variant===3?(1-cam)*600:0,cy=variant===3?(1-cam)*275:0;
  put(camera,cx,cy,1,cam);
  if(variant===4){
   const a=Math.sin(Math.PI*t);ide.shell.style.transform=`translate3d(0,${-44*a}px,${-160*a}px) rotateX(${47*a}deg) rotateY(${-13*a}deg)`;
   ide.shell.style.opacity=String(1-span(p,.25,.78));
   put(ide.task,-36*a,42*a);put(ide.editor,20*a,-35*a);put(ide.consoleGroup,0,72*a);
  }else{
   put(ide.shell,0,variant===0?-42*clear:0,1-clear,variant===2?1:1-.06*clear);
  }
  put(header,0,0,label);put(footer,0,0,label);
  const sweep=mix(121,505,ease(clamp(p/.75)));setRect(scan,105,sweep,790,1.5,variant===2?Math.sin(Math.PI*clamp(p/.84))*.75:0);
  put(cursor,693+mix(0,-200,t),178+mix(0,-90,t),variant===3?1-span(p,.15,.5):0,variant===3?1+9*Math.sin(Math.PI*t):1);
  rows.forEach((item,i)=>{
   const [sx,sy,sw,sh]=sourceRects[i],ex=110,ey=95+i*34;let q=t,x,y,w,h,rot=0;
   if(variant===0){
    q=span(p,i*.014,.76+i*.018);x=mix(sx,ex,q)+Math.sin(Math.PI*q)*(i%2?48:-48);y=mix(sy,ey,q)-Math.sin(Math.PI*q)*(65+i*5);w=mix(sw,780,q);h=mix(sh,26,q);
   }else if(variant===1){
    q=span(p,i*.01,.84+i*.012);const a=span(q,0,.48),b=span(q,.48,1);const gx=180+(i%4)*190,gy=210+Math.floor(i/4)*66;
    x=q<.48?mix(sx,gx,a):mix(gx,ex,b);y=q<.48?mix(sy,gy,a):mix(gy,ey,b);w=q<.48?mix(sw,155,a):mix(155,780,b);h=q<.48?mix(sh,20,a):mix(20,26,b);
   }else if(variant===2){
    const threshold=(sy-121)/384*.36;q=span(p,threshold,.83+threshold*.38);x=mix(sx,ex,q);y=mix(sy,ey,q);w=mix(sw,780,q);h=mix(sh,26,q);
   }else if(variant===3){
    q=span(p,.15,.94);x=mix(sx,ex,q);y=mix(sy,ey,q);w=mix(sw,780,q);h=mix(sh,26,q);
   }else{
    q=span(p,i*.01,.86+i*.008);x=mix(sx,ex,q)+Math.sin(Math.PI*q)*(eventGroups[i]-2)*30;y=mix(sy,ey,q)-Math.sin(Math.PI*q)*35;w=mix(sw,780,q);h=mix(sh,26,q);rot=-6*Math.sin(Math.PI*q);
   }
   const reveal=span(q,.08,.5);rowAt(item,x,y,w,h,reveal);
   item.tm.style.opacity=String(reveal*clamp((w-190)/90));item.name.style.opacity=String(reveal*clamp((w-380)/160));item.detail.style.opacity=String(reveal*clamp((w-650)/130));
   if(variant===4)item.g.style.transform=`translate3d(${x}px,${y}px,${75*Math.sin(Math.PI*q)}px) rotateX(${-17*Math.sin(Math.PI*q)}deg) rotate(${rot}deg)`;
   item.bg.style.opacity=String(mix(.15,1,span(q,.05,.4)));
   item.source.style.opacity=String((1-reveal)*span(q,.035,.2));
   // The source marks are children of the same carried objects as their rows.
   if(variant===1){
    const blocks=Math.sin(Math.PI*q);item.bg.style.opacity=String(mix(.04,1,reveal)*(1-blocks*.88));
    item.tiles.forEach((tile,j)=>{const tw=w/7-2;setRect(tile,j*w/7,Math.sin(j*.9)*blocks*19,tw,h,blocks*.92)});
   }
  });
 }
 render(0);return {render,destroy:()=>root.remove()};
}
function behaviorDestination(parent){
 const groups=behaviorNames.map((name,g)=>{
  const label=text(parent,name,0,0,14,'mat-behavior-label');const count=text(parent,COUNTS[g]+(COUNTS[g]===1?' mark':' marks'),0,0,11,'mono muted scene-detail');return{label,count};
 });
 const header=text(parent,'ONE SESSION / FIVE BEHAVIOR BANDS',180,64,11,'mono muted');
 const foot=text(parent,'Illustrative classifications · event marks remain traceable',180,486,12,'muted scene-detail');
 return {groups,header,foot};
}
function telemetryStudy(stage,variant){
 const root=container(stage,'mat');const camera=container(root);const outline=rect(camera,90,72,820,450,'mat-outline');const rows=createRows(camera);const dst=behaviorDestination(camera);
 const sourceHeader=text(camera,'THE SESSION, AS EVENTS',110,51,11,'mono muted');
 const sourceFooter=text(camera,'Synthetic demonstration · exact event names from the test export',110,527,12,'muted scene-detail');
 const axis=unit(camera,'mat-tickline');const axisCaption=text(camera,'00:00                                      00:22                                      00:44',180,329,11,'mono muted');
 const colorPlates=rows.map((item,i)=>unit(item.g,'mat-behavior-fill'));
 colorPlates.forEach((n,i)=>n.style.background=`var(--evidence-g${eventGroups[i]},${GROUP_COLORS[eventGroups[i]]})`);
 const bandNumbers=rows.map((item,i)=>text(item.g,String(i+1).padStart(2,'0'),10,7,10,'mono mat-ordinal'));
 bandNumbers.forEach((n,i)=>n.style.color=eventGroups[i]===4?'#222':'#fff');
 const cap=rows.map((item,i)=>text(item.g,eventNames[i],10,7,10,'mono mat-band-name'));
 cap.forEach((n,i)=>n.style.color=eventGroups[i]===4?'#222':'#fff');
 function render(p){
  p=clamp(p);const t=ease(p);put(outline,0,0,.9*(1-span(p,.06,.42)));const fade=span(p,.08,.52);put(sourceHeader,0,0,1-fade);put(sourceFooter,0,0,1-fade);put(dst.header,0,0,span(p,.68,.97));put(dst.foot,0,0,span(p,.72,.98));
  const tickPresence=variant===1?Math.sin(Math.PI*t):0;setRect(axis,180,319,640,1,tickPresence);put(axisCaption,0,0,tickPresence);
  dst.groups.forEach(({label,count},g)=>{const first=eventGroups.indexOf(g);const labelT=span(p,.48,.88);put(label,mix(295,180,t),mix(100+34*first,117+65*g,t),labelT);put(count,mix(800,790,t),mix(100+34*first,117+65*g,t),labelT);});
  rows.forEach((item,i)=>{
   const g=eventGroups[i],rank=ordinals[i],sx=110,sy=95+i*34,ex=180+rank*(640/COUNTS[g]),ey=140+g*65,ew=640/COUNTS[g]-2;
   let q=t,x=mix(sx,ex,t),y=mix(sy,ey,t),w=mix(780,ew,t),h=mix(26,28,t),rot=0;
   if(variant===0){
    q=span(p,.015*rank,.86+.02*rank);const a=span(q,0,.65),b=span(q,.34,1);x=mix(sx,ex,b);y=mix(sy,ey,a);w=mix(780,ew,b);h=mix(26,28,q);
   }else if(variant===1){
    const a=span(p,0,.49),b=span(p,.49,1),tx=180+(parseFloat(eventTimes[i].slice(3)) /44)*630;
    x=p<.49?mix(sx,tx,a):mix(tx,ex,b);y=p<.49?mix(sy,300,a):mix(300,ey,b);w=p<.49?mix(780,5,a):mix(5,ew,b);h=p<.49?mix(26,19,a):mix(19,28,b);
   }else if(variant===2){
    const a=span(p,0,.6),b=span(p,.48,1);x=mix(sx,ex,b);y=mix(sy,ey,a);w=mix(780,ew,b);h=mix(26,28,t);rot=(i%2?1:-1)*3.5*Math.sin(Math.PI*t);
   }else if(variant===3){
    q=span(p,rank*.025,.87+rank*.025);const bend=Math.sin(Math.PI*q);x=mix(sx,ex,q)+bend*(g%2?-100:110);y=mix(sy,ey,q)+bend*(g-2)*32;w=mix(780,ew,q);h=mix(26,28,q);rot=(g-2)*2.5*bend;
   }else{
    const a=span(p,0,.5),b=span(p,.5,1);const mx=240+g*60+rank*8,my=150+g*45+rank*10;
    x=p<.5?mix(sx,mx,a):mix(mx,ex,b);y=p<.5?mix(sy,my,a):mix(my,ey,b);w=p<.5?mix(780,400,a):mix(400,ew,b);h=p<.5?mix(26,44,a):mix(44,28,b);rot=(g-2)*3*Math.sin(Math.PI*t);
   }
   const nameFade=1-span(p,.12,.48),color=span(p,.18,.48);rowAt(item,x,y,w,h,nameFade);item.source.style.opacity='0';item.g.style.transform=`translate3d(${x}px,${y}px,0) rotate(${rot}deg)`;
   if(variant===2)item.g.style.transform=`translate3d(${x}px,${y}px,${Math.sin(Math.PI*t)*rank*15}px) rotateX(${(i%2?1:-1)*36*Math.sin(Math.PI*t)}deg)`;
   setRect(colorPlates[i],0,0,w,h,color);put(bandNumbers[i],0,0,span(p,.73,.98));put(cap[i],0,0,Math.sin(Math.PI*t)*.6*(w>140?1:0));
  });
 }
 render(0);return {render,destroy:()=>root.remove()};
}

export function mountMaterial(stage,boundary,variant=0){addStyles();return boundary==='interface'?interfaceStudy(stage,variant):telemetryStudy(stage,variant);}
export function mountIDE(stage){
 addStyles();const root=container(stage,'mat');const ide=createIDE(root);
 const replayMarks=sourceRects.map(([x,y,w,h])=>rect(root,x,y,w,h,'mat-token-bg'));
 const markTimes=[.04,.10,.19,.21,.25,.35,.49,.61,.70,.80,.95,.98];
 const cursor=container(root);cursor.style.zIndex='8';
 const cursorBlade=rect(cursor,0,0,3,18,'mat-dark');cursorBlade.style.background='#999';
 const cursorFoot=rect(cursor,0,15,11,3,'mat-dark');cursorFoot.style.background='#999';
 const click=rect(root,842,401,52,24,'mat-button');click.style.borderColor='#fafaf7';
 const status=text(root,'SYNTHETIC REPLAY',110,51,11,'mono muted');
 const taskStages=[
  {at:0,x:690,y:190},{at:.18,x:700,y:240},{at:.21,x:870,y:413},
  {at:.26,x:420,y:487},{at:.35,x:420,y:487},{at:.49,x:410,y:432},
  {at:.57,x:690,y:335},{at:.70,x:760,y:354},{at:.80,x:870,y:413},
  {at:.98,x:760,y:484},{at:1,x:760,y:484}
 ];
 const q='What does a Trio nursery wait for?';
 const answer='A nursery waits for its child tasks to finish\nor be cancelled. Start both tasks inside it.';
 function render(p){
  p=clamp(p);replayMarks.forEach((n,i)=>n.style.opacity=String(.15*span(p,markTimes[i]-.02,markTimes[i])));const segment=Math.min(taskStages.length-2,Math.max(0,taskStages.findIndex((v,i)=>i<taskStages.length-1&&p>=v.at&&p<taskStages[i+1].at)));const a=taskStages[segment],b=taskStages[segment+1],local=ease(clamp((p-a.at)/(b.at-a.at)));
  place(cursor,mix(a.x,b.x,local),mix(a.y,b.y,local)-Math.sin(Math.PI*local)*42,1,1,0,p<.95?1:0);
  place(click,0,0,1,1,0,Math.max(span(p,.20,.21)*(1-span(p,.23,.25)),span(p,.77,.81)*(1-span(p,.83,.87))));
  // Readable synthetic state: source starts unfinished; replay reveals only work completed so far.
  ide.codeNodes.forEach((n,i)=>{
   let line=ideCode[i];
   if([5,6,7].includes(i)&&p<.19){const begin=.025+(i-5)*.052;line=p<begin?(i===5?'        # add the timer body':''):line.slice(0,Math.ceil(clamp((p-begin)/.052)*line.length));}
   if([16,17,18].includes(i)){
    if(p<.56)line=i===16?'        # start both tasks in a nursery':'';
    else{const amount=clamp((p-.56-(i-16)*.045)/.085);line=line.slice(0,Math.ceil(line.length*amount));}
   }
   n.textContent=String(i+1).padStart(2,' ')+'   '+line;
  });
  ide.question.textContent=p<.26?'':q.slice(0,Math.ceil(clamp((p-.26)/.09)*q.length));
  ide.questionBg.style.opacity=p<.26?'0':'1';
  ide.answer.textContent=p<.37?'':p<.49?'Cosmo is typing…':answer;
  ide.output.textContent=p<.21?'':p<.25?'Running…':p<.78?'Task not complete · nursery missing':p<.84?'Running…':p<.9?'Starting…\n1s   2s':'Starting…\n1s   2s   Hello, World!\nCompleted!';
  ide.tests.textContent=p>.94?'4 / 4 tests passed':'';
  status.style.opacity=String(1-span(p,.94,1));
  status.textContent=p<.20?'01 / TYPE':p<.26?'01 / FIRST RUN':p<.49?'02 / ASK COSMO':p<.78?'03 / EDIT':p<.94?'04 / RUN':'05 / TESTS PASS';
 }
 render(0);return{render,destroy:()=>root.remove(),ide};
}
