import { whiteBunaPair } from './white-buna.js';
import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { validRebuff, rebuffWords } from './neglect.js';
import { removalLine, parentLine, missedHugLines } from './parenting-lines.js';
import { limbs, hasUsableArm } from './limb-loss.js';

export function removalLines({child,ignored,brazen},index){
  let ids;
  if(child.dead)ids=brazen?[39,40,41,42]:[35,36,37,38];
  else if(ignored)ids=[30,31,32,33,34];
  else if(!brazen)ids=index===1?[12,13,16,17]:[14,15,18,19];
  else ids=index===1?[20,22,23,25]:[21,24,26];
  if(!child.dead&&!ignored&&isWhiteInfant(child.kind)&&brazen){
    if(index===1)ids.push(...(child.kind==='white'?[28,29]:[28]));
    else ids.push(27);
  }
  return ids.map(id=>({text:removalLine(id),weight:id>=27&&id<=29?3:1}));
}
export const careRules={
  milk:[80,100],milkRecoveryGap:30,cry:100,wail:140,starve:180,cryGap:[10,15],wailGap:[5,8],
  hunger:5,approach:1.5,prepare:1.5,reply:2,grief:4,commentGap:18,
  duration:{rock:8,nuzzle:6,talk:8,pride:7,nurse:10},
  chance:{modest:.7,white:.8,red:.5},whiteWeight:3,whiteBunaWeight:2,whiteBunaLineChance:.4,missedHugChance:.3,
  weights:{rock:[35,15],nuzzle:[25,20],talk:[30,25],pride:[10,40]},
  concern:.4,neglect:.35,
  // hate, fear, satisfaction
  loss:{
    starvation:{modest:[40,50,-70],white:[60,40,-70],red:[35,30,-50]},
    guard:{white:[80,70,-80],red:[60,60,-60]},
    // +/-100 saturates the two bounded meters regardless of their prior values.
    player:{modest:[80,100,-100],white:[100,100,-100],red:[70,100,-100]}
  }
};
export const careEligible=c=>!c.dead&&!c.abandoned&&!c.away;
export const careWait=(c,now)=>now-(c.fedAt??c.bornAt);
export const isNursing=(care,c)=>care?.type==='nurse'&&care.id===c.id&&care.arrived;
export const formulaCandidate=c=>!c.away&&!c.dead&&!c.stillborn;
export const canDrinkFormula=(family,c)=>formulaCandidate(c)&&!isNursing(family.care,c);
export function hungerLevel(wait){
  return wait+1e-8>=careRules.wail?2:wait+1e-8>=careRules.cry?1:0;
}
// Nursing children stay in the picker, but only drinkable children can prompt a feed.
export function formulaControls(family,now,blocked){
  let indoorChild=false,canOfferMilk=false,urgentMilk=false;
  for(const child of family.children){
    if(!child||!formulaCandidate(child))continue;
    indoorChild=true;
    if(blocked)break;
    if(isNursing(family.care,child))continue;
    canOfferMilk=true;
    if(hungerLevel(careWait(child,now))===2){
      urgentMilk=true;
      break;
    }
  }
  return {indoorChild,canOfferMilk,urgentMilk};
}

