import { isBunaInfant } from './infant-kind.js';
import { rebuffContact, rebuffTarget, strikeFlight, tossTiming } from './neglect.js';
import { hasUsableArm, limbs } from './limb-loss.js';
import { lastMotionFrame } from './ordinary-motion.js';
import { stillbirthCastAge } from './stillbirth.js';
import { youngestDependent, needsNewbornSupport, supportingSide } from './newborn-carry.js';
import { ballRadius } from './ball-play.js';
import { feedingBowl, waterDish } from './room-painter.js';
import { careEligible, careRules } from './parenting.js';
import { birthTiming, birthReleaseAt, childSpacing, deliveryMotionAge } from './family.js';
import { bunaSupineRear, characterDimensions, heldToyScale, bearFeet } from './character-painter.js';
import { outdoorDelivery, outdoorDeliveryView, outdoorDeliveryY, outdoorWindow } from './outdoor-scene.js';

export const infantSize=characterDimensions(true,'red','sit',.65);
// Start just inside the plant stand’s left leg, below the shelf.
const cotPositions=[[77,437],[159,426],[241,413]];
export function infantProgress(value){return Math.min(1,Math.max(0,value));}
// Leave room to the right of the same rear contact point used for assisted toileting.
export function bunaDeliveryLayout(spriteScale,outdoors){
  const rear=bunaSupineRear(false,spriteScale);
  const {width,height}=infantSize;
  const {x,scale}=outdoorDelivery.supine;
  const dx=outdoors?-Math.max(0,rear.x+width-(outdoorWindow.x+outdoorWindow.width-8-x)/scale):0;
  return {dx,rear,end:{x:dx+rear.x+width/2,y:rear.y+height*.55}};
}
export const indoorBirthOffset=73;
export function standardBirthOrigin(outdoors,x,y){
  return outdoors?[outdoorDelivery.seated.x,outdoorDelivery.newbornY]:[x,y+indoorBirthOffset];
}
export function bunaBirthOrigin(spriteScale,outdoors,x,y){
  const {end}=bunaDeliveryLayout(spriteScale,outdoors);
  if(!outdoors)return [x+end.x,y+end.y];
  return [outdoorDelivery.supine.x+end.x*outdoorDelivery.supine.scale,outdoorDeliveryY+end.y*outdoorDelivery.supine.scale];
}
// Stand just behind the newborn after a stillbirth. Keep the delivery point
// fixed and leave dedicated destinations (bed, food, etc.) alone.
export function idleFloorY(children,x,y,width){
  for(const child of children){
    if(!child.stillborn||child.away||!child.restPoint)continue;
    const [cx,cy]=child.restPoint;
    if(Math.abs(cx-x)<width*.36+infantSize.width/2&&Math.abs(cy-y)<infantSize.height)
      y=Math.min(y,cy-indoorBirthOffset);
  }
  return y;
}
// Keep the original behaviour and dialogue. Move sideways behind a child
// before coming forward, and back up on the same side on the return trip.
export function routeAroundStillbirths(children,x,y,target,width,ballX){
  const points=children.filter(c=>c.stillborn&&!c.away&&c.restPoint).map(c=>c.restPoint);
  if(!points.length)return target;
  const gap=width*.45+infantSize.height/2+8;
  let tx=target.x,ty=target.y;
  if(target.mode==='approach'){
    const clear=lane=>lane>=width/2&&lane<=900-width/2&&points.every(([cx])=>Math.abs(lane-cx)>=gap-.01);
    if(!clear(tx)){
      const score=lane=>Math.abs(lane-target.x)+Math.abs(lane-x)*.6+
        (ballX!=null&&Math.abs(lane-ballX)<width*.4+ballRadius?160:0);
      const lanes=points.flatMap(([cx])=>[cx-gap,cx+gap]).filter(clear);
      tx=lanes.sort((a,b)=>score(a)-score(b))[0]??x;
    }
  }
  // Allow a small tolerance since walking eases towards the destination.
  for(const [cx,cy] of points){
    if(cx<Math.min(x,tx)-gap+6||cx>Math.max(x,tx)+gap-6)continue;
    ty=Math.min(ty,cy-indoorBirthOffset);
    if(y>ty+6&&Math.abs(cx-x)>=gap-6)tx=x;
  }
  return {...target,x:tx,y:ty};
}

