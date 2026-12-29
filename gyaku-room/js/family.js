import { validWelcome, welcomeDelay } from './white-buna.js';
import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { tossTiming } from './neglect.js';
import { applyChildLoss, applyLossDelta, careRules, restoredCare } from './parenting.js';
import { birthFarewell } from './birth-outcome.js';
import { stillbirthStep, restoredLossPause } from './stillbirth.js';
// Birth times use the simulation clock. A pending birth owns its draw until
// the child joins the history; the same ID is never drawn or inserted twice.
export const newbornNames={red:'赤ベビ',white:'白ベビ',buna:'赤ブナ',whiteBuna:'白ブナ'};
export const familyLimit=3;
export const childSpacing=80;
export const pregnancyRules={middle:60,late:120,duration:180,tripTime:15,tripCues:[0,5,10],hungerFactor:1.3,momentChance:[.15,.30,.50]};
export const birthTiming={approach:2,emerge:3,middle:7,upright:10,born:12,done:15,fatalEnd:20};

// Keep the original save key. Only a lethal maternal hit needs an extra marker.
export function applyInfantImpact(child,amount,now,source){
  if(!child||child.dead||child.stillborn||(isWhiteInfant(child.kind)&&source!=='guard'&&!(child.kind==='whiteBuna'&&child.abandoned)))return;
  child.guardDamage=Math.min(3,(child.guardDamage??0)+amount);
  if(child.guardDamage<3)return;
  Object.assign(child,{dead:true,diedAt:now,cryLevel:0});
  if(source==='mother')child.maternalDeath=true;
  delete child.unnoticed;
  delete child.trail;
}
export function birthReleaseAt(index){
  return birthTiming.born+tossTiming.release+index*tossTiming.stagger;
}
export function pregnancyStageAt(family){
  return !family?.active?0:family.elapsed>=pregnancyRules.late?2:family.elapsed>=pregnancyRules.middle?1:0;
}
export function pregnancyHungerFactor(family){
  return family?.active?pregnancyRules.hungerFactor:1;
}
const isNewborn=child=>Object.hasOwn(newbornNames,child?.kind)&&Number.isSafeInteger(child.id)&&child.id>0;
function readChildren(saved,now){
  const children=[];
  for(const child of Array.isArray(saved)?saved:[]){
    if(children.length>=familyLimit)break;
    if(!isNewborn(child)||!Number.isFinite(child.bornAt)||child.bornAt<0||child.bornAt>now+1e-8||children.some(c=>c.id===child.id))continue;
    const restored={...child,dead:!!child.dead,away:!!child.away};
    if(!restored.dead||restored.stillborn||child.crushed!==true)delete restored.crushed;
    else delete restored.unnoticed;
    const limit=restored.dead&&!restored.stillborn&&!restored.crushed?3:2;
    restored.guardDamage=Number.isInteger(child.guardDamage)&&child.guardDamage>=0&&child.guardDamage<=limit?child.guardDamage:0;
    if(restored.guardDamage===3)delete restored.unnoticed;
    if(child.kind==='white'||restored.guardDamage!==3||!restored.abandoned||child.maternalDeath!==true)delete restored.maternalDeath;
    if(!restored.dead||restored.stillborn||restored.crushed||restored.guardDamage===3)delete restored.starved;
    else if(child.starved===true||child.unnoticed===true)restored.starved=true;
    else delete restored.starved;
    if(!Number.isFinite(child.retryAt))delete restored.retryAt;
    if(!['strike','toss'].includes(child.lastRebuff))delete restored.lastRebuff;
    if(!child.abandoned||child.dead||child.away||!Number.isFinite(child.trail?.age)||child.trail.age<0||
      ![-1,1].includes(child.trail.side))delete restored.trail;
    const floor=child.floor;
    if(!child.away&&!child.stillborn&&Number.isFinite(floor?.x)&&floor.x>=0&&floor.x<=900
      &&Number.isFinite(floor.y)&&floor.y>=0&&floor.y<=620)restored.floor={x:floor.x,y:floor.y};
    else delete restored.floor;
    if(!restored.floor||restored.dead||restored.abandoned||child.cradled!==true)delete restored.cradled;
    const drop=child.lowerTo;
    if(!restored.floor||restored.dead||restored.abandoned||restored.cradled||
      !Number.isFinite(drop?.x)||drop.x<0||drop.x>900||!Number.isFinite(drop.y)||drop.y<0||drop.y>620)delete restored.lowerTo;
    const point=child.restPoint;
    if(!child.stillborn||!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite))delete restored.restPoint;
    if(!Number.isFinite(child.nextCall))delete restored.nextCall;
    // Hunger and healing use independent clocks with the same valid range.
    for(const key of ['fedAt','healedAt']){
      const at=child[key];
      if(!Number.isFinite(at)||at<child.bornAt||at>now)delete restored[key];
    }
    children.push(restored);
  }
  return children;
}
function readDelivery(pending,children,active,now){
  if(!isNewborn(pending?.child)||!Number.isFinite(pending.start)||pending.start>now+birthTiming.approach+.001
    ||!Number.isFinite(pending.x)||!Number.isFinite(pending.y))return null;
  const registered=children.find(c=>c.id===pending.child.id);
  if(!registered&&!active)return null;
  const event={...pending};
  if(!registered||!validWelcome(event.welcome))delete event.welcome;
  if(!Array.isArray(event.changedKinds))delete event.changedKinds;
  if(!Number.isFinite(event.deliveryX))delete event.deliveryX;
  if(!Array.isArray(event.releases)||event.releases.length>familyLimit||event.farewell||
    !event.releases.every((r,i,all)=>r&&all.findIndex(other=>other?.id===r.id)===i&&
      children.some(c=>c.id===r.id&&c.abandoned&&(!c.dead||c.diedAt>=event.start&&(c.starved||r.hit===true&&c.maternalDeath)))&&
      [r.x,r.y,r.tx,r.ty].every(n=>Number.isFinite(n)&&n>=0&&n<=900)&&
      Number.isFinite(r.unit)&&r.unit>0&&r.unit<=3&&[-1,0,1].includes(r.side)&&
      typeof r.armed==='boolean'&&typeof r.pickup==='boolean'))
    delete event.releases;
  // A new save can still have a pending hit in flight. Legacy saves without
  // a flag already counted the throw at release.
  if(event.releases)event.releases=event.releases.map((r,i)=>({...r,
    hit:typeof r.hit==='boolean'?r.hit:deliveryMotionAge(event,now)>=birthReleaseAt(i)}));
  // Older saves kept hasWhite instead of the result. Use the registered child.
  if(registered)event.abandoned=registered.abandoned===true;
  if(event.farewell&&(!registered||deliveryAge(event,now)<birthTiming.born||
    !birthFarewell(birthGroup(event,children),registered.dead,event.farewell)))delete event.farewell;
  delete event.hasWhite;
  return event;
}
const validCareRoll=value=>Number.isInteger(value)&&value>=0&&value<100;
function sharesCareRoll(child,motherKind){
  return child.kind==='red'||(motherKind==='buna'?child.kind==='buna':child.kind==='whiteBuna');
}
// Unversioned pregnancies used 240 seconds. Keep the opening trip on its
// speech clock and let a pending delivery continue on its own timeline.
function restoredPregnancyTime(saved,delivery){
  const {duration,tripTime}=pregnancyRules;
  if(delivery)return duration;
  if(!Number.isFinite(saved.elapsed))return 0;
  const age=Math.max(0,saved.elapsed);
  if(saved.duration==null&&!(saved.trip===true&&age<tripTime)){
    return Math.min(duration,age*duration/240);
  }
  return Math.min(duration,age);
}
export function endPregnancyTrip(family){
  family.trip=false;
  family.despairTrip=false;
}
export function readFamily(saved,now,outdoors=false,motherKind){
  const children=readChildren(saved?.children,now);
  const ids=new Set(children.map(c=>c.id));
  const departures=[];
  for(const c of Array.isArray(saved?.departures)?saved.departures:[]){
    if(!isNewborn(c)||ids.has(c.id)||!Number.isFinite(c.bornAt)||c.bornAt<0||c.bornAt>now+1e-8)continue;
    departures.push(departureRecord(c,now));
    ids.add(c.id);
  }
  const active=saved?.active===true&&children.length<familyLimit;
  const delivery=readDelivery(saved?.delivery,children,active,now);
  const elapsed=active?restoredPregnancyTime(saved,delivery):0;
  const trip=outdoors&&active&&saved.trip===true&&elapsed<pregnancyRules.tripTime;
  const loss=saved?.loss;
  const pending=saved?.guardLoss;
  const guarded=children.find(c=>c.id===pending?.id&&c.guardDamage===3&&!c.maternalDeath&&!c.away);
  const guardLoss=guarded&&!outdoors&&!delivery&&[0,1].includes(pending.variant)&&
    Number.isInteger(pending.index)&&pending.index>=0&&pending.index<=(guarded.abandoned?0:2)
      ?{id:guarded.id,index:pending.index,variant:pending.variant,
        left:Number.isFinite(pending.left)&&pending.left>0&&pending.left<=careRules.grief?pending.left:0}:undefined;
  const restoreLoss=!active&&!delivery&&children.at(-1)?.stillborn&&stillbirthStep(loss,now,outdoors);
  return {
    children,departures,active,elapsed,duration:pregnancyRules.duration,guardLoss,
    guardUntil:Number.isFinite(saved?.guardUntil)&&saved.guardUntil>now&&saved.guardUntil<=now+10.001?saved.guardUntil:0,
    // Legacy saves stored a draw on each child. Never rewrite a sibling's recorded outcome.
    maternalCareRoll:validCareRoll(saved?.maternalCareRoll)?saved.maternalCareRoll:
      children.find(c=>!c.stillborn&&sharesCareRoll(c,motherKind)&&validCareRoll(c.careRoll))?.careRoll,
    care:!outdoors&&!delivery&&!restoreLoss&&!guardLoss?restoredCare(saved?.care,children,now):undefined,
    lastCare:saved?.lastCare,nextFeed:Number(saved?.nextFeed)||0,nextComment:Number(saved?.nextComment)||0,
    delivery,loss:restoreLoss?loss:undefined,
    lossPause:!delivery&&!restoreLoss&&!guardLoss&&!saved?.care?
      restoredLossPause(saved?.lossPause,children,now,outdoors):undefined,
    changedAt:Number.isFinite(saved?.changedAt)?saved.changedAt:null,
    trip,despairTrip:trip&&saved.despairTrip===true,
    nextRub:Number.isFinite(saved?.nextRub)?Math.max(0,saved.nextRub):0
  };
}

