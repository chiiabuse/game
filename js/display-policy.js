import { attackTiming, clapTiming, defaultOpeningDuration, impactExpression } from './impact-timing.js';
import { idleFaces } from './dialogue-policy.js';
import { emotionFace } from './emotion-core.js';
import { distanceBehavior } from './distance-behavior.js';
import { hateRules } from './emotion-config.js';
import { isThreatening } from './threat-pose.js';

import { isFingerSucking } from './profile-data.js';

const idlePoses={guard:'fists',crumb:'sit',wash:'fists',look:'open',blanket:'sit',stretch:'reach'};
export const automaticPoseFaces={threat:'worried',nannare:'surprise'};

// Explicit precedence used by automatic state descriptions; no DOM or mutable state.
export function resolveIdleFace(k,key,emotions,canRelieve=false){
  if(key==='sleep')return 'sleep';
  if(k==='evil'&&key==='wash')return 'scorn';
  return emotionFace(emotions, idleFaces[k==='buna'?'normal':k]?.[key]||'neutral',canRelieve);
}

export function resolveDisplayedFace({kind:k,key,emotions,reaction,despairActive,hungerFace,speechIsRedCry,t,speechUntil,speechFace,speechHeld,attention,afterglow,distanceMode,canRelieve,dead=false}){
  if(dead)return 'despair';
  if(reaction?.action==='clap'&&!reaction.poisonImmobile&&!despairActive&&!hungerFace
    &&reaction.age>=clapTiming.contact&&reaction.age<defaultOpeningDuration)return 'surprise';
  if(speechIsRedCry&&t<speechUntil)return 'cry';
  const impactFace=reaction&&impactExpression(reaction.action,reaction.age);
  if(hungerFace)return impactFace||hungerFace;
  if(reaction)return impactFace||(speechHeld?speechFace:reaction.face);
  if(despairActive)return 'despair';
  if(t<speechUntil&&speechFace)return speechFace;
  if(attention>3)return 'surprise';
  if(attention>0)return k==='evil'?'angry':'plead';
  if(afterglow)return afterglow.step.face;
  if(distanceMode==='protest')return 'worried';
  if(distanceMode==='hide')return emotionFace(emotions,'alert');
  if(distanceMode==='approach')return emotionFace(emotions,'smile');
  return resolveIdleFace(k,key,emotions,canRelieve);
}

export function resolvePose({kind:k,key,emotions,reaction,lastReply,despairActive,hungerWeakened,afterglow,distanceMode,baby,individual,missingLimbs=0,dead=false}){
  if(dead)return 'collapsed';
  if(despairActive||hungerWeakened)return 'collapsed';
  if(afterglow&&!reaction)return afterglow.step.pose;
  if(!reaction&&isThreatening(k,individual,emotions,distanceMode,missingLimbs))return 'threat';
  if(!reaction&&distanceMode!=='neutral'&&!(distanceMode==='approach'&&isFingerSucking(k,key)))return distanceBehavior(emotions,baby,individual).pose||'stand';
  const strongHate=emotions.hate>=hateRules.strongThreshold;
  if(reaction){
    const a=reaction.action,
    phase=reaction.phase;
    if(reaction.gift)return k==='buna'?'crawl':reaction.face==='worried'?'fists':phase?'open':'stand';
    if(reaction.scoldResponse){
      const {pose,stomp}=reaction.scoldResponse;
      return stomp&&reaction.age>=.2&&reaction.age<.42?'stomp':pose;
    }
    if(reaction.bracesForClap)return 'crouch';
    if(a==='ballPlay')return reaction.ballPlay?.pose||'sit';
    if(a==='pluck'){
      const {grip,contact}=attackTiming.pluck;
      if(reaction.age<grip)return 'stand';
      return reaction.age>=contact&&reaction.age<contact+.48?'open':'crouch';
    }
    if(a==='kick'&&reaction.pendingHit)return k==='buna'?'rise':'stand';
    if(a==='ballHit')return reaction.age<attackTiming.ballHit.contact?'fists':reaction.age<attackTiming.ballHit.motionEnd?'open':'crouch';
    if(phase===0&&reaction.memory)return reaction.memory.pose;
    if(a==='kick')return reaction.age<attackTiming.kick.motionEnd?'open':'crouch';
    if(a==='sasumata')return 'stand';
    if(a==='cape'||a==='takeCape')return k==='buna'?'open':phase===0?'reach':'fists';
    if(a==='pochette')return k==='buna'||phase===0?'reach':baby?'sit':'fists';
    if(a==='feed'||a==='snack')return phase===0?'reach':'sit';
    if(a==='gift')return phase===0?'reach':'fists';
    if(a==='pet'||a==='washBody')return emotions.fear<48?'sit':'fists';
    if(a==='treat')return phase===0&&['alert','scared'].includes(reaction.face)?'crouch':'sit';
    if(phase>0&&reaction.face==='hurt')return 'crouch';
    if(phase>0&&lastReply?.reason==='temperamentFear')return lastReply.tone==='angry'?'fists':'crouch';
    if(phase>0&&(reaction.face==='angry'||strongHate))return 'stomp';
    if(emotions.fear>=78&&phase>0)return 'prone';
    if(phase>0&&['cry', 'scared', 'worried', 'alert'].includes(reaction.face))return 'crouch';
    if(a==='slap'||a==='poke')return phase===0?'open':'crouch';
    if(a==='scold')return phase===0?'fists':k==='evil'?'stomp':'crouch';
    if(a==='shoo')return phase===0?'open':'crouch';
    if(a==='clap')return phase===0?'open':'fists';
    if(a==='shift')return phase===0?'sit':'reach';
    if(a==='ignore')return phase===0?'reach':k==='evil'?'stomp':'fists';
    if(a==='toy'||a==='tease')return phase===0?'reach':k==='evil'?'stomp':'crouch';
    if(a==='takePochette')return phase===0?'reach':'fists';
    if(a==='blanket')return phase===0?'open':'fists';
    if(a==='restore')return phase===0?'reach':'sit';
  }
  if(isFingerSucking(k,key))return 'suckle';
  if(k==='evil'&&key==='wash')return 'reach';
  if(key==='look'&&strongHate)return 'stomp';
  if(key!=='sleep'&&emotions.fear>=75&&!strongHate)return 'crouch';
  if(k==='evil'&&(key==='walk'||key==='look'))return 'stomp';
  return idlePoses[key]||'stand';
}
