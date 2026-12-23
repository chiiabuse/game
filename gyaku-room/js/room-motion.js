import { travelBeat } from './daily-motion.js';
import { isCrumbActivity } from './profile-data.js';
import { protestMotion, commandMotion, ordinaryMotion, gestureMotion } from './ordinary-motion.js';

// Pick the visible action without changing the simulation's current idle state.
export function roomActivityKey(idleKey,{care,walkingStep,immobile,walkingToFood,toiletTrip,approachingToilet,busy}){
  if(care)return care.type!=='grief'&&!care.arrived?'walk':'look';
  if(walkingStep)return 'walk';
  if(immobile&&!toiletTrip)return 'look';
  if(walkingToFood)return 'walk';
  if(toiletTrip)return approachingToilet?'walk':'look';
  return busy?'look':idleKey;
}

// Only self-directed travel uses the remaining route. Other modes (including
// the timed search with a return leg) keep their own choreography.
export function roomStride({kind,key,sideWalk,walkingToFuton,trip,approachingToilet,step,available,free,mode,distance}){
  if(trip){
    if(approachingToilet&&!trip.assisted&&!trip.rough&&!trip.protest)return travelBeat(kind,distance,true);
    return;
  }
  if(step){
    if(step.type==='windowApproach'||step.type==='waterApproach')return travelBeat(kind,distance,true);
    return;
  }
  const movingToProp=key==='blanket'||isCrumbActivity(kind,key);
  const ordinaryWalk=free&&(movingToProp||key==='walk'&&kind!=='evil');
  if(sideWalk||walkingToFuton||ordinaryWalk||available&&(mode==='approach'||mode==='hide'))
    return travelBeat(kind,distance);
}

const bowAfterCommand=new Set(['poke','slap','shoo','clap','ignore','tease','toy']);
function mayBowAfter(reaction,motion){
  if(reaction.poisonImmobile||reaction.startedInDespair)return false;
  if(reaction.action==='scold')return !reaction.scoldResponse?.stomp;
  return reaction.phase>0&&!motion&&bowAfterCommand.has(reaction.action);
}

function mayBowDuring(step,mode,key){
  if(step)return step.type==='toiletMiss';
  return mode==='hide'||mode==='neutral'&&['guard','look','sniff'].includes(key);
}

function roomGesture({kind,baby,pose,key,mode,free,hidden,step}){
  if(step){
    if(step.hungryDrink)return 'hunger';
    if(step.type==='toiletSuccess'&&pose==='reach')return 'ask';
    return step.type;
  }
  if(hidden)return 'peek';
  if(mode==='approach'&&pose==='reach')return 'ask';
  if(!free)return;
  if(key==='guard'&&kind!=='white')return 'guard';
  if(key==='sniff'&&baby)return 'ask';
}

// Command, activity and speech ages have different origins. A bow may overlay a
// compatible action, but must preserve the visible position behind the box.
export function resolveRoomMotion(context){
  const {kind,pose,face,key,brazen,missing,reaction,step,mode,free,age,apologyAge}=context;
  let motion;
  if(reaction){
    motion=commandMotion(kind,reaction,pose,face,brazen,missing);
    if(!motion&&kind!=='buna'&&pose==='stomp'&&reaction.phase>0&&!reaction.scoldResponse?.stomp)
      motion=protestMotion(reaction.age);
    if(apologyAge===null||!mayBowAfter(reaction,motion))return motion;
  }else{
    // Singing uses only the painter's gentle sway, even over a moving idle pose.
    if(step?.type==='sing')return;
    if(kind!=='buna'&&mode==='protest'&&pose==='stomp'&&!step)return protestMotion(age);
    if(free)motion=ordinaryMotion(kind,key,age,brazen,context.distance,missing);
    if(!motion){
      const gesture=roomGesture(context);
      if(gesture)motion=gestureMotion(kind,gesture,pose,age,missing);
    }
    if(apologyAge===null||!mayBowDuring(step,mode,key))return motion;
  }
  const bow=gestureMotion(kind,'apology',pose,apologyAge,missing);
  if(!bow)return motion;
  if(motion?.shiftX){
    bow.shiftX=motion.shiftX;
    bow.tilt+=motion.tilt;
  }
  return bow;
}
