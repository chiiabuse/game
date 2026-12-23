import { whiteBunaLines } from './white-buna.js';
import { bunaUtterance } from './buna-species.js';

// One draw per stage. Keep the reviewed IDs stable across edits and saves.
const lossLines={
  1:'アレ……？ ベビチャン……？',
  2:'ベビチャン……？ ナンデ、ナカナ……？',
  3:'マンマ、ダヨ……？ ベビチャン……？',
  4:'ユメ……コレユメ……',
  5:'ベビチャン、ネンネ、シテル……？',
  6:'ニンゲンサン……ベビチャン、ウゴカナ……',
  7:'イヤッ！ イヤァァァーッ！ ベビチャァァァン！',
  8:'ニンゲンサン！ ベビチャン、タス！ タス！',
  9:'ベビチャン……マンマ、ゴメナサ……！',
  10:'ベビチャン、シアワセナルタメ、ウマレタノニ……',
  11:'ヤッタァ！ シロベビ！ ……アレ？',
  12:'エリートベビ！ マンマ、ダヨ！ ……ン？',
  13:'エワ゛ッ！？ シロベビ、ウゴカナッ！？',
  14:'イヤァァァーッ！ チャルノ、エリートベビ！',
  15:'ナン！？ チャル、シロベビ、ウンダノニ！',
  16:'エリートベビ、シヌ、アリエナッ！',
  17:'ヤッ！ ヤッ！ コレ、ユメ！ ユメェェェーッ！',
  18:'クソニンゲン！ オマノ、セイ！',
  19:'オマ！ チャルノ、エリートベビ、コロシタ！',
  20:'ニンゲン！ オセワ、タリナッ！ ダカラ、シンダ！',
  21:'チャル、ワルナイ！ ニンゲン、ナンカ、シタ！',
  22:'チャルノ、シロベビ、カエス！ カエス、ギム！',
  24:'ニンゲン！ エリートベビ、イキカエラス、ギム！',
  25:'アカベビ……？ アレ？ ウゴカナ……？',
  26:'ベビ！ マンマ、ココ！ ……キイテル？',
  27:'エワ゛ッ！？ ベビ、シンデル……？',
  28:'エリート、チガ……デモ、チャルノ、ベビ……',
  29:'ヤッ！ ベビ、シヌ、メッ！',
  30:'ベビ、セッ！ チャル、ツギ、エリート、ウム……！',
  31:'ニンゲン！ ベビ、ナントカ、スル……！',
  32:'アカベビデモ、ダイジニ、シタノニ……',
  33:'ハァ？ アカベビ？ ……シンデル？',
  34:'アレ？ コノベビ、ウゴカナッ！',
  35:'エワ゛ッ！？ シンダノ、ウマレタ！',
  36:'シロベビ、チガッ！ ベビ、マタ、ウム！',
  37:'ドーセ、アカベビ。チャル、イラナッ！',
  38:'フンッ！ ツギ、シロベビ、ウム！',
  39:'ニンゲン！ コレ、カタヅケル！',
  40:'ア〜ン！ チャル、ツカレタ！ アマアマ、ハヨ！',
  41:'エワ゛ッ！？ ブナ！？ シンデル！？',
  42:'ヒッ！ ナンコレ！？ ブナァ！？',
  43:'ハァ！？ チャルカラ、ブナ！？ アリエナッ！',
  44:'ホッ……シンデル。ヨカッタ……',
  45:'ブナノ、マンマ、ナラン……！ ヨカッタ！',
  46:'コレ、チャルノ、ベビ、チガ、ネ？',
  47:'ニンゲン！ ハヨ、ソレ、ステル！',
  48:'ザコブナ、シンデテ、ラッキー！',
  49:'ンショッ！',
  50:'ザコベビ、ジャマッ！ アッチッ！',
  51:'コレ、ジャマッ！',
  52:'チャル、オカタヅケ、シタ！ ホメル、ネッ？',
};
// Each stage has a duration, face, default line IDs and optional indoor-only IDs.
const lossPlans={
  whiteBuna:[[5,'surprise',[11,12]],[5,'cry',[13,14]],[5,'angry',[15,16]]],
  modest:[[5,'surprise',[1,2,3]],[5,'despair',[4,5,6]],[5,'cry',[7,8,9,10]]],
  white:[[5,'surprise',[11,12,13]],[5,'cry',[14,15,16,17]],[5,'angry',[18,19,20,21,22,24]]],
  red:[[5,'surprise',[25,26,27]],[5,'cry',[28,29,30,31,32]]],
  rejected:[[3,'surprise',[33,34,35]],[3,'averted',[36,37,38,39,40],[49,50,51,52]]],
  buna:[[3,'surprise',[41,42,43]],[3,'relieved',[44,45,46,47,48]]]
};

