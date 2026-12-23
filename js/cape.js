import { temperamentKeyFor } from './temperament.js';

// Authored in the ordinary voice; the existing speech layer handles baby pronunciation.
export const capeDialogues={
  adult:{
    give:{
      brazen:['マント！ チャル、エリートヒーロー！','フッ！ チャル、ツヨイ！','チャル、ヒーロー！ オマ、マケ！','コレデ、チャル、ムテキ！'],
      modest:['わァ！ マント、アリガト……！','マント……チャル、ニアウ……？','チャル、ヒーロー、ナレル……？']
    },
    take:{
      brazen:['カエセ！ チャルノ、マント！','クソニンゲン！ ヒーローノ、マント、トンナ！','マント、ナイナッタ！ ユルサナッ！'],
      modest:['アッ……マント……！','マント、カエシテ……オネシマ……','マダ、マント、ツケタイ……']
    }
  },
  baby:{
    give:{
      brazen:['チャル、ヒーロー、ナル！','ピャーイ！ マント！ ヒーロー！','チャル、エリートヒーロー！','マント！ チャル、ツヨイ！','チャル、マケナ！ ヒーロー！','ミテ！ チャル、カッコイイ！'],
      modest:['ピャーイ！ マント、アリガト！','チャル、ヒーロー、ナル……！','ミテ！ マント！','マント……チャル、ニアウ……？','ヒーロー、チャル、ナレル……？']
    },
    take:{
      brazen:['ヤッ！ チャルノ、マント！','カエセ！ チャル、ヒーロー！','マント、ナイナッタ！ ビャァァー！','イヤッ！ ヒーロー、ヤメナ！'],
      modest:['マント……カエシテ……','ヤッ！ マダ、ツケタイ……','マント、ナイナッタ！ ビャァァー！','マント……チャルノ……オネシマ……']
    }
  }
};
// White babies have their own happy laughs; red babies keep their original cries.
const whiteCapeGiveOverrides=new Map([
  ['ピャーイ！ マント！ ヒーロー！','エヒッ！ マント！ ヒーロー！'],
  ['チャル、エリートヒーロー！','エヒヒッ！ チャル、エリートヒーロー！'],
  ['ミテ！ チャル、カッコイイ！','ケヘッ！ ミテ！ チャル、カッコイイ！']
]);
const whiteCapeGiveLines=capeDialogues.baby.give.brazen.map(line=>whiteCapeGiveOverrides.get(line)??line);
export function capeReply(action,kind,individual){
  if(kind==='white'&&action!=='takeCape')return whiteCapeGiveLines;
  const age=kind==='red'||kind==='white'?'baby':'adult';
  return capeDialogues[age][action==='takeCape'?'take':'give'][temperamentKeyFor(kind,individual)];
}
export function capeActionText(action,kind,individual){
  if(action==='takeCape')return 'マントを取り上げられ、声を上げている。';
  return temperamentKeyFor(kind,individual)==='modest'?'赤いマントを着けられ、うれしそうに眺めている。':'赤いマントを着けられ、強くなったつもりで胸を張っている。';
}
export function capePrideStep(kind,individual){
  const modest=temperamentKeyFor(kind,individual)==='modest';
  return {type:'capePride',duration:7,pose:kind==='buna'?'rise':'fists',face:modest?'smile':'smug',
    text:modest?'赤いマントを着け、うれしそうにこちらへ見せている。':'赤いマントを着け、強くなったつもりで得意そうに胸を張っている。',
    lines:capeReply('cape',kind,individual)};
}

// A plain cloth accessory shared by both renderers. No character face/colour data.
export function drawCape(ctx,width,height,pose,time=0,dead=false,open=1,kind=null){
  const low=['collapsed','prone','crawl','supine','curl'].includes(pose);
  const seated=pose==='sit'||pose==='crouch';
  const shoulder=-height*(low?.24:seated?.39:.46);
  // Keep the loose item and Buna at their original length.
  const fitted=kind!=null&&kind!=='buna';
  const hem=-height*(low?.025:seated?(fitted?.079:.09):(fitted?.123:.16));
  const sway=dead?0:Math.sin(time*3)*width*.012;
  ctx.save();
  if(open<1){
    ctx.translate(0,shoulder);
    ctx.scale(.42+.58*open, .48+.52*open);
    ctx.translate(0,-shoulder);
  }
  ctx.beginPath();ctx.moveTo(-width*.24,shoulder);
  ctx.bezierCurveTo(-width*.34,shoulder+height*.08,-width*.44,hem-height*.05,-width*.55+sway,hem);
  ctx.quadraticCurveTo(-width*.32,hem-height*.025,-width*.18,hem+height*.035);
  ctx.quadraticCurveTo(0,hem-height*.01,width*.18,hem+height*.035);
  ctx.quadraticCurveTo(width*.32,hem-height*.025,width*.55+sway,hem);
  ctx.bezierCurveTo(width*.44,hem-height*.05,width*.34,shoulder+height*.08,width*.24,shoulder);
  ctx.closePath();ctx.fillStyle='#d94b4b';ctx.fill();ctx.strokeStyle='#84413c';ctx.lineWidth=2;ctx.lineJoin='round';ctx.stroke();
  ctx.beginPath();ctx.moveTo(-width*.24,shoulder+height*.03);ctx.lineTo(-width*.36,hem-height*.035);
  ctx.moveTo(width*.24,shoulder+height*.03);ctx.lineTo(width*.36,hem-height*.035);
  ctx.strokeStyle='#ba393f';ctx.lineWidth=1.3;ctx.stroke();ctx.restore();
}
