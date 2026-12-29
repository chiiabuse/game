import { quietArrival } from './command-gestures.js';
import { winterShiver } from './daily-motion.js';
import { seasonClip } from './season-motion.js';
import { drawSeasonFigure } from './season-props.js';
import { gestureMotion, protestMotion } from './ordinary-motion.js';
import { shiverOffset } from './outdoor-state.js';
import { characterDimensions, heldToyScale, bearFeet, loosePochetteLayout } from './character-painter.js';
import { pochetteIsWorn } from './item-attachment.js';
import { drawSasumata, sasumataDrawScale } from './sasumata.js';

// Draw behind the existing window's glass and mullions, using the actual character painter.
export const outdoorWindow={x:105,y:65,width:247,height:215,characterX:255,characterY:286,scale:.66,babyScale:.9};
// Keep the face in one pane, with the newborn just above the sill.
export const outdoorDeliveryY=253;
export const outdoorDelivery={
  seated:{x:282,scale:.455},supine:{x:213,scale:.52},
  newbornY:outdoorWindow.y+outdoorWindow.height-1,newbornScale:.52
};
export function outdoorDeliveryView(kind){
  return kind==='buna'?outdoorDelivery.supine:outdoorDelivery.seated;
}
function outdoorFigureWidth(frame){
  return frame.seasonal||frame.heat!=null
    ?characterDimensions(frame.baby,frame.kind,frame.pose,frame.spriteScale).width:0;
}
export function drawOutdoorScene(ctx,drawCharacter,frame){
  const g=outdoorWindow;
  const delivery=frame.delivery||frame.stillbornOutside?outdoorDeliveryView(frame.kind):null;
  const scale=delivery?.scale??(frame.baby?g.babyScale:g.scale);
  ctx.save();ctx.beginPath();ctx.rect(g.x,g.y,g.width,g.height);ctx.clip();
  frame.drawChildren?.(false);
  ctx.save();
  const baseY=delivery?outdoorDeliveryY:g.characterY;
  const special=frame.seasonal;
  const heating=frame.heat!=null;
  const width=outdoorFigureWidth(frame);
  const margin=width*scale*.5;
  const shift=special?.shift??(frame.kind==='buna'&&frame.heat>0?-70:frame.heat>=2?29:30);
  const cx=special||heating?Math.max(g.x+margin,Math.min(g.x+g.width-margin,g.characterX+shift)):(delivery?.x??g.characterX);
  ctx.translate(frame.away?g.x-300:cx,baseY);ctx.scale(scale,scale);
  const anchor=drawOutdoorFigure(ctx,drawCharacter,frame,width,!!delivery);
  ctx.restore();
  frame.drawChildren?.(true);
  ctx.restore();
  ctx.save();ctx.fillStyle='#d7e1db22';ctx.fillRect(g.x,g.y,g.width,g.height);
  ctx.fillStyle='#edeadd';ctx.fillRect(220,65,9,218);ctx.fillRect(104,170,249,8);ctx.restore();
  return {x:cx+anchor.x*scale,y:baseY+anchor.y*scale};
}

// The room and outdoor observation cards share the pose, not the glass or window frame.
export function drawOutdoorFigure(ctx,drawCharacter,frame,width=outdoorFigureWidth(frame),delivery=false){
  const special=frame.seasonal,heating=frame.heat!=null;
  if(frame.freezing)ctx.translate(shiverOffset(frame.t),0);
  else if(frame.cold){ctx.translate(Math.sin(frame.t*23)*1.4*winterShiver(frame.t),0);}
  const ordinary=special?seasonClip(special,frame.kind,frame.missingLimbs):frame.cold&&!frame.freezing
    ?frame.kind!=='buna'&&frame.pose==='stomp'?protestMotion(frame.t):gestureMotion(frame.kind,'cold',frame.pose,frame.t,frame.missingLimbs)
    :null;
  const arrival=!ordinary&&!delivery&&!heating&&!frame.dead&&!frame.freezing&&!frame.overheated&&
    !frame.despairActive&&!frame.poisonedWobble&&!frame.afterglow&&Number.isFinite(frame.arrivalAge)
      ?quietArrival(frame.arrivalAge,false):null;
  const draw=()=>drawCharacter({...frame,ordinary:frame.ordinary??ordinary??arrival,toyPresent:false,sasumataPresent:false,pochettePresent:Boolean(frame.pochettePresent&&pochetteIsWorn(frame.kind,frame.baby)),x:0,y:0,target:{x:0,y:0},key:'look',futonX:null,reaction:null,afterglow:frame.afterglow?.step.type==='nannare'?frame.afterglow:null});
  return special?drawSeasonFigure(ctx,frame,width/224,draw):draw();
}

// Loose gifts remain owned, but stay on the room floor while the individual is outside.
export function drawIndoorOutdoorItems(ctx,painter,{position,originalKind,kind=originalKind,baby,spriteScale,toyPresent,restingBear,sasumataPresent,pochettePresent}){
  const {x,y}=position;
  if(pochettePresent&&!pochetteIsWorn(kind,baby))painter.drawPochette(x+loosePochetteLayout.x,y+loosePochetteLayout.y,loosePochetteLayout.scale);
  if(!toyPresent&&!sasumataPresent)return;
  const dimensions=characterDimensions(baby,originalKind,'stand',spriteScale);
  if(toyPresent)painter.drawKumacha(restingBear?.x??x-dimensions.width*.28,restingBear?.y??y-bearFeet,heldToyScale);
  if(sasumataPresent)drawSasumata(ctx,x-30,y+9,sasumataDrawScale(dimensions.height),{floor:true});
}
