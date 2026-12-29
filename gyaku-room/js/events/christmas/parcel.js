import { christmasLine } from './dialogue.js';
import { createKickFlight, kickFlightFrame, kickTiming } from '../../kick-motion.js';
import { placeParcel, applyGiftTrick } from '../outfit-gift.js';

const easeParcel=v=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,v)));
const punchHold=.1;

// Anchor the parcel to the floor, independently of the recipient and the camera.
export function prepareParcel(change,{trick,again,brazen,baby,stationary,context}){
  if(trick){
    change.changeAt=again?3.86:3.2;
    change.duration=change.changeAt+5.8;
  }
  const parcel=placeParcel(context,baby,stationary,trick?156:92);
  const {y,width,height}=context;
  const {base,gap,buna,unit}=parcel;
  return {...parcel,trick,again,brazen,
    contactX:gap-width*.35,contactY:y-base+48*unit-height*(stationary?.23:buna?.44:.56)};
}

function openTrick(r,p,random){
  p.outcome=random()<.7?'mark':'punch';
  const punch=p.outcome==='punch';
  p.hitAt=r.change.changeAt+(punch?1.74:0);
  if(punch){
    r.change.duration=p.hitAt+6.4;
    p.landAt=p.hitAt+punchHold+kickTiming.duration-kickTiming.hit;
    p.flight={...createKickFlight({...p.context,x:p.stop}),direction:p.side};
  }
}

function commitTrick(p,state){
  const punch=p.outcome==='punch';
  applyGiftTrick(p,state,punch?'injury':null,5);
  return punch?'プレゼントをのぞき込み、びっくり箱のパンチで吹っ飛ばされた。':
    'プレゼントを開けた。中に入っていたのはヤンパァだった。';
}

function parcelMotion(p,a,open){
  const {side,travel,again,trick,brazen,buna,stationary,context}=p;
  const slow=again&&trick;
  const walk=slow ? .43*easeParcel((a-.83)/.75)+.57*easeParcel((a-2.18)/1.04) :
    easeParcel((a-.58)/(open-1.18));
  const moving=travel>0&&walk>0&&walk<1&&(!slow||a<1.58||a>2.18);
  const frame={x:context.x-side*travel*walk};
  if(moving)frame.pose=side>0?'walkLeft':'walkRight';
  else if(!stationary)frame.pose=buna?'crawl':walk===1?'reach':again?'headTilt':'open';
  frame.face=a<.4?'neutral':again?(brazen?'puzzled':'worried'):brazen?'smug':'delighted';
  const z=a-open;
  const ordinary={width:1,height:1,tilt:0,dip:0};
  if(z<0){
    if(!stationary)ordinary.tilt=-side*.14*Math.sin(Math.PI*easeParcel((z+.65)/.65));
  }else if(p.outcome==='mark'){
    frame.face=z<2.35?'surprise':brazen?'angry':'cry';
    frame.pose=buna?'rise':z<2.35?'stand':brazen?'stomp':'sit';
    if(!stationary){
      ordinary.shiftX=side*27*easeParcel(z/.36);
      ordinary.dip=-.09*Math.sin(Math.PI*easeParcel(z/.41));
      if(!brazen&&z>=2.35)ordinary.tilt=.028*Math.sin(z*8);
    }
  }else if(p.outcome==='punch'){
    const hit=a-p.hitAt,land=a-p.landAt;
    frame.face=hit<0?'puzzled':land<.52?'hurt':'cry';
    if(hit<0){
      frame.pose=buna?'rise':'stand';
      if(!stationary)ordinary.tilt=-side*.34*easeParcel((z-.17)/1.11);
    }else if(land<0){
      const age=kickTiming.hit+Math.max(0,hit-punchHold);
      frame.flight={action:'kick',age,kickFlight:p.flight,originX:p.stop,originY:context.y,noStrike:true};
      frame.position=kickFlightFrame(p.flight,age);
      frame.pose=context.pose;
    }else{
      frame.pose=buna?'crawl':land<.52?'crouch':'sit';
      if(land>=.52&&!stationary)ordinary.tilt=.03*Math.sin(9*a);
    }
  }
  if(!stationary)frame.ordinary=ordinary;
  return frame;
}

// Only the simulation clock may roll or apply a result. Repainting never draws a new prize.
export function advanceParcel(r,state,random=Math.random){
  const {age:a,parcel:p,change}=r;
  const open=change.changeAt,z=a-open;
  if(p.trick&&z>=-1e-9&&!p.outcome)openTrick(r,p,random);
  const frame=parcelMotion(p,a,open);
  if(p.trick&&!r.phase&&a+1e-9>=p.hitAt){
    if(p.flight)frame.impact={action:'kick',kickFlight:p.flight,pose:p.context.pose,
      age:kickTiming.hit+Math.max(0,a-p.hitAt-punchHold)};
    frame.log=commitTrick(p,state);
    r.phase=1;
  }
  let cue,end;
  if(a>=.4&&z<-.12){
    cue=p.again?'waryParcel':'parcel';end=open-.12;
  }else if(p.outcome==='mark'){
    if(z>=.2&&z<2.07){cue='badSmell';end=open+2.07;}
    if(z>=2.42){cue=p.again?'badAgain':'badGift';end=change.duration;}
  }else if(p.outcome==='punch'){
    if(z>=.06&&a<p.hitAt-.2){cue='peekInside';end=p.hitAt-.2;}
    if(a>=p.hitAt&&a<p.hitAt+1.27){cue='springHit';end=p.hitAt+1.27;}
    if(a>=p.landAt+.54){cue='springLand';end=change.duration;}
  }
  if(cue&&cue!==p.lastCue){
    p.lastCue=cue;
    frame.line=christmasLine(cue,p.buna,p.brazen);
    if(cue==='peekInside'&&!p.buna&&!p.brazen)frame.giftVoice={number:156,context:true};
    frame.seconds=end-a;
  }
  return frame;
}
