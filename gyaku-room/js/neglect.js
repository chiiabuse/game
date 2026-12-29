import { isBunaInfant } from './infant-kind.js';
import { whiteBunaPair } from './white-buna.js';
import { limbs, hasUsableArm } from './limb-loss.js';

// A child can seek contact without becoming eligible for care or resetting hunger.
export const rejectedChild=c=>c?.abandoned&&!c.dead&&!c.away&&(c.kind==='red'||isBunaInfant(c.kind));
export const rebuffDuration=3;
// Time since the start of rejection, both at delivery and on a later return.
export const tossTiming=Object.freeze({release:1.48,flight:1.07,bounce:.24,stagger:.12});
export const strikeFlight=.63;
export const rebuffContact=care=>care.action==='toss'?tossTiming.release:1.04;

// Keep the review numbers stable. Lines 1 and 2 are also used after a cry.
const rebukes={
  1:'ウルサイッ！ ザコベビ！',
  2:'ザコブナ、ウッサ！ ダマレ！',
  3:'ザコベビ！ ナクナッ！',
  4:'ザコブナ！ ナクナッ！',
  5:'ハァ？ マタ！？ ウルサイッ！',
  6:'ザコベビ！ コッチ、クンナッ！',
  7:'ザコブナ！ コッチ、クンナッ！',
  8:'ハァ？ チャル、オマノ、マンマ、チガッ！',
  9:'オマ、ジャマ！ コッチ、クンナッ！',
  10:'オマ、ツイテクンナ！',
  11:'キッ！ ザコベビ、トーバツ！',
  12:'キッ！ ザコブナ、トーバツ！',
  13:'ハァ？ オマ、ナンナン！？'
};
const rebukeIds={
  cry:{red:[1,3,5],buna:[2,4,5]},
  toss:{red:[6,8,9],buna:[7,8,10]},
  strike:{red:[1,11,13],buna:[2,12,13]}
};
export function rebuffWords(child,action,random=Math.random){
  if(child.kind==='whiteBuna'&&random()<.5)return whiteBunaPair(37,random);
  const ids=rebukeIds[action][isBunaInfant(child.kind)?'buna':'red'];
  return rebukes[ids[Math.floor(random()*ids.length)]];
}

// Pick one sibling at a time. Pauses are measured in active tracking time,
// so neither a long interruption nor a reload can cause a catch-up jump.
export function followMother(family,now,dt,x,y,kind,scale,missing,home,drinking){
  const ready=c=>Math.max(c.bornAt+60,c.retryAt??0);
  let child;
  for(const c of family.children){
    if(c===drinking||!rejectedChild(c)||now<ready(c))continue;
    if(c.trail){child=c;break;}
    if(!child||ready(c)<ready(child))child=c;
  }
  if(!child)return;
  const floor=child.floor??={...home(child)};
  const trail=child.trail??={age:0,side:floor.x>x?1:-1};
  trail.age+=dt;
  const armed=hasUsableArm(kind,missing);
  // The limb bits are in screen coordinates. Approach the remaining paw.
  if(armed&&missing&(limbs.leftArm|limbs.rightArm))trail.side=missing&limbs.leftArm?1:-1;
  else if(x<150||x>750)trail.side=x<150?1:-1;
  const dx=Math.min(857,Math.max(43,x+trail.side*(armed?62:89)*scale))-floor.x;
  const dy=Math.min(584,y+32)-floor.y;
  const distance=Math.hypot(dx,dy);
  const stride=trail.age%2.4;
  if(stride>.65&&distance>2){
    trail.steppedAt=now;
    const p=Math.min(1,dt*(isBunaInfant(child.kind)?74:92)/distance);
    floor.x+=dx*p;
    floor.y+=dy*p;
  }
  if(distance>=18){delete trail.nearSince;return;}
  if(!Number.isFinite(trail.nearSince)||trail.nearSince>trail.age)trail.nearSince=trail.age;
  if(trail.age-trail.nearSince+1e-8>=4)return child;
}

export function planRebuff(child,now,x,y,kind,scale,missing,home,random=Math.random){
  const armed=hasUsableArm(kind,missing);
  const side=child.trail.side;
  const action=child.lastRebuff?(child.lastRebuff==='toss'?'strike':'toss'):(random()<.5?'toss':'strike');
  const from=child.floor;
  const target=action==='toss'?home:{
    x:Math.max(42,Math.min(858,from.x+side*92)),y:Math.min(590,from.y+31)
  };
  child.lastRebuff=action;
  child.retryAt=now+rebuffDuration+27;
  delete child.trail;
  return {type:'rebuff',action,start:now,id:child.id,arrived:true,hit:false,
    armed,side,unit:scale,x:from.x,y:from.y,tx:target.x,ty:target.y,motherX:x,motherY:y};
}

// Finish the motion that caused a death, never start another one for that child.
export function rebuffTarget(care,child){
  return rejectedChild(child)||(care.hit&&child?.maternalDeath&&!child.away&&child.diedAt>=care.start);
}
export function validRebuff(care,children,now){
  return now-care.start<=rebuffDuration&&care.arrived===true&&children.some(c=>c.id===care.id&&rebuffTarget(care,c))
    &&['strike','toss'].includes(care.action)&&typeof care.hit==='boolean'&&typeof care.armed==='boolean'
    &&[care.x,care.tx,care.motherX].every(v=>Number.isFinite(v)&&v>=0&&v<=900)
    &&[care.y,care.ty,care.motherY].every(v=>Number.isFinite(v)&&v>=0&&v<=620)
    &&typeof care.text==='string'&&typeof care.voice==='string'&&[-1,1].includes(care.side)
    &&Number.isFinite(care.unit)&&care.unit>0&&care.unit<=3;
}