// Keep the next delivery clear of earlier stillbirths, including after a reload.
export function indoorDeliveryX(buna,spriteScale,children){
  const base=buna?325:450;
  const offset=buna?bunaDeliveryLayout(spriteScale,false).end.x:0;
  return [base,base+150,base+300].find(x=>children.every(child=>
    child.away||!child.restPoint||Math.abs(child.restPoint[0]-x-offset)>=infantSize.width
  ))??base;
}
function nearDish(x,y){
  return Math.abs(x-feedingBowl.x)<74&&y>waterDish.y-20;
}
// World-space positions survive changes of pose and the children's walking order.
function validBearPosition(x,y){
  return Number.isFinite(x)&&x>=32&&x<=868&&Number.isFinite(y)&&y>=180&&y<=585;
}
export function readFloorBear(p){
  if(!p||!validBearPosition(p.x,p.y))return null;
  const spot={x:p.x,y:p.y,side:p.side===1?1:-1};
  // A restored scene may have ended the cuddle. Release from the last grip.
  if(p.held===true)return {...spot,held:true};
  const d=p.drop;
  if(d&&validBearPosition(d.x,d.y)&&validBearPosition(d.tx,d.ty)&&Number.isFinite(d.t)&&d.t>=0&&d.t<=1){
    spot.drop={x:d.x,y:d.y,tx:d.tx,ty:d.ty,t:d.t};
  }
  return spot;
}
// Coordinates are the bear's head centre. Keep the full silhouette off the
// wall, plant stand and box (including its flaps), not just the centre point.
const bearHeight=71*heldToyScale;
const bearHalfWidth=30*heldToyScale;
function clearBearRow(px,boxPresent){
  // drawBackground: floor starts at 367, stand ends at 410. drawShelter: base ends at 479.
  if(px<130+bearHalfWidth)return 414+bearHeight;
  if(boxPresent&&px>521-bearHalfWidth&&px<808+bearHalfWidth)return 483+bearHeight;
  return 375;
}
export function familyBearSpot(family,x,y,buna,ballX,sasumata,previous=null,dt=0,grip=null,boxPresent=true){
  if(!previous&&!family?.children.some(careEligible))return null;
  if(grip)return {...grip,held:true};
  const d=previous?.drop;
  const released=previous&&!previous.held;
  // Validate only the landing point. A hand or a falling bear may still be above the floor.
  if(released&&(d?.ty??previous.y)+bearFeet>=clearBearRow(d?.tx??previous.x,boxPresent)){
    if(!d)return previous;
    d.t=Math.min(1,d.t+dt/.68);
    const p=d.t*d.t*(3-2*d.t);
    if(d.t===1)return {x:d.tx,y:d.ty,side:previous.side};
    return {x:d.x+(d.tx-d.x)*p,y:d.y+(d.ty-d.y)*p,side:previous.side,drop:d};
  }
  const gap=buna?204:184;
  const row=Math.min(600,Math.max(375,y+28));
  const preferred=previous?.side??(sasumata?-1:1);
  let best=null,score=Infinity;
  const offsets=previous?[buna?112:87,138,gap,gap+78]:[gap,gap+78];
  for(const side of [preferred,-preferred]){
    for(const offset of offsets){
      const px=x+side*offset;
      if(px<32||px>868)continue;
      const minRow=clearBearRow(px,boxPresent);
      // The strip behind the dishes is usable even when the rear row is above the floor.
      const rear=nearDish(px,row)?Math.min(row-1,waterDish.y-30):row-85;
      for(const py of [Math.max(row,minRow),rear]){
        if(py<minRow)continue;
        const cy=py-bearFeet;
        const travel=Math.abs(row-py);
        let cost=previous?Math.hypot(px-previous.x,cy-previous.y)+2*travel:offset+travel;
        if(nearDish(px,py)||(px+bearHalfWidth>=673&&py>=498))cost+=350;
        if(sasumata&&side>0&&offset<216&&py>y-48)cost+=400;
        if(ballX!=null&&Math.abs(px-ballX)<74&&py>500)cost+=300;
        for(const c of family.children){
          const pos=restingPosition(c);
          if(pos&&Math.abs(px-pos.x)<67&&Math.abs(py-pos.y)<68)cost+=1000;
        }
        if(cost<score){best={x:px,y:cy,side};score=cost;}
      }
    }
  }
  if(!previous||!best||(released&&!d))return best;
  return {x:previous.x,y:previous.y,side:best.side,
    drop:{x:previous.x,y:previous.y,tx:best.x,ty:best.y,t:0}};
}
// Walking state belongs to the current room, not the saved family or the care clock.
const floorWalks=new WeakMap();
export function childPropPenalty(x,y,ballX,bear){
  if(ballX!=null&&Math.abs(x-ballX)<76&&y>500)return 600;
  if(bear&&!bear.held&&Math.abs(x-bear.x)<67&&Math.abs(y-bear.y-bearFeet)<68)return 500;
  return 0;
}
function childTargets({x,y,wide,sasumata,ballX,bear},occupied,moving,watchPose){
  const side=wide?132:112;
  const right=sasumata?222:side;
  const flank=Math.min(590,y+32);
  function penalty(p){
    if(nearDish(p.x,p.y))return 600;
    if(watchPose&&Math.abs(p.x-x-(watchPose==='watchRight'?1:-1)*side)<78)return 480;
    const prop=childPropPenalty(p.x,p.y,ballX,bear);
    if(prop)return prop;
    if(occupied.some(o=>Math.abs(p.x-o.x)<74&&Math.abs(p.y-o.y)<74))return 800;
    return 0;
  }
  function safe(p,margin){
    if(!p||p.x<42||p.x>858||p.y<335||p.y>600)return false;
    const dx=p.x-x,dy=p.y-y;
    if(Math.abs(dx)>260+margin||Math.abs(dy)>146+margin)return false;
    if(dy<80-margin&&Math.abs(dx)<(dx>0?right:side)-margin)return false;
    if(sasumata&&dx>0&&dx<205&&dy>-38)return false;
    return !penalty(p);
  }
  // Keep safe places and finish short walks before considering another destination.
  const keep=moving.map(c=>{
    const goal=floorWalks.get(c)?.goal;
    if(safe(goal,12))return goal;
    if(safe(c.floor,22))return c.floor;
  });
  if(keep.every((p,i)=>p&&(!i||p.x-keep[i-1].x>=childSpacing-.01)))return keep;
  const targets=[];
  function add(px,py,rank){
    if(px<42||px>858)return;
    const p={x:px,y:py};
    p.cost=rank+penalty(p);
    targets.push(p);
  }
  for(const p of keep)if(p)add(p.x,p.y,0);
  if(watchPose){
    const sign=watchPose==='watchRight'?1:-1;
    const px=x+sign*(side+childSpacing+22);
    if(sign<0||!sasumata){
      add(px,nearDish(px,y-10)?waterDish.y-48:y-10,1);
      add(px,Math.max(345,y-88),20);
    }
  }
  for(const dx of [-side,right]){
    const px=x+dx;
    add(px,ballX!=null&&Math.abs(px-ballX)<76?Math.min(flank,495):flank,dx<0?2:3);
    add(px,Math.max(345,Math.min(y-86,nearDish(px,flank)?waterDish.y-48:600)),42);
  }
  if(y<=530)add(x,Math.min(y+86,600),6);
  // Extra places prevent the last child from being squeezed against a wall.
  for(let n=1;n<=5;n++){
    for(const dx of [-side-n*childSpacing,right+n*childSpacing]){
      if(Math.abs(dx)>270&&n>=moving.length)continue;
      add(x+dx,flank,30*n);
      add(x+dx,Math.max(345,y-58),30*n+46);
    }
  }
  targets.sort((a,b)=>a.x-b.x);
  // Shortest ordered assignment. A prefix minimum avoids trying every permutation.
  let row=[];
  for(const [i,c] of moving.entries()){
    let k=0,best=null;
    const next=[];
    for(const p of targets){
      while(k<row.length&&row[k].p.x<=p.x-childSpacing+.01){
        if(!best||row[k].cost<best.cost)best=row[k];
        k++;
      }
      if(i&&!best)continue;
      const from=c.floor;
      const distance=from?Math.hypot(from.x-p.x,from.y-p.y):0;
      // A centre slot also changes sides while the parent moves into a talking pose.
      const crosses=from&&(p.x-x)*(from.x-x)<0;
      const cross=from&&Math.abs(from.x-x)>45&&(crosses||watchPose&&p.x===x)?220:0;
      const change=keep[i]&&(keep[i].x!==p.x||keep[i].y!==p.y)?340:0;
      next.push({p,cost:(best?.cost??0)+p.cost+distance+change+cross,prev:best});
    }
    row=next;
  }
  let end=row.reduce((a,b)=>!a||b.cost<a.cost?b:a,null);
  const result=[];
  for(;end;end=end.prev)result.unshift({x:end.p.x,y:end.p.y});
  return result;
}
function nearParent(pos,{x,y,wide}){
  return pos&&Math.abs(pos.x-x)<(wide?110:94)&&pos.y<y+60&&pos.y>y-175;
}
// When a parent crosses the row, take the clear path around her feet first.
function stepFloorWalk(child,goal,dt,scene,delay,occupied){
  const {x,y,speed=1}=scene;
  const from=child.floor;
  if(!from){child.floor={x:goal.x,y:goal.y};return;}
  const near=nearParent(from,scene);
  const crowded=occupied.some(p=>Math.abs(from.x-p.x)<64&&Math.abs(from.y-p.y)<60);
  const crossing=(goal.x-x)*(from.x-x)<=0;
  const detour=crossing&&Math.abs(goal.x-from.x)>30&&from.y<y+64&&y<=535;
  const dx=detour&&!near?0:goal.x-from.x;
  const dy=detour?y+65-from.y:goal.y-from.y;
  const distance=Math.hypot(dx,dy);
  if(distance<.05){
    floorWalks.delete(child);
    return;
  }
  let walk=floorWalks.get(child);
  if(!walk){
    walk={age:-delay};
    floorWalks.set(child,walk);
  }
  if(walk.goal?.x!==goal.x||walk.goal.y!==goal.y)walk.goal={x:goal.x,y:goal.y};
  // Limit visible travel at high speed. A pickup, a pillow or a care pose takes
  // ownership immediately and always starts at the actual floor coordinates.
  const delta=dt/Math.sqrt(speed);
  walk.age+=delta;
  const acceleration=Math.max(0,Math.min(1,walk.age/.24));
  const travel=near||crowded?Math.min(distance,dt*225):
    Math.min(distance,delta*175*acceleration,delta*Math.sqrt(800*distance));
  from.x+=dx*travel/distance;
  from.y+=dy*travel/distance;
}
// Only a new decision during a live delivery starts a rejection. Keep the
// origin fixed for rendering, the infant's bubble, and resuming mid-flight.
export function prepareRejection(family,origin,outdoors,kind,missing,scale,previous){
  const event=family.delivery;
  if(event.farewell||!event.abandoned&&!event.changed)return;
  const armed=hasUsableArm(kind,missing);
  const taken=new Set();
  for(const c of family.children){
    const pos=restingPosition(c);
    if(!pos||!previous.has(c.id)&&!c.dead)continue;
    cotPositions.forEach(([x,y],i)=>{
      if(Math.hypot(pos.x-x,pos.y-y)<childSpacing) taken.add(i);
    });
  }
  const releases=[];
  for(const [i,c] of family.children.entries()){
    if(!c.abandoned||c.dead||!!c.away!==outdoors||previous.has(c.id))continue;
    const newborn=event.child.id===c.id;
    if(!newborn&&!c.floor)continue;
    const [x,y]=newborn?origin:[c.floor.x,c.floor.y];
    const slot=taken.has(i)?cotPositions.findIndex((_,j)=>!taken.has(j)):i;
    taken.add(slot);
    const [tx,ty]=outdoors?[157,265]:cotPositions[slot<0?i:slot];
    const unit=scale*(outdoors?outdoorDeliveryView(kind).scale:1);
    const pickup=armed&&newborn;
    const side=supportingSide(missing);
    releases.push({id:c.id,x,y,tx,ty,pickup,armed,unit,side,hit:false});
  }
  if(releases.length)event.releases=releases;
}
const easeRejection=p=>{p=infantProgress(p);return p*p*(3-2*p);};
function rejectionBeat(age){
  const t=age-birthTiming.born;
  const bend=easeRejection((t-.16)/.52);
  const lift=easeRejection((t-.68)/.55);
  const swing=easeRejection((t-(tossTiming.release-.25))/.25);
  const settle=easeRejection((t-tossTiming.release)/.85);
  return {bend:bend-lift,lift:lift-settle,swing:swing-settle};
}
export function rejectionMotion(event,age,kind){
  if(!event?.releases?.length||age<birthTiming.born+.16||age>=birthTiming.done)return;
  return rejectionSwing(event.releases[0],age,kind);
}
function rejectionSwing({armed,pickup},age,kind){
  const {bend,lift,swing}=rejectionBeat(age);
  if(!armed){
    // Brace against the baby until the shove. Buna rocks on its back.
    const press=lift-swing;
    const low=kind==='buna';
    return {tilt:(low?.07:.12)*press-.18*swing,width:1+.1*press,height:1-.11*press+.06*swing,
      dip:(low?.04:.28)*press+(low?-.03:.2)*swing,shiftX:(low?13:21)*press-24*swing};
  }
  return {clip:'castAside',frame:Math.round(lastMotionFrame*(lift+swing)/2),
    tilt:.09*lift-.29*swing,width:1+.06*bend,height:1-.12*bend+.045*swing,
    dip:(pickup?.24:.07)*bend-.04*swing,shiftX:10*lift-31*swing};
}
function releasedPosition(plan,age,index,outdoor,dead=false){
  const {x,y,tx,ty,pickup,armed,unit,side}=plan;
  const scale=outdoor?outdoorDelivery.newbornScale:1;
  if(dead)return {x:tx,y:ty,scale};
  const {release,flight:duration,bounce:rebound}=tossTiming;
  const {lift,swing}=rejectionBeat(Math.min(age,birthTiming.born+release));
  const flight=age-birthReleaseAt(index);
  const p=infantProgress(flight/duration);
  const arc=4*p*(1-p);
  const px=pickup?x+((plan.motherX??x)-x)*lift+unit*(side*19*lift-54*swing):x;
  const py=pickup?y+((plan.motherY??(y-scale*73))-y)*lift-(39*lift+17*swing)*unit:y;
  const height=armed?(pickup?95:68):48;
  const bounce=Math.sin(Math.PI*infantProgress((flight-duration)/rebound));
  return {x:px+(tx-px)*p,y:py+(ty-py)*p-scale*(height*arc+9*bounce),scale,
    held:pickup&&lift>0&&flight<0,tilt:-(pickup?.2*lift*(1-p):0)-.66*arc+.1*bounce,airborne:pickup&&lift>0&&p<1||flight>0&&flight<duration+rebound};
}
function restingPosition(child){
  if(child.away)return;
  if(child.stillborn&&child.restPoint)return {x:child.restPoint[0],y:child.restPoint[1]};
  return child.floor;
}
function freeCot(family,child){
  const preferred=family.children.indexOf(child);
  const occupied=family.children.filter(c=>c!==child).map(restingPosition).filter(Boolean);
  const clearance=i=>Math.min(...occupied.map(p=>Math.hypot(p.x-cotPositions[i][0],p.y-cotPositions[i][1])));
  if(clearance(preferred)>=childSpacing)return preferred;
  const slots=[...cotPositions.keys()];
  return slots.find(i=>clearance(i)>=childSpacing)??slots.sort((a,b)=>clearance(b)-clearance(a))[0];
}
export function cotFor(family,child){
  const [x,y]=cotPositions[freeCot(family,child)];
  return {x,y};
}

