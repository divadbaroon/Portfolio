// Pass 9: numerical baseline measured in the local neutral study. Original implementation and David’s content.
export const P = {
  capture:{width:1440,height:900,scrollSpeed:70,scrollDistance:560},
  focus:{duration:1000,blur:10,rise:24.8,lineStagger:100,easing:[.25,.1,.25,1],start:650,frameStart:550,frameDuration:600,frameEase:[.25,.46,.45,.94],uiStart:1650,uiDuration:1500,uiBlur:0,uiEase:[.42,0,.58,1]},
  figures:{stroke:.5,strongStroke:1,microDuration:2800,perspective:1000,rx:60,ry:3,rz:43},
  rows:{duration:13583.333,perspective:1600,rx:48,ry:-12,rz:-2,scale:1.25,x:-90,y:0,codeX:140,codeY:-150,rowPitch:120,cut1:3150,cut2:9700,driftX:-160,driftY:-136},
  intake:{chatWidth:480,chatHeight:559,cardWidth:300,cardHeight:96,gap:8,buttonDuration:160,buttonEase:[.25,.46,.45,.94],responseDelay:3000,highlightDuration:1200,entryDuration:800,entryEase:[.22,1,.36,1],chatOffset:-24},
  dots:{diameter:7,fromScale:.4,duration:420,dotStagger:2,columnStagger:40,easing:[.25,.46,.45,.94],counts:[100,69,124,76,69],columnPitch:165},
  diagram:{width:400,height:463,stroke:.5,planeGap:190,chevronDuration:2500,chevronTravel:48,dashDuration:1000,dashTravel:8},
  plan:{duration:12583.333,perspective:1600,rx:48,ry:-4,rz:-19,x:-110,y:-150,cut:4550,driftX:-230,driftY:60}
};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,t)=>a+(b-a)*t;
export function bezier(t,p){t=clamp(t);if(t===0||t===1)return t;let u=t;for(let i=0;i<7;i++){const v=1-u,a=3*p[0]*v*v*u+3*p[2]*v*u*u+u*u*u,d=3*p[0]*v*v+6*(p[2]-p[0])*v*u+3*(1-p[2])*u*u;u=clamp(u-(a-t)/d)}return 3*p[1]*(1-u)**2*u+3*p[3]*(1-u)*u*u+u*u*u}
