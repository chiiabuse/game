import { createKickFlight, kickFlightFrame, kickTiming } from '../../kick-motion.js';
import { hasUsableArm, limbs } from '../../limb-loss.js';
import { applyGiftTrick } from '../outfit-gift.js';

// Seconds after opening. Motion, speech, sound and damage share the same contact.
export const ballContact=3.1;
// Cues carry their own reading. The same bubble can mean something else at Christmas.
const bagLines={
  coin:[
    [0,1.46,['オトシダマ……？',{number:191}],['オトシダマ！ ヨコス、ギム！',{number:100,delay:.34}],'ブニャ……？'],
    [1.5,1.54,['ワァ！ オッキイ……',{number:60}],['ムオッ！ デカデカ！',{number:59}],'ブブニャ〜！'],
    [ballContact,1.95,['アギョラァァーーッ！？',{impactDelay:.067}],['エワ゛ッ！？',{impactDelay:.067}],'ブニャァァァーーッ！！']
  ],
  empty:[
    [0,1.48,['……アレッ？',{number:156,delay:.17}],['……ハァ？',{number:56,delay:.16}],'ブブ……？'],
    [1.55,2.4,['ナンモ、ナイ……？',{number:191}],['ナカミ、ドコ！？',{number:157,delay:.24}],'ブ……ブニャ……？'],
    [5.66,2.8,['チャル……イイコ、シタヨ……？',{number:47}],['クソニンゲン！ フクロダケ、イラナッ！',{number:98}],'ブッ！？ ブニャァ……']
  ]
};
const bagPulse=t=>Math.sin(Math.PI*Math.max(0,Math.min(1,t)));
export const bagEase=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)));

function openBag({parcel:p,change},random){
  p.outcome=random()<.6?'empty':'coin';
  const coin=p.outcome==='coin';
  change.duration=change.changeAt+(coin?7.85:8.6);
  p.hitAt=change.changeAt+(coin?ballContact:0);
  if(coin){
    const {context,stop,side}=p;
    p.flight={...createKickFlight({...context,x:stop}),direction:side};
    p.burst={x:stop-side*context.width*.45,
      y:context.y-context.height*(context.pose==='collapsed'?.23:p.buna?.44:.57)};
  }else{
    // A missing arm prevents the side-walk sprite, not a one-handed grip.
    p.canShake=p.context.pose==='open'&&hasUsableArm(p.context.kind,p.missingLimbs);
  }
}

function ballReaction(f,p,t){
  const h=t-ballContact,o=f.ordinary;
  if(h<0){
    f.face=t<1.5?p.brazen?'smug':'puzzled':p.brazen?'delighted':'surprise';
    f.pose=p.buna?'rise':t<.48?(p.side>0?'watchLeft':'watchRight'):t<1.48?'fists':'open';
    o.tilt=p.side*(-.13*bagPulse(t/.55)+.054*bagPulse((t-.5)/1.07)-.084*bagPulse((t-1.55)/1.42));
    o.dip=-.06*bagPulse((t-1.53)/.55);
    return;
  }
  const age=h+kickTiming.hit,land=age-kickTiming.duration;
  if(land<0){
    f.flight={action:'kick',age,kickFlight:p.flight,originX:p.stop,originY:p.context.y,noStrike:true};
    f.position=kickFlightFrame(p.flight,age);
    f.face='hurt';
    f.pose=p.context.pose;
  }else{
    f.face=land<.47?'hurt':p.brazen?'angry':'cry';
    f.pose=p.buna?'crawl':land<.47?'crouch':p.brazen?'fists':'sit';
    o.height=1-.19*bagPulse(land/.31);
    o.width=1+.09*bagPulse(land/.31);
    o.tilt=.037*Math.sin(10*land)*Math.exp(-.52*land);
  }
}

