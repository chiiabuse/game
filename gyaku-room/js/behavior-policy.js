import { individualStateWeight, traitFactor } from './individuality.js';
import { distanceBehavior, neutralDistance } from './distance-behavior.js';
import { hasUsableArm, limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';
import { babyHeroPreparation, heroPlayPreparation } from './hero-play.js';
import { capePrideStep } from './cape.js';
import { sasumataPlayPreparation } from './sasumata.js';
import { itemMomentSteps } from './item-attachment.js';
import { strongFearReply, fearVoiceLines } from './temperament-dialogue.js';

import { isFingerSucking } from './profile-data.js';

const fingerSuckingWeight=3;
const itemMomentAttachmentKeys={toySleep:'kumacha',toyPride:'kumacha',pochettePride:'pochette',sasumataPride:'sasumata',sasumataPlayPrepare:'sasumata',heroPlayPrepare:'sasumata',capePride:'cape',babyHeroPrepare:'cape'};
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
export function idleItemPlan({kind,baby,toyPresent,pochettePresent,capePresent=false,sasumataPresent=false,missingLimbs=0,night,individual,itemAttachment,emotions,poisoned=false}){
  const steps=itemMomentSteps(baby,toyPresent,pochettePresent,kind,sasumataPresent&&hasUsableArm(kind,missingLimbs)).filter(step=>!night||step.type==='toySleep').map(step=>step.type==='sasumataPride'&&temperamentKeyFor(kind,individual)==='modest'?{...step,face:'smile',text:'さすまたを少し持ち上げ、うれしそうにこちらへ見せている。',lines:['サス……ミテ……！','チャル、サス、ニアウ……？','サス、モッテル……ウレシッ！']}:step);
  if(capePresent&&!night)steps.push(capePrideStep(kind,individual));
  if(sasumataPresent&&!baby&&['evil','normal'].includes(kind)&&hasUsableArm(kind,missingLimbs)&&!night&&!poisoned
    &&emotions?.satisfaction>=60&&emotions.fear<35&&emotions.hate<45){
    steps.push(sasumataPlayPreparation());
    if(capePresent&&!(missingLimbs&(limbs.leftLeg|limbs.rightLeg)))steps.push(heroPlayPreparation(temperamentKeyFor(kind,individual)==='modest'));
  }
  if(capePresent&&['red','white'].includes(kind)&&hasUsableArm(kind,missingLimbs)&&!(missingLimbs&(limbs.leftLeg|limbs.rightLeg))
    &&!night&&!poisoned&&emotions?.satisfaction>=60&&emotions.fear<35&&emotions.hate<45)steps.push(babyHeroPreparation());
  // Count held objects, not the number of authored behaviors for each object.
  const groupSizes=new Map();
  for(const step of steps){
    const key=itemMomentAttachmentKeys[step.type];
    groupSizes.set(key,(groupSizes.get(key)??0)+1);
  }
  const daytimeProbability=Math.min(.9,.5+.2*Math.max(0,groupSizes.size-1));
  return {
    probability:Math.min(.9,(night?.55:daytimeProbability)*traitFactor(individual,'attachment',night?1:.6)),
    candidates:steps.map(step=>{
      const key=itemMomentAttachmentKeys[step.type];
      const attachmentBonus=Math.min(1,Math.max(0,itemAttachment[key]??0)/600);
      return {step,weight:(1+attachmentBonus)/groupSizes.get(key)};
    })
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
