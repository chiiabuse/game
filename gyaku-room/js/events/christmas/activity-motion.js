// Seconds on the presentation clock. An approach may start further away than in the sample.
import { christmasLine } from './dialogue.js';

const treeTurn=3.07,stockingTilt=3.42,bellStart=.77;
const sleighStart=.58;
export const sleighEnd=sleighStart+11.1;
const holidayUnit=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
const holidayEase=(t,a,b)=>.5-.5*Math.cos(Math.PI*holidayUnit(t,a,b));
function christmasTime({route},age){
  if(!route||age<=route.start)return age;
  const {start,arrival,extra}=route;
  if(age>=arrival+extra)return age-extra;
  return start+(arrival-start)*(age-start)/(arrival-start+extra);
}

export const christmasCues={tree:treeTurn,stocking:stockingTilt,bells:bellStart,sleigh:sleighStart};
// Cross an animation cue once, even if the approach was extended or a frame was skipped.
export function christmasSpeech(moment,from,to){
  const {name,buna,brazen,duration}=moment;
  if(to>=duration)return;
  const before=christmasTime(moment,from),now=christmasTime(moment,to);
  const scene=name==='sleigh'&&now>=sleighEnd?'farewell':name;
  const cue=scene==='farewell'?sleighEnd:christmasCues[scene];
  if(before>=cue||now<cue)return;
  const remaining=scene==='sleigh'?sleighStart+2-now:duration-to;
  if(remaining>0)return {text:christmasLine(scene,buna,brazen),seconds:remaining,fixed:scene==='sleigh'};
}

export function christmasFrame(moment,age,{profile,x,bodyHeight}){
  const {name,route,buna,legs,arms,brazen}=moment;
  const s=christmasTime(moment,age);
  const bump=(a,b)=>Math.sin(Math.PI*holidayUnit(s,a,b));
  const smooth=(a,b)=>holidayEase(s,a,b);
  function hop(a,b){
    const u=holidayUnit(s,a,b);
    return legs?4*u*(1-u):0;
  }
  const rear=buna?'backRise':'backSit';
  const cheer=buna?'rise':arms?'reach':'stand';
  function frame(pose,face,tilt=0,height=1,lift=0,shiftX=0,still=false){
    return {pose,face,ordinary:{face,tilt,height,width:1/height,dip:-lift/bodyHeight,shiftX,profilePhase:still?0:undefined}};
  }
  if(route&&s<route.arrival){
    const walking=route.distance>10&&s>=route.start;
    const right=route.target.x>route.x;
    const pose=walking&&profile?right?'walkRight':'walkLeft':buna?'crawl':'stand';
    const face=name==='stocking'&&brazen?'smug':'neutral';
    return frame(pose,face,walking&&!profile ? .033*Math.sin(age*10):0);
  }
  if(name==='tree'){
    return frame(s<treeTurn?rear:s<4.18?cheer:'stand',s<4.18?'delighted':'smile',
      .08*bump(1.68,2.95)-.037*bump(3.82,4.65),
      1+.035*bump(1.83,2.99)-.065*bump(3.09,3.28)-.05*bump(3.8,4),23*hop(3.28,3.8));
  }
  if(name==='stocking'){
    const lean=bump(1.87,2.48)+bump(2.55,3.28);
    const pose=s<stockingTilt?(profile?'walkLeft':'stand'):s<4.4?(buna?'rise':'headTilt'):arms?'open':'stand';
    const face=s<stockingTilt?'neutral':s<4.4?'puzzled':brazen?'angry':'neutral';
    return frame(pose,face,-.135*lean+.1*bump(3.48,4.39),1-.065*lean-.055*bump(4.35,4.65),0,0,true);
  }
  if(name==='bells'){
    let shift=0,up=0,squash=0;
    for(let i=0;i<4;i++){
      const a=bellStart+.72*i;
      shift+=(i%2?1:-1)*48*smooth(a,a+.44);
      up+=(i===3?37:23)*hop(a,a+.44);
      squash+=.083*bump(a-.19,a)+.065*bump(a+.44,a+.62);
    }
    const rock=Math.sin((s-.14)*Math.PI/.72)*.115*Math.min(1,bump(.14,4.15)*2);
    const dancing=buna?'crawl':up>3?cheer:arms?'open':'stand';
    return frame(s<.55||s>=3.96?'stand':dancing,s<.55?'neutral':s<1.45?'delighted':s<3.95?'smile':'content',
      rock,1-squash+up*.00085,up,legs?(x<170?-shift:shift):0);
  }
  const a=s-sleighEnd;
  const rise=smooth(.57,.98)-smooth(sleighEnd-.13,sleighEnd+.20);
  const pose=s<sleighStart?'stand':s<.92&&profile?'walkLeft':a<-.09?rear:a<1.42?cheer:'stand';
  return frame(pose,s<sleighStart?'neutral':a<.82?'delighted':'smile',
    -.09*rise+.04*Math.sin(s*4)*rise+.058*Math.sin((a-.07)*8)*bump(sleighEnd+.07,sleighEnd+1.47),
    1+.023*rise-.055*bump(sleighEnd,sleighEnd+.19),19*hop(sleighEnd+.19,sleighEnd+.70),0,true);
}

