import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { deathUtterance } from './death-sequence.js';
import { childSpacing, applyInfantImpact } from './family.js';
import { withinNewbornReach } from './newborn-carry.js';

// Map preparation seconds to the existing pose track used by guard-painter.js.
// Only time left after the final hold advances the attack.
const floorPreparation={reach:.4,raised:1,duration:1.5,reachPose:.24,raisedPose:.59};
const heldPreparation={reach:.15,raised:.7,duration:1.2,reachPose:.1,raisedPose:.46};
const finalPose=.6;

export function advanceGuardPreparation(scene,dt){
  const {reach,raised,duration,reachPose,raisedPose}=scene.preparation;
  const before=scene.preparationAge;
  if(before>=duration)return dt;
  const age=scene.preparationAge=Math.min(duration,before+dt);
  if(age>=duration)scene.lift=finalPose;
  else if(age<reach)scene.lift=reachPose*age/reach;
  else if(age<raised)scene.lift=reachPose+(raisedPose-reachPose)*(age-reach)/(raised-reach);
  else scene.lift=raisedPose+(finalPose-raisedPose)*(age-raised)/(duration-raised);
  return dt-(age-before);
}

export const guardDrop=.355;
const guardHits={poke:1,slap:2,ballHit:2,kick:3};
// The numbers match the dialogue review. 17/18 share the regular final call.
const guardLines=[
  null,
  'ヒッ！ ベビッ！', // 01
  'ンショッ！', // 02
  'ベビ、マモレッ！', // 03
  'ナンナレッ！', // 04
  'ザコベビッ！', // 05
  'オマ、マエッ！', // 06
  'ザコブナッ！', // 07
  'ブナ、マエッ！', // 08
  'ヂッ……', // 09
  'ピャッ！', // 10
  'ブ……？', // 11
  'ブ？', // 12
  'ヂィィー……！', // 13
  'ビャァァー！', // 14
  'ブブ……！', // 15
  'ブゥゥー！', // 16
  deathUtterance('red'),deathUtterance('buna'),
  'ベビ、オヤ、マモル、ギム！', // 19
  'アレッ？ ナンデ、チャルモ、イヂャイ！？', // 20
  'ベビ、マンマ、マモッタ！ エライッ！', // 21
  'エライ、エライ……モウ、ナクナッ！', // 22
  'ザコベビ！ チャル、マモレッ！', // 23
  'ハァ？ ナクナッ！ ウッサ！', // 24
  'ザコブナ！ ヤクタタズッ！', // 25
  'ザコブナ、ツカエナッ！ チャルモ、イヂャイッ！', // 26
  'アレ……？ ベビ……？', // 27
  'ベビ？ モウ、オワッタ……', // 28
  'ベビ、マンマ、マモッタ……エライ、ネ？', // 29
  'オマ……チャルノ、ベビ、ナニシタ……？', // 30
  'エライッテ、イッテルッ！ オッキ、シテェェッ！', // 31
  'クソニンゲン！ チャルノ、ベビ、カエセッ！', // 32
  'ア……ザコベビ、シンダ……', // 33
  'フゥ……チャル、ナンナッタ！', // 34
  'ンン？ ザコブナ、シンダ？', // 35
  'ブナ、チョット、ヤク、タッタ！', // 36
];