export function startStillbirth(group,start,{buna,outdoors},random=Math.random){
  const ids=[],voices=[];
  for(const [,face,regular,indoor] of lossPlans[group]){
    const pool=!outdoors&&indoor?indoor:regular;
    ids.push(pool[Math.floor(random()*pool.length)]);
    if(buna)voices.push(bunaUtterance({face,tone:face,previous:voices.at(-1)},random));
  }
  return {group,start,ids,voices};
}

export function stillbirthStep(loss,now,outdoors=false){
  if(!loss||!Object.hasOwn(lossPlans,loss.group)||!Number.isFinite(loss.start)||loss.start>now)return null;
  const plan=lossPlans[loss.group];
  // Older indoor saves already drew an outdoor/default line. Keep that draw.
  if(!Array.isArray(loss.ids)||!plan.every(([,,regular,indoor],i)=>
    regular.includes(loss.ids[i])||(!outdoors&&indoor?.includes(loss.ids[i]))))return null;
  let end=loss.start;
  for(let i=0;i<plan.length;i++){
    const [duration,face]=plan[i];
    end+=duration;
    if(now+1e-8<end)return {index:i,face,until:end,text:(loss.group==='whiteBuna'?whiteBunaLines:lossLines)[loss.ids[i]]};
  }
  return null;
}

// Only the second line of the two rejection plans accompanies a cast.
export function stillbirthCastAge(loss,now){
  if(loss?.group!=='rejected'&&loss?.group!=='buna')return -1;
  return now-loss.start-lossPlans[loss.group][0][0];
}

// A pause after the last line is interruptible. The child's record remains on the floor.
export const lossPauseTime=5;
export function restoredLossPause(pause,children,now,outdoors){
  if(!pause||!Number.isFinite(pause.start)||pause.start>now||now-pause.start>=lossPauseTime)return;
  const child=children.find(c=>c.id===pause.id);
  if(!child?.dead||child.away!==outdoors||child.abandoned||child.rejectedAtBirth)return;
  if(child.crushed||child.stillborn)return {id:child.id,start:pause.start,crushed:!!child.crushed};
}

// Schedule the lift relative to the end so both the 10s and 15s plans keep their dialogue.
function easeFarewell(f){
  const u=Math.min(1,Math.max(0,f));
  return u*u*(3-2*u);
}
export function stillbirthHold(family,now,canLift){
  const loss=family?.loss;
  if(!loss||loss.group==='rejected'||loss.group==='buna')return;
  const child=family.children.at(-1);
  if(!child?.stillborn||child.rejectedAtBirth||!child.restPoint)return;
  const end=lossPlans[loss.group].reduce((sum,line)=>sum+line[0],loss.start);
  const age=now-end+7.55;
  if(age<0)return;
  const lifting=canLift&&age<7.15;
  const lift=easeFarewell((age-.05)/1.45)*(1-easeFarewell((age-5.6)/1.45));
  return {child,age,lifting,lift};
}

export function farewellLayout(hold,x,y,scale,side){
  if(!hold?.lifting)return;
  const {child,lift}=hold;
  const [left,bottom]=child.restPoint;
  return new Map([[child.id,{
    x:left+(x+side*10*scale-left)*lift,y:bottom+(y-33*scale-bottom)*lift,
    scale:1,tilt:Math.PI/2-.11*lift
  }]]);
}

export function grievingPose(hold,pause,now,buna){
  const age=hold?.age??now-pause.start;
  const face=hold?(age<5.55?'cry':'worried'):pause.crushed&&age<3.2?'cry':'worried';
  if(hold?.lifting){
    const reach=1-hold.lift;
    return {pose:'fists',face,dy:48*reach*easeFarewell(age/.38),
      ordinary:{clip:'cradleMother',frame:0,tilt:-.04*hold.lift,
        width:1+.06*reach,height:1-.1*reach,dip:.09*reach,
        guardHands(ctx,hands,missing,w,top){
          ctx.drawImage(hands(missing),-w/2,top+24*reach,w,w*240/224);
        }}};
  }
  const crushed=pause?.crushed;
  const shiver=crushed?Math.sin(age*20)*.008:0;
  const rise=pause?easeFarewell((age-lossPauseTime+.5)/.5):0;
  return {pose:buna?'curl':'crouch',face,dy:buna?0:(crushed?15:24)*(1-rise),
    ordinary:{tilt:-.046+shiver,width:1.02,height:.975,dip:.014*Math.sin(age*4)}};
}
