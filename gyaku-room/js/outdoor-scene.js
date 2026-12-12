import { shiverOffset } from './outdoor-state.js';
import { characterDimensions, heldToyScale, loosePochetteLayout } from './character-painter.js';
import { pochetteIsWorn } from './item-attachment.js';
import { drawSasumata, sasumataDrawScale } from './sasumata.js';

// Draw behind the existing window's glass and mullions, using the actual character painter.
export const outdoorWindow={x:105,y:65,width:247,height:215,characterX:255,characterY:286,scale:.66,babyScale:.9};
export function drawOutdoorScene(ctx,drawCharacter,frame){
  const g=outdoorWindow;
  const scale=frame.baby?g.babyScale:g.scale;
  ctx.save();ctx.beginPath();ctx.rect(g.x,g.y,g.width,g.height);ctx.clip();
  ctx.translate(g.characterX,g.characterY);ctx.scale(scale,scale);
  if(frame.freezing)ctx.translate(shiverOffset(frame.t),0);
  else if(frame.cold){ctx.translate(Math.sin(frame.t*23)*1.4,0);}
  const anchor=drawCharacter({...frame,toyPresent:false,sasumataPresent:false,pochettePresent:Boolean(frame.pochettePresent&&pochetteIsWorn(frame.kind,frame.baby)),x:0,y:0,target:{x:0,y:0},key:'look',futonX:null,reaction:null,afterglow:frame.afterglow?.step.type==='nannare'?frame.afterglow:null});
  ctx.restore();
  ctx.save();ctx.fillStyle='#d7e1db22';ctx.fillRect(g.x,g.y,g.width,g.height);
  ctx.fillStyle='#edeadd';ctx.fillRect(220,65,9,218);ctx.fillRect(104,170,249,8);ctx.restore();
  return {x:g.characterX+anchor.x*scale,y:g.characterY+anchor.y*scale};
}

// Loose gifts remain owned, but stay on the room floor while the individual is outside.
export function drawIndoorOutdoorItems(ctx,painter,{position,originalKind,kind=originalKind,baby,spriteScale,toyPresent,sasumataPresent,pochettePresent}){
  const {x,y}=position;
  if(pochettePresent&&!pochetteIsWorn(kind,baby))painter.drawPochette(x+loosePochetteLayout.x,y+loosePochetteLayout.y,loosePochetteLayout.scale);
  if(!toyPresent&&!sasumataPresent)return;
  const dimensions=characterDimensions(baby,originalKind,'stand',spriteScale);
  if(toyPresent)painter.drawKumacha(x-dimensions.width*.28,y-49*heldToyScale,heldToyScale);
  if(sasumataPresent)drawSasumata(ctx,x-30,y+9,sasumataDrawScale(dimensions.height),{floor:true});
}
