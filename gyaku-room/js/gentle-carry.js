// A transition belongs to the action that requested it. Replacing the action
// cancels it, and neither the animation nor its clock is part of the save.
import { ramp, travelBeat } from './daily-motion.js';
import { defaultOpeningDuration } from './impact-timing.js';
import { feedingEatSeconds } from './feeding.js';
import { careRules, careEligible } from './parenting.js';
import { cradleLayout, inNewbornPeriod, landingSpot, supportingSide } from './newborn-carry.js';
import { isBunaInfant } from './infant-kind.js';
import { limbs } from './limb-loss.js';

// Resolve by the requested command before bowl actions are normalized to feed.
const holdCommands=new Set(['pet','pochette','cape','restore','returnBox','eventGift']);
const releaseCommands=new Set(['sasumata','gift','treat','eventTrick']);
export function usesCarryTransfer(command){
  return holdCommands.has(command)||releaseCommands.has(command)||
    command==='ballPlay'||command==='feed'||command==='snack';
}

const transfers=new WeakMap();
const releaseTime=.84;
const sideStepStart=1.23,sideStepEnd=1.99;
const lookBack=.31,returnAt=.98,cradleLiftAt=1.16;
export function carryTransfer(owner){
  // The child is already on the floor. A choking parent cannot walk back and pick it up.
  if(owner?.dishState?.choking)return;
  const plan=transfers.get(owner);
  if(plan&&careEligible(plan.child))return plan;
}

export function heldForCare(family){
  const care=family?.care;
  if(care?.arrived&&['rock','pride','nuzzle'].includes(care.type)){
    return family.children.find(c=>c.id===care.id&&careEligible(c));
  }
  const child=family?.children.at(-1);
  if(child?.cradled&&careEligible(child))return child;
}

// In a crowded room prefer a free spot to the right of the bowl. For a
// snack it is the mother who steps aside, leaving the infant where she stood.
function mealPlaces(plan,bowl,children){
  const {origin,child}=plan;
  if(!bowl){
    const blocked=dx=>children.some(c=>c!==child&&!c.away&&c.floor&&
      Math.abs(c.floor.x-origin.x-dx)<104&&Math.abs(c.floor.y-origin.y)<90);
    const side=origin.x<260||origin.x<640&&blocked(-125)&&!blocked(125)?1:-1;
    return {stop:origin,diner:{x:origin.x+side*125,y:origin.y}};
  }
  const diner={x:bowl.x+85,y:bowl.y+20};
  const free=dx=>children.every(c=>c===child||c.away||!c.floor||
    Math.abs(c.floor.x-diner.x-dx)>=82||Math.abs(c.floor.y-diner.y)>65);
  const offset=[125,170,215,260,305].find(free)??125;
  return {stop:{x:diner.x+offset,y:diner.y-2},diner};
}

export function beginTransfer(owner,child,x,y,children,bowl){
  if(!child||!child.floor)return;
  const plan={child,origin:{x,y},from:{...child.floor},age:0};
  if(owner.action==='feed'||owner.action==='snack'){
    Object.assign(plan,mealPlaces(plan,bowl,children));
    if(bowl){
      // Preserve the cautious pause. Finish the walk before the first bite.
      owner.feeding.travel=4.27;
      owner.feeding.arrival=owner.feeding.travel+owner.feeding.pause;
    }
    const arrival=owner.feeding?.arrival??defaultOpeningDuration;
    plan.pause=owner.feeding?.pause??0;
    plan.down=arrival-sideStepEnd-(bowl?0:.15);
    if(!bowl)owner.snackOfferAt=plan.down+sideStepEnd;
    plan.back=arrival+feedingEatSeconds;
    plan.end=plan.back+3.25;
  }else if(holdCommands.has(owner.action)||owner.ballPlay&&!owner.ballPlay.chases){
    // The box uses an afterglow step, and the outfit has its own clock.
    plan.end=owner.change?.duration??owner.step?.duration??8;
  }else{
    plan.releaseOnly=true;
    if(releaseCommands.has(owner.action))plan.handoff=owner.action;
  }
  if(!plan.stop)plan.landing=landingSpot(child,x,y,children);
  transfers.set(owner,plan);
}

// Delay the handoff, treatment, chase or toilet trip until the child is down.
// Sibling care instead uses part of the existing approach, never extra time.
export function beforeDeparture(owner,dt){
  const plan=carryTransfer(owner);
  if(!plan?.releaseOnly)return dt;
  const used=Math.min(dt,Math.max(0,releaseTime-plan.age));
  plan.age+=used;
  return dt-used;
}
export function siblingApproach(care,age){
  const start=carryTransfer(care)?releaseTime:0;
  return Math.max(0,Math.min(1,(age-start+1e-8)/(careRules.approach-start)));
}

