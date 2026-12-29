import { hateRules } from './emotion-config.js';
import { birthHistory } from './family.js';
import { vitalLimits } from './vital-state.js';

// The care clock includes its display offset. Animation ages use real seconds.
export const lifespanSeconds=60*60;
export const lieDownAt=2.5;
export const lyingStillAt=5.7;
export const lastBreathAt=6.5;
export const lifespanResultAt=lastBreathAt+vitalLimits.deathDisplaySeconds;
export const lifeSignDuration=4;
const lifeLines={
  normal:['フワァ……チャル、ネムイ……','ニンゲンサン……チョット、ネンネ、イイ？','ベビチャン……イッショ、ネンネ……'],
  evil:['フワァ……ナンカ、ダルッ……','ニンゲン……チャル、ネンネ、スル。ジャマ、スンナ……','ベビ……マンマ、チョット、ネンネ……'],
  buna:['ブニャァ〜……','ブニャ……ブ……？'],
  brazenBuna:['ブブッ……ブニャッ！','ブニャッ……ブブ……']
};
export function lifeSignLine(minute,buna,brazen,child){
  const lines=buna?(brazen?lifeLines.brazenBuna:lifeLines.buna):(brazen?lifeLines.evil:lifeLines.normal);
  return minute===50?'':lines[minute===55?0:child&&!buna?2:1];
}

// 01–15 in review order. Only the final breath shares a voice across both Buna temperaments.
const lastWords={
  peaceful:['オヤスミ、ニンゲンサン……アリガト、ネ……','ニンゲン……アシタモ、ソバ、イル、ギム……','ブニャ〜……ニャ……♪'],
  ordinary:['ニンゲンサン……アシタモ、アソンデ、ネ……？','アシタモ……タパスタ……タークタク……','ブ……ニャ……'],
  wary:['ネンネ、シテモ……イジワル、シナ……？','……チャル、マダ、オキテル……カラナ……','ブ……？ ブニャ……？'],
  refusal:['オネシマ……モウ、コッチ、コナイ、デ……','クンナ……クソニンゲン……モウ、クンナ……','ブッ！ ブブッ……！'],
  despair:['フッ……ヤット、オワリ……','フッ……モウ、ナンモ、イラナ……','……ブ……']
};
export function lastLifeLine(ending,buna,brazen){
  return lastWords[ending][buna?2:brazen?1:0];
}
export function lifeEnding(penalty,{fear,hate},desperate){
  if(desperate)return 'despair';
  if(penalty>=9&&(fear>=75||hate>=hateRules.strongThreshold))return 'refusal';
  const calm=fear<25&&hate<35;
  if(penalty===0)return calm?'peaceful':'ordinary';
  return penalty<=3&&calm?'ordinary':'wary';
}

// Positive magnitudes, charged once when the effect takes place. An outcome
// such as favoriteLoss or childLoss replaces the original command.
const lifeCosts={
  scold:1,shoo:1,clap:1,ignore:1,tease:1,toy:1,takePochette:1,takeSasumata:1,
  takeCape:1,shift:1,blanket:1,takeBox:1,poke:1,disciplineFeed:1,eventTrick:1,
  slap:2,ballHit:2,yanpaaFeed:2,favoriteLoss:2,
  kick:3,roughToilet:3,pluck:4,roughJiku:4,poisonFeed:4,childLoss:6
};
export function recordLifeEvent(state,event){
  if(state&&Object.hasOwn(lifeCosts,event))state.penalty+=lifeCosts[event];
}
export function recordExposure(state,damaged,immobile){
  if(!state||(!damaged&&!state.exposure))return;
  const previous=state.exposure||0;
  const cost=immobile?3:1;
  if(cost>previous){
    state.penalty+=cost-previous;
    state.exposure=cost;
  }
}

// Old saves have command totals, first occurrences and birth records, but
// no per-command outcomes. Use the minimum supported by those records.
function legacyPenalty({actionCounts,highlights,toilet,pregnancy,vitals,jiku}){
  const count=id=>Number.isSafeInteger(actionCounts[id])&&actionCounts[id]>0?actionCounts[id]:0;
  let total=0;
  for(const [id,points] of Object.entries(lifeCosts)){
    if(id==='childLoss'||id==='favoriteLoss'||id==='poisonFeed'||id==='roughJiku')continue;
    const n=id==='scold'?Math.max(0,count(id)-toilet.training):count(id);
    total+=n*points;
  }
  if(vitals.poisonDeadline!==undefined)total+=lifeCosts.poisonFeed;
  if(jiku?.lost||highlights.jikuLoss)total+=lifeCosts.roughJiku;
  if(highlights.favoriteLoss)total+=lifeCosts.favoriteLoss-1;
  if(highlights.freezing||highlights.overheated)total+=3;
  let guards=0;
  for(const c of birthHistory(pregnancy)){
    if(c.abandoned||c.stillborn||c.maternalDeath)continue;
    if(c.crushed||(c.departed&&!c.dead))total+=lifeCosts.childLoss;
    else if(c.guardDamage===3)guards++;
  }
  // The triggering hit is already counted. Its type was not archived.
  total+=guards*lifeCosts.childLoss;
  for(const id of ['kick','slap','ballHit','poke']){
    const replaced=Math.min(guards,count(id));
    total-=replaced*lifeCosts[id];
    guards-=replaced;
  }
  return total;
}
// Age is determined by the care clock, including debug jumps.
export function ageingStage(now){
  return now>=3540-1e-8?59:now>=3420-1e-8?57:now>=3300-1e-8?55:0;
}
export function readLifespan(saved,snapshot){
  const {profile,vitals,elapsed,clockOffset,outdoor}=snapshot;
  const now=elapsed+clockOffset;
  if(profile.baby||vitals.dead&&vitals.cause!=='lifespan')return null;
  const state={seen:[50,55,59].includes(saved?.seen)?saved.seen:0};
  if(Number.isSafeInteger(saved?.penalty)&&saved.penalty>=0){
    state.penalty=saved.penalty;
    if(outdoor.active&&[1,3].includes(saved.exposure)&&saved.exposure<=state.penalty)state.exposure=saved.exposure;
  }else{
    state.penalty=legacyPenalty(snapshot);
    // The legacy total already includes a collapse recorded on this visit.
    const {freezing,overheated}=snapshot.highlights;
    if(outdoor.active&&[freezing,overheated].some(entry=>entry?.time>=outdoor.enteredAt))state.exposure=3;
  }
  const stage=ageingStage(now);
  if(!vitals.dead&&stage){
    const rest=saved?.rest;
    const seconds=(value,fallback)=>Number.isFinite(value)&&value>=0&&value<=3600?value:fallback;
    state.rest={age:seconds(rest?.age,4)};
  }
  const sign=saved?.sign;
  if(!vitals.dead&&state.seen&&sign?.minute===state.seen&&state.seen===lifeMinute(lifespanSeconds-now)&&Number.isFinite(sign.age)&&sign.age>=0&&sign.age<lifeSignDuration){
    state.sign={minute:state.seen,age:sign.age,child:!!sign.child};
  }
  if(vitals.dead)state.age=Number.isFinite(saved?.age)?Math.max(0,saved.age):lifespanResultAt;
  return state;
}
export function lifeMinute(left){
  if(left<=0||left>600+1e-8)return 0;
  return left>300+1e-8?50:left>60+1e-8?55:59;
}
export function lifeSignText(minute){
  return minute===50?'うとうとと体が傾き、はっと起き直した。':
    minute===55?'床に伏せて、眠そうにつぶやいている。':'伏せたまま、静かにつぶやいている。';
}
