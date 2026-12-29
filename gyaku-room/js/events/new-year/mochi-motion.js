import { limbs, hasUsableArm } from '../../limb-loss.js';
import { lifeEase } from '../../life-motion.js';

// The scene and the terminal snapshot use the same floor point, even if a
// high-speed tick skips the last visible frame or playback resumes mid-fall.
export function mochiPosition({x,y,kind,baby},fall=1){
  const size=baby?.58:1;
  const buna=kind==='buna';
  return {x:x+(buna?52:35)*size,y:y+(buna?-8:13-6*fall)*size};
}

const fallStart=4.60,landAt=5.05;
const mochiRate=30;
const mochiMix=(a,b,t)=>a+(b-a)*t;

function bodyStruggle(z){
  const e=(a,b)=>lifeEase(z,a,b);
  const effort=e(.60,.95)*(1-.61*e(3.52,4.45))*(1-e(4.40,4.72));
  const burst=effort*(1-.80*e(1.88,2.29)*(1-e(2.56,2.93)));
  const beat=(z-.62)*13.2+1.21*Math.sin(3.2*z)-3.7*e(3.45,4.5);
  const rock=Math.sin(beat-.35)*burst;
  const push=burst*(.5-.5*Math.cos((z-.6)*3.6));
  const reach=e(2.76,3.06)*(1-e(3.34,3.76));
  const hunch=e(1.98,2.36)*(1-e(2.52,2.89));
  return {width:1,height:1+.016*Math.cos(beat*2)*burst-.046*hunch+.17*push,
    tilt:.136*rock-.070*hunch+.085*reach-.23*push,dip:.016*Math.abs(rock)-.08*push,shiftX:-6*rock};
}

// Interpolate shoulder angles rather than endpoints so the reaching arm
// keeps its length as it reverses direction. Only the remaining arm reaches.
function seatedStruggle(z,missing){
  const e=(a,b)=>lifeEase(z,a,b);
  const hold=e(.20,.47),release=e(4.04,4.62),ask=e(2.66,2.94)*(1-e(3.54,4.52));
  const hunch=e(1.98,2.36)*(1-e(2.52,2.89));
  const strain=e(.65,.91)*(1-e(1.91,2.23))+e(2.49,2.77)*(1-e(3.36,4.21))*.84;
  const beat=16.1*z+1.2*Math.sin(3*z)-3.4*e(3.38,4.26);
  const kick=Math.sin(beat)*strain;
  const jerk=Math.tanh(1.7*Math.cos(beat*.91+.37))*strain;
  const pull=e(.72,1.05)*(1-e(1.81,2.18))+e(2.56,2.85)*(1-e(3.8,4.43));
  const arm=(x,y,a)=>[x,y,x+25*Math.cos(a),y+25*Math.sin(a)];
  const grip=hold*(1-release);
  const leftAngle=mochiMix(mochiMix(1.16,-.59,hold),2.15,release);
  const swing=mochiMix(mochiMix(-4.31,-2.55,hold),1.05*jerk-.23,pull);
  const rightAngle=mochiMix(mochiMix(swing,-.72+.14*jerk,ask),1.02,release);
  const r=arm(153-18*grip+26*pull+2*release,158+grip-5*pull,rightAngle);
  const l=missing&limbs.rightArm?[206-r[0],r[1],206-r[2],r[3]]:
    arm(53+18*grip+9*release,158+grip+2*release,leftAngle+.065*jerk);
  const foot=side=>{
    const root=103+side*37;
    const theta=.12+1.58*Math.max(0,-side*kick);
    return [root,195,root+side*17*Math.sin(theta),195+17*Math.cos(theta)];
  };
  const paws={base:'sit',l,r,legs:[foot(-1),foot(1)],head:Math.round(-3*grip+2*jerk+5*hunch)};
  return {paws,width:1,height:1-.026*hunch+.009*strain*Math.sin(2*beat),
    tilt:.053*jerk-.053*hunch+.061*ask,dip:0};
}

// The next four poses are decoded ahead of the visible pose. Each 30 Hz
// sample depends only on its index and whether the reaching arm is mirrored.
// Bound the cache to this five-frame window. Drawing owns the outer motion.
const seatedFrames=new Array(5);
function seatedFrame(index,missing){
  const mirror=missing&limbs.rightArm;
  const slot=index%seatedFrames.length;
  const cached=seatedFrames[slot];
  if(cached?.index===index&&cached.mirror===mirror)return cached.motion;
  const motion=seatedStruggle(index/mochiRate,mirror);
  seatedFrames[slot]={index,mirror,motion};
  return motion;
}

function mochiFallFrame(index){
  const p=lifeEase(index/mochiRate,fallStart,landAt);
  return {pose:'mochiFall',frame:0,frames:1,bounded:true,armFrame:p*p,geometryKey:String(index)};
}

export function mochiStruggle(z,kind,missing){
  const buna=kind==='buna';
  const index=Math.floor(z*mochiRate+1e-7);
  if(z<fallStart-1e-8){
    if(!hasUsableArm(kind,missing))return bodyStruggle(z);
    const motion={...seatedFrame(index,missing),nextPaws:[]};
    for(let i=index+1;i<=index+4&&i/mochiRate<fallStart;i++){
      motion.nextPaws.push(seatedFrame(i,missing).paws);
    }
    return motion;
  }
  const u=lifeEase(z,fallStart,landAt);
  const settle=Math.sin(Math.PI*lifeEase(z,5.02,5.16));
  const motion={width:1+.013*settle,height:1-.022*settle,tilt:0,dip:0,fall:u*u};
  if(u<1){
    if(buna){
      const lift=Math.sin(Math.PI*u);
      motion.height+=.095*lift;
      motion.tilt=.085*lift-Math.PI/60*motion.fall;
      motion.dip=-.022*lift;
    }else{
      const sequence=mochiFallFrame(index);
      sequence.upcoming=[];
      for(let i=index+1;i<=index+4&&i/mochiRate<landAt;i++)sequence.upcoming.push(mochiFallFrame(i));
      motion.sequence=sequence;
    }
  }
  return motion;
}
