import { defaultOpeningDuration } from './impact-timing.js';
import { traitValue } from './individuality.js';

export const feedingEatSeconds=3.8;

// Capture the mood before offering food changes the emotional values.
export function createFeedingApproach({fear,remembered,low,individual}){
  const timidity=traitValue(individual,'timidity');
  const appetite=traitValue(individual,'appetite');
  const style=low?'crawl':remembered||fear+timidity*20>=45?'cautious':'eager';
  const travel=(style==='crawl'?3.2:style==='cautious'?2:1.4)*(1.1-appetite*.2);
  const pause=style==='cautious'?.8+timidity*.5:0;
  return {style,travel,pause,arrival:travel+pause};
}

export function feedingFrame(reaction){
  if(reaction?.action!=='feed')return null;
  if(reaction.poisonImmobile)return {food:1,poisoned:reaction.poisonedFeed};
  const {travel,pause,arrival,style}=reaction.feeding;
  const age=reaction.age;
  const pauseAt=travel*.45;
  const waiting=pause>0&&age>=pauseAt&&age<pauseAt+pause;
  const movingAge=Math.max(0,age-(age>pauseAt?Math.min(age-pauseAt,pause):0));
  return {
    style,waiting,poisoned:reaction.poisonedFeed===true,approaching:age+1e-9<arrival,
    progress:age+1e-9>=arrival?1:Math.min(1,movingAge/travel),
    food:Math.max(0,1-Math.max(0,age-arrival)/feedingEatSeconds)
  };
}

// Snack recovery rules are unchanged; this frame controls only the eating display.
export function snackFrame(reaction){
  if(reaction?.action!=='snack')return null;
  const eaten=reaction.poisonImmobile?0:Math.max(0,reaction.age-defaultOpeningDuration)/feedingEatSeconds;
  const bites=5,finishedBites=Math.min(bites,Math.floor(eaten*bites+1e-9));
  return {food:1-finishedBites/bites,eating:!reaction.poisonImmobile&&eaten>0&&eaten<1,offering:reaction.age<defaultOpeningDuration||reaction.poisonImmobile===true};
}