// Use the living newborn's throw, without creating an abandonment or impact.
// Only the selected slot needs saving. Derive the arc from the loss clock.
export function prepareStillbirthCast(family){
  const {loss,children}=family;
  const child=children.at(-1);
  if(!child?.stillborn||!child.rejectedAtBirth||child.away||!child.restPoint)return;
  if(!Number.isInteger(loss.cot)||!cotPositions[loss.cot])loss.cot=freeCot(family,child);
}
export function stillbirthCast(family,now,kind,missing,unit){
  const t=stillbirthCastAge(family.loss,now);
  if(t<0)return;
  const child=family.children.at(-1);
  const destination=cotPositions[family.loss.cot];
  if(!destination||!child?.stillborn||!child.rejectedAtBirth||child.away||!child.restPoint)return;
  const [x,y]=child.restPoint,[tx,ty]=destination;
  const armed=hasUsableArm(kind,missing);
  const plan={x,y,tx,ty,armed,pickup:armed,unit,side:supportingSide(missing)};
  const age=birthTiming.born+t;
  const pos=releasedPosition(plan,age,0,false);
  pos.tilt=Math.PI/2;
  return {child,pos,destination,released:t>=tossTiming.release,
    motion:t>=.16?rejectionSwing(plan,age,kind):undefined};
}

