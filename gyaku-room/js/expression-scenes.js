import { searchScanAge } from './search-motion.js';
import { gestureAvailable, gestureExpressions } from './expression-catalog.js';
import { defaultOpeningDuration } from './impact-timing.js';
import { toiletUrgeLimit } from './toilet-state.js';
import { feedingEatSeconds } from './feeding.js';

// Read existing scene clocks. No new timers, dialogue draws or changes to the save schema.
function gestureCue(pose,age,face=gestureExpressions[pose]){
  return {pose,face,age};
}
export function quietRebuff(r,brazen,{fear,hate},reply){
  return r.action==='ignore'&&r.phase===2&&brazen&&fear<35&&hate<45&&
    reply?.tone==='sad'&&!/[！!].*[！!]/.test(reply.text);
}
function reactionCue(r,brazen,calm,fear,hate,reply){
  const {action,phase,age,memory,scoldResponse:scold,favoriteScene:favorite}=r;
  if(action==='pet'){
    if(memory?.key==='hand'&&!phase&&age<1.15)return gestureCue('recoil',age);
    if(!brazen&&r.toiletPraise&&age>=6&&fear<35)return gestureCue('shyRub',age-6);
    return;
  }
  if(scold){
    if(scold.face==='forcedSmile')return gestureCue('hideHands',age);
    if(scold.type==='sing'&&brazen)return gestureCue('clenchHands',age);
    return;
  }
  if(action==='ignore'){
    // Tilt while the opening question is still visible, before the protest.
    const from=defaultOpeningDuration-1.2;
    if(!phase&&age>=from&&fear<55&&hate<65)return gestureCue('headTilt',age-from);
    if(age>=6&&quietRebuff(r,brazen,{fear,hate},reply))return gestureCue('turnAway',age-6);
  }
  if(favorite){
    if(favorite.loss&&brazen&&fear<60&&phase>0&&age<6.5)return gestureCue('cryShout',age-defaultOpeningDuration);
    if(!favorite.loss&&favorite.item==='kumacha'&&!phase&&favorite.strength<20)return gestureCue('marvel',age);
    return;
  }
  if(!calm||memory)return;
  if(!brazen&&!phase&&!r.foodType&&!r.fed&&r.face!=='cry'&&(
    action==='feed'&&r.feeding?.style==='eager'||action==='ballPlay'&&r.ballPlay?.chases||
    ['gift','pochette','cape','sasumata'].includes(action)
  ))return {face:'delighted'};
  if(action==='snack'){
    if(!phase)return gestureCue('marvel',age);
    if(age<defaultOpeningDuration+feedingEatSeconds)return {face:'bliss'};
  }
  if(action==='toy'&&!phase)return {face:'delighted'};
}

function activityCue({step,action,age,brazen,calm}){
  switch(step.type){
    case 'sniff':return gestureCue('wipeTears',age);
    case 'toyNuzzle':return calm&&step.face==='content'?{face:'bliss'}:null;
    case 'cuddle':return action==='favoriteReunion'?{face:'tearSmile'}:null;
    case 'favoriteSearch':{
      const scanAge=searchScanAge(age,step.duration);
      if(scanAge!==null)return gestureCue('scanRoom',scanAge*2.5,brazen?'searching':'sniffle');
      break;
    }
    case 'hunger':
      if(step.pose==='crouch'||age>2)return;
      // Fold hands before reaching towards the bowl.
      // falls through
    case 'dirtySheet':
      if(!brazen)return gestureCue('askSoftly',age);
      break;
    case 'heroPlayPrepare':
    case 'babyHeroPrepare':
      if(age>=.65)return gestureCue('pumpArm',age-.65);
  }
}
function roomCue(context){
  const {care,removal,elapsed,step,kind,key,free,stateTime,urge,brazen,reaction,emotions,face}=context;
  if(removal)return removal.protest&&removal.pose==='reach'?{face:'implore'}:null;
  if(care){
    if(care.type!=='grief'||care.steps.length<3)return;
    const age=elapsed-care.start;
    if(age<1.4)return {face:'stunned'};
    if(care.index===1&&face!=='angry'&&face!=='smile')return gestureCue('shieldEyes',age,'cry');
    if(care.index===2&&face==='cry')return gestureCue('wipeTears',age);
    return;
  }
  const {fear,hate}=emotions;
  const calm=fear<35&&hate<45&&!['alert','scared','hurt','worried','cry','despair'].includes(face);
  if(reaction)return reactionCue(reaction,brazen,calm,fear,hate,context.reply);
  if(step)return activityCue({...context,calm});
  if(!free||context.speechConflict)return;
  if(urge>=toiletUrgeLimit-1&&['guard','look','sniff'].includes(key)&&context.stationary&&stateTime>=1.5&&stateTime<3.5&&fear<55)
    return gestureCue('crossLegs',stateTime);
  if(kind==='evil'&&key==='wash')return {face:'scorn'};
  if(kind==='white'&&key==='look'&&fear<55)return gestureCue('headTilt',stateTime);
  if(kind==='red'){
    if(key==='guard')return gestureCue('scanRoom',stateTime);
    if(key==='look'&&stateTime>2.5)return gestureCue('wipeTears',stateTime-2.5);
  }
}

export function roomExpression(context){
  const cue=roomCue(context);
  if(!cue?.pose)return cue;
  if(context.occupied||!gestureAvailable(cue.pose,context.kind,context.missing))return {face:cue.face};
  return cue;
}
