import { ballHitTiming, ballHitCharacterFrame } from './ball-play.js';
import { kickTiming, kickFlightFrame } from './kick-motion.js';
import { boundedCommandFrame } from './command-movement.js';

export const attackTiming={
  pluck:{grip:.4,contact:.95,releaseEnd:1.12,travelEnd:2.15,fatalEnd:1.55,distance:0,painFrom:.4,painUntil:2.15},
  slap:{contact:.25,travelEnd:.65,fatalEnd:.7,distance:42,painUntil:1},
  poke:{contact:.12,travelEnd:1,fatalEnd:.45,distance:20,painUntil:1},
  kick:{contact:kickTiming.hit,motionEnd:kickTiming.duration,fatalEnd:kickTiming.duration},
  ballHit:{contact:ballHitTiming.contact,motionEnd:ballHitTiming.duration,fatalEnd:ballHitTiming.duration,painFrom:ballHitTiming.contact}
};

export const defaultOpeningDuration=2.3;
export const clapTiming={contact:.24,release:.298,end:.85,startle:.36,recognitionWindow:12};
export const lightCommandInputDelay=3;
export const commandInputDelays={pluck:2.3,poke:lightCommandInputDelay,clap:lightCommandInputDelay,slap:1,scold:1.5,shoo:1,ballHit:1.5};

export function reactionInputReady(reaction){
  const delay=commandInputDelays[reaction?.action];
  return !reaction?.guard?.cue?.final&&delay!==undefined&&reaction.age+1e-9>=delay&&!reaction.pendingHit;
}

export function impactExpression(action,age){
  const timing=attackTiming[action];
  if(!timing)return null;
  const {painFrom=timing.contact,painUntil=timing.motionEnd}=timing;
  return age>=painFrom&&age<painUntil?'hurt':null;
}

export function recoilProgress(action,age,end){
  const {contact}=attackTiming[action];
  return Math.max(0,Math.min((age-contact)/(end-contact),1));
}

export function attackMotionFrame(impact,fatal=false){
  const {action,age,originX,originY}=impact;
  const timing=attackTiming[action];
  if(action==='kick'){
    const atEnd=fatal&&age>=timing.fatalEnd-1e-9;
    return kickFlightFrame(impact.kickFlight,atEnd?timing.fatalEnd:age);
  }
  if(action==='ballHit')return ballHitCharacterFrame(impact.ballMotion,age);
  const travelEnd=fatal?Math.min(timing.travelEnd,timing.fatalEnd):timing.travelEnd;
  const progress=recoilProgress(action,age,travelEnd);
  return boundedCommandFrame(originX+Math.sin(progress*Math.PI/2)*(impact.displacement?.x??timing.distance),originY,impact.displacement);
}
