import { visibleSceneBounds } from './scene-viewport.js';
import { fearVoiceLines } from './temperament-dialogue.js';

export const ballTurnAt=1.12;
export const ballChaseEnd=2.22;
export const ballRadius=44;
export const ballFloorY=588;
export const ballHitTiming={contact:.18,landing:.86,duration:1.25};
const ballHitKnockback={distance:150,lift:75};

const playOutcomes={
  chase:{
    satisfaction:28,hateRelief:8,fearRelief:10,chases:true,tone:'happy',pose:'reach',
    first:'転がり出したボールに目を輝かせ、追いかけた。',
    second:'追いついたボールを転がし返した。',
    lines:[
      ['わァ！ コロコロ！','コロコロ！ チャル、オイカケル！','コロコロ、キタ！','チャル、アソブ！'],
      ['コロコロ！ モウイッカイ！','ミテ！ チャル、コロコロ！','わァ！ コロコロ、モドッタ！','チャル、オイツイタ！']
    ]
  },
  watch:{
    satisfaction:8,hateRelief:3,fearRelief:4,tone:'cautious',pose:'sit',
    first:'その場にとどまり、転がるボールを目で追っている。',
    second:'ボールの行き先を見守り、止まってからもじっと見ている。',
    lines:[
      ['コロコロ……ドコイク……？','……コロコロ……','チャル、ココカラ、ミテル……','アレ、コロコロ……？'],
      ['……コロコロ、トマッタ……','チャル、ココ、イル……','コロコロ……モウ、ウゴカナ……？','……ココカラ、ミテタ……']
    ]
  },
  hide:{
    satisfaction:0,hateRelief:0,fearRelief:0,tone:'afraid',pose:'crouch',
    first:'ボールが転がり出すと、びくっとして身を縮めた。',
    second:'身を縮めたまま、ボールが完全に止まるのを待っている。',
    lines:[
      ['ピャッ……コワイ……','コロコロ……コナイデ……','ヒッ……コッチ、コナイデ……','……コワイ……トマッテ……'],
      ['……モウ、コナ……？','……トマッタ……？','コワイ……チャル、ココ、イル……','コロコロ……ソコ、イテ……']
    ]
  }
};

export function ballPlayOutcome(fear,remembersHit,ageStage=0){
  if(ageStage&&fear<35&&!remembersHit){
    // Keep the positive play reward without reporting a chase.
    const {first,second,lines,pose}=playOutcomes.watch;
    return {...playOutcomes.chase,first,second,lines,pose,chases:false};
  }
  return fear>=60?playOutcomes.hide:fear>=35||remembersHit?playOutcomes.watch:playOutcomes.chase;
}

export function ballPlayReplyLines(outcome,phase,kind,individual){
  const lines=outcome.lines[phase===0?0:1];
  return outcome.tone==='afraid'?fearVoiceLines(phase===0?'ballStart':'ballStop',kind,individual,lines):lines;
}

export function readBallPosition(value){
  return Number.isFinite(value)?visibleBallX(value,{scale:1,offsetX:0},900):null;
}

function clampBallX(x,left,right){
  const margin=Math.min(ballRadius+2,(right-left)/2);
  return Math.max(left+margin,Math.min(right-margin,x));
}

export function visibleBallX(x,view,canvasWidth){
  const {left,right}=visibleSceneBounds(view,canvasWidth);
  return clampBallX(x,left,right);
}

// The ball rests on a single horizontal track. Move toward the nearer free end
// of the occupied interval, without jumping across the player or a scene edge.
export function rollBallClear(ball,dt,from,to,view,canvasWidth,avoid=null){
  const start=visibleBallX(ball,view,canvasWidth);
  const left=from-ballRadius-6,right=to+ballRadius+6;
  if(start<=left||start>=right)return ball;
  const lo=visibleBallX(left,view,canvasWidth),hi=visibleBallX(right,view,canvasWidth);
  // Only dining reserves a path. Prefer a clear exit over parking in the nursery.
  const cost=target=>Math.abs(start-target)+(avoid?avoid(target):0);
  const target=lo===left&&(hi!==right||cost(lo)<cost(hi))?lo:hi;
  const step=dt*210;
  return start+Math.max(-step,Math.min(step,target-start));
}

export function createBallMotion({action,ballX,x,y,width,height,low,view,canvasWidth}){
  const {left,right}=visibleSceneBounds(view,canvasWidth);
  const clamp=value=>clampBallX(value,left,right);
  const center=(left+right)/2;
  if(action==='ballPlay'){
    const direction=x<center?1:-1;
    const start=clamp(ballX??x-direction*125);
    return {start,end:clamp(x+direction*116),turn:clamp(x+direction*145)};
  }
  const direction=x<center?-1:1;
  const start=direction>0?left-ballRadius:right+ballRadius;
  const hitX=x-direction*(width*(low?.40:.34)+ballRadius);
  const hitY=y-height*(low?.23:.42)+ballRadius;
  const edge=direction>0?right:left;
  const distance=Math.max(0,Math.min(ballHitKnockback.distance,direction*(edge-x)-width/2));
  const landingX=x+direction*distance;
  return {start,end:clamp(hitX-direction*85),hitX,hitY,originX:x,originY:y,landingX};
}

const mix=(from,to,progress)=>from+(to-from)*progress;
const easeOut=progress=>1-(1-progress)**2;

export function ballMotionFrame(motion,action,age,chases=false){
  if(action==='ballPlay'){
    const turn=chases?motion.turn:motion.end;
    const roll=easeOut(Math.min(age/ballTurnAt,1));
    const returnRoll=easeOut(Math.max(0,Math.min((age-ballTurnAt)/.62,1)));
    return {x:mix(mix(motion.start,turn,roll),motion.end,returnRoll),y:ballFloorY};
  }
  const {contact,duration}=ballHitTiming;
  if(age<contact)return {x:mix(motion.start,motion.hitX,age/contact),y:motion.hitY};
  const progress=Math.min((age-contact)/(duration-contact),1);
  const fall=Math.min(progress/.55,1);
  const bounce=progress>.55?Math.sin((progress-.55)/.45*Math.PI)*24:0;
  return {x:mix(motion.hitX,motion.end,easeOut(progress)),y:mix(motion.hitY,ballFloorY,fall**2)-bounce};
}

export function ballHitCharacterFrame(motion,age){
  const progress=Math.max(0,Math.min((age-ballHitTiming.contact)/(ballHitTiming.landing-ballHitTiming.contact),1));
  const lift=4*progress*(1-progress)*ballHitKnockback.lift;
  return {x:mix(motion.originX,motion.landingX,easeOut(progress)),y:motion.originY-lift};
}
