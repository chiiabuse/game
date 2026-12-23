import { eventSchedule } from './events/event-manager.js';
import { lifePresentation } from './life-motion.js';
import { lifespanResultAt } from './lifespan.js';
import { drawOutdoorScene, drawIndoorOutdoorItems, outdoorWindow } from './outdoor-scene.js';
import { ballFloorY } from './ball-play.js';
import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter } from './character-painter.js';
import { createRoomPainter } from './room-painter.js';
import { deathUtterance } from './death-sequence.js';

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
    const left=Math.max(0,Math.min(900-width,x-width/2));
    const top=Math.max(0,Math.min(620-height,y-height*.76));
    ctx.setTransform(1,0,0,1,-left,-top);
    drawRoom({season:scene.season,weatherTime:scene.elapsed,night:finalScene.night,boxPresent:scene.boxPresent,blanketPresent,bedOffset,crumbsEaten:finalScene.crumbsEaten,toiletMarks,toiletScale:profile.baby?.65:profile.spriteScale});
    if(finalScene.outdoors)drawIndoorOutdoorItems(ctx,painter,{position:{x:finalScene.x,y:finalScene.y},originalKind,kind,baby:profile.baby,spriteScale:profile.spriteScale,toyPresent,sasumataPresent,pochettePresent});
    if(ballX!==null)painter.drawBall(ballX,ballFloorY);
    const renderCharacter=finalScene.outdoors?frame=>drawOutdoorScene(ctx,drawCharacter,frame):drawCharacter;
    const natural=vitals.cause==='lifespan';
    const supine=kind==='buna'&&finalScene.pose==='supine';
    const appearance=natural
      ?lifePresentation({minute:60,age:lifespanResultAt,sleep:finalScene.sleep},kind,supine)
      :{pose:supine?'supine':'collapsed',face:'despair'};
    const anchor=renderCharacter({
      ...appearance,
      futonX:natural&&finalScene.sleep==='bed'?485+bedOffset:null,
      kind,originalKind,sex:scene.individual?.sex,baby:profile.baby,spriteScale:profile.spriteScale,x,y,t:0,dead:true,
      damage:vitals.damage,missingLimbs:vitals.missingLimbs,toyPresent,pochettePresent,capePresent,sasumataPresent
    });
    bubble.hidden=natural;
    bubble.textContent=natural?'':deathUtterance(kind);
    bubble.style.left=(anchor.x-left)/width*100+'%';
    bubble.style.top=(anchor.y-top)/height*100+'%';
  }

  return snapshot=>{
    scene=snapshot;
    const gift=scene.eventGift;
    outfit=gift?.worn?eventSchedule.find(event=>event.season===scene.season&&event.gift?.id===gift.id)?.gift?.outfit:undefined;
    drawScene();
  };
}
