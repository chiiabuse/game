import { hungerRequestThreshold, isHungerWeakened, vitalLimits } from './vital-state.js';
import { satisfiedSongMood } from './emotion-core.js';

export const seasonDurations={petal:4,dance:6,nut:6};
export const petalDelightAt=1.2;
export const nutFoundAt=1.3;
export const nutBiteAt=2.84;
export const nutFinishedAt=5.51;
const nutCooldown=180;
const seasonEpsilon=1e-8;

// One clock per individual. Only the last bite survives a change of location.
export function newSeasonVisit(lastBite=null){
  return {action:null,danced:false,ate:false,lastBite};
}

export function readSeasonVisit(saved,active,enteredAt,elapsed,season){
  const visit=newSeasonVisit();
  if(Number.isFinite(saved?.lastBite)&&saved.lastBite>=0&&saved.lastBite<=elapsed+seasonEpsilon)
    visit.lastBite=saved.lastBite;
  if(!active)return visit;
  if(Number.isFinite(saved?.finishedAt)&&saved.finishedAt>=enteredAt&&saved.finishedAt<=elapsed)
    visit.finishedAt=saved.finishedAt;
  visit.ate=saved?.ate===true;
  visit.danced=saved?.danced===true;
  const action=saved?.action;
  const matches=season==='spring'?(action?.mode==='petal'||action?.mode==='dance'):
    season==='autumn'&&action?.mode==='nut';
  if(matches
    &&Number.isFinite(action.start)&&action.start>=enteredAt&&action.start<=elapsed
    &&elapsed-action.start<seasonDurations[action.mode]){
    visit.action={mode:action.mode,start:action.start};
    if(action.mode==='dance')visit.danced=true;
    else if(action.variant===true)visit.action.variant=true;
    if(action.mode==='nut'&&action.babyLine===true)visit.action.babyLine=true;
    if(action.mode==='nut'&&elapsed-action.start+seasonEpsilon>=nutBiteAt){
      visit.ate=true;
      visit.lastBite=action.start+nutBiteAt;
    }
  }
  return visit;
}

// Called after higher-priority outdoor events. A blocked spring slot expires;
// autumn waits for the first eligible step. Drawing never consumes a roll or a bite.
export function advanceSeasonVisit({outdoor,season,elapsed,seconds,vitals,emotions,blocked,speed=1},random=Math.random){
  const visit=outdoor.visit;
  const age=elapsed-outdoor.enteredAt;
  if(blocked||isHungerWeakened(vitals.hunger)||!outdoor.active||vitals.dead){
    visit.action=null;
    return;
  }
  const active=visit.action;
  if(active){
    // Only the pickup between discovery and the first bite runs at reading speed.
    // Shift the saved animation origin so rendering, reload and the bite share one clock.
    if(active.mode==='nut'&&!visit.ate&&speed>1){
      const from=Math.max(nutFoundAt,elapsed-seconds-active.start);
      const span=Math.min(elapsed-active.start-from,(nutBiteAt-from)*speed);
      if(span>0)active.start+=span*(1-1/speed);
    }
    const passed=elapsed-active.start+seasonEpsilon;
    if(active.mode==='nut'&&!visit.ate&&passed>=nutBiteAt){
      visit.ate=true;
      visit.lastBite=active.start+nutBiteAt;
      vitals.hunger=Math.max(0,vitals.hunger-vitalLimits.hungerSeconds*.1);
    }
    if(passed<seasonDurations[active.mode])return;
    visit.finishedAt=Math.min(elapsed,active.start+seasonDurations[active.mode]);
    visit.action=null;
    if(active.mode==='petal'&&!visit.danced&&vitals.hunger<hungerRequestThreshold
        &&satisfiedSongMood(emotions)&&random()<.5){
      visit.danced=true;
      visit.action={mode:'dance',start:Math.min(elapsed,active.start+seasonDurations.petal)};
    }
    return;
  }
  if(age+seasonEpsilon<8)return;
  if(season==='spring'){
    const slot=Math.floor((age-8+seasonEpsilon)/30);
    const at=outdoor.enteredAt+8+slot*30;
    if(elapsed-seconds+seasonEpsilon<at&&elapsed-at<seasonDurations.petal&&(slot===0||random()<.5))
      visit.action={mode:'petal',start:Math.min(at,elapsed)};
  }else if(season==='autumn'&&!visit.ate&&vitals.hunger>=hungerRequestThreshold
      &&(visit.lastBite===null||elapsed+seasonEpsilon>=visit.lastBite+nutCooldown)){
    visit.action={mode:'nut',start:elapsed};
  }
}
