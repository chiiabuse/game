import { temperamentKeyFor } from './temperament.js';
import { hateRules } from './emotion-config.js';

export const toiletUrgeLimit=10;
export function drawInitialToiletUrge(random=Math.random){
  return Math.floor(random()*(toiletUrgeLimit+1));
}
export const bunaToiletTiming={warning:45,death:60};
export const toiletTripTiming={arrival:1.6,deposit:2.3,assistedDeposit:3.2,end:4.2};
// Timings after the character is lying on its back (in real seconds).
export const roughToiletTiming={inPlace:.25,lower:1.65,contact:1.85,release:3.05,end:4.3,flinch:.2,presses:5};
const despairMealWait=10;
export const toiletMealTiming={moveSpeed:34,chew:3.5};
// Keep slot order stable: saves store these indices.
export const toiletSpots={
  sheet:[{x:734,y:516},{x:770,y:516},{x:806,y:516},{x:720,y:547},{x:768,y:548},{x:814,y:547}],
  floor:[
    {x:242,y:570},{x:292,y:585},{x:342,y:575},{x:392,y:587},{x:442,y:585},
    {x:492,y:589},{x:542,y:585},{x:592,y:589},{x:646,y:586},{x:706,y:589}
  ]
};
const urgeByAction={feed:4,snack:2};
const missChance={modest:.40,brazen:.70};
const strongHateMissBonus=.30;
const toiletLearningLimit=2;
const toiletLearningStep=.20;
const toiletReminderDelay=30;
const toiletProtestRules={minHate:75,minUrge:5,chance:.30,cooldown:60};
const toiletDirtEffects=[
  {satisfactionLossPerSecond:0,hateDecayMultiplier:1},
  {satisfactionLossPerSecond:4/60,hateDecayMultiplier:.8},
  {satisfactionLossPerSecond:8/60,hateDecayMultiplier:.7},
  {satisfactionLossPerSecond:12/60,hateDecayMultiplier:.6}
];
const toiletCleanupOptions={
  sheet:{action:'replaceToiletSheet',label:'シートを替える',text:'ペットシートを替えた。'},
  floor:{action:'cleanToiletFloor',label:'床を掃除する',text:'床のヤンパァを掃除した。'},
  both:{action:'cleanToilet',label:'トイレを掃除する',text:'ペットシートを替え、床を掃除した。'}
};
const toiletCleanupTitles=Object.fromEntries(Object.values(toiletCleanupOptions).map(({action,label})=>[action,label]));
export const toiletCareIds=['assistToilet',...Object.keys(toiletCleanupTitles)];
export const toiletCommandTitles={
  assistToilet:'ポンヨチする',
  roughToilet:'ポンヨチ(虐)',
  yanpaaFeed:'ヤンパァを与える',
  ...toiletCleanupTitles
};

