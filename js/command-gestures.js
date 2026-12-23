// Draw-only reaction timelines. Coordinates for limbs use the existing 206-wide
// drawing; world positions, ownership, input and reaction clocks stay in app.js.
import { ramp } from './daily-motion.js';
import { limbs, hasUsableArm } from './limb-loss.js';
import { ballFloorY, ballRadius, ballMotionFrame, ballTurnAt, ballChaseEnd } from './ball-play.js';
import { clapTiming, commandInputDelays, defaultOpeningDuration } from './impact-timing.js';
import { futonCenter } from './futon-sleep-art.js';
import { sasumataHand } from './sasumata.js';
import { visibleSceneBounds } from './scene-viewport.js';

const raisedL=[39,148,26,129],raisedR=[167,148,180,129];
const restingL=[51,160,67,174],restingR=[155,160,139,174];
const blendPaw=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const reflectPaw=([x,y,tx,ty])=>[206-x,y,206-tx,ty];
const beat=(age,a,b,c,d)=>ramp(a,b,age)*(1-ramp(c,d,age));
const neutralFrame=()=>({tilt:0,height:1,width:1,dip:0});

// Only the gesture is reflected. The body, face, ribbon and physical sides
// of missing limbs keep their original orientation.
function paws(base,l,r,mirror=false,legs,head=0){
  if(mirror){
    [l,r]=[reflectPaw(r),reflectPaw(l)];
    if(legs)legs=[reflectPaw(legs[1]),reflectPaw(legs[0])];
  }
  return {base,l,r,legs,head};
}
function footBeat(w){
  const offset=7*w;
  return [[69,195,66-offset,210-13*Math.max(w,0)],[139,195,142-offset,210-13*Math.max(-w,0)]];
}
function chaseBall(f,{reaction:r,kind,baby,missing,pose,x,y,width,height}){
  const {age:a,originX,originY,ballMotion:m}=r;
  if(!m||a>=ballChaseEnd)return;
  const sign=Math.sign(m.turn-originX)||1;
  const run=beat(a,.14,.35,.76,1.07),reach=beat(a,.68,ballTurnAt,1.14,1.78);
  const fold=beat(a,.48,.94,1.36,1.98),recover=beat(a,1.35,1.65,1.67,2.14);
  const w=Math.sin((a-.18)*Math.PI*5.3)*run;
  const nearArm=sign>0?limbs.rightArm:limbs.leftArm;
  const nose=kind==='buna'||!hasUsableArm(kind,missing);
  const across=!nose&&!!(missing&nearArm);
  // The ball reverses on a fixed track. Close the last gap with a step,
  // accounting for the shorter reach of a baby and the low head of a Buna.
  const profile=kind==='buna'&&(pose==='walkLeft'||pose==='walkRight');
  // Start the side crawl on the command clock, with the nose extended at contact.
  if(profile)f.profilePhase=a/ballTurnAt;
  const offset=profile?.46:nose?(kind==='buna'?.35:.44):across?.075:baby?.28:.31;
  const contactX=m.turn-sign*(ballRadius*(profile?.94:.68)+width*offset);
  const contactY=ballFloorY-2*ballRadius+height*(profile?.222:kind==='buna'?.19:nose?.42:across?(baby?.216:.16):baby?.166:.108);
  const endX=originX+(m.turn-originX)*.75;
  const endY=ballFloorY-2*ballRadius-16;
  const dx=sign*width*.025;
  f.shiftX=originX+(contactX-originX)*ramp(.11,1.1,a)-dx*ramp(1.12,1.36,a)
    +(endX-contactX+dx)*ramp(1.39,ballChaseEnd,a)-x;
  f.shiftY=originY+(contactY-originY)*ramp(.22,ballTurnAt,a)
    +(endY-contactY)*ramp(1.21,ballChaseEnd,a)-3*Math.abs(w)-y;
  f.tilt=sign*(.043*w+.134*reach-.047*recover);
  f.height=1-.088*reach-.025*run+.033*recover;
  f.width=1+.034*reach;
  let l=blendPaw(blendPaw(raisedL,[50,150,45,170+8*w],ramp(.06,.34,a)),[61,159,80,152],fold);
  let right=blendPaw(blendPaw(raisedR,[156,150,162,169-7*w],ramp(.06,.36,a)),[153,173,169,193],reach);
  right=blendPaw(right,[158,151,139,163],beat(a,1.12,1.58,1.59,1.93));
  if(across)l=blendPaw(l,[94,174,118,194],reach);
  f.paws=paws('stand',blendPaw(l,raisedL,ramp(1.6,2.2,a)),blendPaw(right,raisedR,ramp(1.82,2.2,a)),sign<0,footBeat(w));
  return f;
}
function playBall(f,context){
  const {reaction:r,x,width}=context;
  if(!r.ballMotion||!r.ballPlay)return;
  if(r.ballPlay.chases)return chaseBall(f,context);
  const a=r.age;
  if(a>=2.4)return;
  if(r.ballPlay.pose==='sit'){
    const dx=ballMotionFrame(r.ballMotion,r.action,a).x-x;
    const scan=Math.max(-1,Math.min(1,dx/(width*.42)))*.13*beat(a,0,.16,1.62,2.36);
    f.tilt=scan;
    f.paws=paws('sit',[54,167,67+scan*26,184],[152,167,139+scan*26,184],false,null,4+4*beat(a,.3,.85,1.4,2.1));
    f.height-=.038*beat(a,.06,.54,1.25,2.28);
  }else{
    const brace=beat(a,0,.26,1.2,2.25),tuck=beat(a,0,.32,1.05,2.34);
    f.height-=.109*brace;f.width+=.035*brace;
    f.tilt=.052*beat(a,.05,.25,.28,.55)-.035*beat(a,.56,.85,1.3,2.1);
    f.paws=paws('crouch',[54,184,69,195-24*tuck],[152,184,137,195-24*tuck]);
  }
  return f;
}
function hideBear(f,{reaction:r,kind,width,height,x,y,left,right,missing}){
  const a=r.age;
  if(a>=3.72||r.phase>0&&(r.favoriteScene||r.face==='angry'))return;
  const familiar=r.itemScene==='toyTaken';
  const otherSide=x-left<width*.64&&right-x>x-left||!!(missing&limbs.leftArm)&&!(missing&limbs.rightArm)&&right-x>=width*.64;
  const sign=otherSide?-1:1;
  const reach=beat(a,.12,1.54,2.2,2.61),close=beat(a,2.18,2.52,2.92,3.65);
  const lift=beat(a,.24,1.45,2.3,2.64),sink=ramp(2.88,3.57,a);
  const lean=beat(a,.12,1.58,2.3,2.78);
  f.shiftX=-sign*width*(familiar?.06:.155)*reach;
  f.shiftY=-4*lift;
  f.tilt=sign*(-(familiar?.158:.116)*lean+.044*beat(a,2.4,2.72,2.75,3.21));
  f.height+=.044*lift-.058*close-.042*sink;
  f.width+=.035*close;
  const grab=beat(a,.14,1.18,2.25,2.65);
  let l=blendPaw(blendPaw(familiar?[54,158,61,179]:raisedL,[38,154,20,163],grab),[73,155,91,169],close);
  let h=blendPaw(blendPaw(familiar?[155,158,139,172]:raisedR,[131,151,112,165],grab),[133,155,115,169],close);
  f.paws=paws(a>=2.98?'crouch':'stand',blendPaw(l,[58,169,67,186],sink),blendPaw(h,[148,169,139,186],sink),otherSide);
  if(!r.memory&&!r.favoriteScene&&a>=2.28&&a<2.78)f.commandFace='puzzled';
  if(a<defaultOpeningDuration){
    const give=ramp(0,.75,a),snatch=ramp(2.04,defaultOpeningDuration,a);
    const scale=Math.min(1.2,width/166);
    const offset=familiar?-.275-.16*give:-.40+.015*give;
    const low=kind==='buna';
    const bearX=x+sign*width*(offset-.31*snatch);
    f.toy={x:Math.max(left+23*scale,Math.min(right-23*scale,bearX)),
      y:y+height*((familiar?-.105-.24*give:-.33)-.065*lift-.31*snatch+(low?.10:0)),
      size:scale*(1-.32*snatch),angle:sign*(-.1*lift-.31*snatch)};
  }
  return f;
}
function bedStep(step){
  return paws('stand',[45,169,38+5*step,188],[161,169,170+5*step,187],false,footBeat(step));
}
function bedGesture(f,{reaction:r,kind,missing,x,y,width,height,bedOffset}){
  const a=r.age,shift=r.action==='shift',give=r.action==='restore';
  const start=futonCenter.x+r.bedFrom;
  const direction=Math.sign(start-r.originX)||1;
  const near=Math.abs(start-r.originX)<133+width*.36&&Math.abs(futonCenter.y-(y-height*.1))<55;
  const nearArm=direction>0?limbs.rightArm:limbs.leftArm;
  const farOnly=near&&hasUsableArm(kind,missing)&&!!(missing&nearArm);
  const watch=beat(a,.025,.78,1.45,2.39),slip=beat(a,.03,.67,.79,1.21);
  if(!shift){
    if(a>=1.94)return;
    const press=near?beat(a,.46,.8,.91,1.43):0;
    f.tilt=direction*(near?.1:.14)*beat(a,.04,.46,.95,1.85);
    f.height+=give?-.075*press-.035*watch:.048*slip-.135*press;
    if(near){
      // With only the far paw, lean in and draw it back against the chest.
      // Keep the root on the same side of the body, even on the white baby.
      const touch=give?press:beat(a,.03,.29,.31,.73);
      const recoil=give?beat(a,.86,1.16,1.19,1.7):beat(a,.31,.60,.83,1.43);
      let l=restingL;
      if(farOnly){
        f.shiftX=direction*width*(.063*touch-.024*recoil);
        f.tilt+=direction*(.047*touch-.071*recoil);
        l=blendPaw([54,171,67,185],[68,175,84,187],touch);
        l=blendPaw(l,[58,172,74,161],recoil);
      }
      f.paws=paws('sit',l,blendPaw([150,166,165,184],give?[159,184,172,205]:[155,159,173,139],press),direction<0);
    }
    return f;
  }
  if(a>defaultOpeningDuration){
    const remaining=futonCenter.x+bedOffset-x;
    if(Math.abs(remaining)<5)return;
    const go=ramp(2.3,2.57,a)*ramp(5,32,Math.abs(remaining));
    const step=Math.sin((x-r.originX)*Math.PI/30)*go;
    f.tilt=Math.sign(remaining)*.059*go+.024*step;
    f.height=.907+.022*Math.abs(step);
    // Foot placement depends on distance, not time. Preload adjacent strides
    // in both directions so changes in speed do not desynchronise the steps.
    const index=Math.round(step*8);
    f.paws=bedStep(index/8);
    f.nextPaws=[-1,1,-2,2,-3,3].map(d=>index+d).filter(i=>Math.abs(i)<=8).map(i=>bedStep(i/8));
    return f;
  }
  const pull=Math.sign(r.bedTo-r.bedFrom);
  f.tilt=pull*((near?.145:.128)*watch-(near?.077:.024)*beat(a,.82,1.12,1.18,1.71));
  f.height+=-(near?.08:.03)*slip+.03*beat(a,.81,1.09,1.09,1.46);
  let l=blendPaw([55,170,69,185],[61,166,83,171],slip);
  if(farOnly){
    const release=beat(a,.72,1.05,1.14,1.74);
    f.shiftX=direction*width*(.058*slip-.028*release);
    f.tilt+=direction*(.049*slip-.065*release);
    l=blendPaw([55,170,69,185],[68,175,85,187],slip);
    l=blendPaw(l,[57,171,73,159],release);
  }
  let h=[153,170,137,185];
  if(near){
    h=blendPaw([150,173,169,193],[164,179,184,195],slip);
    h=blendPaw(h,[149,165,139,146],beat(a,.74,1.1,1.19,1.81));
    h=blendPaw(h,[153,170,136,184],ramp(1.35,1.91,a));
  }
  f.paws=paws('sit',l,h,direction<0,null,near?2+6*slip:2);
  return f;
}