function betweenPoints(from,to,p){
  return {x:from.x+(to.x-from.x)*p,y:from.y+(to.y-from.y)*p};
}
export function mealPosition(plan,age){
  const {origin,stop,diner,down,back}=plan;
  if(age<down){
    const wait=Math.min(plan.pause,Math.max(0,age-1.15));
    return betweenPoints(origin,stop,ramp(.27,down-plan.pause-.13,age-wait));
  }
  const step=ramp(down+sideStepStart,down+sideStepEnd,age)-ramp(back+lookBack,back+returnAt,age);
  return betweenPoints(stop,diner,step);
}

// Rotate the existing paw layers at their shoulders, never slide the entire
// arm down the body. A missing arm must stay missing during the bend.
function bendPaws(bend){
  return (ctx,hands,missing,w,top)=>{
    for(const side of [-1,1]){
      if(missing&(side<0?limbs.leftArm:limbs.rightArm))continue;
      const paw=hands(side<0?limbs.rightArm:limbs.leftArm);
      if(!paw.naturalWidth)continue;
      const joint=side<0?63:161;
      ctx.save();
      ctx.translate(-w/2,top);
      ctx.scale(w/224,w/224);
      ctx.translate(joint,161);
      ctx.rotate(-side*.64*bend);
      ctx.scale(1+.39*bend,1);
      ctx.drawImage(paw,-joint,-161,224,240);
      ctx.restore();
    }
  };
}

function transferPose(plan,age,dependent){
  if(plan.releaseOnly){
    const lower=ramp(0,.61,age);
    return {held:age<.61,lower,bend:lower-ramp(.61,releaseTime,age)};
  }
  const {down,back,end}=plan;
  // An older sibling interrupted during a cuddle gets a brief hug too,
  // without extending the normal newborn period.
  if(!dependent&&age>=end-.82){
    const lower=ramp(end-.82,end-.17,age);
    return {held:age<end-.17,lower,bend:lower-ramp(end-.17,end,age)};
  }
  if(!plan.stop)return {held:true,lower:0,bend:0};
  const lower=ramp(down,down+.95,age)-ramp(back+cradleLiftAt,back+2.07,age);
  const bend=lower-ramp(down+1.08,down+1.43,age)+ramp(back+.77,back+cradleLiftAt,age);
  return {held:age<down+1.08||age>=back+cradleLiftAt,lower,bend};
}

export function advanceTransfer(owner,{now,time,x,y,scale,missing,youngest}){
  const plan=carryTransfer(owner);
  if(!plan)return;
  const {child,landing,from,stop,diner,back,down}=plan;
  const sibling=Object.hasOwn(careRules.duration,owner.type);
  const age=sibling?now-owner.start:plan.releaseOnly?plan.age:owner.age;
  if(plan.releaseOnly&&age>=releaseTime){
    if(plan.frame===null)return;
    delete child.cradled;
    child.floor={...landing};
    plan.frame=null;
    if(!sibling)transfers.delete(owner);
    return;
  }
  const finish=plan.end===undefined?now:now+Math.max(0,plan.end-age);
  const dependent=child===youngest&&inNewbornPeriod(child,finish);
  const {held,lower,bend}=transferPose(plan,age,dependent);
  const rest=stop?{x:stop.x+3,y:stop.y+2}:plan.releaseOnly
    ?betweenPoints(plan.origin,landing,ramp(.35,releaseTime,age)):landing;
  const frame=plan.frame={};
  if(stop){
    const target=age<down||age>=back?stop:diner;
    frame.stepping=age<down||age>=down+sideStepStart&&age<down+sideStepEnd||
      age>=back+lookBack&&age<back+cradleLiftAt;
    frame.stride=travelBeat('normal',frame.stepping?Math.hypot(target.x-x,target.y-y):0,true);
    if(age>=back&&age<back+.35)frame.watch=stop.x>x?'watchRight':'watchLeft';
  }
  delete child.lowerTo;
  if(held){
    if(child===youngest&&inNewbornPeriod(child,now))child.cradled=true;
    else delete child.cradled;
    const lying=isBunaInfant(child.kind)||now-child.bornAt<30;
    const arms={x:x+supportingSide(missing)*10*scale,y:y-(lying?46:30)*scale};
    const grip=betweenPoints(from,arms,ramp(0,.28,age));
    child.floor=betweenPoints(grip,{x:rest.x,y:rest.y-8},lower);
  }else{
    delete child.cradled;
    child.floor={...rest};
  }
  if(!held&&!bend)return plan;
  const slot=cradleLayout({...child,cradled:true},now,time).get(child.id);
  const {sway}=slot;
  const upright=1-lower;
  slot.x=child.floor.x+(slot.x-child.floor.x)*upright;
  slot.y=child.floor.y+(slot.y-child.floor.y+(frame.stride?.bob??0))*upright;
  slot.tilt*=upright;
  sway.tilt=sway.tilt*upright+.014*bend;
  sway.shiftX=sway.shiftX*upright+2*bend;
  sway.height=1+(sway.height-1)*upright-.20*bend;
  sway.width=1+(sway.width-1)*upright+.026*bend;
  sway.dip=sway.dip*upright+.014*bend;
  if(bend)sway.guardHands=bendPaws(bend);
  frame.arms=slot;
  if(held)frame.layout=new Map([[child.id,slot]]);
  return plan;
}