export function rebuffMotion(care,now,kind){
  const t=now-care.start;
  if(care.action==='toss'&&care.armed)return rejectionSwing({armed:true,pickup:true},birthTiming.born+t,kind);
  const side=care.side;
  const contact=rebuffContact(care);
  const wind=easeRejection((t-.15)/.53);
  const hit=easeRejection((t-contact+.22)/.22);
  const back=easeRejection((t-contact-.1)/.55);
  const push=hit-back;
  return {clip:care.armed?(side<0?'swatLeft':'swatRight'):null,
    frame:Math.round(lastMotionFrame*(.5-.5*wind+hit-.5*back)),
    tilt:side*(.16*push-.08*(wind-hit)),width:1+.07*push,height:1-.08*push,
    shiftX:side*((care.armed?14:35)*push-11*(wind-hit)),dip:.14*push};
}
function rebuffedPosition(care,now,dead=false){
  const age=now-care.start;
  const flight=age-rebuffContact(care);
  if(care.action==='toss'){
    const pos=releasedPosition({...care,pickup:care.armed},birthTiming.born+age,0,false,dead);
    // Keep a floor projection in case a command or death interrupts the arc.
    const floorY=dead?care.ty:care.y+(care.ty-care.y)*infantProgress(flight/tossTiming.flight);
    return {...pos,floorY,rebuffed:true,hit:flight>=0};
  }
  // Older saves can already have a fatal hit at the start of the arc.
  if(dead)return {x:care.tx,y:care.ty,floorY:care.ty,scale:1,rebuffed:true,hit:true};
  const p=infantProgress(flight/strikeFlight);
  const arc=p*(1-p)*4;
  const floorY=care.y+(care.ty-care.y)*p;
  return {x:care.x+(care.tx-care.x)*p,y:floorY-36*arc,floorY,
    tilt:care.side*(arc*.9+.28*p*(1-easeRejection((flight-strikeFlight)/.5))),scale:1,rebuffed:true,hit:flight>=0};
}
export function settleRejection(family){
  for(const {id,tx,ty} of family.delivery.releases??[]){
    const child=family.children.find(c=>c.id===id);
    if(child&&!child.away&&(!child.dead||child.maternalDeath))child.floor={x:tx,y:ty};
  }
}
export function advanceChildPositions(family,now,dt,scene){
  const {layout,origin}=scene;
  const dependent=youngestDependent(family,now);
  const occupied=[],moving=[];
  // A common interpolation fraction preserves the siblings' left-to-right order.
  let longest=0;
  if(layout)for(const p of layout.values()){
    const target=p.target;
    if(target)longest=Math.max(longest,Math.hypot(p.x-target.x,p.y-target.y));
  }
  const progress=longest?Math.min(1,dt*240/longest):1;
  // Keep the exit clear even before the newborn is registered.
  if(origin)occupied.push({x:origin[0],y:origin[1]});
  const reservedCot=cotPositions[family.loss?.cot];
  if(reservedCot)occupied.push({x:reservedCot[0],y:reservedCot[1]});
  for(const [i,c] of family.children.entries()){
    if(c.away){floorWalks.delete(c);continue;}
    const newborn=family.delivery?.child.id===c.id;
    if(newborn&&origin&&careEligible(c)){
      c.floor={x:origin[0],y:origin[1]};
      continue;
    }
    const special=layout?.get(c.id);
    if(special){
      const {x,y,floorY,target}=special;
      c.floor=target?{x:x+(target.x-x)*progress,y:y+(target.y-y)*progress}:{x,y:floorY??y};
    }
    // The bottle tracks the child. Keep the pair still unless the parent walks into them.
    const drinking=c===scene.drinking&&!nearParent(c.floor,scene);
    if(c===dependent||c===scene.reserved||drinking||!careEligible(c)||special||family.care?.id===c.id){
      floorWalks.delete(c);
      const pos=childLocation(c,i,family,now,origin);
      if(c.dead&&!c.stillborn&&!c.floor)c.floor={x:pos.x,y:pos.y};
      occupied.push(pos);
      if(c.lowerTo)occupied.push(c.lowerTo);
    }else moving.push(c);
  }
  if(!moving.length)return;
  if(moving.length>1)moving.sort((a,b)=>(a.floor?.x??scene.x)-(b.floor?.x??scene.x));
  const targets=childTargets(scene,occupied,moving,family.care?.watchPose);
  moveSiblings(moving,targets,occupied,scene,dt);
}
function moveSiblings(moving,targets,occupied,scene,dt){
  const gaps=[];
  let previousX,starts=0;
  for(const [i,c] of moving.entries()){
    const target=targets[i]??c.floor??{x:42+i*childSpacing,y:495};
    const start=c.floor?.x??target.x;
    const wasWalking=floorWalks.has(c);
    stepFloorWalk(c,target,dt,scene,starts*.11,occupied);
    if(!wasWalking&&floorWalks.has(c))starts++;
    if(i)gaps[i]=Math.min(childSpacing,start-previousX+dt*60);
    previousX=start;
  }
  // After a bath or a cuddle several children can start on the same vertical
  // line. Restore only the spacing that can be opened in this step at either wall.
  if(!dt||moving.length<2)return;
  for(let i=1;i<moving.length;i++){
    const pos=moving[i].floor;
    pos.x=Math.max(pos.x,moving[i-1].floor.x+gaps[i]);
  }
  const last=moving.at(-1).floor;
  last.x=Math.min(858,last.x);
  for(let i=moving.length-2;i>=0;i--){
    const pos=moving[i].floor;
    pos.x=Math.min(pos.x,moving[i+1].floor.x-gaps[i+1]);
  }
}
export function childLocation(child,index,family,now,birthOrigin=null){
  const outdoor=child.away;
  if(child.stillborn&&child.restPoint){
    const [x,y]=child.restPoint;
    return {x,y,scale:outdoor?outdoorDelivery.newbornScale:1};
  }
  const delivery=family.delivery;
  const order=delivery?.releases?.findIndex(r=>r.id===child.id)??-1;
  if(order>=0&&(!child.dead||child.maternalDeath))return releasedPosition(delivery.releases[order],deliveryMotionAge(delivery,now),order,outdoor,child.dead);
  if(!outdoor&&child.floor){
    if(child.lowerTo&&needsNewbornSupport(child,now))return {...child.floor,scale:1,held:true};
    return {...child.floor,scale:1};
  }
  const position=outdoor?[157,265]:cotPositions[index];
  const scale=outdoor?outdoorDelivery.newbornScale:1;
  if(delivery?.child.id!==child.id)return {x:position[0],y:position[1],scale};
  const p=infantProgress((now-child.bornAt)/(birthTiming.done-birthTiming.born));
  const from=birthOrigin??standardBirthOrigin(outdoor,450,420);
  return {x:from[0]+(position[0]-from[0])*p,y:from[1]+(position[1]-from[1])*p,scale};
}
// Scene coordinates for the foreground child and for the shared speech bubble.
// Pillow offsets follow the curved quilt edge. A supine Buna mother's head
// rests left of centre, leaving space for two children on her right.
const familyPillows={
  normal:{pair:[[-86,33],[86,33]],three:[[-124,26],[-64,39],[88,33]]},
  buna:{pair:[[-114,16],[80,54]],three:[[-118,16],[53,49],[113,47]]},
  floor:{pair:[[-94,5],[94,5]],three:[[-166,5],[-94,5],[94,5]]}
};
export function familyLayout(family,now,location,x,y,kind,scale,arms,missing=0){
  if(!family?.children.length)return;
  if(location){
    const layout=new Map();
    const children=family.children.filter(careEligible)
      .sort((a,b)=>(a.floor?.x??x)-(b.floor?.x??x));
    const bed=location==='bed';
    const center=bed?x:Math.min(900-155,Math.max(children.length===3?208:155,x));
    const slots=bed?familyPillows[kind==='buna'?'buna':'normal']:familyPillows.floor;
    const offsets=children.length===3?slots.three:slots.pair;
    const quiltScale=bed&&kind==='buna'?Math.max(1,scale):1;
    children.forEach((child,i)=>{
      const [dx,rise]=offsets[i];
      const headLift=bed&&isBunaInfant(child.kind)?8:0;
      const pillow={x:center+dx,y:y-rise*quiltScale-headLift};
      const pos=child.floor??pillow;
      const distance=Math.hypot(pillow.x-pos.x,pillow.y-pos.y);
      // Only draw behind the quilt after reaching the pillow.
      layout.set(child.id,{x:pos.x,y:pos.y,target:pillow,scale:bed?.82+.18*infantProgress(distance/90):1,
        sleep:true,bed:bed&&distance<1});
    });
    return layout;
  }
  const care=family.care;
  if(!care?.arrived||care.bySide)return;
  const i=family.children.findIndex(c=>c.id===care.id);
  if(i<0)return;
  const layout=new Map();
  const child=family.children[i];
  if(care.type==='rebuff'){
    if(rebuffTarget(care,child))layout.set(child.id,rebuffedPosition(care,now,child.dead));
    return layout;
  }
  const age=now-care.start-careRules.approach;
  const from=care.pickup??childLocation(child,i,family,now);
  const sway=Math.sin(age*Math.PI);
  const low=kind==='buna'||!arms;
  let dx=-82,dy=0,tilt=0;
  switch(care.type){
    case 'talk':
      if(care.watchPose)dx=(care.watchPose==='watchRight'?1:-1)*(90+24/scale);
      break;
    case 'rock':dx=16*sway;dy=-32;tilt=.24*sway;break;
    case 'pride':dx=-15;dy=-40;break;
    case 'nuzzle':{
      const mirror=!low&&missing&limbs.leftArm?-1:1;
      dx=mirror*(low?-68:-63+3*sway);
      dy=low?-12:-77-2*sway;
      tilt=mirror*(-.18+.08*sway);
      break;
    }
    case 'nurse':
      // Keep the back upright between the arms, or clear of a prone mother's face.
      dx=low?(kind==='buna'?56:52):-8;
      dy=low?8:-9;
      tilt=.035+.018*Math.sin(age*3);
      break;
  }
  const travelX=x+dx*scale-from.x,travelY=y+dy*scale-from.y;
  const p=infantProgress(age/Math.max(.65,Math.hypot(travelX,travelY)/255));
  layout.set(child.id,{x:from.x+travelX*p,y:from.y+travelY*p,
    scale:1,tilt:tilt*p,nurse:care.type==='nurse',
    held:!low&&p>0&&['rock','pride','nuzzle'].includes(care.type)});
  return layout;
}
