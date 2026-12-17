import { advanceVitals, applyColdDamage, applyBunaToiletDeath, vitalLimits, hungerTimeRemaining } from './vital-state.js';
import { advanceBunaToiletWait, applyOutdoorToiletDeposit, bunaToiletTiming, toiletUrgeLimit } from './toilet-state.js';
import { hasUsableArm, limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';

export const outdoorRates={damage:.5,hate:.4,fear:.6,satisfaction:-.5};
export const outdoorNightDamageMultiplier=1.5;
export const freezingDamage=80;
export const thawSeconds=5;
export const severeFreezingDamage=90;
export function freezingLines(kind,individual,damage){
  if(damage>=severeFreezingDamage){
    const lines=['ア……ァ……','チャル……シヌ……？','タス……タス……'];
    if(temperamentKeyFor(kind,individual)==='brazen')lines.push('……ナルタメ……ウ……マ……');
    if(kind==='red')lines.push({text:'ミャンミャ……ミャンミャ……',weight:3});
    return lines;
  }
  const lines=temperamentKeyFor(kind,individual)==='brazen'
    ?['サム……カラダ、ウゴカナ……','ナカ……イレロ……']
    :['ニンゲンサン……タスケテ……','チャル……イイコ、スル……'];
  lines.push('サム……モームリ……');
  if(kind==='white')lines.push({text:'チャリュ……エリーチョ、ナノニ……',weight:3});
  return lines;
}
export function shiverOffset(t){return Math.sin(t*32)*.65;}
export function readOutdoor(saved,elapsed=0){
  return {active:saved?.active===true,enteredAt:Number.isFinite(saved?.enteredAt)?Math.max(0,Math.min(elapsed,saved.enteredAt)):elapsed,indoorPosition:Number.isFinite(saved?.indoorPosition?.x)&&Number.isFinite(saved?.indoorPosition?.y)?{x:saved.indoorPosition.x,y:saved.indoorPosition.y}:null,coldCredit:Number.isFinite(saved?.coldCredit)?Math.max(0,Math.min(1-Number.EPSILON,saved.coldCredit)):0,
    marks:Array.isArray(saved?.marks)?saved.marks.filter(mark=>Number.isFinite(mark?.time)&&mark.time>=0).map(mark=>({time:mark.time})):[]};
}
// A chewing attempt owns one particular outdoor deposit, not an indoor slot.
export function finishOutdoorToiletMeal(outdoor,mark){
  const index=outdoor.marks.indexOf(mark);
  if(index<0)return false;
  outdoor.marks.splice(index,1);
  return true;
}
export function depositOutdoorToilet(outdoor,toilet,elapsed){
  if(toilet.urge<toiletUrgeLimit)return false;
  applyOutdoorToiletDeposit(toilet);
  outdoor.marks.push({time:elapsed});
  return true;
}
// Stop at the earliest lethal condition; retain hunger/poison/blockage causes.
export function advanceOutdoorState({outdoor,vitals,emotions,toilet,kind,seconds,elapsed,night=false}){
  if(vitals.dead||seconds<=0)return {spent:0};
  const start=elapsed-seconds;
  const damageRate=outdoorRates.damage*(night?outdoorNightDamageMultiplier:1);
  const blocked=kind==='buna'&&toilet.urge>=toiletUrgeLimit;
  const coldRemaining=Math.max(0,(vitalLimits.damage-vitals.damage-outdoor.coldCredit)/damageRate);
  const poisonRemaining=Number.isFinite(vitals.poisonDeadline)?Math.max(0,vitals.poisonDeadline-start):Infinity;
  const hungerRemaining=hungerTimeRemaining(vitals.hunger);
  const blockageRemaining=blocked?Math.max(0,bunaToiletTiming.death-toilet.bunaWait):Infinity;
  const spent=Math.min(seconds,coldRemaining,poisonRemaining,hungerRemaining,blockageRemaining);
  advanceVitals(vitals,Math.max(spent,1e-9),{elapsed:start+spent,recovering:false,sleeping:false});
  const total=outdoor.coldCredit+spent*damageRate;
  const damage=Math.floor(total+1e-9);
  outdoor.coldCredit=Math.max(0,total-damage);
  if(!vitals.dead&&blocked&&advanceBunaToiletWait(toilet,spent)){
    // A physical blockage remains lethal even when despair or poisoning overlaps it.
    applyBunaToiletDeath(vitals,start+spent);
  }
  if(damage){
    if(vitals.dead)vitals.damage=Math.min(vitalLimits.damage,vitals.damage+damage);
    else applyColdDamage(vitals,damage,start+spent);
  }
  for(const key of ['hate','fear','satisfaction'])emotions[key]=Math.max(0,Math.min(100,emotions[key]+outdoorRates[key]*spent));
  return {spent};
}

function createColdMoments(brazen,arms,legs){
  return brazen?[
    {pose:legs?'stomp':arms?'fists':'crouch',face:'worried',tone:'angry',text:legs?'寒さに震え、足を踏み鳴らして中へ入れろと抗議している。':'寒さに震え、体を揺らして中へ入れろと抗議している。'},
    {pose:arms?'fists':'crouch',face:'worried',tone:'angry',text:arms?'胸元に手を寄せ、悔し涙をこらえている。':'身を縮め、悔し涙をこらえている。'},
    {pose:'crouch',face:'scared',tone:'afraid',text:'寒さに身を縮めながら、部屋へ戻せと訴えている。'},
    {pose:arms?'reach':'crouch',face:'worried',tone:'angry',text:arms?'こちらへ手を伸ばし、中へ入れろと抗議している。':'こちらを見上げ、中へ入れろと抗議している。'}
  ]:[
    {pose:'crouch',face:'scared',tone:'afraid',text:'寒さに震え、部屋へ入れてほしいと訴えている。'},
    {pose:arms?'reach':'crouch',face:'worried',tone:'afraid',text:arms?'こちらへ手を伸ばし、部屋へ戻りたいと訴えている。':'こちらを見上げ、部屋へ戻りたいと訴えている。'},
    {pose:'sit',face:'cry',tone:'sad',text:'座り込み、涙をこぼしながら部屋へ入れてほしいと訴えている。'},
    {pose:'crouch',face:'worried',tone:'afraid',text:'身を縮め、寒さをこらえながらこちらを見ている。'}
  ];
}
const coldMomentSets=[false,true].map(brazen=>[false,true].map(arms=>[false,true].map(legs=>createColdMoments(brazen,arms,legs))));
const bunaColdPoses=['squirm','curl','crawl','rise'];
export function outdoorPresentation({kind,dead,finalPose,despairActive,stage,weakened,toiletUrgent=false,night=false,age=0,individual=null,missingLimbs=0}){
  const buna=kind==='buna';
  if(dead)return {pose:buna&&finalPose==='supine'?'supine':'collapsed',face:'despair',text:'屋外で力尽き、動かなくなった。'};
  if(stage>=3)return {pose:buna?'crawl':'collapsed',face:'hurt',text:'屋外で、毒に苦しみながら伏せて動けない。'};
  if(buna&&toiletUrgent)return {pose:'supine',face:'hurt',toiletDistress:true,text:'屋外でヤンパァを出せず、腹の張りに苦しんでいる。'};
  if(despairActive)return {pose:buna?'crawl':'collapsed',face:'despair',text:'屋外で伏せたまま、何もかも諦めている。'};
  if(stage>=1)return {pose:buna?'crawl':'stand',face:stage===1?'scared':'hurt',text:stage===1?'屋外で、体の異変に気づいて怯えている。':'屋外で、毒に苦しみながら体をよろめかせている。'};
  if(weakened)return {pose:buna?'crawl':'collapsed',face:'hurt',text:'屋外で、飢えと寒さに耐えられず伏せている。'};
  // Hold each moment for eight game seconds. Rendering never consumes simulation RNG.
  const phase=Math.floor(Math.max(0,age)/8)%4;
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const arms=hasUsableArm(kind,missingLimbs);
  const legs=(missingLimbs&(limbs.leftLeg|limbs.rightLeg))!==(limbs.leftLeg|limbs.rightLeg);
  let moment=coldMomentSets[Number(brazen)][Number(arms)][Number(legs)][phase];
  if(buna)moment={...moment,pose:bunaColdPoses[phase],text:brazen&&phase!==2?'寒さに震え、体を揺らして中へ入れろと抗議している。':'寒さに体を縮め、部屋へ入れてほしいと訴えている。'};
  return {...moment,text:(night?'夜の窓の外で':'窓の外で')+moment.text,cold:true};
}
const coldLines={
  brazen:['サムイ！ ハヨ、ナカ、イレロ！','クソニンゲン！ ソト、ムチャサム！','チャル、カイチー！ ザコノラ、チガッ！','サムイ！ ハヨ、ナカ、イレル、ギム！','チャル、ナンモ、シテナッ！ ハヨ、イレロ！','チャル、カワイイ！ ソト、ダスナ！','チャル、サムサム、イヤッ！','プリチーボディ、ヒエヒエ！ コレ、チーギャク！','カイチー、ヌークヌク、スル、ケンリ！','ヤッ！ ソト、モーイヤ！ モーヤメッ！'],
  modest:['サムイ……ナカ、イレテ……オネシマ……','ニンゲンサン……チャル、サムイ……','ナカ……モドリタイ……オネシマ……','サムイ……タス……タス……','セッ！ ナカ、イレテ……サムサム、ツラ……','チャル……フルエ、トマラナ……','ニンゲンサン……ナカ、イテ、イイ……？','サムイ……チャル、ガマン、デキナ……','ナカ、モドシテ……オネシマ……','ココ……サムイ……ミテ……']
};
const nightColdLines={brazen:'ヨル！ ソト、ムチャサム！ ハヨ、ナカ、イレロ！',modest:'ヨル……サムイ……ナカ、イレテ……オネシマ……'};
const nightColdVariants={brazen:['ソト、マックラ！ サムイ！ ハヨ、イレロ！','ヨル、サムサム！ イヤッ！ イヤァァァー！'],modest:['クラ……サム……ニンゲンサン……','ヨル……モット、サムイ……ナカ、イレテ……']};
// Callers only read these fixed pools; keep their ordering and reuse the arrays.
const nightColdPools=Object.fromEntries(Object.keys(coldLines).map(key=>[key,[nightColdLines[key],...nightColdVariants[key],...coldLines[key]]]));
const nightChangePools=Object.fromEntries(Object.keys(coldLines).map(key=>[key,[nightColdLines[key]]]));
const outdoorReturnPools={brazen:['フン！ ヤット、ナカ！','サムカッタ！ モウ、ダスナ！'],modest:['アッタカ……アリガト……','モウ、ソト……イヤ……オネシマ……']};
export function outdoorColdLines(kind,individual,{night=false,lightingChanged=false}={}){
  const key=temperamentKeyFor(kind,individual)==='brazen'?'brazen':'modest';
  if(night&&lightingChanged)return nightChangePools[key];
  return night?nightColdPools[key]:coldLines[key];
}
const chillyReturnPools={
  brazen:['マダ、サムイ！ ハヨ、アッタメロ！','ブルブル、トマラナッ！ オマノ、セイ！'],
  modest:['マダ、チョット、サムイ……','ナカ、アッタカイ……']
};
const freezingReturnPools={
  brazen:['ア……アッタカ……','チャル……モウ、ソト、イヤ……'],
  modest:['アッタカ……ヨカッタ……','ニンゲンサン……アリガト……']
};
export function outdoorReturnReaction(kind,individual,damage){
  const key=temperamentKeyFor(kind,individual)==='brazen'?'brazen':'modest';
  if(damage>=freezingDamage){
    return {lines:freezingReturnPools[key],duration:thawSeconds,tone:'sad',face:'plead',
      pose:kind==='buna'?'crawl':'collapsed',text:'部屋に戻り、伏せたまま小さく震えている。'};
  }
  if(damage>=50){
    return {lines:chillyReturnPools[key],duration:3,tone:'afraid',face:'worried',
      text:'部屋に戻っても、まだ寒さに震えている。'};
  }
  return {lines:outdoorReturnPools[key],duration:0,tone:'happy'};
}
