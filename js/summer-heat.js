import { limbs } from './limb-loss.js';

export const temperatureCollapseDamage=80;
export const severeTemperatureDamage=90;
export function heatStage(damage){
  return damage>=severeTemperatureDamage?3:damage>=temperatureCollapseDamage?2:damage>=50?1:0;
}
const heatTexts=['暑さに汗を浮かべ、ときどき口を開けて息をしている。','座り込み、体を上下させて息を切らしている。',
  '暑さで動けなくなり、伏せたまま浅い呼吸を繰り返している。','暑さでぐったりし、涙を流しながらかすかに息をしている。'];
export function heatPresentation(kind,missing,damage){
  const heat=heatStage(damage),buna=kind==='buna';
  const seat=heat===1||!!(missing&(limbs.leftLeg|limbs.rightLeg));
  const pose=buna?['rise','crawl','flat','flat'][heat]:heat>=2?'collapsed':seat?'sit':'stand';
  return {heat,pose,overheated:heat>=2,face:heat===3?'cry':heat?'hurt':'worried',
    tone:heat?'pain':'afraid',text:buna&&heat===1?'地面に体をつけ、息を切らしている。':heatTexts[heat]};
}

// Motion uses game time. The two quick catches are separated by weak, uneven breaths.
export function heatMotion(stage,t,duration=0){
  const progress=duration?Math.min(1,t/duration):0,fade=1-progress;
  const u=t*[.62,1.52,1.94,.67][stage]*(1-.32*progress);
  const gap=stage===3?Math.max(0,Math.sin(2.36*t)+.44)/1.44:1;
  const pulse=Math.pow(.5-.5*Math.cos(Math.PI*2*u),1.5)*gap*(.13+.87*fade);
  const catchAt=peak=>Math.exp(-Math.pow((t%3.68-peak)/.085,2));
  const sob=stage===3?(catchAt(.54)+.62*catchAt(.83))*fade:0;
  const lift=[.026,.057,.058,.031][stage]*pulse+.022*sob;
  const open=stage===0?pulse*(.5+.5*Math.sin(t*2)):pulse+.4*sob;
  const phase=t%3.1>2.94&&stage<3?3:open>.55?2:open>.19?1:0;
  return {stage,t,fade,lift,phase,angle:.009*sob+Math.sin(t*2.35)*[.006,.018,.005,.001][stage]*fade};
}

let heatDrop;
export function drawHeatSweat(ctx,frame,pose,unit,spriteTop){
  const {stage,t,fade}=frame;
  heatDrop??=new Path2D('M0 -9 C-1 -5 -6 1 -5 5 Q-4 10 1 9 Q9 7 4 0 Z');
  const low=stage>=2||pose==='crawl';
  function sweat(x,y,p,size){
    ctx.save();
    ctx.globalAlpha*=Math.min(1,p*6,(1-p)*6)*fade;
    ctx.translate(x,y+14*p*p);ctx.scale(size,size);
    ctx.fillStyle='#c7edfa';ctx.strokeStyle='#435965';ctx.lineWidth=2;
    ctx.fill(heatDrop);ctx.stroke(heatDrop);ctx.fillStyle='#fff';
    ctx.beginPath();ctx.arc(-1.5,3,1.7,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  ctx.save();ctx.translate(-104*unit,spriteTop+8*unit);ctx.scale(unit,unit);
  sweat(low?47:49,low?128:pose==='sit'?84:69,(t/[2.44,1.35,1.7,3.2][stage]+.36)%1,stage===3?.8:1);
  if(stage===1||stage===2)sweat(low?119:156,low?118:83,(t/1.65+.82)%1,.82);
  ctx.restore();
}
