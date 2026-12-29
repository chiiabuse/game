import { drawSeasonWeather, seasonSky } from './season-art.js';
import { mildSpeechFrame } from './season-motion.js';
import { drawAcorn } from './season-props.js';
import { createRoomPainter } from './room-painter.js';
import { drawDeathSnapshot } from './death-snapshots.js';
import { ballFloorY } from './ball-play.js';
import { ordinaryMotion } from './ordinary-motion.js';
import { travelBeat } from './daily-motion.js';
import { grievingPose, farewellLayout } from './stillbirth.js';
import { cradleMotion, supportingSide } from './newborn-carry.js';
import { rebuffMotion, familyLayout } from './family-layout.js';
import { paintCrush, paintRemoval, paintPlacedInfant, paintFamily } from './family-scene.js';
import { crushPlan } from './infant-crush.js';

// Frame the outdoor action from beyond the window so the rails don't cover the actors.
export function drawObservationLandscape(ctx,season,t=2.2){
  ctx.save();ctx.translate(0,season==='summer'?-37:-19);ctx.scale(320/247,320/247);
  ctx.drawImage(seasonSky(season,false),0,0,247,215);
  drawSeasonWeather(ctx,season,false,t);
  ctx.restore();
}

// Static frames use local actors and a fixed clock. Never read the active family or roll gameplay RNG.
export function drawObservationSnapshot(ctx,painter,drawCharacter,id,redraw,drawVisitor){
  const death=id.startsWith('death.');
  const defaults=death?{sex:'male',t:.5}:{sex:'female',t:.2};
  function actor(options){
    const frame={kind:'normal',baby:false,key:'look',missingLimbs:0,...defaults,
      spriteScale:.88,pose:'stand',face:'smile',x:160,y:217,...options};
    return drawCharacter({...frame,target:{x:frame.x,y:frame.y}});
  }
  const infant={id:1,kind:'red',bornAt:0,away:false,floor:{x:160,y:217}};
  function baby(x,y,scale,face,pose='sit',child=infant,tilt=0){
    const look={pose,face,bare:false,frame:pose==='walkRight'?3:0};
    paintPlacedInfant(ctx,child,look,{x,y,scale,tilt},tilt?'care':'floor',0,false,redraw);
  }
  function marks(path){
    ctx.save();
    ctx.lineCap='round';ctx.lineWidth=2.5;ctx.strokeStyle='#765b50';
    ctx.stroke(new Path2D(path));
    ctx.restore();
  }
  function windowView(season,x,y,scale,glint=false){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    createRoomPainter(ctx,painter).drawRoom({season,weatherTime:2.2,night:false,blanketPresent:false,
      boxPresent:false,bedOffset:0,crumbsEaten:true});
    if(glint)paintRemoval(ctx,painter,{child:{...infant,dead:true},origin:infant.floor,start:0},3.255);
    ctx.restore();
  }
  if(death)return drawDeathSnapshot(ctx,painter,id,{actor,drawCharacter,infant,redraw,landscape:drawObservationLandscape});
  ctx.save();
  switch(id){
    case 'family.scoldCry':
      actor({kind:'evil',x:214,y:225,pose:'watchLeft',face:'angry'});
      baby(63,213,1.16,'cry');
      marks('M135 145l-14 1 M135 137l-15 -5 M138 129l-9 -8');
      break;
    case 'reaction.noticeMissing':
      windowView('winter',-60,-26,.75,true);
      actor({kind:'evil',x:233,y:230,pose:'sit',face:'neutral',spriteScale:.8});
      break;
    case 'behavior.springWarmth':
    case 'behavior.autumnLeaves': {
      const spring=id==='behavior.springWarmth';
      const season=spring?'spring':'autumn',t=spring?1.65:1.95;
      drawObservationLandscape(ctx,season);
      actor({x:157,y:221,spriteScale:.87,t,...mildSpeechFrame(season,t,'normal',0,false)});
      break;
    }
    case 'reaction.siblingShock': {
      const child={...infant,dead:true,crushed:true,diedAt:12};
      const scene=crushPlan(child,'normal',false,240,200,1,{x:76,y:177},()=>0);
      ctx.save();ctx.translate(1,8);ctx.scale(1.05,1.05);
      paintCrush(ctx,painter,scene,12.4,1.19,redraw);
      ctx.restore();
      baby(235,209,1.83,'surprise','sit',{...infant,kind:'white'});
      break;
    }
    case 'family.indifferent':
      actor({kind:'evil',pose:'sit',x:211,face:'neutral'});
      baby(66,212,1.24,'despair','sit',{...infant,dead:true,crushed:true});
      break;
    case 'family.follow':
      actor({kind:'evil',pose:'walkRight',stride:travelBeat('evil',26),face:'neutral',x:204,y:195,spriteScale:.78,t:.7});
      baby(68,215,1.28,'worried','walkRight');
      marks('M24 184l-9 -3 M24 193l-11 0');
      break;
    case 'family.rebuff': {
      const care={action:'toss',start:0,armed:true,side:-1};
      actor({kind:'evil',pose:'sit',face:'angry',x:216,y:222,spriteScale:.85,ordinary:rebuffMotion(care,1.65,'evil')});
      baby(63,100,1.14,'cry','sit',infant,-.54);
      marks('M104 46q12 1 21 9 M107 38q12 1 19 7');
      break;
    }
    case 'family.stillbirth': {
      const child={...infant,dead:true,stillborn:true,restPoint:[65,210]};
      const hold={child,age:3.8,lifting:true,lift:1};
      const {pose,face,ordinary}=grievingPose(hold,null,9,false);
      const layout=farewellLayout(hold,160,217,1,supportingSide(0));
      ctx.translate(160,215);ctx.scale(.91,.91);ctx.translate(-160,-215);
      const mother=actor({originalKind:'normal',spriteScale:1,damage:0,pose,face,ordinary});
      paintFamily(ctx,layout,{children:[child]},9,null,false,redraw);
      mother?.drawHands?.();
      break;
    }
    case 'family.carry': {
      const mother=actor({ordinary:cradleMotion(0,true),stride:travelBeat('normal',26)});
      const layout=new Map([[infant.id,{x:167,y:172,cradle:true,newborn:true,scale:1.05,tilt:-.08}]]);
      paintFamily(ctx,layout,{children:[infant]},12,null,false,redraw);
      mother?.drawHands?.();
      break;
    }
    case 'behavior.windowPeek': {
      const visitor={mode:'peek',place:{x:181,top:138,dir:-1},age:2.38};
      ctx.translate(160,120);ctx.scale(1.65,1.65);ctx.translate(-270,-234);
      createRoomPainter(ctx,painter,null,drawVisitor).drawRoom({
        season:'spring',weatherTime:9.62,visitor,night:false,blanketPresent:false,bedOffset:0,crumbsEaten:true
      });
      break;
    }
    case 'behavior.windowView':
      windowView('autumn',-46,-22,.78);
      actor({pose:'backSit',x:169,y:237,spriteScale:.76});
      break;
    case 'behavior.windowMemory':
      windowView('spring',-46,-22,.78);
      actor({pose:'backSit',x:192,y:237,spriteScale:.76});
      ctx.fillStyle='#fffcf4';ctx.strokeStyle='#8b6b54';ctx.lineWidth=1.8;
      for(const [x,y,r] of [[237,80,3],[251,71,5],[269,40,29]]){
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      }
      drawAcorn(ctx,[269,41,1.07,false],.25);
      break;
    case 'item.ballReturn':
      actor({x:198,pose:'reach',face:'delighted',ordinary:{tilt:-.14,shiftX:-6,width:1,height:1,dip:0}});
      ctx.save();ctx.translate(77,211-ballFloorY);painter.drawBall(0,ballFloorY);ctx.restore();
      marks('M44 113q23 -11 45 -3 M52 102q13 -6 28 -5');
      break;
    case 'behavior.approach':
      actor({sex:'male',ordinary:ordinaryMotion('normal','walk',.25,false,26,0),
        stride:travelBeat('normal',26),key:'walk',spriteScale:.96,t:.41});
      marks('M89 203l-13 -3 M92 210l-11 2 M226 204l11 -3 M226 211l14 1');
      break;
    case 'family.birth.outdoors':
      drawObservationLandscape(ctx,'summer');
      actor({x:148,y:202,spriteScale:.78,face:'neutral',pose:'sit'});
      baby(151,234,.52*.86/.455,'sleep','collapsed');
      break;
    case 'family.nurse': {
      actor({y:211,pose:'sit',face:'content'});
      const family={children:[infant],care:{id:infant.id,type:'nurse',arrived:true,start:96}};
      const layout=familyLayout(family,100,null,160,211,'normal',.88,true);
      paintFamily(ctx,layout,family,100,null,false,redraw);
      break;
    }
  }
  ctx.restore();
}