function handReaction(f,r){
  const a=r.age;
  switch(r.action){
    case 'slap':
    case 'kick':
    case 'poke': {
      if(!r.pendingHit)return;
      const prep=ramp(0,r.pendingHit.at,a);
      f.height-=.036*prep;
      f.tilt=(r.action==='kick'?0:Math.sign(r.displacement?.x||1))*.037*prep;
      if(r.action==='slap')f.paws=paws('stand',blendPaw(restingL,[50,151,65,136],prep),restingR,r.displacement?.x<0);
      return f;
    }
    case 'clap':{
      const t=a-clapTiming.contact-clapTiming.startle;
      if(t<0||t>1.07||r.bracesForClap)return;
      const land=beat(t,0,.12,.16,.43);
      f.height-=.105*land;
      f.width+=.051*land;
      const fold=beat(t,.1,.34,.65,1.07);
      f.paws=paws('stand',blendPaw(raisedL,restingL,fold),blendPaw(raisedR,restingR,fold));
      return f;
    }
    case 'shoo':{
      const t=a/commandInputDelays.shoo;
      if(t>1.25)return;
      const dx=r.displacement?.x??-42;
      const step=beat(t,.09,.26,.27,.47)-beat(t,.49,.69,.7,.93);
      const move=.52*ramp(.1,.45,t)+.48*ramp(.48,.96,t);
      f.shiftX=dx*(move-Math.min(1,t));
      f.tilt=Math.sign(dx||-1)*.125*beat(t,.01,.2,.5,1.2);
      f.height-=.048*Math.abs(step);
      f.paws=paws('stand',[42,150,24,160],[164,150,182,160],false,footBeat(step*Math.min(1,Math.abs(dx)/24)));
      return f;
    }
    case 'treat':{
      if(a>=2.16)return;
      const wary=r.memory?.key==='hand'||['alert','scared','cry','hurt'].includes(r.face);
      const flinch=beat(a,.61,.8,.88,1.41);
      f.height-=.068*flinch;
      f.tilt=-.076*flinch+(wary?-.06:.035)*beat(a,.8,1.2,1.46,2.16);
      return f;
    }
  }
}

