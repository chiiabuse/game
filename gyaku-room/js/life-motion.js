import { lieDownAt, lyingStillAt, lastBreathAt } from './lifespan.js';

const lifeFrameRate=24;
const lastRestFrame=Math.ceil(lyingStillAt*lifeFrameRate);
export function lifeSpeechOpacity(age){
  return Math.max(0,Math.min(1,(age-.17)/.15,(lyingStillAt-age)/.38));
}

export function lifeEase(x,a,b){
  const p=Math.min(1,Math.max(0,(x-a)/(b-a)));
  return p*p*(3-2*p);
}
export function lifeMotion(moment,buna){
  const {minute,age:t,sleep,brazen}=moment;
  const e=(a,b)=>lifeEase(t,a,b);
  const w=(a,b,c,d)=>e(a,b)-e(c,d);
  let angle,dy=0,dx,curl,face;
  let scale,breath=0;
  if(minute===50){
    curl=.854*w(.52,2.34,2.53,2.87);
    const lift=Math.min(1,Math.max(0,(t-2.68)/.37));
    const wide=t>=2.44&&t<3.19;
    face=wide?'alert':t>=3.35&&t<3.48?'blink-neutral':t>=.45&&t<2.44?'content':'neutral';
    dx=-9.8*curl;
    dy=-26*4*lift*(1-lift);
    angle=.095*w(.68,2.35,2.53,2.82)-.055*w(2.73,2.9,3.01,3.19)+.053*e(3.43,3.72);
    scale=1+.009*Math.sin(t*3.1);
    scale+=-.035*w(.36,.55,.62,1.2)-.028*w(2.42,2.53,2.54,2.7)+.055*w(2.66,2.8,2.84,3.05)-.067*w(3,3.065,3.08,3.25);
  }else{
    curl=sleep?0:e(lieDownAt,lyingStillAt);
    const farewell=brazen?'smile':'tearSmile';
    breath=Math.sin(t*1.95)*(1-e(0,lastBreathAt));
    scale=1+(sleep?.018*breath:(Math.sin(t*3.6)*.009+.023*Math.sin(Math.PI*e(5.45,6.48)))*(1-e(6.04,lastBreathAt))-.036*w(2.17,2.78,2.78,3.93));
    angle=sleep?0:.052*w(3.4,4.78,4.78,lyingStillAt);
    dx=-7.6*curl;
    if(sleep){
      // Wake in place, keeping the shared quilt or floor pose through the farewell.
      const lift=w(.08,1.24,2.65,5.38);
      if(t<.12||t>=lyingStillAt)face='sleep';
      else if(t<.68)face='waking';
      else if(t<1.32)face='neutral';
      else face=t<3.65?farewell:'content';
      if(sleep==='bed')breath+=2.2*lift;
      else {scale+=.04*lift;angle=-.05*lift;}
    }else face=t<.2||t>=2.43?'content':farewell;
  }
  if(buna){
    scale-=curl*.19;
    dy*=.38;angle*=.6;
  }
  const motion={face,dx,dy,angle,scale,curl,breath,ground:218-6*curl};
  // The farewell starts on the floor. Sleeping characters wake in their own pose.
  if(minute===60&&!sleep){
    motion.fold=1;
    motion.chin=1-.56*w(.08,1.09,1.85,2.82);
    if(buna)motion.scale-=.32*(1-e(0,1.45));
  }
  return motion;
}

export function ageRestPose(kind){
  return kind==='buna'?'flat':'collapsed';
}
// Share a single pose and face with the room, details and final scene.
export function lifePresentation(moment,kind,supine=false){
  const buna=kind==='buna';
  // Rest uses the existing floor sprite. Only the first sign and farewell animate.
  if(moment.minute>=55&&moment.minute<60){
    return {pose:ageRestPose(kind),face:moment.face??(moment.child?'smile':'content')};
  }
  const motion=lifeMotion(moment,buna);
  const {minute,sleep}=moment;
  let pose;
  if(buna&&supine)pose='supine';
  else if(sleep==='floor')pose=buna?'curl':'crouch';
  else if(buna)pose=minute===60?'flat':'crawl';
  else if(motion.fold)pose='prone';
  else pose='sit';
  return {pose,face:motion.face,life:{...moment,motion}};
}
export function lifeSequence(life){
  // A bounded cache, one SVG at a time, with a short lookahead for decoding.
  const frameAt=age=>{
    const time=Math.min(Math.floor(age*lifeFrameRate),lastRestFrame);
    const armFrame=lifeMotion({...life,age:time/lifeFrameRate},false);
    const geometryKey=[life.minute,!!life.brazen,time].join('/');
    return {pose:'lifeRest',frame:0,frames:1,bounded:true,geometryKey,armFrame,command:'lifeRest'};
  };
  const clip=frameAt(life.age);
  if(life.age<lyingStillAt)clip.upcoming=[frameAt(life.age+1/lifeFrameRate)];
  return clip;
}
