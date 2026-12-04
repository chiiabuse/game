import { careIds } from './action-data.js';
import { fearVoiceLines } from './temperament-dialogue.js';
import { dialogueFace } from './dialogue-policy.js';
import { emotionFace } from './emotion-core.js';
import { babyVoice, satisfiedSongLyric } from './speech-text.js';
import { speechTiming } from './speech-presentation.js';

export const modestToiletMissFace='scared';
const toiletAfterglowReplies={
  toiletMiss:{
    brazen:{face:'angry',text:'床のヤンパァを見て、悪びれずに言い返した。',line:'チャル、ワルナイ！'},
    modest:{face:modestToiletMissFace,fixedFace:true,text:'床のヤンパァを見て、怯えながら小さく謝った。',line:'アッ……ゴメナサ！'}
  },
  dirtySheet:{
    brazen:{face:'angry',text:'汚れたシートを見て、替えるように要求した。',line:'ヤンパァ、キレイキレイ、スル、ギム！',bunaLine:'ブブッ！ ブニャッ！'},
    modest:{face:'plead',text:'汚れたシートを見て、替えてほしそうにしている。',line:'キレイキレイ、オネシマ……',bunaLine:'ブ……ブニャ……'}
  }
};
const toiletProtestLines=[
  'フッ！ ビビッタカ？',
  'チャルニ、サカラウ、メッ！',
  'チャルノ、カチ！ クソニンゲン、メッ！',
  'チャル、マケナ！ ワカッタカ！'
];
// Keep both floor reactions available for a follow-up scold for six real seconds.
const toiletScoldWindow=6;

export function toiletAfterglowStep(type,brazen,baby,buna){
  if(type==='toiletProtest')return {
    type,duration:toiletScoldWindow,pose:'stand',face:'smug',fixedFace:true,literal:true,
    text:'床にヤンパァをして、得意そうにこちらを見ている。',lines:toiletProtestLines
  };
  const {face,fixedFace,text,line,bunaLine}=toiletAfterglowReplies[type][brazen?'brazen':'modest'];
  const literal=buna&&Boolean(bunaLine);
  const utterance=literal?bunaLine:line;
  const duration=type==='dirtySheet'?speechTiming(baby&&!literal?babyVoice(utterance):utterance,3).duration:toiletScoldWindow;
  return {type,duration,pose:brazen?'stand':'crouch',face,fixedFace,text,lines:[utterance],literal};
}

export function satisfiedSongStep(kind,emotions){
  if(kind==='buna'||emotions.satisfaction<65||emotions.fear>=25||emotions.hate>=35)return null;
  return {
    type:'sing',duration:6,pose:'stand',face:'smile',
    text:'安心した様子で、にこにこしながら歌っている。',
    lines:[satisfiedSongLyric]
  };
}

// Brief, interruptible follow-through; no extra stat changes or saved action counts.
export function planAfterglow(action, face, emotions, hasToy, scaredByScolding=false,kind=null,individual=null) {
  const care=careIds.includes(action), steps=[];
  if(scaredByScolding){
    steps.push({type:'scoldFear',duration:4.5,pose:'crouch',face:'scared',fixedFace:true,
      text:'体を縮めたまま、怯えながらこちらの様子をうかがっている。',lines:['……']});
  }else if(['cry','worried','scared','hurt'].includes(face)||(!care&&(emotions.fear>=35||emotions.satisfaction<35))) {
    steps.push({type:'sniff',duration:4.5,pose:'fists',face:'cry',text:'泣いた余韻が残り、小さく鼻をすすっている。',lines:['スン……ヒック……','……グスッ……']});
  }
  if(!scaredByScolding&&(emotions.fear>=35||emotions.hate>=45)) {
    steps.push({type:'watch',duration:5.5,pose:'fists',face:dialogueFace('cautious',emotions),text:'体を固くし、こちらの手元を警戒している。',lines:fearVoiceLines('watch',kind,individual,['ナニスン……？ コナイデ……','……ソバ、コナイデ……','……コッチ、ミテル……？','……コワイ……ソバ、コナイデ……'])});
  }
  if(hasToy) {
    steps.push({type:'cuddle',duration:5,pose:'fists',face:emotionFace(emotions,'content'),text:'クマのぬいぐるみを胸元へ引き寄せ、抱き直した。',lines:['クマチャ……ギュッ……','クマチャ……ココ……']});
  } else if(care&&face==='relieved'&&emotions.fear<25&&emotions.hate<35) {
    steps.push({type:'relax',duration:5,pose:'sit',face:'relieved',text:'肩の力が抜け、涙を残してほっと息をついた。',lines:['……ホッ……','チャル……アンシン……']});
  }
  if(!steps.length)steps.push({type:'settle',duration:4.5,pose:'fists',face:emotionFace(emotions,care?'content':'alert'),text:care?'受けた世話の感触を確かめるように、じっとしている。':'すぐには動かず、こちらの様子をうかがっている。',lines:care?['……フウ……','……ン……']:['……','ニンゲンサン……']});
  return steps;
}