export function careTimer(c,now,random=Math.random){
  const [min,max]=careRules.milk;
  if(!Number.isFinite(c.milkDelay))c.milkDelay=min+random()*(max-min);
  return careWait(c,now);
}
export function dueChild(children,now,asleep=false){
  let first;
  for(const c of children){
    if(!careEligible(c))continue;
    const wait=careTimer(c,now);
    if(wait+1e-8<(asleep?careRules.cry:c.milkDelay))continue;
    if(!first||wait>careWait(first,now))first=c;
  }
  return first;
}
export function updateInfants(family,now,onDeath,reserved){
  let starved=false;
  for(const child of family.children){
    if(child.dead||child===reserved)continue;
    const wait=careTimer(child,now);
    if(isNursing(family.care,child))continue;
    if(wait+1e-8>=careRules.starve){
      child.dead=true;
      child.starved=true;
      starved=true;
      child.unnoticed=true;
      child.diedAt=now;
      onDeath?.(child);
      child.cryLevel=0;
      continue;
    }
    const level=hungerLevel(wait);
    if(level!==child.cryLevel){
      child.cryLevel=level;
      if(level)child.nextCall=now;
    }
  }
  return starved;
}
export function finishMilk(child,now){
  if(!formulaCandidate(child))return;
  if(child.guardDamage>0&&(child.healedAt===undefined||now-child.healedAt+1e-8>=careRules.milkRecoveryGap)){
    child.guardDamage--;
    child.healedAt=now;
  }
  child.fedAt=now;
  child.milkDelay=undefined;
  child.cryLevel=0;
  child.nextCall=now+12;
}
function carePick(pool,weight,random){
  let roll=random()*pool.reduce((n,item)=>n+weight(item),0);
  return pool.find(item=>(roll-=weight(item))<0)??pool.at(-1);
}
export function chooseCare(family,brazen,kind,missing,random=Math.random){
  const children=family.children.filter(careEligible);
  if(!children.length)return;
  const group=!brazen?'modest':children.some(c=>isWhiteInfant(c.kind))?'white':'red';
  if(random()>=careRules.chance[group])return;
  const child=carePick(children,c=>{
    if(!brazen||!isWhiteInfant(c.kind))return 1;
    return c.kind==='whiteBuna'&&kind!=='buna'?careRules.whiteBunaWeight:careRules.whiteWeight;
  },random);
  const arms=hasUsableArm(kind,missing);
  const types=Object.keys(careRules.weights).filter(type=>{
    if(type===family.lastCare)return false;
    if(type==='rock')return arms&&!(missing&(limbs.leftArm|limbs.rightArm));
    if(type==='pride')return arms;
    return true;
  });
  return {child,type:carePick(types,t=>careRules.weights[t][+brazen],random)};
}
const whiteBunaCare={rock:17,nuzzle:19,sleep:21,floorSleep:21,talk:23,pride:25,nurse:27,fed:29};
export function careWords(type,brazen,child,random=Math.random,motherKind,{missing=0,night=false}={}){
  const special=brazen&&motherKind!=='buna'&&child?.kind==='whiteBuna';
  const whiteChance=special&&whiteBunaCare[type]?careRules.whiteBunaLineChance:0;
  const missedHug=type==='nuzzle'&&!night&&(motherKind==='normal'||motherKind==='evil')&&
    !hasUsableArm(motherKind,missing)&&child&&careEligible(child);
  if(whiteChance||missedHug){
    // One draw keeps the white Buna share at 40% and the new share at 30%.
    const roll=random();
    if(roll<whiteChance)return whiteBunaPair(whiteBunaCare[type],random);
    if(missedHug&&roll<whiteChance+careRules.missedHugChance){
      return missedHugLines[(brazen?2:0)+(random()<.5?0:1)].text;
    }
  }
  const ranges={rock:[1,5,6,10],nuzzle:[11,15,16,20],sleep:[21,25,26,30],floorSleep:[21,24,26,30],
    talk:[31,36,37,42],pride:[43,46,47,isWhiteInfant(child?.kind)?56:55],
    nurse:[60,63,64,67],fed:[68,70,71,73],outside:[43,48,49,54],inside:[55,59,60,64]};
  const i=brazen?2:0,range=ranges[type];
  const group=['outside','inside'].includes(type)?'C':'B';
  const line=parentLine(group,range[i],range[i+1],random);
  if(special&&type==='pride'&&line.id===54)return parentLine('B',53,53,()=>0).text;
  if(type==='pride'&&brazen&&child.kind==='red'&&line.id>=53)return parentLine('B',57,59,random).text;
  return line.text;
}
export function neglectWords(children,child,random=Math.random){
  if(child.kind==='whiteBuna')return rebuffWords(child,'cry',random);
  const roll=random();
  if(roll<.5)return rebuffWords(child,'cry',()=>roll*2);
  return parentLine('C',1,children.some(c=>careEligible(c)&&c.kind==='white')?11:7,random).text;
}
const griefRanges={
  modest:[[1,4],[5,8],[9,15]],white:[[16,19],[20,24],[25,31]],red:[[32,34],[35,37],[38,43]],
  multiple:[[1,2],[3,3],[4,6]]
};
function lossGroup(c,brazen){
  return !brazen?'modest':c.abandoned?'abandoned':isWhiteInfant(c.kind)?'white':'red';
}
// Family loss tables use H/F/S, unlike the H/S/F order of command effects.
export function applyLossDelta(emotions,[hate,fear,satisfaction]){
  emotions.hate=Math.max(0,Math.min(100,emotions.hate+hate));
  emotions.fear=Math.max(0,Math.min(100,emotions.fear+fear));
  emotions.satisfaction=Math.max(0,Math.min(100,emotions.satisfaction+satisfaction));
}
export function applyChildLoss(child,emotions,brazen,cause){
  const group=lossGroup(child,brazen);
  if(group==='abandoned')return;
  applyLossDelta(emotions,careRules.loss[cause][group]);
}
export function noticeDeaths(children,emotions,brazen,returning,random=Math.random,motherKind){
  const lost=children.filter(c=>c.dead&&c.unnoticed&&!c.stillborn);
  if(!lost.length)return;
  const group=c=>lossGroup(c,brazen);
  for(const c of lost){
    applyChildLoss(c,emotions,brazen,'starvation');
    delete c.unnoticed;
  }
  const priority=['white','red','abandoned'];
  const main=lost.sort((a,b)=>priority.indexOf(group(a))-priority.indexOf(group(b)))[0];
  const multiple=!brazen&&lost.length>1;
  const key=multiple?'multiple':group(main);
  if(key==='white'&&main.kind==='whiteBuna'&&motherKind!=='buna'){
    return ['worried','surprise','cry'].map((face,i)=>({face,text:whiteBunaPair(39+i*2,random)}));
  }
  let ranges=griefRanges[key]?.slice();
  if(!ranges)ranges=[isBunaInfant(main.kind)?[53,58]:[44,children.some(c=>!c.dead&&c.kind==='white')?52:49]];
  else if(returning&&!multiple)ranges[0]=brazen?[63,66]:[59,62];
  return ranges.map(([a,b],i)=>{
    let {id,text}=parentLine(multiple?'G':'F',a,b,random);
    if(multiple&&children.some(c=>!c.dead))text=text.replaceAll('ミンナ','ベビチャンタチ');
    let face=['worried','worried','cry'][i];
    if(key==='abandoned')face=[45,49,51,54,58].includes(id)?'smile':'neutral';
    else if(!multiple){
      if([20,21,22,35].includes(id))face='surprise';
      if([26,27,28,29,31,42,65].includes(id))face='angry';
      if([16,18,19,34,60,63].includes(id))face='smile';
      if([24,30,36,40].includes(id))face='worried';
    }
    return {text,face};
  });
}

export function restoredCare(care,children,now){
  if(!care||!Number.isFinite(care.start)||care.start>now+1e-8||care.start<0)return;
  if(care.type==='rebuff')return validRebuff(care,children,now)?care:undefined;
  if(care.type==='grief'){
    if(Array.isArray(care.steps)&&care.steps.length>=1&&care.steps.length<=3&&
      care.steps.every(s=>typeof s?.text==='string'&&typeof s.face==='string'))return care;
    return;
  }
  if(Object.hasOwn(careRules.duration,care.type)&&children.some(c=>c.id===care.id&&careEligible(c))
    &&[care.fromX,care.fromY,care.x,care.y].every(Number.isFinite)){
    if(care.pickup&&(!Number.isFinite(care.pickup.x)||!Number.isFinite(care.pickup.y)))delete care.pickup;
    return care;
  }
}
