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

function readFinalScene(saved){
  if(!Number.isFinite(saved?.x)||!Number.isFinite(saved?.y))return null;
  return {...(saved.outdoors===true?{outdoors:true}:{}),x:saved.x,y:saved.y,night:saved.night===true,crumbsEaten:saved.crumbsEaten===true,pose:saved.pose==='supine'?'supine':'collapsed'};
}
function readNumber(value){
  const number=typeof value==='number'||typeof value==='string'?Number(value):0;
  return Number.isFinite(number)?number:0;
}

// Startup, profile switching and reset share the same save hydration.
export function readProfileSnapshot(saved,originalKind){
  const vitals=readVitals(saved.vitals);
  const elapsed=Math.max(0,readNumber(saved.elapsed));
  const individual=readIndividual(saved.individual,originalKind);
  const logs=Array.isArray(saved.logs)?saved.logs.filter(entry=>typeof entry?.text==='string'&&Number.isFinite(entry.time)&&entry.time>=0):[];
  const seen=Array.isArray(saved.seen)?saved.seen.filter(key=>typeof key==='string'):[];
  const actionCounts=saved.actionCounts;
  return {
    ...resolveProfileForm(originalKind,vitals,individual),
    vitals,
    elapsed,
    logs,
    highlights:readRunHighlights(saved.highlights,logs),
    finalScene:readFinalScene(saved.finalScene),
    seen:new Set(seen),
    toyPresent:!!saved.toyPresent,
    ballX:readBallPosition(saved.ballX),
    pochettePresent:!!saved.pochettePresent,
    capePresent:saved.capePresent===true,
    sasumataPresent:['evil','normal'].includes(originalKind)&&saved.sasumataPresent===true,
    blanketPresent:saved.blanket!==false,
    bedOffset:readNumber(saved.bedOffset),
    actionCounts:actionCounts&&typeof actionCounts==='object'&&!Array.isArray(actionCounts)?actionCounts:{},
    repeatStreak:readRepeatStreak(saved.repeatStreak,elapsed),
    emotions:readEmotions(saved.emotions,originalKind),
    despair:readDespair(saved.despair),
    toilet:readToilet(saved.toilet,individual.id),
    outdoor:readOutdoor(saved.outdoor,elapsed),
    itemAttachment:readAttachment(saved.itemAttachment),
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