// The front paws use each edition's own cradle layer. A missing arm stays missing.
function bagGrip(unit,held,j,lower){
  return (ctx,hands,missing)=>{
    for(const s of [-1,1]){
      if(missing&(s<0?limbs.leftArm:limbs.rightArm))continue;
      const hand=hands(s<0?limbs.rightArm:limbs.leftArm);
      if(!hand.naturalWidth)continue;
      ctx.save();
      ctx.globalAlpha*=held;
      ctx.translate(s*47*unit,(-54+lower-21*j)*unit);
      ctx.scale(unit*.78,unit*.78);
      ctx.drawImage(hand,-(s<0?75:148),-168,224,240);
      ctx.restore();
    }
  };
}

function emptyReaction(f,p,t){
  const o=f.ordinary,lean=bagPulse((t-.16)/1.3),again=bagPulse((t-1.5)/1.36);
  const down=bagEase((t-5.09)/.64);
  const held=p.canShake?bagEase((t-2.75)/.59)*(1-down):0;
  const j=held*Math.sin((t-3.59)*Math.PI*4.15)*bagPulse((t-3.59)/1.49)**.45;
  if(!p.stationary)f.x-=p.side*p.unit*(41*bagEase(t/.55)-31*bagEase((t-5.26)/.48));
  if(p.canShake){
    const turn=bagEase((t-3.18)/.48)-bagEase((t-5.08)/.43);
    // Keep the face visible above the rim on the smaller baby sprite.
    const lower=p.baby?19*held:0;
    f.bag={dx:(f.x-p.bagX)/p.unit*held+p.side*14*down,
      dy:lower-39*held-15*j-4*bagPulse((t-5.74)/.22),angle:p.side*(-Math.PI*turn-.11*j+.06*held),j};
    if(held>.01){
      o.clip='cradleMother';
      o.frame=0;
      o.guardHands=bagGrip(p.unit,held,j,lower);
    }
  }
  f.pose=p.buna?'crawl':t<2.74?(p.side>0?'watchLeft':'watchRight'):t<5.66?'fists':p.brazen?'stomp':'sit';
  f.face=t<1.55?'puzzled':t<5.6?p.brazen?'angry':'worried':p.brazen?'angry':'cry';
  o.tilt=p.side*(-.29*lean-.37*again+.028*Math.sin(17*t)*held);
  o.dip=.055*lean+.08*again-.035*j+(p.brazen?-.06*bagPulse((t-5.71)/.38):.012*Math.sin(9*(t-3.2))*down);
  if(p.brazen&&t>5.68)o.tilt=.049*Math.sin(17*t)*Math.exp(-.6*(t-5.68));
}

export function advanceTrickBag(r,state,random=Math.random){
  const p=r.parcel,t=Math.max(0,r.age-r.change.changeAt);
  if(!p.outcome)openBag(r,random);
  const frame={x:p.stop,ordinary:{tilt:0,dip:0,width:1,height:1}};
  if(p.burst)ballReaction(frame,p,t);
  else emptyReaction(frame,p,t);
  if(p.stationary&&!frame.flight){
    frame.pose=p.context.pose;
    if(!p.canShake)frame.ordinary=null;
  }
  if(!r.phase&&r.age+1e-9>=p.hitAt){
    r.phase=1;
    applyGiftTrick(p,state,p.burst?'explosion':null,0);
    if(p.burst){
      frame.impact={action:'kick',kickFlight:p.flight,pose:p.context.pose,age:kickTiming.hit+Math.max(0,r.age-p.hitAt)};
      frame.log='福袋から飛び出したお年玉が爆発し、吹っ飛ばされた。';
    }else frame.log='福袋を開けた。中は空っぽだった。';
  }
  for(const [at,duration,normal,evil,buna] of bagLines[p.outcome]){
    if(t+1e-9<at||t>=at+duration||p.lastCue===at)continue;
    p.lastCue=at;
    if(p.buna)frame.line=buna;
    else [frame.line,frame.giftVoice]=p.brazen?evil:normal;
    frame.seconds=at+duration-t;
    break;
  }
  return frame;
}
