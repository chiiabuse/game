import { ballChaseEnd } from './ball-play.js';
import { feedingEatSeconds } from './feeding.js';

export const isSideActivity=pose=>['sideMeal','sideSip','watchLeft','watchRight'].includes(pose);

// Only self-directed movement is eligible. A held newborn and grief have
// their own contact points, and nursing keeps its original transition.
export function parentHeading(care,target,x,y){
  if(care){
    if(care.type==='grief')return;
    if(care.arrived)return care.type==='talk'?care.watchPose:undefined;
    x=care.fromX;y=care.fromY;
    target=care;
  }else if(!target.newborn)return;
  const dx=target.x-x;
  if(Math.abs(dx)>=17&&Math.abs(dx)>=Math.abs(target.y-y)*.8)return dx<0?'walkLeft':'walkRight';
}

export function profileActivity(reaction,step,care,target,x,y,kind){
  if(reaction){
    if(kind==='buna'&&reaction.ballPlay?.chases&&reaction.ballMotion&&reaction.age<ballChaseEnd&&
      !reaction.startedInDespair&&!reaction.poisonImmobile){
      return reaction.ballMotion.turn<reaction.originX?'walkLeft':'walkRight';
    }
    if(reaction.action!=='feed'||!reaction.feeding||reaction.feeding.style==='crawl'
      ||reaction.poisonImmobile||reaction.startedInDespair||!reaction.phase)return;
    const since=reaction.age-reaction.feeding.arrival;
    if(since>=0&&since<feedingEatSeconds)return 'sideMeal';
    return;
  }
  if(step)return step.type==='drinkWater'?'sideSip':undefined;
  return parentHeading(care,target,x,y);
}

// Coordinates in the local sprite, shared by the paw and pellet.
export function mealGrip(progress,kind){
  // Pick up closer to the white baby's collar, keeping the same bite point.
  if(kind==='white')return {x:54-12*progress,y:197-51*progress};
  const end=kind==='red'?42:46;
  return {x:33+(end-33)*progress,y:197-51*progress};
}