function itemGesture(f,{reaction:r,missing,kind,baby}){
  const a=r.age;
  if(a>1.83)return;
  const hold=beat(a,.22,.66,1.08,1.83);
  const losing=r.action.startsWith('take');
  switch(r.action){
    case 'pochette':case 'takePochette':{
      f.tilt=hold*(baby||kind==='buna'?.117:.044);
      f.height-=hold*(baby||kind==='buna'?.081:.035);
      const target=baby?[162,180,181,198]:[158,151,137,165];
      f.paws=paws(baby?'sit':'stand',blendPaw(restingL,[92,161,113,166],hold),
        blendPaw(restingR,target,hold));
      return f;
    }
    case 'takeSasumata':case 'sasumata':{
      const side=sasumataHand(missing);
      if(!side||losing&&!r.wasHeld){f.tilt=-.109*hold;f.height-=.049*hold;return f;}
      const pull=losing?beat(a,0,.28,.38,1.2):1-ramp(0,.28,a);
      f.tilt=(side==='right'?-1:1)*.064*pull;
      const grip=blendPaw([49,155,30,166],[37,149,15,155],pull);
      f.paws=paws('stand',losing?blendPaw(grip,restingL,ramp(.44,1.3,a)):grip,restingR,side!=='right');
      return f;
    }
    case 'cape':case 'takeCape':
      f.tilt=(losing?-.14:.045)*hold;
      f.height+=(losing?-.042:.073)*hold;
      f.width-=.055*hold;
      return f;
  }
}
export function quietArrival(age,returning){
  if(age<0||age>=1.05)return;
  const settle=beat(age,0,.17,.2,.56);
  const f=neutralFrame();
  f.height-=settle*(returning?.067:.097);
  f.width+=.046*settle;
  f.tilt=(returning?.045:-.083)*beat(age,.13,.39,.51,1.05);
  return f;
}
function glance(f,{step,age,x,quiet,elapsed}){
  if(step?.type==='takeBox'||step?.type==='returnBox'){
    if(age>1.8)return;
    const hidden=step.pose==='crouch';
    const look=beat(age,.06,.44,.74,1.65);
    f.tilt=Math.sign(655-x)*.113*look;
    f.height+=hidden?-.135*beat(age,.36,.59,.7,1.68):.046*look;
    return f;
  }
  if(!quiet||step)return;
  const t=elapsed-quiet.start;
  if(quiet.action==='bringInside')return quietArrival(t,true);
  if(t<0||t>=1.16)return;
  const peek=beat(t,0,.37,.61,1.16);
  f.tilt=Math.sign(quiet.x-x)*.108*peek;
  f.height-=.037*peek;
  return f;
}
function sampleCommand(context){
  const r=context.reaction,f=neutralFrame();
  switch(r.action){
    case 'ballPlay':return playBall(f,context);
    case 'toy':return hideBear(f,context);
    case 'shift':case 'blanket':case 'restore':return bedGesture(f,context);
    default:return handReaction(f,r)||itemGesture(f,context);
  }
}

