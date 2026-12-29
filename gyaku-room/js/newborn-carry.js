import { isBunaInfant } from './infant-kind.js';
import { limbs, hasUsableArm } from './limb-loss.js';
import { careEligible } from './parenting.js';

const carryUntil=60;
// A mother already walking at the cutoff can finish carrying without prolonging exclusive care.
export function inNewbornPeriod(child,now){
  return !!child&&now-child.bornAt+1e-8<carryUntil;
}
export function youngestDependent(family,now){
  const child=family?.children.at(-1);
  if(!child||!careEligible(child)||family.delivery||family.loss)return;
  if(inNewbornPeriod(child,now)||child.cradled||child.lowerTo)return child;
}

// A floor point is the child's current bottom anchor, even in the mother's arms.
// A child set down for a task stays there until the mother comes back.
export function besideNewborn(pos,x,kind,scale,nuzzle=false,pickup=false){
  const width=(kind==='buna'?116:98)*scale;
  const gap=pickup?width:nuzzle?width-30:Math.max(width,kind==='buna'?120:102);
  const left=pos.x-gap,right=pos.x+gap;
  const useLeft=right>790||left>=110&&x<=pos.x;
  return {x:useLeft?left:right,y:Math.min(535,Math.max(365,pos.y-22))};
}
export function withinNewbornReach(pos,x,y,scale,buna=false,horizontal=1){
  return Math.abs(pos.x-x)<=((buna?126:108)*scale+10)*horizontal&&Math.abs(pos.y-y)<=92;
}
export function newbornDestination(child,x,y,kind,scale,missing){
  if(!child?.floor||child.cradled||child.lowerTo)return;
  const pos=child.floor;
  // The mother may stand directly behind a newborn, including at the birth point.
  const close=withinNewbornReach(pos,x,y,scale,kind==='buna');
  const pickup=hasUsableArm(kind,missing);
  if(close&&pickup)return;
  if(close&&pos.y-y>=62&&Math.abs(pos.x-x)<75*scale)return {x,y,mode:'neutral'};
  return {...besideNewborn(pos,x,kind,scale,false,pickup),mode:'neutral'};
}

export function supportingSide(missing){
  return missing&limbs.leftArm?1:missing&limbs.rightArm?-1:0;
}
export function cradleMotion(missing,newborn=false){
  if(newborn)return {clip:'cradleMother',frame:0,tilt:0,width:1,height:1,dip:0};
  return {clip:'pride',frame:6+2*supportingSide(missing),tilt:0,width:1,height:1,dip:0};
}

function moveInfantTo(child,point,dt){
  const pos=child.floor;
  const dx=point.x-pos.x,dy=point.y-pos.y;
  const distance=Math.hypot(dx,dy);
  const step=dt*285;
  if(distance<=step){
    child.floor={...point};
    return true;
  }
  pos.x+=dx*step/distance;
  pos.y+=dy*step/distance;
  return false;
}

// Prefer the space in front, then the unoccupied flank nearer the room centre.
// Pick once at release so a walking or airborne mother cannot pull the child along.
export function landingSpot(child,x,y,siblings=[]){
  const side=x>450?-112:112;
  const options=[];
  if(y<=535)options.push({x,y:Math.min(y+71,600)});
  for(const dx of [side,-side,side*2,-side*2]){
    if(x+dx>=50&&x+dx<=850)options.push({x:x+dx,y:Math.min(595,y+43)});
  }
  return options.find(p=>!siblings.some(c=>{
    const q=c.lowerTo??c.floor;
    return c!==child&&!c.away&&q&&Math.abs(q.x-p.x)<76&&Math.abs(q.y-p.y)<72;
  }))??options[0];
}
export function setNewbornDown(child,x,y,siblings,dt){
  if(!child)return;
  if(child.cradled){
    delete child.cradled;
    child.lowerTo=landingSpot(child,x,y,siblings);
  }
  if(child.lowerTo&&moveInfantTo(child,child.lowerTo,dt))delete child.lowerTo;
}

export function advanceCradle(child,now,dt,{x,y,scale,kind,missing,free,moving,special,siblings,resting}){
  if(!child)return;
  if(special){
    // Nursing, washing and pillows already own the child's motion.
    delete child.cradled;
    delete child.lowerTo;
    return;
  }
  child.floor??=landingSpot(child,x,y,siblings);
  const graduated=!inNewbornPeriod(child,now)&&(!child.cradled||!moving);
  if(graduated||child.lowerTo||!free||!hasUsableArm(kind,missing)){
    // A fixed action (or waking from a shared pillow) can end on top of a
    // parked newborn. Make room once, without making it follow the parent.
    const dx=child.floor.x-x,dy=child.floor.y-y;
    if(resting&&!child.cradled&&!child.lowerTo&&
      Math.abs(dx)<(kind==='buna'?104:91)&&dy<54&&dy>-132){
      child.lowerTo=landingSpot(child,x,y,siblings);
    }
    setNewbornDown(child,x,y,siblings,dt);
    return;
  }
  if(newbornDestination(child,x,y,kind,scale,missing))return;
  child.cradled=true;
  const side=supportingSide(missing);
  const lying=isBunaInfant(child.kind)||now-child.bornAt<30;
  const point={x:x+side*10*scale,y:y-64*scale+(lying?18:34)};
  moveInfantTo(child,point,dt);
}

export function needsNewbornSupport(child,now){
  return !child.dead&&!child.stillborn&&(child.kind==='red'||child.kind==='white')&&now>=child.bornAt&&now-child.bornAt<30;
}
// The same phase drives both sprites. Never feed the sway back into the saved floor point.
export function cradleLayout(child,now,time=0){
  if(!child?.cradled||!child.floor)return;
  const newborn=needsNewbornSupport(child,now);
  const phase=time*2.38,side=Math.sin(phase),wave=Math.sin(2*phase-.6);
  const sway={tilt:.048*side,shiftX:4.4*side,width:1+.014*wave,height:1-.020*wave,dip:.007*wave};
  return new Map([[child.id,{x:child.floor.x+sway.shiftX+2.2*side,y:child.floor.y+sway.dip*250+3.3*wave,
    scale:1,tilt:(isBunaInfant(child.kind)?-.08:0)+sway.tilt,cradle:true,newborn,sway}]]);
}
