import { vitalLimits } from './vital-state.js';

// The care clock includes its display offset. Animation ages use real seconds.
export const lifespanSeconds=60*60;
export const lieDownAt=2.5;
export const lyingStillAt=5.7;
export const lastBreathAt=6.5;
export const lifespanResultAt=lastBreathAt+vitalLimits.deathDisplaySeconds;
export const lifeSignDuration=4;
const lifeLines={
  normal:['フワァ……チャル、ネムイ……','ニンゲンサン……チョット、ネンネ、イイ？','オヤスミ、ニンゲンサン……アリガト、ネ……','ベビチャン……イッショ、ネンネ……'],
  evil:['フワァ……ナンカ、ダルッ……','ニンゲン……チャル、ネンネ、スル。ジャマ、スンナ……','アシタモ……タパスタ……タークタク……','ベビ……マンマ、チョット、ネンネ……'],
  buna:['ブニャァ〜……','ブニャ……ブ……？','ブ……ニャ……'],
  brazenBuna:['ブブッ……ブニャッ！','ブニャッ……ブブ……','ブニャァ……']
};
export function lifeLine(minute,buna,brazen,child){
  const lines=buna?(brazen?lifeLines.brazenBuna:lifeLines.buna):(brazen?lifeLines.evil:lifeLines.normal);
  return minute===50?'':lines[minute===55?0:minute===60?2:child&&!buna?3:1];
}
// Age is determined by the care clock, including debug jumps. Save only
// the progress of a resting pose, never a second clock or a permanent debuff.
export function ageingStage(now){
  return now>=3540-1e-8?59:now>=3420-1e-8?57:now>=3300-1e-8?55:0;
}
export function readLifespan(saved,now,baby,vitals){
  if(baby||vitals.dead&&vitals.cause!=='lifespan')return null;
  const state={seen:[50,55,59].includes(saved?.seen)?saved.seen:0};
  const stage=ageingStage(now);
  if(!vitals.dead&&stage){
    const rest=saved?.rest;
    const seconds=(value,fallback)=>Number.isFinite(value)&&value>=0&&value<=3600?value:fallback;
    state.rest={age:seconds(rest?.age,4)};
  }
  const sign=saved?.sign;
  if(!vitals.dead&&state.seen&&sign?.minute===state.seen&&state.seen===lifeMinute(lifespanSeconds-now)&&Number.isFinite(sign.age)&&sign.age>=0&&sign.age<lifeSignDuration){
    state.sign={minute:state.seen,age:sign.age,child:!!sign.child};
  }
  if(vitals.dead)state.age=Number.isFinite(saved?.age)?Math.max(0,saved.age):lifespanResultAt;
  return state;
}
export function lifeMinute(left){
  if(left<=0||left>600+1e-8)return 0;
  return left>300+1e-8?50:left>60+1e-8?55:59;
}
export function lifeSignText(minute){
  return minute===50?'うとうとと体が傾き、はっと起き直した。':
    minute===55?'床に伏せて、眠そうにつぶやいている。':'伏せたまま、静かにつぶやいている。';
}
