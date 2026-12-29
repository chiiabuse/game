import { feedingEatSeconds } from '../../feeding.js';
import { mochiPosition } from './mochi-motion.js';
import { drawMochiDish, drawMochiScene } from './mochi-art.js';

const mochiLines={
  1:'わァ……！ オモチサン、プクプク！',
  2:'オモチサン、タベテ、イイ……？',
  3:'ムオッ！ オモチサン！ チャルノ！',
  4:'ハァ？ ヒトツ、ダケ！？',
  5:'ブニャッ？ ブニャ〜！',
  6:'わァ！ ミテ！ ノビタ！',
  7:'オモチサン、ドコマデ、ノビル……？',
  8:'フッ！ ヒッパル、フエル！',
  9:'タークタク、ノビロッ！',
  10:'ブ……ブニャ〜〜ッ！',
  11:'オクチ、マダ、モチモチ！',
  12:'オモチサン、ウマウマ！',
  13:'アレッ！？ フエタノニ、ナイナッタ！',
  14:'ニンゲン！ ツギ、モット、ナガイノ！',
  15:'ブニャ……♪ ブニャニャ！',
  16:'……コレ、ホント、オモチサン……？',
  17:'……オモチサン……',
  18:'……モウ、イイ……',
  19:'……ンッ！？',
  20:'タ……タスッ……！',
  21:'ブッ……！？',
  22:'ブ……ブブッ……！',
  23:'クルシッ……！',
};

export const mochiRecord={
  id:'newYear.mochi',kind:'normal',spriteScale:1.1,title:'のびるお餅',hint:'お正月に、焼きたての餅をあげてみよう。',
  description:'餅をくわえたまま後ろに下がると、口と皿の間で餅が細く長く伸びた。'
};

function mochiOpening({buna,despair,cautious,brazen}){
  if(buna)return despair?'ブ……':cautious?'ブ……？':5;
  if(despair)return 17;
  if(cautious)return 16;
  return (brazen?3:1)+(Math.random()<.5?0:1);
}

// Commit the outcome with the ordinary feed effects. No reroll when restoring.
function firstMochiBite({buna,despair,brazen,rest}){
  const choked=Math.random()<.30;
  const stretch=despair?0:buna?10:(brazen?8:6)+(Math.random()<.5?0:1);
  const success=despair?(buna?'ブ……':18):buna?15:brazen?(stretch===8?13:14):Math.random()<.5?11:12;
  return {choked,stretch,success,rest};
}

// Phase boundaries relative to the end of the meal, also used for save validation.
const mochiStuckEnd=.8,mochiStruggleEnd=2.82,mochiHelpEnd=4.62,mochiFallEnd=5.18;
function readMochi(data,buna){
  if(typeof data.choked!=='boolean'||!Number.isFinite(data.seconds)||data.seconds<0||
    data.seconds>feedingEatSeconds+(data.choked?mochiFallEnd:3.25))return;
  const {stretch,success}=data;
  const allowed=buna?{0:['ブ……'],10:[15]}:{0:[18],6:[11,12],7:[11,12],8:[13],9:[14]};
  if(!Number.isInteger(stretch)||!allowed[stretch]?.includes(success))return;
  return {choked:data.choked,stretch,success,rest:data.rest===true};
}

function mochiStep(meal,seconds,buna){
  const z=seconds-feedingEatSeconds;
  if(seconds<.32)return {phase:'bite'};
  if(z<0)return {phase:'stretch',line:meal.stretch,duration:3.52-seconds,
    log:'餅をくわえ、引き伸ばしている。',record:mochiRecord.id};
  if(!meal.choked){
    if(z<.33)return {phase:'swallow',log:'餅を食べ終えた。'};
    if(z<3)return {phase:'satisfied',line:meal.success,duration:3-z};
    return {phase:'done'};
  }
  if(z<mochiStuckEnd)return {phase:'stuck',line:buna?21:19,duration:mochiStuckEnd-z,log:'餅を喉に詰まらせ、もがいている。'};
  if(z<mochiStruggleEnd)return {phase:'struggle',line:buna?22:23,duration:mochiStruggleEnd-z};
  if(z<mochiHelpEnd)return {phase:'help',line:buna?0:20,duration:mochiHelpEnd-z};
  return {phase:z<mochiFallEnd?'fall':'choking'};
}

export const mochiMeal={
  id:'mochi',action:'feed',name:'餅',label:'お餅をあげる',logLabel:'餅をあげる',
  describe:text=>text.replaceAll('餌皿','餅の載った皿').replaceAll('餌','餅'),
  voice:text=>text.replace(/タパスタ|タパシュチャ|チャパシュチャ/g,'オモチサン'),
  draw:drawMochiDish,silentServing:true,bites:[0,1.07,2.78,3.11,3.47],
  scene:{opening:mochiOpening,start:firstMochiBite,read:readMochi,step:mochiStep,draw:drawMochiScene,landing:mochiPosition,
    lines:mochiLines,record:mochiRecord.id}
};
