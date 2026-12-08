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
export function drawing(kind){
 const s=svg('svg',{viewBox:'-100 -95 220 205','aria-hidden':'true'}),g=svg('g',{'stroke-width':'.5','stroke-linejoin':'round',class:'plate-art'},s);
 if(kind===0){plate(g,0,0,0,110,78,7,true);line(g,[[7,8,7.2],[103,8,7.2]]);line(g,[[50,8,7.2],[50,70,7.2]]);line(g,[[7,46,7.2],[50,46,7.2]]);line(g,[[57,52,7.2],[103,52,7.2]]);for(let i=0;i<5;i++)line(g,[[57,17+i*6,7.3],[90-i%3*8,17+i*6,7.3]]);for(let i=0;i<3;i++)line(g,[[12,17+i*8,7.3],[39,17+i*8,7.3]]);line(g,[[12,57,7.3],[36,57,7.3]],'#c6d2dc');}
 if(kind===1){const micro=svg('g',{class:'plate-micro'},g);for(let k=0;k<4;k++)svg('circle',{cx:12+k*3,cy:-45,r:.7,fill:'#aab4bf'},micro);for(let i=0;i<5;i++){const z=i*12;plate(g,0,0,z,110,70,2,i===4);for(let k=0;k<4;k++)line(g,[[12,12+k*13,z+2.1],[96,12+k*13,z+2.1]],i===4?'#aebdca':'#394752');}for(const [x,y] of [[0,0],[110,0],[110,70]])line(g,[[x,y,0],[x,y,51]],'#4c5964');}
 if(kind===2){plate(g,0,0,0,110,76,3);[20,35,27,6,45].forEach((h,i)=>{plate(g,7+i*20,10,3,13,53,h,i===4);line(g,[[10+i*20,16,h+3.2],[17+i*20,16,h+3.2]],'#a9bac8')});}
 if(kind===3){plate(g,0,0,0,110,76,3);for(let i=0;i<6;i++){const x=15+(i%3)*32,y=15+Math.floor(i/3)*30;line(g,[[x,y,3],[55,38,35]],'#364652');}plate(g,45,28,36,20,20,7,true);for(let i=0;i<3;i++)line(g,[[44+i*11,78,0],[44+i*11,78,17+i*9]],'#718694');}
 return s;
}
