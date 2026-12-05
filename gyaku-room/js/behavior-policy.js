import { individualStateWeight, traitFactor } from './individuality.js';
import { distanceBehavior, neutralDistance } from './distance-behavior.js';
import { itemMomentSteps } from './item-attachment.js';
import { strongFearReply, fearVoiceLines } from './temperament-dialogue.js';

import { isFingerSucking } from './profile-data.js';

const fingerSuckingWeight=3;
const nightBehaviorRules={sleepProbability:.85,otherProbability:.15,nextActionDelay:1.5};
const distanceBehaviorKeys={hide:['guard','look'],protest:['look','walk'],approach:['look','walk','stretch']};

export function idleDistanceBehavior({emotions,baby,individual,night,blanketPresent}){
  const behavior=distanceBehavior(emotions,baby,individual);
  if(night&&blanketPresent&&behavior.mode==='approach')return neutralDistance;
  return behavior;
}

export function distanceNarration(behavior,kind,individual,fear){
  if(behavior.mode==='hide'||behavior.mode==='protest'){
    const reply=strongFearReply(kind,individual,fear);
    if(reply){
      const location=behavior.mode==='hide'?'段ボールの陰で、':'少し離れた場所で、';
      return {mode:behavior.mode,text:location+reply.distanceText,lines:reply.lines,tone:reply.tone};
    }
  }
  return behavior.mode==='hide'?{...behavior,lines:fearVoiceLines('hide',kind,individual,behavior.lines)}:behavior;
}
export function idleItemPlan({kind,baby,toyPresent,pochettePresent,night,individual,itemAttachment}){
  const steps=itemMomentSteps(baby,toyPresent,pochettePresent,kind).filter(step=>!night||step.type==='toySleep');
  const toyAttachment=itemAttachment.kumacha/600;
  return {
    probability:Math.min(.9,(night?.55:.3)*traitFactor(individual,'attachment',1)),
    candidates:steps.map(step=>({step,weight:step.type==='pochettePride'?1+itemAttachment.pochette/600:(night?4:1)+toyAttachment}))
  };
}
export function nightSleepTransition({night,blanketPresent,reaction,afterglow,despairActive,distanceMode,key,stateTime,duration}){
  const ready=night&&blanketPresent&&!reaction&&!afterglow&&!despairActive&&distanceMode==='neutral'&&key!=='sleep';
  return {ready,stateTime:ready?Math.max(stateTime,duration-nightBehaviorRules.nextActionDelay):stateTime};
}

// Candidate order and weights are stable so a refactor does not change the draw.
export function idleStateCandidates(states,{kind,emotions,individual,current,blanketPresent,distanceMode,night}){
  const {hate:h,satisfaction:s,fear:f}=emotions;
  const allowed=distanceMode==='neutral'?null:distanceBehaviorKeys[distanceMode]??distanceBehaviorKeys.approach;
  const candidates=[];
  let sleep=null;
  let otherWeight=0;
  for(const [index,{key}] of states.entries()){
    const isSleep=key==='sleep';
    if(index===current&&!(night&&isSleep))continue;
    if(!blanketPresent&&(key==='blanket'||isSleep))continue;
    if(allowed&&!allowed.includes(key)&&!(distanceMode==='approach'&&isFingerSucking(kind,key)))continue;
    const weight=1+(key==='guard'||key==='wash'?f/15:0)+(key==='look'?h/15+f/30:0)+(key==='walk'?h/25:0)
      +(key==='crumb'||key==='stretch'?s/24:0)+(key==='blanket'?s/25+(night?2:0):0)+(isSleep?(night?5:0)+(100-f)/45:0);
    const frequency=isFingerSucking(kind,key)?fingerSuckingWeight:1;
    const candidate={index,weight:weight*individualStateWeight(key,individual)*frequency};
    candidates.push(candidate);
    if(night&&isSleep&&!sleep)sleep=candidate;
    else otherWeight+=candidate.weight;
  }
  if(sleep&&otherWeight>0)sleep.weight=otherWeight*nightBehaviorRules.sleepProbability/nightBehaviorRules.otherProbability;
  return candidates;
}
