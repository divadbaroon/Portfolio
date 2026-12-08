// Numerical observations promoted from the local neutral study.
// No reference layouts, artwork, assets or implementation are included here.
export const MOTION = Object.freeze({
  focus: {duration:1000,blur:10,rise:24.8,lineStagger:100,start:650,easing:[.25,.1,.25,1],frameStart:550,frameDuration:600,frameEase:[.25,.46,.45,.94],uiStart:1650,uiDuration:1500,uiBlur:0,uiEase:[.42,0,.58,1]},
  figures: {stroke:.5,strongStroke:1,microDuration:2800,microTravel:3},
  rows: {duration:13583.333,perspective:1600,rx:48,ry:-12,rz:-2,cut1:3150,cut2:9700},
  intake: {cardHeight:96,gap:8,responseDelay:3000,highlightDuration:1200,buttonDuration:160,buttonEase:[.25,.46,.45,.94],buttonSettle:800,settleEase:[.22,1,.36,1]},
  dots: {diameter:7,fromScale:.4,duration:420,dotStagger:2,columnStagger:40,easing:[.25,.46,.45,.94]},
  diagram: {chevronDuration:2500,chevronTravel:48,dashDuration:1000,dashTravel:8},
  plan: {duration:12583.333,cut:4550},
});
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,t)=>a+(b-a)*t;
export function bezier(t,p){
  t=clamp(t);if(t===0||t===1)return t;let u=t;
  for(let i=0;i<7;i++){const v=1-u,at=3*p[0]*v*v*u+3*p[2]*v*u*u+u*u*u,d=3*p[0]*v*v+6*(p[2]-p[0])*v*u+3*(1-p[2])*u*u;u=clamp(u-(at-t)/d)}
  return 3*p[1]*(1-u)**2*u+3*p[3]*(1-u)*u*u+u*u*u;
}
