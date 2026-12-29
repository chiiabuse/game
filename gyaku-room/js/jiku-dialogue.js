import { chooseWeighted } from './random-choice.js';
import { temperamentKeyFor } from './temperament.js';
import { hungerStage } from './vital-state.js';
import { toiletUrgeLimit } from './toilet-state.js';
import { hateRules } from './emotion-config.js';

// Indexed by the displayed level, starting at 6. These rates only replace an existing idle line.
const jikuSpeechRates={modest:[0,0,0,.2,.4],brazen:[.1,.2,.35,.5,.75]};
const jikuDialogue={
  modest:{
    high:[
      'アノ……ニンゲンサン……','チャル……ナンカ、ソワソワ……',
      'ウゥ……ハジュカシ……','ニンゲンサン……チョット、イイ……？'
    ],
    limit:[
      'ニンゲンサン……オネシマ……','チャル、ドウシヨ……','ウゥ……モウ、ガマン、デキナ……',
      'タス……タスケテ……','ゴメナサ……チャル、コマッテル……','ニンゲンサン……チャル、ヘン……？'
    ],
    assistJiku:['ホッ……アリガト……','ニンゲンサン、ヤサシ……','チャル、モウ、ダイジョブ……','オセワ、アリガト……'],
    roughJiku:[
      'ナンデ……？ ナンデェェェーッ……！','イヂャァァイッ！ イヂャイヨォォ！','ヒドイ！ ナンデ……！？',
      'ビャァァァーーッ！ モーヤメテェェ！','チャル、モウ、ベビ、ツクレナ……？'
    ]
  },
  brazen:{
    low:[
      'チャル、ムクムク！ オセワ、スル、ギム！','チャルノ、エリートチンパァサン、オセワ！',
      'オマ、チャルノ、チンヨチ、シロ！','カイチーノ、チンヨチ、ギム！'
    ],
    high:[
      'ムオォ！ チャル、チンヨチ、マッテル！','ア〜ン♡ チャルノ、エリートチンパァサン、ムクムク……！',
      'エリートチンパァサン、ムクムク！ マタセンナッ！','ニンゲン！ チンヨチ、ハヨ！',
      'ムオォォ！ チャルノ、エリートチンパァサン、ミル、ギム！',
      'ア〜ン♡ ハヨ、チャル、キモチヨク、スルギム！'
    ],
    limit:[
      'ムオォォォー！ ムクムク！ ハヨ！ ハヨォォ！','クソニンゲン！ ノロマ！','チャル、モーガマン、デキナッ！',
      'ムオォォォー！ エリートチンパァサン、ムクムク！ ガマン、ムリッ！','チャルノ、エリートチンパァサン、ガマン、ゲンカイ！',
      'エリートチンパァサン、コマッテル！ ハヨ！','モウ、ムクムク！ チンヨチ、ハヨォォ！',
      'オマ、チンヨチ、ハヨ、スル、ギム！'
    ],
    assistJiku:[
      'フン！ ヤレバ、デキル！','チャル、マンゾク！','ツギモ、ヤル、ネッ？',
      'ソレデ、イイ！','フッ！ チャル、ヤッパ、エリート！','コレ、トーゼン！'
    ],
    roughJiku:[
      'アギョォォォーーッ！ ナニスン！？','キチヤンパァ！ フザケンナッ！',
      'コレ、チーギャク！ チーギャクゥゥ！','チャルノ、エリートチンパァサンガァァァァ！？',
      'イヂャイ！ イヂャイィィーーッ！','キチヤンパァ！ オマ、ゼッタイ、ユルサナッ！'
    ]
  }
};

export function rollJikuTopic(state,temperament,random=Math.random){
  if(!state||state.lost||state.endsAt!=null)return null;
  const level=Math.floor(state.value+1e-9);
  const chance=jikuSpeechRates[temperament][level-6];
  if(!chance||random()>=chance)return null;
  if(level===10)return random()<.2?'high':'limit';
  return level<8?'low':'high';
}

export function idleJikuTopic(state,context,emotions,random=Math.random){
  const {kind,individual,vitals,despair,outdoor,toilet,reaction,asleep}=context;
  if(individual.sex!=='male'||vitals.dead||outdoor.active||despair.active||reaction||asleep
    ||vitals.poisonDeadline!==undefined||toilet.urge>=toiletUrgeLimit||context.hungerRequest
    ||hungerStage(vitals.hunger)===3||vitals.damage>=80
    ||emotions.hate>=hateRules.strongThreshold||emotions.fear>=48)return null;
  return rollJikuTopic(state,temperamentKeyFor(kind,individual),random);
}

export function jikuSpeech(topic,kind,individual,history,random=Math.random){
  const temperament=temperamentKeyFor(kind,individual);
  const brazen=temperament==='brazen';
  const tone=topic==='assistJiku'?'happy':topic==='roughJiku'?'pain':brazen?'angry':'sad';
  const face=topic==='assistJiku'?'smile':topic==='roughJiku'?'hurt':brazen?'angry':'worried';
  // Buna vocalizations are selected by the shared voice renderer, never from the adult text pools.
  if(kind==='buna')return {text:'',tone,face};
  const key='jiku:'+topic;
  const recent=history.get(key)||[];
  const {text}=chooseWeighted(jikuDialogue[temperament][topic].map(text=>({text,weight:1})),random,recent);
  history.set(key,[...recent,text].slice(-4));
  return {text,tone,face};
}
