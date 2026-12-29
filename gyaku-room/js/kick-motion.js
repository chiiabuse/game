import { isBunaUpright } from './buna-appearance.js';

export const kickTiming={hit:.48,flightEnd:2.95,duration:3.6};
export function kickPivotY(kind,pose,height){
  return -height*(kind==='buna'?(isBunaUpright(pose)?.45:.26):.5);
}
// Conservative silhouette envelopes in silhouette-art.js's -8 -8 224 240 viewBox.
// Empty image corners must not reserve wall clearance throughout the whole spin.
const uprightEnvelope=[[40,-4],[166,-4],[210,55],[214,164],[160,224],[48,224],[-2,164],[-4,55]];
const lowEnvelope=[[-4,140],[32,74],[164,74],[216,140],[220,216],[98,226],[-6,214]];
export function kickBodyRadius(width,height,kind,pose){
  const low=['collapsed','prone'].includes(pose)||kind==='buna'&&!isBunaUpright(pose);
  const pivotY=kickPivotY(kind,pose,height);
  const top=-height*(kind==='buna'?.9:1);
  return Math.max(...(low?lowEnvelope:uprightEnvelope).map(([x,y])=>
    Math.hypot(((x+8)/224-.5)*width,top+(y+8)/240*height-pivotY)))+8;
}
function reflectPosition(value,min,max){
  const span=max-min;
  if(span<=0)return (min+max)/2;
  const phase=((value-min)%(2*span)+2*span)%(2*span);
  return min+(phase<=span?phase:2*span-phase);
}
export function createKickFlight({x,y,width,height,view,canvasWidth,kind,pose}){
  // Reserve the rotating body outline, including ears, feet and outstretched arms.
  const radius=kickBodyRadius(width,height,kind,pose);
  const left=Math.max(0,-view.offsetX/view.scale),right=Math.min(900,(canvasWidth-view.offsetX)/view.scale);
  const pivotY=kickPivotY(kind,pose,height);
  return {originX:x,originY:y,minX:left+radius,maxX:right-radius,minY:radius-pivotY,maxY:620-radius-pivotY};
}
const kickHorizontalSpeed=1150;
// Count crossings in the unfolded trajectory, even if a tick skips the turning point.
// The eased return to the starting point is not another collision.
export function kickWallCount(flight,age){
  const {minX,maxX,originX,direction=1}=flight;
  const span=maxX-minX;
  if(span<=0||age<=kickTiming.hit)return 0;
  const travel=(Math.min(age,kickTiming.flightEnd)-kickTiming.hit)*kickHorizontalSpeed;
  const start=direction>0?originX-minX:maxX-originX;
  return Math.floor((start+travel)/span)-Math.floor(start/span);
}
export function kickFlightFrame(flight,age){
  const {originX:x,originY:y,minX,maxX,minY,maxY}=flight;
  if(age<=kickTiming.hit||age>=kickTiming.duration)return {x,y,angle:0};
  const seconds=Math.min(age,kickTiming.flightEnd)-kickTiming.hit;
  const bouncedX=reflectPosition(x+seconds*kickHorizontalSpeed*(flight.direction??1),minX,maxX);
  const bouncedY=reflectPosition(y-seconds*900,minY,maxY);
  const spin=seconds*12*(flight.direction??1);
  if(age<=kickTiming.flightEnd)return {x:bouncedX,y:bouncedY,angle:spin};
  const progress=(age-kickTiming.flightEnd)/(kickTiming.duration-kickTiming.flightEnd);
  const ease=progress*progress*(3-2*progress);
  return {x:bouncedX+(x-bouncedX)*ease,y:bouncedY+(y-bouncedY)*ease,angle:spin+(Math.round(spin/(Math.PI*2))*Math.PI*2-spin)*ease};
}
