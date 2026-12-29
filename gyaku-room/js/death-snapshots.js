import { paintPlacedInfant } from './family-scene.js';
import { drawPetSheet, drawToiletMark } from './room-painter.js';
import { loweredHeadPosition } from './character-painter.js';
import { heatPresentation } from './summer-heat.js';
import { lifePresentation } from './life-motion.js';
import { drawChokingObservation } from './events/new-year/mochi-art.js';
import { drawExplosionObservation } from './events/new-year/lucky-bag.js';

// Cause illustrations use the same static actors and time as other observation cards.
export function drawDeathSnapshot(ctx,painter,id,{actor,drawCharacter,infant,redraw,landscape}){
  function floor(){
    painter.line(12,216,308,216,'#c4c7b680',2);
  }
  // Ground the resting sprite on its shadow, as in an ordinary idle frame.
  function collapsed(x,y,{face,...options}){
    actor({x,y,pose:'collapsed',face,spriteScale:1,ordinary:{face,dip:0,tilt:0,width:1,height:1},...options});
  }
  ctx.save();
  switch(id){
    case 'death.injury':
      floor();
      ctx.save();ctx.translate(216,144);ctx.rotate(.20);ctx.translate(-216,-144);
      actor({x:207,y:212,pose:'sit',damage:72,face:'hurt',spriteScale:.86});
      ctx.restore();
      painter.drawPokeFist(109,104,-1.41,1.64);
      break;
    case 'death.hunger':
      floor();
      collapsed(187,186,{face:'despair'});
      painter.drawTapasta(86,181,1.82,false);
      break;
    case 'death.choking':
      floor();
      drawChokingObservation(ctx,drawCharacter);
      break;
    case 'death.poisoning':
      floor();
      collapsed(204,185,{face:'hurt'});
      painter.drawTapasta(71,180,1.77,.85,'poisonFeed');
      break;
    case 'death.childbirth':
      floor();
      collapsed(148,193,{face:'cry',sex:'female',damage:46,spriteScale:1.05});
      paintPlacedInfant(ctx,infant,{pose:'sit',face:'cry',bare:true,frame:0},
        {x:223,y:229,scale:1,tilt:0},'floor',0,false,redraw);
      break;
    case 'death.toiletEating':
      floor();
      actor({...loweredHeadPosition({x:141,y:168},false,'normal',.98),face:'despair',
        pose:'collapsed',spriteScale:.98,eatingToiletMark:true});
      drawToiletMark(ctx,painter,{x:127,y:183},1.12);
      drawToiletMark(ctx,painter,{x:68,y:208},.92);
      break;
    case 'death.toiletBlocked':
      ctx.save();ctx.translate(160,111);ctx.scale(1.50,1.42);ctx.translate(-767,-500);
      drawPetSheet(ctx,painter);
      ctx.restore();
      actor({x:153,y:195,kind:'buna',pose:'supine',face:'hurt',t:.46,spriteScale:1.02});
      break;
    case 'death.cold':
      landscape(ctx,'winter',2.3);
      collapsed(163,209,{face:'despair',sex:'female',damage:90});
      for(const [x,y] of [[32,39],[137,22],[67,73],[273,46],[250,195],[110,180],[205,64],[67,220]])
        painter.ellipse(x,y,5,5,'#ffffffdc');
      break;
    case 'death.heatstroke':
      landscape(ctx,'summer',.27);
      collapsed(161,216,{...heatPresentation('normal',0,94),damage:94,t:.27});
      break;
    case 'death.explosion':
      floor();
      ctx.save();ctx.translate(221,130);ctx.rotate(.49);ctx.translate(-221,-130);
      actor({x:212,y:184,pose:'open',face:'hurt',spriteScale:.78});
      ctx.restore();
      drawExplosionObservation(ctx);
      break;
    case 'death.lifespan':
      painter.drawCloudBed(159,184,.91);
      actor({...lifePresentation({minute:60,age:5.68,brazen:false},'normal'),x:162,y:182,spriteScale:1,t:5.68});
      break;
  }
  ctx.restore();
}
