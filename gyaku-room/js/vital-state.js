import { curlPart, supportsLimbLoss, readMissingLimbs, rollLimbLoss } from './limb-loss.js';

export const vitalLimits={damage:100,hungerSeconds:240,deathDisplaySeconds:5,deathColor:'#385257'};
const poisonDuration=150;
const initialHungerLowChance=.85;
const initialHungerHighStart=50;
const initialHungerMaxPercent=70;
const customHungerPercent=80;
export const customInitialHunger={full:0,somewhatHungry:vitalLimits.hungerSeconds/2,hungry:vitalLimits.hungerSeconds*customHungerPercent/100};
export function drawInitialHunger(random=Math.random){
  const roll=random();
  const percent=roll<initialHungerLowChance
    ? Math.floor(roll/initialHungerLowChance*initialHungerHighStart)
    : initialHungerHighStart+Math.floor((roll-initialHungerLowChance)/(1-initialHungerLowChance)
      *(initialHungerMaxPercent-initialHungerHighStart+1));
  // Round up to a whole internal hunger point so the displayed percentage matches the draw.
  return Math.ceil(percent*vitalLimits.hungerSeconds/100);
}
const physicalDamage={pluck:30,slap:15,poke:6,kick:40,ballHit:25,roughToilet:35,roughJiku:60};
const nourishment={feed:vitalLimits.hungerSeconds*.70,snack:vitalLimits.hungerSeconds*.25};
const bodyRecovery={feed:10,snack:7,treat:30};
const bodyRecoveryRates={idle:.2,sleep:1};
const deathCauses={
  childbirth:{label:'出産死',log:'出産で身体ダメージが限界に達し、力尽きた。'},
  explosion:{label:'爆死',log:'お年玉の衝撃に耐えきれず、爆死した。'},
  choking:{label:'窒息死',log:'餅を喉に詰まらせ、窒息死した。'},
  lifespan:{label:'老衰',log:'静かに息を引き取り、天寿を全うした。'},
  heatstroke:{label:'熱中症',log:'屋外の暑さで身体ダメージが限界に達し、熱中症で死亡した。'},
  cold:{label:'凍死',log:'屋外の寒さで身体ダメージが限界に達し、凍死した。'},
  hunger:{label:'餓死',log:'食事を取らない時間が続き、餓死した。'},
  poisoning:{label:'中毒死',log:'ちいコロリを食べた個体が、力尽きた。'},
  injury:{label:'身体ダメージ',log:'身体ダメージが限界に達し、死亡した。'},
  toiletEating:{label:'ヤンパァ食い死',log:'ヤンパァを食べて身体ダメージが限界に達し、死亡した。'},
  toiletBlocked:{label:'ヤンパァ詰まり死',log:'ポンヨチをしてもらえず、ヤンパァが出せないまま死亡した。'}
};
export function deathCauseInfo(cause){return deathCauses[cause]||deathCauses.injury;}
const finiteVital=(value,max)=>Number.isFinite(value)?Math.max(0,Math.min(max,value)):0;
const integerDamage=value=>Math.floor(finiteVital(value,vitalLimits.damage));
const recoveryCredit=value=>Number.isFinite(value)&&value>=0&&value<1?value:0;
export function formatBodyDamage(value){return String(integerDamage(value));}
export function readVitals(saved,pendingChildbirth=false,originalKind){
  // Old fractional saves round down so migration cannot newly kill a living individual.
  const damage=integerDamage(saved?.damage),hunger=finiteVital(saved?.hunger,vitalLimits.hungerSeconds);
  const dead=saved?.dead===true||(!pendingChildbirth&&damage>=vitalLimits.damage)||hunger>=vitalLimits.hungerSeconds;
  const missingLimbs=readMissingLimbs(saved?.missingLimbs,originalKind);
  return {
    damage,
    ...(missingLimbs?{missingLimbs}:{}),
    ...(Number.isFinite(saved?.poisonDeadline)&&saved.poisonDeadline>=poisonDuration
      ?{poisonDeadline:saved.poisonDeadline,poisonStageSeen:Math.floor(finiteVital(saved.poisonStageSeen,3))}
      :{}),
    hunger,
    initialHunger:finiteVital(saved?.initialHunger,customInitialHunger.hungry),
    recoveryProgress:damage>0?recoveryCredit(saved?.recoveryProgress):0,
    dead,
    cause:dead?restoredDeathCause(saved?.cause,damage,hunger):null,
    diedAt:dead&&Number.isFinite(saved?.diedAt)?Math.max(0,saved.diedAt):0
  };
}
function restoredDeathCause(savedCause,damage,hunger){
  if(Object.hasOwn(deathCauses,savedCause))return savedCause;
  if(damage>=vitalLimits.damage)return 'injury';
  return hunger>=vitalLimits.hungerSeconds?'hunger':'injury';
}
function markDead(vitals,cause,elapsed){
  if(vitals.dead)return false;
  vitals.damage=integerDamage(vitals.damage);
  vitals.dead=true;vitals.cause=cause;vitals.diedAt=Math.round(elapsed*1000)/1000;
  return true;
}
export function finishChoking(vitals,elapsed){
  return markDead(vitals,'choking',elapsed);
}
export function finishNaturalDeath(vitals,elapsed){
  if(!markDead(vitals,'lifespan',elapsed))return false;
  vitals.diedAt=elapsed; // Keep sub-millisecond legacy clock offsets exact.
  return true;
}
export function finishChildbirthDeath(vitals,elapsed){
  return markDead(vitals,'childbirth',elapsed);
}
export function applyBodyDamage(vitals,damage,cause,elapsed){
  if(vitals.dead)return false;
  vitals.damage=Math.min(vitalLimits.damage,vitals.damage+damage);
  return vitals.damage>=vitalLimits.damage&&markDead(vitals,cause,elapsed);
}
export function startPoisonCountdown(vitals,elapsed){
  if(!vitals.dead&&vitals.poisonDeadline===undefined)vitals.poisonDeadline=elapsed+poisonDuration;
}
export function poisonStage(vitals,elapsed){
  if(vitals.poisonDeadline===undefined)return 0;
  const remaining=vitals.poisonDeadline-elapsed;
  if(remaining<=30+1e-9)return 3;
  if(remaining<=60+1e-9)return 2;
  return remaining<=90+1e-9?1:0;
}
export function applyToiletMeal(vitals,elapsed){
  if(vitals.dead)return false;
  vitals.hunger=Math.max(0,vitals.hunger-vitalLimits.hungerSeconds*.20);
  return applyBodyDamage(vitals,15,'toiletEating',elapsed);
}
export function applyBunaToiletDeath(vitals,elapsed){
  return markDead(vitals,'toiletBlocked',elapsed);
}
export function physicalActionDamage(action,{baby=false,targetPart=0}={}){
  if(action==='pluck'&&targetPart===curlPart)return 10;
  return Math.round((physicalDamage[action]||0)*(baby?1.5:1));
}
export function applyVitalAction(vitals,action,{baby=false,elapsed=0,kind=null,random=Math.random,targetPart=0,meal=null}={}){
  if(vitals.dead)return false;
  if(Object.hasOwn(physicalDamage,action)){
    if(action==='pluck'&&targetPart===curlPart&&(kind!=='white'||(vitals.missingLimbs&curlPart)))return false;
    const damage=physicalActionDamage(action,{baby,targetPart});
    if(supportsLimbLoss(kind)){
      const missing=action==='pluck' ? (vitals.missingLimbs|targetPart) : rollLimbLoss(vitals.missingLimbs||0,action,baby,random);
      if(missing)vitals.missingLimbs=missing;
    }
    if(applyBodyDamage(vitals,damage,'injury',elapsed))return true;
  }
  if(Object.hasOwn(nourishment,action)){
    const amount=meal?.hungerPoints!=null?vitalLimits.hungerSeconds*meal.hungerPoints/100:nourishment[action];
    vitals.hunger=Math.max(0,vitals.hunger-amount);
  }
  if(Object.hasOwn(bodyRecovery,action)){
    vitals.damage=Math.max(0,vitals.damage-(meal?.recovery??bodyRecovery[action]));
    if(vitals.damage===0)vitals.recoveryProgress=0;
  }
  return false;
}
function recoverBodyDamage(vitals,seconds,resting,recovering){
  vitals.damage=integerDamage(vitals.damage);
  if(vitals.damage===0)vitals.recoveryProgress=0;
  else if(recovering){
    // Time may accumulate fractions; body damage changes only in whole points.
    const credit=recoveryCredit(vitals.recoveryProgress)+seconds*(resting?bodyRecoveryRates.sleep:bodyRecoveryRates.idle);
    const recovered=Math.floor(credit+1e-9);
    vitals.damage=Math.max(0,vitals.damage-recovered);
    vitals.recoveryProgress=vitals.damage>0?Math.max(0,credit-recovered):0;
  }
}
export function applyTemperatureDamage(vitals,damage,cause,elapsed){return applyBodyDamage(vitals,damage,cause,elapsed);}
// Preserve the 0–240 saved hunger scale; these are game-second accumulation rates.
export function hungerIncreaseRate(sleeping=false){return .8*(sleeping?.25:1);}
export function hungerTimeRemaining(hunger,sleeping=false){
  return Math.max(0,(vitalLimits.hungerSeconds-hunger)/hungerIncreaseRate(sleeping));
}
export function advanceVitals(vitals,seconds,{elapsed=0,resting=false,recovering=false,sleeping=false,hungerFactor=1}={}){
  if(vitals.dead||!Number.isFinite(seconds)||seconds<=0)return false;
  const hungerRate=hungerIncreaseRate(sleeping)*hungerFactor;
  if(vitals.poisonDeadline!==undefined&&elapsed+1e-9>=vitals.poisonDeadline){
    const start=elapsed-seconds;
    const hungerRemaining=hungerTimeRemaining(vitals.hunger,sleeping)/hungerFactor;
    const poisonRemaining=Math.max(0,vitals.poisonDeadline-start);
    const hungerFirst=hungerRemaining<poisonRemaining-1e-9;
    const spent=hungerFirst?hungerRemaining:poisonRemaining;
    vitals.hunger=Math.min(vitalLimits.hungerSeconds,vitals.hunger+spent*hungerRate);
    recoverBodyDamage(vitals,spent,resting,recovering);
    return markDead(vitals,hungerFirst?'hunger':'poisoning',start+spent);
  }
  vitals.hunger=Math.min(vitalLimits.hungerSeconds,vitals.hunger+seconds*hungerRate);
  if(vitals.hunger>=vitalLimits.hungerSeconds-1e-9){vitals.hunger=vitalLimits.hungerSeconds;return markDead(vitals,'hunger',elapsed);}
  recoverBodyDamage(vitals,seconds,resting,recovering);
  return false;
}
export const hungerWeakness={
  percent:80,mealPercent:85,cryPercent:90,interval:8,
  text:'飢えで力が入らず、床に伏せている。',
  lines:['ペーコペコ……モウ、ウゴケナ……','タパスタ……チャル、ポンポン、ペーコペコ……','ペーコペコ……チカラ、デナ……','タパスタ……チョーダイ……']
};
export function isHungerWeakened(hunger){
  return hunger>=vitalLimits.hungerSeconds*hungerWeakness.percent/100;
}
export function canEatToiletMarkFromHunger(hunger){
  return hunger>vitalLimits.hungerSeconds*hungerWeakness.mealPercent/100;
}
export function hungerWeaknessFace(hunger){
  return hunger>vitalLimits.hungerSeconds*hungerWeakness.cryPercent/100?'cry':'plead';
}
export const hungerRequestThreshold=vitalLimits.hungerSeconds*.50;
export function hungerStage(hunger){return hunger>=150?3:hunger>=hungerRequestThreshold?2:hunger>=60?1:0;}
const hungerMoments={
    2:{type:'hunger',duration:6,pose:'fists',face:'plead',text:'空腹で動きが鈍り、器へ手を伸ばしている。',lines:['チャル、ポンポン、ペーコペコ……タパスタ……','ペーコペコ……タパスタ、チョーダイ……','ポンポン、ペーコペコ……タパスタ、タベタイ……']},
    3:{type:'hunger',duration:6,pose:'crouch',face:'plead',text:'飢えで力が入らず、うずくまりながら餌を訴えている。',lines:['ポンポン……ペーコペコ……タス……！','タパスタ……ポンポン、ペーコペコ……ウゴケナ……','ペーコペコ……モウ、チカラ、ナイ……']}
};
export function hungerMoment(hunger){
  const moment=hungerMoments[hungerStage(hunger)];
  // Each reaction can change the face on its own step.
  return moment?{...moment,lines:[...moment.lines]}:null;
}
