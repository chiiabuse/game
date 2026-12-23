import { individualStateWeight, traitFactor } from './individuality.js';
import { distanceBehavior, neutralDistance } from './distance-behavior.js';
import { hasUsableArm, limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';
import { babyHeroPreparation, heroPlayPreparation } from './hero-play.js';
import { capePrideStep } from './cape.js';
import { sasumataPlayPreparation } from './sasumata.js';
import { itemMomentSteps, femaleMoments } from './item-attachment.js';
import { strongFearReply, fearVoiceLines } from './temperament-dialogue.js';

import { isFingerSucking } from './profile-data.js';

const fingerSuckingWeight={red:3*.6,white:3};
const itemMomentAttachmentKeys={toyRock:'kumacha',toyNuzzle:'kumacha',dressUp:'pochette',toyTalkPrepare:'kumacha',toyPride:'kumacha',pochettePride:'pochette',sasumataPride:'sasumata',sasumataPlayPrepare:'sasumata',heroPlayPrepare:'sasumata',capePride:'cape',babyHeroPrepare:'cape'};
const nightBehaviorRules={sleepProbability:.85,floorProbability:.45,nextActionDelay:1.5};
const distanceBehaviorKeys={hide:['guard','look'],protest:['look','walk'],approach:['look','walk','stretch']};

export function idleDistanceBehavior({emotions,baby,individual,night}){
  const behavior=distanceBehavior(emotions,baby,individual);
  if(night&&behavior.mode==='approach')return neutralDistance;
  return behavior;
}

export function distanceNarration(behavior,kind,individual,fear){
  if(behavior.corner)return behavior;
  if(behavior.mode==='hide'||behavior.mode==='protest'){
    const reply=strongFearReply(kind,individual,fear);
    if(reply){
      const location=behavior.mode==='hide'?'段ボールの陰で、':'少し離れた場所で、';
      return {mode:behavior.mode,text:location+reply.distanceText,lines:reply.lines,tone:reply.tone};
    }
  }
  return behavior.mode==='hide'?{...behavior,lines:fearVoiceLines('hide',kind,individual,behavior.lines)}:behavior;
}
export function idleItemPlan({kind,baby,toyPresent,pochettePresent,capePresent=false,sasumataPresent=false,missingLimbs=0,night,individual,itemAttachment,emotions,poisoned=false,allowFemaleMoments=false}){
  if(night)return {probability:0,candidates:[]};
  const holding=hasUsableArm(kind,missingLimbs);
  const armedAdult=sasumataPresent&&holding&&!baby&&['evil','normal'].includes(kind);
  const modest=temperamentKeyFor(kind,individual)==='modest';
  const afraid=emotions?.fear>=35;
  const steps=afraid?[]:itemMomentSteps({baby,kind,toyPresent,pochettePresent,armedAdult,holding,modest});
  if(!afraid&&capePresent)steps.push(capePrideStep(kind,individual));
  const canPlay=holding&&!poisoned&&emotions?.satisfaction>=60&&emotions.fear<35&&emotions.hate<45;
  if(canPlay&&(baby||individual?.sex!=='female')){
    if(armedAdult)steps.push(sasumataPlayPreparation());
    if(capePresent&&!(missingLimbs&(limbs.leftLeg|limbs.rightLeg))){
      if(armedAdult)steps.push(heroPlayPreparation(modest));
      else if(kind==='red'||kind==='white')steps.push(babyHeroPreparation());
    }
  }
  if(allowFemaleMoments&&!baby&&individual?.sex==='female'&&!poisoned){
    steps.push(...femaleMoments({kind,missingLimbs,toyPresent,pochettePresent},modest,afraid));
  }
  // Count held objects, not the number of authored behaviors for each object.
  const groupSizes=new Map();
  for(const step of steps){
    const key=itemMomentAttachmentKeys[step.type];
    if(key)groupSizes.set(key,(groupSizes.get(key)??0)+1);
  }
  const daytimeProbability=Math.min(.9,.5+.2*Math.max(0,groupSizes.size-1));
  // Preserve the per-item split. Scale the chance as well so a lone option is affected.
  const sex=baby?null:individual?.sex;
  let baseTotal=0,total=0;
  const candidates=steps.map(step=>{
    const key=itemMomentAttachmentKeys[step.type];
    const attachmentBonus=Math.min(1,Math.max(0,itemAttachment[key]??0)/600);
    const base=(1+attachmentBonus)/groupSizes.get(key);
    const favoriteKey=step.type==='heroPlayPrepare'?'cape':key;
    const favorite=itemAttachment.announced&&itemAttachment.favorite===favoriteKey;
    const weight=base*itemActionFactor(step.type,sex)*(favorite?1.5:1);
    baseTotal+=base;
    total+=weight;
    return {step,weight,favoriteItem:favorite?favoriteKey:null};
  });
  const chance=daytimeProbability*traitFactor(individual,'attachment',.6);
  const probability=baseTotal?Math.min(.9,chance*(total/baseTotal)):0;
  return {probability,candidates};
}
// Apply recency after exclusions, without changing the probability of an item turn.
export function recentItemWeights(candidates,history){
  if(candidates.length<2)return;
  for(const candidate of candidates){
    const type=candidate.step.type;
    if(type===history[0])candidate.weight*=.4;
    else if(type===history[1])candidate.weight*=.7;
  }
}
function itemActionFactor(type,sex){
  if(type==='toyTalkPrepare')return sex==='female'?1.5:sex==='male'?.8:1;
  if(type==='pochettePride'&&sex==='female')return 1.3;
  return 1;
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
    if(!blanketPresent&&(key==='blanket'||isSleep&&!night))continue;
    if(allowed&&!allowed.includes(key)&&!(distanceMode==='approach'&&isFingerSucking(kind,key)))continue;
    const weight=1+(key==='guard'||key==='wash'?f/15:0)+(key==='look'?h/15+f/30:0)+(key==='walk'?h/25:0)
      +(key==='crumb'||key==='stretch'?s/24:0)+(key==='blanket'?s/25+(night?2:0):0)+(isSleep?(night?5:0)+(100-f)/45:0);
    const frequency=isFingerSucking(kind,key)?fingerSuckingWeight[kind]:1;
    const candidate={index,weight:weight*individualStateWeight(key,individual)*frequency};
    candidates.push(candidate);
    if(night&&isSleep&&!sleep)sleep=candidate;
    else otherWeight+=candidate.weight;
  }
  if(sleep&&otherWeight>0){
    const chance=blanketPresent?nightBehaviorRules.sleepProbability:nightBehaviorRules.floorProbability;
    sleep.weight=otherWeight*chance/(1-chance);
  }
  return candidates;
}
