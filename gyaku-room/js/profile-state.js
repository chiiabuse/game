import { jikuRetryAt } from './jiku-action.js';
import { readRunHighlights } from './run-highlights.js';
import { readBallPosition } from './ball-play.js';
import { readVitals } from './vital-state.js';
import { readRepeatStreak } from './action-repeat.js';
import { individualProfile, readIndividual } from './individuality.js';
import { readEventMemory } from './event-memory.js';
import { baseStates, profiles, variants, sleepDuration } from './profile-data.js';
import { readEmotions } from './emotion-core.js';
import { readDespair } from './despair-state.js';
import { readAttachment } from './item-attachment.js';
import { allBodyParts, supportsLimbLoss } from './limb-loss.js';
import { readOutdoor } from './outdoor-state.js';
import { readToilet } from './toilet-state.js';

export const journalLogLimit=20;

export function readJiku(saved,elapsed=0){
  const initial=Number.isInteger(saved?.initial)&&saved.initial>=0&&saved.initial<=10?saved.initial:0;
  if(saved?.lost===true)return {initial,value:0,logged:saved.logged===true,retryAt:0,lost:true};
  const value=Number.isFinite(saved?.value)?Math.max(0,Math.min(10,saved.value)):initial;
  return {initial,value,logged:saved?.logged===true,retryAt:jikuRetryAt(saved,elapsed)};
}

// The caller handles outdoor time separately. Only a crossing creates a log.
export function advanceJiku(state,seconds,asleep){
  if(state.lost||state.endsAt!=null||state.value>=10)return false;
  const next=state.value+seconds/(asleep?40:20);
  state.value=next>=10-1e-9?10:next;
  if(state.value<10||state.logged)return false;
  state.logged=true;
  return true;
}

function readFinalScene(saved){
  if(!Number.isFinite(saved?.x)||!Number.isFinite(saved?.y))return null;
  return {...(saved.outdoors===true?{outdoors:true}:{}),x:saved.x,y:saved.y,night:saved.night===true,crumbsEaten:saved.crumbsEaten===true,pose:saved.pose==='supine'?'supine':'collapsed'};
}
function readNumber(value){
  const number=typeof value==='number'||typeof value==='string'?Number(value):0;
  return Number.isFinite(number)?number:0;
}

// Startup, profile switching and reset share the same save hydration.
export function readProfileSnapshot(saved,originalKind,favoriteDraw){
  const vitals=readVitals(saved.vitals);
  const elapsed=Math.max(0,readNumber(saved.elapsed));
  // Preserve the whole seconds previously shown without shifting simulation deadlines.
  const previousTime=vitals.dead ? vitals.diedAt||elapsed : elapsed;
  const wholeSeconds=vitals.dead ? Math.round(previousTime) : Math.floor(previousTime);
  const clockOffset=Number.isFinite(saved.clockOffset)&&Math.abs(saved.clockOffset)<1
    ? saved.clockOffset : wholeSeconds-previousTime;
  const individual=readIndividual(saved.individual,originalKind);
  const logs=Array.isArray(saved.logs)?saved.logs.filter(entry=>typeof entry?.text==='string'&&Number.isFinite(entry.time)&&entry.time>=0):[];
  const seen=Array.isArray(saved.seen)?saved.seen.filter(key=>typeof key==='string'):[];
  const actionCounts=saved.actionCounts;
  const itemAttachment=readAttachment(saved.itemAttachment,originalKind,individual,favoriteDraw);
  if(itemAttachment.announced)itemAttachment.lossStreak=readRepeatStreak(saved.itemAttachment.lossStreak,elapsed);
  return {
    ...resolveProfileForm(originalKind,vitals,individual),
    vitals,
    elapsed,clockOffset,
    logs,
    highlights:readRunHighlights(saved.highlights,logs),
    finalScene:readFinalScene(saved.finalScene),
    seen:new Set(seen),
    toyPresent:!!saved.toyPresent,
    ballX:readBallPosition(saved.ballX),
    pochettePresent:!!saved.pochettePresent,
    capePresent:saved.capePresent===true,
    sasumataPresent:['evil','normal'].includes(originalKind)&&saved.sasumataPresent===true,
    boxPresent:saved.boxPresent!==false,
    blanketPresent:saved.blanket!==false,
    bedOffset:readNumber(saved.bedOffset),
    actionCounts:actionCounts&&typeof actionCounts==='object'&&!Array.isArray(actionCounts)?actionCounts:{},
    repeatStreak:readRepeatStreak(saved.repeatStreak,elapsed),
    emotions:readEmotions(saved.emotions,originalKind),
    despair:readDespair(saved.despair),
    jiku:individual.sex==='male'?readJiku(saved.jiku,elapsed):undefined,
    toilet:readToilet(saved.toilet,individual.id),
    outdoor:readOutdoor(saved.outdoor,elapsed),
    itemAttachment,
    eventMemory:readEventMemory(saved.eventMemory)
  };
}
export function profileFormKind(originalKind,vitals){
  return supportsLimbLoss(originalKind)&&vitals.missingLimbs===allBodyParts?'buna':originalKind;
}

export function resolveProfileForm(originalKind,vitals,individual){
  if(profileFormKind(originalKind,vitals)===originalKind){
    return {kind:originalKind,profile:individualProfile(profiles[originalKind],originalKind,individual),individual};
  }
  // A changed form keeps its original age, temperament, and individual details.
  const original=profiles[originalKind];
  const {baby}=original;
  const originalName=baby?original.name:'白鼠種の成体';
  const temperament=individual.temperament||(originalKind==='normal'?'modest':'brazen');
  const bunaIndividual={...individual,temperament};
  const base={...profiles.buna,baby,originalName,name:'ブナ（元'+originalName+'）',sub:baby?'幼体 / ブナ':'成体 / ブナ'};
  return {kind:'buna',profile:individualProfile(base,'buna',bunaIndividual),individual:bunaIndividual};
}
export function createReliefMemory(){
  return {threatened:false,calmTime:0,cooldown:0,until:0};
}

export function createBehaviorStates(kind,profile){
  const profileVariants=variants[kind];
  return baseStates.flatMap((state,index)=>{
    // Other species reuse this slot for eating or finger sucking; only cheek rubbing is retired.
    if(kind==='normal'&&state.key==='wash')return [];
    const behavior={...state};
    const variant=profileVariants?.[index];
    if(variant){
      const [text,say,observationName=state.observationName]=variant;
      Object.assign(behavior,{text,say,observationName});
    }
    if(profile.baby){
      behavior.tx=448+Math.sin(index*1.3)*(kind==='red'?35:50);
      behavior.ty=532+Math.cos(index)*5;
      behavior.duration=state.key==='sleep'?sleepDuration(true):9+index%3*3;
    }
    return [behavior];
  });
}
