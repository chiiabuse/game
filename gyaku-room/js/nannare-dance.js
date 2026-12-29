import { limbs, hasUsableArm } from './limb-loss.js';

export const nannareLines=Object.freeze(['ナンナレ！ ナンナレ！','ナンナレ、ナンナレ！','ナンナレ！ ナンナレ！ ナンナレ！']);
export const nannareDanceRules={minDelay:3,maxDelay:8,duration:10};

export function readNannareDancePlan(value){
  if(!Number.isFinite(value?.delay))return undefined;
  return {delay:Math.max(nannareDanceRules.minDelay,Math.min(nannareDanceRules.maxDelay,value.delay)),done:value.done===true};
}
// The plan belongs to one continuous despair countdown, including save/reload.
export function updateNannareDancePlan(despair,kind,missingLimbs=0,random=Math.random){
  if(despair.active||despair.severe<=0||!hasUsableArm(kind,missingLimbs)){
    delete despair.nannare;
  }else if(!despair.nannare){
    const {minDelay,maxDelay}=nannareDanceRules;
    despair.nannare={delay:minDelay+(maxDelay-minDelay)*random(),done:false};
  }
}
export function nannareDanceStep(kind,despair,missingLimbs=0){
  const plan=despair.nannare;
  if(despair.active||despair.severe<=0||!plan||plan.done||despair.severe+1e-9<plan.delay)return null;
  return makeNannareStep(kind,missingLimbs);
}
// A family loss can request the same step without the usual countdown.
export function makeNannareStep(kind,missingLimbs=0){
  if(!hasUsableArm(kind,missingLimbs))return null;
  const oneArm=!!(missingLimbs&(limbs.leftArm|limbs.rightArm));
  return {type:'nannare',pose:'nannare',face:'surprise',fixedFace:true,duration:nannareDanceRules.duration,
    text:(oneArm?'残った腕':'両腕')+'を上下にぐるぐる回し、何とかなるよう祈ってナンナレダンスをしている。',
    lines:nannareLines};
}
