import { hasUsableArm } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';
import { toiletUrgeLimit } from './toilet-state.js';
import { isHungerWeakened, poisonStage } from './vital-state.js';

export const jikuCommandTitles={assistJiku:'チンヨチする',roughJiku:'チンヨチ(虐)'};
export const jikuCommandDuration=5;
export const jikuContact=.5;
export const jikuLaunch=jikuContact+.16;
export const jikuLanding=jikuContact+3;
export const jikuLandingReply=jikuLanding+.6;
const jikuBounceHeights=[1,.62,.85,.43,.24];
export function jikuBounce(age){
  const t=age-jikuLaunch;
  if(t<=0||age>=jikuLanding)return 0;
  const cycle=t*jikuBounceHeights.length/(jikuLanding-jikuLaunch);
  const phase=cycle%1;
  return 4*phase*(1-phase)*jikuBounceHeights[Math.floor(cycle)];
}

export function canStartJikuCommand(state,{kind,individual,vitals,elapsed,outdoor,despair,toilet,asleep,reaction},rough=false){
  if(!state||state.lost||individual.sex!=='male'||outdoor.active||asleep||reaction||despair.active
    ||vitals.dead||poisonStage(vitals,elapsed)===3||isHungerWeakened(vitals.hunger)
    ||(kind==='buna'&&toilet.urge>=toiletUrgeLimit))return false;
  if(rough)return true;
  return vitals.damage<80&&state.value+1e-9>=(temperamentKeyFor(kind,individual)==='brazen'?6:9);
}

export const jikuDuration=10;
const jikuRetryDelay=10;
const jikuRates={modest:[.10,.20,.40,.60],brazen:[.20,.50,.80,1]};

export function jikuActionChance(value,temperament){
  if(value<5)return 0;
  return jikuRates[temperament]?.[value<7?0:value<9?1:value<10?2:3]??0;
}

// These conditions block a start and also interrupt a running action.
// Night, sleep and hunger requests only affect the initial decision.
function jikuBlocked({kind,individual,vitals,outdoor,despair,toilet,reaction}){
  return individual.sex!=='male'||kind==='buna'
    ||vitals.dead||vitals.poisonDeadline!==undefined||outdoor.active||despair.active
    ||isHungerWeakened(vitals.hunger)||toilet.urge>=toiletUrgeLimit||!!reaction;
}

// Pass the same turn token for all checks at one idle-state boundary.
export function tryStartJiku(state,context,turn,random=Math.random){
  if(!state||state.lost||turn==null||state.lastTurn===turn||state.endsAt!=null||context.paused)return false;
  state.lastTurn=turn;
  if(!context.night||context.asleep||context.busy||context.hungerRequest
    ||context.elapsed<state.retryAt||jikuBlocked(context))return false;
  const chance=jikuActionChance(state.value,temperamentKeyFor(context.kind,context.individual));
  if(chance===0||(chance<1&&random()>=chance))return false;
  if(!hasUsableArm(context.kind,context.vitals.missingLimbs)){
    state.retryAt=context.elapsed+jikuRetryDelay;
    return 'noArms';
  }
  state.endsAt=context.elapsed+jikuDuration;
  return true;
}

export function interruptJiku(state,elapsed){
  if(state?.endsAt==null)return false;
  delete state.endsAt;
  state.retryAt=elapsed+jikuRetryDelay;
  return true;
}

export function updateJikuAction(state,context){
  if(state?.endsAt==null)return 'idle';
  if(context.paused)return 'running';
  if(jikuBlocked(context)||!hasUsableArm(context.kind,context.vitals.missingLimbs)){
    interruptJiku(state,context.elapsed);
    return 'interrupted';
  }
  if(context.elapsed+1e-9<state.endsAt)return 'running';
  delete state.endsAt;
  state.value=0;
  return 'completed';
}

// A snapshot represents a future reload. Saving must not interrupt live play.
export function saveJiku(state,elapsed){
  if(!state)return undefined;
  const {initial,value,logged}=state;
  const retry=state.endsAt!=null?jikuRetryDelay:Math.max(0,state.retryAt-elapsed);
  return {initial,value,logged,...(state.lost?{lost:true}:{}),...(retry>0?{retry}:{})};
}

export function jikuRetryAt(saved,elapsed){
  const delay=Number.isFinite(saved?.retry)?Math.min(jikuRetryDelay,Math.max(0,saved.retry)):0;
  return delay>0?elapsed+delay:0;
}