// Dynamic details are painted after the cached room, before the character and family.
export function drawChristmasEffects(c,moment,age,{x,y,baby}){
 const s=christmasTime(moment,age),sn=Math.sin,cos=Math.cos,pi=Math.PI;
 const u=(a,b)=>holidayUnit(s,a,b),bump=(a,b)=>sn(pi*u(a,b));
 function path(d,f,stroke,w=2){
   const p=new Path2D(d);
   if(f){c.fillStyle=f;c.fill(p)}
   if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
 }
 function light(px,py,r,l){
   if(l<.01)return;
   c.save();c.translate(px,py);c.scale(l*r,l*r);
   const grad=c.createRadialGradient(0,0,0,0,0,2.6);grad.addColorStop(0,'#fffeb7ed');grad.addColorStop(1,'#ffc34d00');
   c.fillStyle=grad;c.fillRect(-3,-3,6,6);
   path('M0 -1 Q.11 -.1 .76 0 Q.1 .12 0 1 Q-.1 .12 -.76 0 Q-.11 -.1 0 -1','#fffde7');c.restore()
 }
 function note(px,py,a,side){
   const f=u(a,a+1.02);
   if(!f||f===1)return;
   c.save();c.translate(px+side*(42*f+7*sn(5*f)),py-58*f);c.rotate(side*.27*sn(f*pi));
   c.globalAlpha=Math.min(1,sn(pi*f)*2.7);
   path('M0 0 V-23 L15 -18 L15 -11 L5 -16 V4 Q4 13 -7 11 C-19 7 -8 -4 0 0',side>0?'#ffdc6a':'#ff9b95','#653e36',2);
   c.restore()
 }

 if(moment.name==='tree'){
   light(754,94,25,bump(.04,.85)+bump(1.83,2.79));
   light(798,69,16,bump(2.1,2.86));light(714,113,13,bump(2.28,3.05));
 }else if(moment.name==='stocking'){
   const z=bump(3.52,4.72);
   if(z<=.001)return;
   c.save();c.translate(x-(baby?72:108),y-(baby?134:203));c.rotate(.14);
   c.scale(Math.min(1,z*2),Math.min(1,z*2));
   c.font='bold 45px sans-serif';c.lineWidth=5;c.strokeStyle='#fff7d9';c.fillStyle='#7b4733';
   c.strokeText('?',0,0);c.fillText('?',0,0);c.restore();
 }else if(moment.name==='bells'){
   for(let i=0;i<4;i++)note(x-24+(i%2?1:-1)*(baby?96:140),y-(baby?108:190),.83+.72*i,i%2?1:-1);
   light(x+86,y-(baby?146:226),14,bump(3.45,4.25));
   light(x-96,y-(baby?127:207),11,bump(3.72,4.46));
 }else if(s>=sleighStart&&s<=sleighEnd){
   // Clip both upper panes around the window frame and the tree on the left.
   c.save();c.beginPath();c.moveTo(105,65);c.lineTo(220,65);c.lineTo(220,170);c.lineTo(188,170);c.lineTo(200,123);c.lineTo(177,123);c.lineTo(196,93);c.lineTo(160,93);c.lineTo(178,68);c.lineTo(105,70);c.closePath();c.rect(229,65,123,105);c.clip();
   const q=u(sleighStart,sleighEnd),ink='#282737';
   c.translate(388-455*q,137-34*sn(q*pi));c.rotate(.19*cos(pi*q));c.scale(.86,.86);
   path('M-16 2 Q-7 14 31 4 M-15 3 Q-10 11 31 9',null,ink,1.5);
   path('M-12 -5 Q-27 -8 -33 -5 L-40 -16 L-44 -14 L-45 -8 L-52 -4 L-51 -1 L-42 0 L-35 5 L-48 11 L-45 14 L-26 5 L-15 6 L-4 13 L-1 11 L-9 2 L-5 -4Z',ink);
   path('M-42 -12 l-1 -8 l-6 -3 M-43 -18 l5 -6 M-42 -11 l7 -7 l1 -6 M-36 -17 l6 -1',null,ink,2.3);
   path('M-24 3 Q-23 11 -37 16 M-15 0 Q-12 9 0 5',null,ink,2.6);
   path('M24 -3 Q14 -12 16 -3 Q21 1 27 2 L34 14 H75 Q84 12 83 -6 Q69 4 24 -3Z',ink);
   path('M19 13 Q15 19 29 19 H81 M36 18 l3 -7 M68 18 l-4 -7',null,ink,2.6);
   path('M35 0 Q35 -9 44 -12 Q34 -14 40 -23 L52 -24 Q56 -17 50 -13 Q60 -11 60 0 M38 -23 Q47 -39 62 -23 Q54 -26 53 -21Z M55 1 Q56 -15 68 -16 Q84 -8 77 2Z',ink);
   path('M42 -7 L27 -11 L11 0',null,ink,3);
   for(let i=0;i<6;i++)light(91+i*13,9+6*sn(i*7+s*3),4,.65+.35*sn(i+s*6));
   c.restore();
 }
}