function readToiletMarks(value,spots){
  return Array.isArray(value)
    ? [...new Set(value.filter(slot=>Number.isInteger(slot)&&slot>=0&&slot<spots.length))]
    : [];
}
export function readToilet(saved,id){
  // Legacy saves without an explicit initial value retain their ID-based fallback.
  // New pickups pass a separately drawn and saved 0–10 initial value.
  const initialUrge=Number.isInteger(saved?.initialUrge)
    ?Math.max(0,Math.min(toiletUrgeLimit,saved.initialUrge))
    :2+Array.from(id).reduce((sum,char)=>sum+char.charCodeAt(0),0)%9;
  const urge=Number.isInteger(saved?.urge)
    ?Math.max(0,Math.min(toiletUrgeLimit,saved.urge))
    :initialUrge;
  return {
    urge,initialUrge,
    training:Number.isInteger(saved?.training)?Math.max(0,Math.min(toiletLearningLimit,saved.training)):0,
    bunaWait:urge===toiletUrgeLimit&&Number.isFinite(saved?.bunaWait)
      ?Math.max(0,Math.min(bunaToiletTiming.death,saved.bunaWait)):0,
    dirtySheetCueShown:saved?.dirtySheetCueShown===true,
    reminderAt:Number.isFinite(saved?.reminderAt)&&saved.reminderAt>=0?saved.reminderAt:null,
    protestReadyAt:Number.isFinite(saved?.protestReadyAt)&&saved.protestReadyAt>=0?saved.protestReadyAt:0,
    despairMealReadyAt:Number.isFinite(saved?.despairMealReadyAt)&&saved.despairMealReadyAt>=0?saved.despairMealReadyAt:null,
    marks:{
      sheet:readToiletMarks(saved?.marks?.sheet,toiletSpots.sheet),
      floor:readToiletMarks(saved?.marks?.floor,toiletSpots.floor)
    }
  };
}
export function addToiletUrge(urge,action){
  return Math.min(toiletUrgeLimit,urge+(urgeByAction[action]||0));
}
export function advanceBunaToiletWait(toilet,seconds){
  toilet.bunaWait=Math.min(bunaToiletTiming.death,toilet.bunaWait+seconds);
  return toilet.bunaWait+1e-9>=bunaToiletTiming.death;
}
export function shouldProtestToilet(toilet,kind,individual,hate,elapsed,random=Math.random){
  const {minHate,minUrge,chance}=toiletProtestRules;
  return kind!=='buna'&&temperamentKeyFor(kind,individual)==='brazen'&&hate>=minHate&&toilet.urge>=minUrge
    &&elapsed>=toilet.protestReadyAt&&random()<chance;
}
function canLearnToilet(kind,individual){
  return kind!=='buna'&&temperamentKeyFor(kind,individual)==='modest';
}
export function learnToiletFromScold(toilet,kind,individual,scene){
  if(scene!=='toiletMiss'||!canLearnToilet(kind,individual)||toilet.training>=toiletLearningLimit)return false;
  toilet.training++;
  return true;
}
function toiletMissProbability(toilet,kind,individual,hate){
  const temperament=temperamentKeyFor(kind,individual)||'modest';
  const learned=canLearnToilet(kind,individual)?toilet.training*toiletLearningStep:0;
  const bonus=hate>=hateRules.strongThreshold?strongHateMissBonus:0;
  return Math.min(1,Math.max(0,missChance[temperament]-learned)+bonus);
}
export function createToiletTrip(toilet,kind,individual,x,y,hate,{random=Math.random,protest=false,rough=false}={}){
  const assisted=kind==='buna';
  if(rough&&toilet.urge<toiletUrgeLimit)return {x,y,target:{x,y},assisted,rough,age:0};
  const temperament=temperamentKeyFor(kind,individual)||'modest';
  const spot=!assisted&&(protest||random()<toiletMissProbability(toilet,kind,individual,hate))?'floor':'sheet';
  const spots=toiletSpots[spot];
  const slots=spots.map((_,index)=>index);
  const available=slots.filter(slot=>!toilet.marks[spot].includes(slot));
  const choices=available.length?available:slots;
  const slot=choices[Math.min(choices.length-1,Math.floor(random()*choices.length))];
  return {x,y,spot,slot,target:spots[slot],assisted,protest,brazen:temperament==='brazen',rough,age:0};
}
export function toiletArrivalTime(trip){
  return trip.rough&&!trip.spot?roughToiletTiming.inPlace:toiletTripTiming.arrival;
}
export function isToiletTripApproaching(trip){return trip.age+1e-9<toiletArrivalTime(trip);}
export function toiletDepositTime(trip){
  if(trip.rough)return toiletArrivalTime(trip)+roughToiletTiming.contact;
  return trip.assisted?toiletTripTiming.assistedDeposit:toiletTripTiming.deposit;
}
// Keep the feet and the deposit slot fixed. Assisted trips use the same
// envelope during the last palm press, without changing the supine pose.
export function toiletStrainFrame(trip){
  if(!trip||trip.rough)return null;
  const since=trip.age-toiletDepositTime(trip);
  if(since<-.54||since>=.24)return null;
  const pressing=since<-1e-9;
  const p=pressing?1+since/.54:1;
  const pulse=pressing?Math.sin(8*Math.PI*p)*Math.sin(Math.PI*p)**.6:0;
  const release=Math.max(0,since)/.24;
  const depth=pressing?Math.sin(Math.min(p*2,1)*Math.PI/2)**2:
    Math.cos(release*Math.PI/2)**2-.32*Math.sin(Math.PI*release);
  const scale=trip.assisted?.6:1;
  const amount=depth*scale,shake=pulse*scale;
  return {
    face:trip.assisted?null:pressing?'blink-neutral':trip.brazen||trip.spot==='floor'?null:'relieved',
    ordinary:{tilt:.014*shake,shiftX:2.65*shake,dip:.016*amount,width:1+.035*amount,height:1-.052*amount+.009*shake}
  };
}
export function toiletPressPhase(trip){
  const {arrival,assistedDeposit}=toiletTripTiming;
  if(!trip?.assisted||trip.rough||trip.age<arrival||trip.age>=assistedDeposit)return null;
  return (trip.age-arrival)/(assistedDeposit-arrival);
}
export function roughToiletPressFrame(trip){
  if(!trip?.rough)return null;
  const {lower,contact,release,end,flinch,presses}=roughToiletTiming;
  const age=trip.age-toiletArrivalTime(trip);
  if(age<0||age>=end)return null;
  const sinceContact=age-contact;
  let depth=0;
  if(age<contact){
    depth=Math.max(0,(age-lower)/(contact-lower));
  }else if(age<release){
    // The first contact starts at full depth. End half a cycle after the last press.
    const cycles=sinceContact/(release-contact)*(presses-.5);
    depth=(1+Math.cos(cycles*2*Math.PI))/2;
  }
  return {depth,pain:sinceContact>=-1e-9,flinch:sinceContact<0?0:Math.max(0,1-sinceContact/flinch)};
}
export function advanceToiletTripMotion(trip,seconds){
  const arrival=toiletArrivalTime(trip);
  const contact=toiletDepositTime(trip);
  const end=trip.rough?arrival+roughToiletTiming.end:toiletTripTiming.end;
  const previousAge=trip.age;
  trip.age+=seconds;
  const progress=Math.min(1,trip.age/arrival);
  const contactReached=previousAge+1e-9<contact&&trip.age+1e-9>=contact;
  return {
    x:trip.x+(trip.target.x-trip.x)*progress,
    y:trip.y+(trip.target.y-trip.y)*progress,
    arrived:previousAge<arrival&&trip.age>=arrival,
    deposited:contactReached&&Boolean(trip.spot),
    pressed:contactReached&&trip.rough,
    finished:trip.age>=end
  };
}
export function hasToiletMarks({marks:{sheet,floor}}){
  return sheet.length>0||floor.length>0;
}
export function nearestToiletMark(toilet,x,y){
  let nearest=null, nearestDistance=Infinity;
  for(const [spot,slots] of Object.entries(toilet.marks))for(const slot of slots){
    const point=toiletSpots[spot][slot];
    const distance=(point.x-x)**2+(point.y-y)**2;
    if(distance<nearestDistance){
      nearest={spot,slot,point};
      nearestDistance=distance;
    }
  }
  return nearest;
}
export function scheduleDespairMeal(toilet,elapsed){
  toilet.despairMealReadyAt=elapsed+despairMealWait;
}
export function isDespairMealReady(toilet,elapsed){
  if(toilet.despairMealReadyAt===null)scheduleDespairMeal(toilet,elapsed);
  return elapsed+1e-9>=toilet.despairMealReadyAt;
}
export function finishToiletMeal(toilet,{spot,slot}){
  const marks=toilet.marks[spot];
  const index=marks.indexOf(slot);
  if(index===-1)return false;
  marks.splice(index,1);
  if(!hasToiletMarks(toilet))toilet.reminderAt=null;
  return true;
}
export function approachToiletMeal(target,x,y,seconds){
  const distance=Math.hypot(target.x-x,target.y-y);
  const step=seconds*toiletMealTiming.moveSpeed;
  if(distance<=step)return {...target,arrived:true};
  return {x:x+(target.x-x)*step/distance,y:y+(target.y-y)*step/distance,arrived:false};
}
export function toiletDirtEffect({marks:{sheet,floor}}){
  return toiletDirtEffects[Math.min(sheet.length+floor.length,toiletDirtEffects.length-1)];
}
export function applyOutdoorToiletDeposit(toilet){
  toilet.urge=0;toilet.bunaWait=0;toilet.despairMealReadyAt=null;
}
export function depositToiletMark(toilet,{spot,slot,protest},elapsed){
  if(!hasToiletMarks(toilet))toilet.reminderAt=elapsed+toiletReminderDelay;
  if(protest)toilet.protestReadyAt=elapsed+toiletProtestRules.cooldown;
  toilet.urge=0;
  toilet.bunaWait=0;
  toilet.dirtySheetCueShown=false;
  const marks=toilet.marks[spot];
  if(!marks.includes(slot))marks.push(slot);
}
export function consumeDirtySheetCue(toilet){
  if(!toilet.marks.sheet.length||toilet.dirtySheetCueShown)return false;
  toilet.dirtySheetCueShown=true;
  return true;
}
export function consumeToiletReminder(toilet,elapsed){
  const due=toilet.reminderAt!==null&&elapsed>=toilet.reminderAt;
  if(due)toilet.reminderAt=null;
  return due;
}
export function toiletCleanupFor({marks:{sheet,floor}}){
  if(!floor.length)return toiletCleanupOptions.sheet;
  return sheet.length?toiletCleanupOptions.both:toiletCleanupOptions.floor;
}
export function clearToiletMarks(toilet){
  toilet.marks.sheet.length=0;
  toilet.marks.floor.length=0;
  toilet.reminderAt=null;
}
