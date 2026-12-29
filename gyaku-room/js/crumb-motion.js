import { gesture, lastMotionFrame, ramp } from './daily-motion.js';

// One path for the hands and the visible crumb. The renderer interpolates
// between the floor in room coordinates and the grip in sprite coordinates.
export function crumbGrip(clip,progress){
  const down=Math.min(1,progress*2),lift=Math.max(0,progress*2-1);
  const endY=clip==='gather'?173:clip==='inspectCrumb'?153:138;
  return {x:70+18*down,y:170+49*down-(219-endY)*lift};
}

// Gathering and inspecting keep the piece intact. Without usable arms the same individual eats it.
export const eatsCrumb=(kind,noArms)=>noArms||(kind!=='evil'&&kind!=='white');
export const crumbBiteAt=5.76;
export const crumbScoop=age=>ramp(3,4,age);

function biteFace(age){
  if(age<.34)return 'neutral';
  if(age<1.16)return 'puzzled';
  if(age<2.16)return 'delighted';
  if(age<3.15)return 'smile';
  if(age<4.47)return 'neutral';
  if(age<5.94)return 'delighted';
  if(age<7.8)return 'content';
  if(age<8.17)return 'smile';
  return age<10.4?'bliss':'content';
}

export function crumbMotion(kind,age,noArms){
  const gather=kind==='evil',inspect=kind==='white',buna=kind==='buna';
  const eating=eatsCrumb(kind,noArms);
  const spy=gesture(age-.2,.8,1.95,2.6);
  const look=gesture(age-.62,.7,1.58,2.62);
  const scoop=crumbScoop(age);
  const lift=noArms?ramp(5.66,6.23,age):ramp(4.33,5.57,age);
  const bend=scoop-lift;
  const bite=gesture(age-5.48,.43,.43,.76);
  const chew=gesture(age-5.99,.16,1.47,1.94)*(.5-.5*Math.cos((age-5.97)*Math.PI*4.6));
  const hide=gather?gesture(age-5.6,.48,1.32,2.04):0;
  const study=inspect?gesture(age-5.3,.6,1.67,2.56):0;
  let clip=gather?'gather':inspect?'inspectCrumb':'pickUp';
  let progress=(scoop+lift)/2;
  const grip=crumbGrip(clip,progress);
  // Once picked up, the grip itself already describes the full rise.
  const contact=noArms?ramp(5.3,5.75,age):ramp(4.32,4.59,age);
  const crumb={lift:contact,x:buna?84:103,y:buna?187:noArms?181:grip.y+4-10*bite,
    size:eating?1-ramp(crumbBiteAt,6,age):1};
  let height=1-.04*spy+.046*look-(noArms?.23:.146)*bend-.085*hide-.052*study;
  let tilt=.071*spy-.024*bend+.083*study;
  let width=1+.036*bend+.052*hide;
  let dip=(noArms?.045:.058)*bend;
  if(buna){
    tilt=-.092*bend;
    dip=.024*bend;
    height+=.052*bend;
  }
  if(eating){
    height-=.029*(bite+chew);
    width+=.034*chew;
    if(age>6.1){
      clip='restPaws';
      progress=1-ramp(6.1,6.7,age);
    }
  }
  if(kind==='normal'&&age>=8){
    const joy=gesture(age-8,.34,1.92,2.7);
    const rub=joy*Math.sin((age-8)*Math.PI*4);
    clip='rubCheeks';
    progress=.82*joy+.18*rub;
    height+=.045*joy+.015*rub;
    tilt=.037*rub;
  }
  if(kind==='red'&&age>=6){
    clip='scatter';
    progress=gesture(age-6,.3,1.5,2.4)*(.84+.16*Math.sin(age*13));
    tilt=progress*.085*Math.sin(age*8);
  }
  return {clip:noArms?null:clip,frame:Math.round(lastMotionFrame*progress),height,width,tilt,dip,
    crumb,groundBite:noArms&&!buna&&age>=3.15&&age<6.27,face:kind==='normal'?biteFace(age):null};
}

export function drawLooseCrumb(ctx,floor,unit,buna,crumb,grip){
  const {lift=0,size=1}=crumb??{};
  if(!size)return;
  const x=floor.x-(buna?21:1)*unit,y=floor.y+(buna?9:6)*unit;
  ctx.save();
  ctx.translate(x+lift*(grip.x-x),y+lift*(grip.y-y));
  ctx.scale(unit*size,unit*size);
  ctx.rotate(-.24+.52*lift);
  ctx.fillStyle='#dfb378';
  ctx.lineWidth=2.4;
  ctx.strokeStyle='#8f6642';
  ctx.beginPath();
  ctx.moveTo(-9,-5);ctx.lineTo(3,-9);ctx.quadraticCurveTo(6,-9,10,-1);
  ctx.lineTo(4,8);ctx.lineTo(-5,7);ctx.lineTo(-10,1);ctx.closePath();
  ctx.fill();ctx.stroke();
  ctx.strokeStyle='#ffdf9d';
  ctx.beginPath();ctx.moveTo(-5,-3);ctx.lineTo(2,-5);ctx.stroke();
  ctx.restore();
}