// Only quantize the sprite. Body, props and contact times use the live clock.
// At 4x the next screen refresh can already be several samples ahead.
const pawRate=20;
function samplePawFrames(context,motion){
  const r=context.reaction;
  const index=Math.floor(r.age*pawRate+1e-8);
  // The six samples are synchronous. Only age varies, and no sample retains this context.
  const sample={...context,reaction:{...r}};
  const at=i=>{
    let age=i/pawRate;
    if(r.action==='ballPlay'&&r.ballPlay?.chases&&i===Math.floor(ballTurnAt*pawRate))age=ballTurnAt;
    if(r.pendingHit&&age>=r.pendingHit.at)return;
    if(r.action==='shift'&&age>defaultOpeningDuration)return;
    sample.reaction.age=age;
    return sampleCommand(sample)?.paws;
  };
  const current=at(index);
  if(current?.base===motion.paws.base)motion.paws=current;
  motion.nextPaws=[];
  for(let n=1;n<=5;n++){
    const next=at(index+n);
    if(!next)break;
    motion.nextPaws.push(next);
  }
}

export function commandGesture(context){
  const {reaction:r,kind,pose,view,canvasWidth,width,x}=context;
  if(['prone','flat','supine','collapsed','sideMeal','sideSip','stomp','backSit','backRise'].includes(pose))return;
  if(!r)return glance(neutralFrame(),context);
  if(r.poisonImmobile||r.startedInDespair)return;
  // The live pose and all six paw samples share the same room bounds.
  const bounds=r.action==='toy'?visibleSceneBounds(view,canvasWidth):null;
  if(bounds)context={...context,...bounds};
  const motion=sampleCommand(context);
  if(!motion)return;
  if(kind==='buna')delete motion.paws;
  else if(motion.paws&&!motion.nextPaws)samplePawFrames(context,motion);
  if(motion.shiftX){
    const {left,right}=bounds??visibleSceneBounds(view,canvasWidth);
    const guard=Math.min(width*.51,(right-left)/2);
    motion.shiftX=Math.max(left+guard,Math.min(right-guard,x+motion.shiftX))-x;
  }
  return motion;
}

// The visible state of a removed item may outlive ownership briefly.
// Abandon it automatically on interruption by reading only the current action.
export function propTravel(r,action,duration){
  if(!r||r.action!==action||r.poisonImmobile||r.age>=duration)return null;
  return ramp(0,duration,r.age);
}
export function furnitureFrame(reaction,afterglow){
  const remove=propTravel(reaction,'blanket',.54);
  const restore=propTravel(reaction,'restore',.62);
  if(remove!=null||restore!=null){
    const travel=remove??(1-restore);
    return {bed:true,dx:travel*86,dy:-travel*68,scale:1-travel*.55,opacity:1-travel};
  }
  const step=afterglow?.step;
  if(!['takeBox','returnBox'].includes(step?.type)||afterglow.age>=.64)return;
  const move=ramp(0,.64,afterglow.age);
  const travel=step.type==='takeBox'?move:1-move;
  return {front:step.pose==='crouch',dy:-travel*186,opacity:1-ramp(.56,1,travel)};
}
