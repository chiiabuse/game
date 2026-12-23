// The dish consumes a real indoor mark. Only the last bite applies the meal.
import { finishToiletMeal, toiletMealTiming } from './toilet-state.js';
import { drawToiletMark, feedingBowl } from './room-painter.js';
import { feedingBites } from './feeding.js';
import { commandMotion } from './ordinary-motion.js';

export function startYanpaaFeed(toilet,{x,y,kind,brazen,weak,desperate,rest}){
  const spot=toilet.marks.floor.length?'floor':'sheet';
  if(!finishToiletMeal(toilet,{spot,slot:toilet.marks[spot][0]}))return null;
  const tx=rest?x:feedingBowl.x+85,ty=rest?y:feedingBowl.y+20;
  const travel=rest?.6:Math.min(4.6,Math.max(.65,Math.hypot(tx-x,ty-y)/93));
  const smell=travel+(rest?.15:.68);
  const refuse=smell+(rest?2.2:1.46);
  const back=refuse+(weak||rest?0:2.3);
  const arrival=desperate?travel:back+(rest?0:1.25);
  const finish=arrival+toiletMealTiming.chew;
  return {action:'yanpaaFeed',age:0,phase:'approach',originX:x,originY:y,tx,ty,
    buna:kind==='buna',brazen,weak,desperate,rest,feeding:{travel,arrival,chew:toiletMealTiming.chew},
    smell,refuse,back,finish,end:finish+(desperate?0:2.8)};
}
function ease(p){
  p=Math.max(0,Math.min(1,p));
  return p*p*(3-2*p);
}
export function yanpaaFrame(r){
  const {age,originX,originY,tx,ty,smell,refuse,back,finish,feeding:{arrival,travel},brazen,weak,desperate,rest,buna}=r;
  const calm=weak||desperate||rest;
  const jump=rest?0:weak?16:buna?32:51;
  const p=age/travel;
  const progress=calm?ease(p):.6*ease((p-.1)/.47)+.4*ease((p-.66)/.34);
  let x=originX+(tx-originX)*progress,y=originY+(ty-originY)*progress;
  let phase='approach',pose='watchLeft',face='neutral',tilt=0,lift=0;
  if(age+1e-9>=finish){
    phase='finish';pose=brazen?'fists':'sit';face=brazen?'angry':'cry';
    if(!rest)x+=18*ease((age-finish)/.35);
    tilt=.015*Math.sin(age*14);
  }else if(age>=arrival){
    phase='chew';pose='sideMeal';face=age-arrival<.6?'worried':'cry';
    if(rest||desperate)tilt=.02*Math.sin((age-arrival)*Math.PI*2*feedingBites/toiletMealTiming.chew);
  }else if(age>=back){
    phase='yield';face=brazen?'angry':'worried';
    x+=jump*(1-ease((age-back-.5)/.71));
    if(age-back>=.5)pose='walkLeft';
  }else if(age>=refuse){
    phase='refuse';face=brazen?'angry':'scared';pose=brazen?'stomp':'fists';
    x+=jump;
    tilt=(brazen?.026:.084)*Math.sin(13*age)*Math.sin(Math.PI*ease((age-refuse)/1.77));
  }else if(age>=smell){
    const u=age-smell;
    phase='smell';face='surprise';pose=u<.16?'watchLeft':'fists';
    x+=jump*(1.15*ease(u/.32)-.15*ease((u-.34)/.28));
    lift=jump*.59*Math.sin(Math.PI*Math.min(1,u/.35));
    tilt=(rest?.08:weak?.11:.22)*(ease(u/.2)-.92*ease((u-.22)/.53));
  }else if(!calm){
    if(p>.1&&p<.57||p>.66&&p<1)pose=originX<tx?'walkRight':'walkLeft';
    tilt=-.105*ease((age-travel)/.48);
  }
  if(desperate)face='despair';
  if(rest||desperate||weak&&age<travel)pose=buna?'flat':'collapsed';
  if(buna&&['fists','sit','stomp'].includes(pose))pose='rise';
  return {x,y,tilt,lift,pose,face,phase};
}
export function drawYanpaaBowl(ctx,painter,x,y,scale,quantity){
  painter.drawTapasta(x,y,scale,0);
  if(quantity>0)drawToiletMark(ctx,painter,{x,y:y-8*quantity},quantity);
  painter.drawBowlFront(x,y,scale);
}
export function yanpaaQuantity(r){
  const cycle=(r.age-r.feeding.arrival)*feedingBites/toiletMealTiming.chew;
  return Math.sqrt(Math.max(0,1-Math.max(0,Math.floor(cycle+.55))/feedingBites));
}
export function drawYanpaaSubject(ctx,painter,drawCharacter,r,subject){
  const {tilt,lift,pose,face}=r.frame;
  const {kind,x,y,missingLimbs}=subject;
  const ordinary=pose==='sideMeal'?commandMotion(kind,r,pose,face,r.brazen,missingLimbs):null;
  ctx.save();
  ctx.translate(x,y-lift);ctx.rotate(tilt);ctx.translate(-x,-y);
  const anchor=drawCharacter({...subject,pose,face,ordinary,key:pose.startsWith('walk')?'walk':'look',
    reaction:r,target:{x,y}});
  ctx.restore();
  anchor.y-=lift;
  if(r.rest){
    const p=ease(r.age/r.feeding.travel);
    const bx=feedingBowl.x+(x-(r.buna?52:26)-feedingBowl.x)*p;
    const by=feedingBowl.y+(y-5-feedingBowl.y)*p;
    drawYanpaaBowl(ctx,painter,bx,by,feedingBowl.scale,yanpaaQuantity(r));
  }
  return anchor;
}
