import { eventSchedule } from './events/event-manager.js';
import { lifePresentation } from './life-motion.js';
import { lifespanResultAt } from './lifespan.js';
import { drawOutdoorScene, drawIndoorOutdoorItems, outdoorWindow } from './outdoor-scene.js';
import { ballFloorY } from './ball-play.js';
import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter } from './character-painter.js';
import { createRoomPainter } from './room-painter.js';
import { deathUtterance } from './death-sequence.js';
import { childLocation, familyLayout, infantSize } from './family-layout.js';
import { drawChildren, paintFamily } from './family-scene.js';
import { futonCenter } from './futon-sleep-art.js';

// Keep the usual close-up where possible. Move the crop before scaling it
// so a distant infant stays in the photo without moving anyone in the room.
function resultView({width,height},x,y,family,layout,now){
  let l=Math.max(0,x-150),r=Math.min(900,x+150),t=Math.max(0,y-225),b=Math.min(620,y+40);
  family?.children.forEach((child,i)=>{
    const pos=layout?.get(child.id)??childLocation(child,i,family,now);
    const radius=infantSize.width*pos.scale/2+10;
    l=Math.min(l,pos.x-radius);
    r=Math.max(r,pos.x+radius);
    t=Math.min(t,pos.y-infantSize.height*pos.scale-10);
    b=Math.max(b,pos.y+12);
  });
  const scale=Math.min(1,width/(r-l),height/(b-t));
  function crop(center,size,low,high,limit){
    if(size>limit)return (limit-size)/2;
    return Math.max(0,Math.min(limit-size,Math.max(high-size,Math.min(low,center))));
  }
  const left=crop(x-width/scale/2,width/scale,l,r,900);
  const top=crop(y-height/scale*.76,height/scale,t,b,620);
  return {scale,left,top};
}

export function createResultScene(canvas,bubble){
  canvas.width=500;
  canvas.height=330;
  const ctx=canvas.getContext('2d');
  const painter=createCanvasPainter(ctx);
  const {drawRoom}=createRoomPainter(ctx,painter);
  // Async sprite redraws must use the displayed run, not the active room or date.
  let outfit;
  const drawCharacter=createCharacterPainter(ctx,painter,drawScene,false,()=>outfit);
  let scene=null;

  function drawScene(){
    if(!scene)return;
    const {kind,originalKind,profile,vitals,finalScene,toyPresent,pochettePresent,capePresent,sasumataPresent,blanketPresent,bedOffset,ballX,toiletMarks}=scene;
    const x=finalScene.outdoors?outdoorWindow.characterX:Math.max(85,Math.min(815,finalScene.x));
    const y=finalScene.outdoors?outdoorWindow.characterY:Math.max(205,Math.min(575,finalScene.y));
    const {width,height}=canvas;
    const {pregnancy,elapsed}=scene;
    const natural=vitals.cause==='lifespan';
    const sleep=natural&&!finalScene.outdoors&&finalScene.sleep;
    const futonX=sleep==='bed'?futonCenter.x+bedOffset:null;
    const layout=sleep?familyLayout(pregnancy,elapsed,sleep,futonX??x,futonX===null?y:futonCenter.y,kind,profile.spriteScale):null;
    const {scale,left,top}=resultView(canvas,x,y,pregnancy,layout,elapsed);
    ctx.setTransform(scale,0,0,scale,-left*scale,-top*scale);
    if(left<0){
      ctx.fillStyle='#e6e3d5';
      ctx.fillRect(left,top,width/scale,height/scale);
    }
    const infants=(outdoors,front)=>drawChildren(ctx,pregnancy,elapsed,finalScene.night,outdoors,null,null,layout,front,false,-Infinity,drawScene);
    drawRoom({season:scene.season,weatherTime:scene.elapsed,night:finalScene.night,boxPresent:scene.boxPresent,blanketPresent,bedOffset,crumbsEaten:finalScene.crumbsEaten,toiletMarks,toiletScale:profile.baby?.65:profile.spriteScale});
    if(finalScene.outdoors)drawIndoorOutdoorItems(ctx,painter,{position:{x:finalScene.x,y:finalScene.y},originalKind,kind,baby:profile.baby,spriteScale:profile.spriteScale,toyPresent,sasumataPresent,pochettePresent});
    if(ballX!==null)painter.drawBall(ballX,ballFloorY);
    infants(false,false);
    const renderCharacter=finalScene.outdoors?frame=>drawOutdoorScene(ctx,drawCharacter,frame):drawCharacter;
    const supine=kind==='buna'&&finalScene.pose==='supine';
    const appearance=natural
      ?lifePresentation({minute:60,age:lifespanResultAt,sleep:finalScene.sleep},kind,supine)
      :{pose:supine?'supine':'collapsed',face:'despair'};
    const anchor=renderCharacter({
      ...appearance,
      futonX,
      siblings:futonX!==null&&layout?.size?()=>paintFamily(ctx,layout,pregnancy,elapsed,null,true,drawScene):undefined,
      drawChildren:front=>infants(true,front),
      kind,originalKind,sex:scene.individual?.sex,baby:profile.baby,spriteScale:profile.spriteScale,x,y,t:0,dead:true,
      damage:vitals.damage,missingLimbs:vitals.missingLimbs,toyPresent,pochettePresent,capePresent,sasumataPresent
    });
    paintFamily(ctx,layout,pregnancy,elapsed,null,false,drawScene);
    infants(false,true);
    bubble.hidden=natural;
    bubble.textContent=natural?'':deathUtterance(kind);
    bubble.style.left=(anchor.x-left)*scale/width*100+'%';
    bubble.style.top=(anchor.y-top)*scale/height*100+'%';
  }

  return snapshot=>{
    scene=snapshot;
    const gift=scene.eventGift;
    outfit=gift?.worn?eventSchedule.find(event=>event.season===scene.season&&event.gift?.id===gift.id)?.gift?.outfit:undefined;
    drawScene();
  };
}