function offspringKind(originalKind,brazen,draw){
  if(originalKind==='buna')return draw<(brazen?.65:.50)?'buna':'whiteBuna';
  if(draw<(brazen?.50:.40))return 'red';
  if(draw<(brazen?.70:.80))return 'white';
  return draw<.90?'buna':'whiteBuna';
}
export function drawOffspring(originalKind,brazen,id,random=Math.random,maternalCareRoll){
  const draw=random();
  const kind=offspringKind(originalKind,brazen,draw);
  const dead=random()<(brazen?.2:.1);
  const temperament=isWhiteInfant(kind)||brazen||random()<.1?'brazen':'modest';
  const careRoll=brazen&&!dead&&validCareRoll(maternalCareRoll)?maternalCareRoll:Math.floor(random()*100);
  return {id,kind,temperament,dead,stillborn:dead,careRoll};
}
export function beginDelivery(family,originalKind,brazen,now,x,y){
  const id=(lastBirth(family)?.id??0)+1;
  family.delivery={start:now+birthTiming.approach,x,y,brazen,child:drawOffspring(originalKind,brazen,id,Math.random,family.maternalCareRoll)};
  endPregnancyTrip(family);
}
// Use the same boundaries on either side of a sibling's birth.
const neglectBelow={alone:20,withWhite:70,whiteBunaWithWhiteBaby:50};
function hasLivingWhite(children){
  return children.some(c=>!c.dead&&isWhiteInfant(c.kind));
}
function rejectsChild(child,children,motherKind){
  if(child.kind==='whiteBuna')return motherKind!=='buna'&&!child.dead&&
    child.careRoll<neglectBelow.whiteBunaWithWhiteBaby&&children.some(c=>!c.dead&&c.kind==='white');
  if(child.kind==='buna'&&motherKind!=='buna')return true;
  if(child.kind!=='red'&&child.kind!=='buna')return false;
  return child.careRoll<(hasLivingWhite(children)?neglectBelow.withWhite:neglectBelow.alone);
}
export function changedCareNames(event){
  const kinds=event.changedKinds??[event.child.kind==='whiteBuna'?'buna':'red'];
  return [...new Set(kinds)].map(k=>newbornNames[k]).join('と');
}
export function birthGroup(event,children){
  if(!event.brazen)return 'modest';
  if(event.mixedBirth)return 'whiteBuna';
  if(isWhiteInfant(event.child.kind))return 'white';
  if(event.child.kind!=='red')return event.child.kind;
  if(!event.child.dead)return event.abandoned?'rejected':'red';
  return rejectsChild(event.child,children)?'rejected':'red';
}
export function registerBirth(family,bornAt,away,motherKind){
  const event=family.delivery;
  const child=event.child;
  if(family.children.length>=familyLimit||family.children.some(c=>c.id===child.id))return;
  // One roll for this mother, including later pregnancies after the nursery empties.
  // A stillbirth follows an established tendency but cannot set one for later births.
  if(event.brazen&&motherKind!=='buna'&&child.kind==='whiteBuna')event.mixedBirth=true;
  if(event.brazen&&sharesCareRoll(child,motherKind)){
    if(validCareRoll(family.maternalCareRoll))child.careRoll=family.maternalCareRoll;
    else if(!child.dead)family.maternalCareRoll=child.careRoll;
  }
  const rejected=event.brazen&&rejectsChild(child,family.children,motherKind);
  event.abandoned=!child.dead&&rejected;
  if(event.brazen&&!child.dead&&isWhiteInfant(child.kind)){
    const siblingKind=motherKind==='buna'&&child.kind==='whiteBuna'?'buna':'red';
    for(const other of family.children){
      if(other.dead||other.abandoned)continue;
      const roll=family.maternalCareRoll??other.careRoll;
      const replace=other.kind==='whiteBuna'&&child.kind==='white'&&motherKind!=='buna'&&
        roll<neglectBelow.whiteBunaWithWhiteBaby;
      const displace=other.kind===siblingKind&&roll<neglectBelow.withWhite;
      if(replace||displace){
        other.abandoned=true;
        delete other.cradled;
        delete other.lowerTo;
        event.changed=true;
        (event.changedKinds??=[]).push(other.kind);
      }
    }
  }
  const rejectedAtBirth=child.dead&&rejected;
  family.children.push({...child,bornAt,away,guardDamage:0,abandoned:event.abandoned,rejectedAtBirth});
  family.active=false;
  family.elapsed=0;
  family.nextRub=0;
  return family.children.at(-1);
}
// Only the three residents need live simulation data. Archive the outcome once
// when a child leaves, keeping the birth clock and sequence independent of slots.
function departureRecord(c,now,lossAt=c.lossAt){
  const record={id:c.id,kind:c.kind,bornAt:c.bornAt,dead:!!c.dead,stillborn:!!c.stillborn,abandoned:!!c.abandoned,departed:true};
  // Never date the loss of an already dead child at the time of disposal.
  if(!record.stillborn&&Number.isFinite(lossAt)&&lossAt>=c.bornAt&&lossAt<=now+1e-8)record.lossAt=lossAt;
  if(record.dead&&!record.stillborn){
    if(c.crushed)record.crushed=true;
    else if(c.guardDamage===3){
      record.guardDamage=3;
      if(c.kind!=='white'&&c.abandoned&&c.maternalDeath===true)record.maternalDeath=true;
    }
    else if(c.starved===true)record.starved=true;
  }
  return record;
}
function lastBirth(family){
  return (family.departures||[]).reduce((last,c)=>!last||c.id>last.id?c:last,family.children.at(-1));
}
export function birthHistory(family){
  return family?[...family.children,...(family.departures||[])].sort((a,b)=>a.bornAt-b.bornAt||a.id-b.id):[];
}
export function removeChild(family,child,brazen,emotions,now){
  const index=family.children.indexOf(child);
  if(index<0||child.away)return;
  const ignored=brazen&&(child.stillborn
    ?child.rejectedAtBirth??rejectsChild(child,family.children)
    :child.abandoned);
  if(child.dead){
    if(!ignored)applyLossDelta(emotions,[10,brazen?0:5,-10]);
  }else if(ignored)applyLossDelta(emotions,[0,0,isBunaInfant(child.kind)?10:5]);
  else applyChildLoss(child,emotions,brazen,'player');
  (family.departures??=[]).push(departureRecord(child,now,child.dead?child.diedAt:now));
  family.children.splice(index,1);
  return {ignored:!!ignored,protest:!ignored&&!child.dead};
}
export function canConceiveAgain(family,now){
  const last=lastBirth(family);
  return !family.delivery&&family.children.length<familyLimit&&(!last||now-last.bornAt>=60-1e-8);
}
// Use one clock for phase changes and painting. A floating point tick just below
// 12 seconds must not draw the emerging sprite after the child was registered.
export function deliveryAge(event,now){
  return Math.round((now-event.start)*1e8)/1e8;
}
// Pause only the release animation during the mother's extra lines.
export function deliveryMotionAge(event,now){
  const age=deliveryAge(event,now);
  return age<birthTiming.born?age:Math.max(birthTiming.born,age-welcomeDelay(event));
}
export function deliveryPhase(age){
  if(age<0)return 'approach';
  if(age<birthTiming.emerge)return 'start';
  if(age<birthTiming.middle)return 'middle';
  if(age<birthTiming.born)return 'end';
  return age<birthTiming.done?'born':'done';
}
