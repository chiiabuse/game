import { isBunaInfant } from './infant-kind.js';
import { attackTiming, attackMotionFrame } from './impact-timing.js';

// Exact final vocalizations bypass ordinary voice conversion.
export function deathUtterance(kind){
  if(isBunaInfant(kind))return 'ブ';
  if(kind==='red'||kind==='white')return 'ピギュ';
  return 'ミ゜';
}
export function createLethalImpact(action,{x,y,despairActive,kickFlight,ballMotion,displacement}){
  return {action,age:0,phase:0,originX:x,originY:y,pose:despairActive?'collapsed':'open',duration:attackTiming[action].fatalEnd,...(kickFlight?{kickFlight}:{}),...(ballMotion?{ballMotion}:{}),...(displacement?{displacement}:{})};
}
export function advanceLethalImpact(impact,seconds){
  impact.age+=seconds;
  return {...attackMotionFrame(impact,true),complete:impact.age>=impact.duration-1e-9};
}
