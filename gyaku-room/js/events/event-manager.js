import { christmasEvent } from './christmas/config.js';
import { newYearEvent } from './new-year/config.js';

// Remove a campaign's import and entry together. An empty schedule is valid.
export const eventSchedule=Object.freeze([
  christmasEvent,
  newYearEvent,
]);

// Never persist eligibility or derive it from the simulated care clock.
export function eventIsActive(event,now){
  return event.enabled&&event.startsAt<=now&&now<event.endsAt;
}

export function eventForSeason(season,now=Date.now(),initial=false){
  for(const event of eventSchedule){
    if(!eventIsActive(event,now))continue;
    // A campaign can set its season without overriding the game's default lighting.
    if(initial||event.season===season)return event;
  }
  return null;
}

// A save remembers the recipient's choice, never the calendar or a running animation.
export function readEventGift(saved){
  if(typeof saved?.worn!=='boolean'||!eventSchedule.some(e=>e.gift?.id===saved.id))return;
  return {id:saved.id,worn:saved.worn};
}

export function giftReaction(gift,state,{brazen,distressed,floorRest,trick=false}){
  const first=trick||state?.id!==gift.id;
  const change=gift.start(first,first||!state.worn);
  return {action:trick?'eventTrick':'eventGift',trick,gift,change,age:0,phase:0,count:1,lossScale:1,floorRest,
    speakOnReveal:!distressed&&!floorRest,
    face:distressed?'worried':first?'delighted':'neutral',
    revealFace:distressed?'worried':floorRest?'content':brazen?'smug':'smile'};
}

// An interrupted performance is not resumed. Keep only its cooldown and one-time flags.
export function readEventActivity(saved,elapsed){
  const event=eventSchedule.find(entry=>entry.activity&&entry.activity.id===saved?.id);
  return event?.activity.restore(saved,elapsed);
}