export function guardChance(fear,abandoned,kind){
  if(isWhiteInfant(kind))return (fear>=80?60:fear>=60?40:20)/100;
  return Math.min(100,(fear>=80?90:fear>=60?75:50)+(abandoned?50:0))/100;
}
function guardEligible(c){
  return !c.dead&&!c.away&&!c.stillborn&&(c.kind==='red'||c.kind==='buna'||isWhiteInfant(c.kind));
}
function guardVoice(child,now,random){
  const age=now-child.bornAt;
  if(isBunaInfant(child.kind)&&age<120)return 11;
  if(child.kind==='buna')return 12;
  return age<60||age<120&&random()<.5?9:10;
}
// Keep the usual drop height. Find the nearest free edge of a sibling's space
// without relocating anyone, preferring the original side when distances tie.
function guardLanding(candidates,target,x,y,side,propPenalty){
  const occupied=candidates.filter(c=>c!==target&&!c.child.away&&Math.abs(c.pos.y-y)<childSpacing);
  const slots=[x];
  for(const {pos} of occupied)slots.push(pos.x+side*childSpacing,pos.x-side*childSpacing);
  slots.sort((a,b)=>Math.abs(a-x)-Math.abs(b-x));
  const free=slots.filter(px=>px>=42&&px<=858&&occupied.every(({pos})=>Math.abs(pos.x-px)>=childSpacing-1e-8));
  // Only divert a blocked landing. Children always take precedence over props.
  if(free[0]===x)return {x,y};
  return {x:free.find(px=>!propPenalty?.(px,y))??free[0]??x,y};
}
// Resolve ownership and reach before drawing once. Never try a second child on a miss.
export function planGuard(family,action,now,fear,x,y,scale,location,random=Math.random,propPenalty){
  if(!Object.hasOwn(guardHits,action)||now<family.guardUntil||family.delivery||family.loss||
      ['nurse','rebuff','grief'].includes(family.care?.type))return;
  const candidates=family.children.map((child,i)=>({child,pos:location(child,i)}));
  const carried=candidates.find(({child,pos})=>child.cradled||child.lowerTo||pos.held);
  const target=carried??candidates.filter(({child,pos})=>guardEligible(child)&&withinNewbornReach(pos,x,y,scale,false,1.25))
    .sort((a,b)=>Number(!!b.child.abandoned)-Number(!!a.child.abandoned)||
      Math.hypot(a.pos.x-x,a.pos.y-y)-Math.hypot(b.pos.x-x,b.pos.y-y))[0];
  if(!target||!guardEligible(target.child))return;
  const {child,pos}=target;
  if(random()>=guardChance(fear,child.abandoned,child.kind))return;
  const held=!!carried;
  const first=held?3:!child.abandoned?1:isBunaInfant(child.kind)?7:5;
  const opening=random()<2/3?first+Number(random()>=.5):guardVoice(child,now,random);
  const side=x<125?1:-1;
  const floor=guardLanding(candidates,target,x+side*44*scale,Math.min(584,y+54*scale),side,propPenalty);
  return {child,held,pos,x,y,scale,floor,lift:0,
    preparation:held?heldPreparation:floorPreparation,preparationAge:0,
    mother:opening<9?guardLines[opening]:null,
    cue:opening>=9?{id:child.id,text:guardLines[opening],offsetX:side*115}:null};
}
export function guardContact(scene,family,action,now,random=Math.random){
  const {child,floor}=scene;
  if(scene.hit||!family.children.includes(child)||!guardEligible(child))return false;
  scene.hit=true;
  child.floor={...floor};
  applyInfantImpact(child,guardHits[action],now,'guard');
  const buna=isBunaInfant(child.kind),variant=Number(random()>=.5);
  const offsetX=scene.x<125?90:-90;
  if(child.dead){
    scene.cue={id:child.id,text:guardLines[buna?18:17],final:true,offsetX};
    family.guardLoss={id:child.id,variant,index:0};
  }else{
    scene.cue={id:child.id,text:guardLines[guardVoice(child,now,random)+4],offsetX};
    const first=child.abandoned?(buna?25:23):child.guardDamage===2?21:19;
    scene.reply=guardLines[first+variant];
    scene.face=child.abandoned?'angry':child.guardDamage===2?'worried':'surprise';
  }
  return true;
}
export function guardLossStep(loss,child){
  const {index,variant}=loss;
  if(child.abandoned){
    if(index>0)return;
    return {text:guardLines[(isBunaInfant(child.kind)?35:33)+variant],face:variant?'smug':'neutral',turn:!variant};
  }
  if(index>2)return;
  return {text:guardLines[27+2*index+variant],face:index===2?'cry':index===1&&variant?'angry':'worried',
    turn:index===0||index===1&&!variant};
}
export function guardCue(scene,age){
  if(!scene.hit)return scene.cue;
  if(scene.cue.final)return age<1.35?scene.cue:null;
  if(scene.child.dead)return null;
  return age>=guardDrop&&age<(scene.child.guardDamage===2?2:1.25)?scene.cue:null;
}
