import { chooseWeighted } from './random-choice.js';
import { nannareDanceRules } from './nannare-dance.js';
import { advanceToiletTripMotion, isToiletTripApproaching, toiletStrainFrame } from './toilet-state.js';

const titleTiming={maxStep:.1,minHold:2.5,initialVariation:1.5};
const titleToiletRules={limit:2};
const titleWalkRules={minX:200,maxX:700,minY:495,maxY:560,minDistance:60,maxDistance:140,speed:85,pause:.35,chance:.55};
const titleMotions=[
  {id:'greet',pose:'fists',face:'smile'},
  {id:'watch',pose:'open',face:'neutral',ambient:'watch'},
  {id:'sit',pose:'sit',face:'smile'},
  {id:'stretch',pose:'reach',face:'smile'},
  {id:'walk',pose:'stand',face:'smile',walking:true},
  {id:'sing',pose:'fists',face:'smile',ambient:'sing'},
  {id:'stomp',pose:'stomp',face:'angry'},
  {id:'sniff',pose:'fists',face:'neutral',ambient:'sniff'},
  {id:'beg',pose:'reach',face:'plead'},
  {id:'rest',pose:'sit',face:'content'},
  {id:'toilet',pose:'stand',face:'uneasy',weight:1.1},
  {id:'nannare',pose:'nannare',face:'surprise',ambient:'nannare',duration:nannareDanceRules.duration,weight:.7},
  {id:'threat',pose:'threat',face:'worried',duration:4.5,weight:.9},
  {id:'scared',pose:'fists',face:'scared',ambient:'watch',weight:.8},
  {id:'cower',pose:'crouch',face:'worried',weight:.8}
];
const titleWalkIndex=titleMotions.findIndex(motion=>motion.walking);
const titleRestCandidates=titleMotions.flatMap((motion,index)=>motion.walking?[]:[{index,weight:motion.weight??1}]);
// Candidate order and weights stay fixed; cache exclusions without consuming RNG.
const titleRestChoices=titleMotions.map((_,previous)=>titleRestCandidates.filter(item=>item.index!==previous));

function chooseTitleMotion(previous,lastRestIndex,random){
  if(!previous.walking&&(previous.id==='toilet'||random()<titleWalkRules.chance))return titleWalkIndex;
  return chooseWeighted(titleRestChoices[lastRestIndex],random).index;
}
function titleWalkTarget(x,y,random){
  const {minX,maxX,minY,maxY,minDistance,maxDistance}=titleWalkRules;
  const direction=x<=minX+minDistance?1:x>=maxX-minDistance?-1:random()<.5?-1:1;
  const dx=direction*(minDistance+random()*(maxDistance-minDistance));
  const tx=Math.max(minX,Math.min(maxX,x+dx));
  const maxYStep=Math.sqrt(Math.max(0,maxDistance**2-(tx-x)**2));
  const ty=Math.max(minY,Math.min(maxY,y+(random()-.5)*Math.min(40,maxYStep*2)));
  return {x:tx,y:ty};
}

// No DOM, painting, saved-run state or gameplay RNG belongs in this model.
export function createTitleMotion(seed=Date.now()){
  let randomState=(seed>>>0)||1;
  function random(){
    randomState^=randomState<<13;randomState^=randomState>>>17;randomState^=randomState<<5;
    return (randomState>>>0)/4294967296;
  }
  let t=0,x=430,y=510,index=0,lastRestIndex=0,startedAt=0;
  let until=titleTiming.minHold+random()*titleTiming.initialVariation,deposited=false;
  let target={x,y},toiletTrip=null;
  const marks=[];
  function frame(){
    const motion=titleMotions[index];
    const waiting=toiletTrip&&t-startedAt<1.2;
    const seated=toiletTrip&&!isToiletTripApproaching(toiletTrip);
    const strain=toiletStrainFrame(toiletTrip);
    const walking=toiletTrip?!waiting&&!seated:motion.walking&&Math.hypot(target.x-x,target.y-y)>1;
    return {x,y,t,target:{...target},key:walking?'walk':'look',motion:waiting?'toiletWait':motion.id,
      pose:waiting?'crossLegs':seated?'sit':motion.pose,face:deposited?'smug':strain?.face??motion.face,
      ordinary:strain?.ordinary,marks:marks.map(mark=>({...mark})),
      ...(motion.ambient?{afterglow:{step:{type:motion.ambient},age:t-startedAt}}:{})};
  }
  function startNextMotion(){
    index=chooseTitleMotion(titleMotions[index],lastRestIndex,random);
    const motion=titleMotions[index];
    startedAt=t;deposited=false;toiletTrip=null;
    if(!motion.walking)lastRestIndex=index;
    target=motion.walking||motion.id==='toilet'?titleWalkTarget(x,y,random):{x,y};
    if(motion.id==='toilet'){
      // Share gameplay's approach, deposit and seated hold; keep effects local.
      toiletTrip={x,y,target,spot:'floor',assisted:false,rough:false,age:0};
      until=Infinity;
    }else if(motion.walking){
      // Short trips must not reintroduce flashing, one-second expressions.
      until=t+Math.max(titleTiming.minHold,Math.hypot(target.x-x,target.y-y)/titleWalkRules.speed+titleWalkRules.pause);
    }else{
      until=t+(motion.duration??(titleTiming.minHold+random()));
    }
  }
  return {
    frame,
    advance(seconds,snapshot=true){
      const dt=Math.max(0,Math.min(seconds,titleTiming.maxStep));
      t+=dt;
      if(toiletTrip&&t-startedAt>=1.2+dt){
        const progress=advanceToiletTripMotion(toiletTrip,dt);
        x=progress.x;y=progress.y;
        if(progress.deposited){
          marks.push({...target});
          if(marks.length>titleToiletRules.limit)marks.shift();
          deposited=true;
        }
        if(progress.finished)startNextMotion();
      }else if(t>=until)startNextMotion();
      if(titleMotions[index].walking){
        const dx=target.x-x,dy=target.y-y,distance=Math.hypot(dx,dy);
        const step=Math.min(distance,dt*titleWalkRules.speed);
        if(distance>0){x+=dx/distance*step;y+=dy/distance*step;}
      }
      if(snapshot)return frame();
    }
  };
}
