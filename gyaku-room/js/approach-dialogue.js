import { characterVoice, softenModestRequests } from './dialogue-policy.js';
import { temperamentKeyFor } from './temperament.js';
import { hasUsableArm, limbs } from './limb-loss.js';
import { chooseWeighted } from './random-choice.js';

// The topic groups requests that sound alike even when their wording differs.
const approachLines={
  brazen:{
    call:[
      ['attention','オイ！ チャル、ミロ！'],
      ['arrival','ニンゲン！ チャル、キタ！'],
      ['arrival','チャル、ワザワザ、キテヤッタ！'],
      ['cute','チャル、カワイイ、ネッ！？'],
      ['cheeks','エリートホッペ、ムニムニ、スル？'],
      ['praise','チャル、ホメル、ギム！'],
      ['pet','ナデナデ、タークタク！'],
      ['pet','アタマ、ナデナデ、ユルス！'],
      ['affection','ア〜ン、チャル、アマエタ〜イ！'],
      ['play','ニンゲン！ チャル、ヒマ！'],
      ['play','チャル、アソンデヤル！'],
      ['curious','ニンゲン、ナニ、シテル？'],
      ['happy','チャル、シアワセナルタメ、ウマレタ！']
    ],
    action:[
      ['look','アレ、ナンナン？'],
      ['walk','フッ！ チャル、ハヤイ！'],
      ['stretch','ン〜ッ！ ノビノビ！'],
      ['stretch','チャルノ、プリチーボディ、カワイイダロ？']
    ],
    thought:[
      ['cute','フフン！ チャル、キョウモ、プリチー！'],
      ['petLife','カイチー、サイコー！'],
      ['room','コノヘヤ、チャルダケノ、モノ！']
    ]
  },
  modest:{
    call:[
      ['attention','ニンゲンサン……ミテ……？'],
      ['arrival','チャル、キタヨ……！'],
      ['close','ニンゲンサン、ソバ、イイ？'],
      ['cute','チャル、カワイイ……？'],
      ['cheeks','ホッペ……サワル？'],
      ['praise','チャル、イイコ……？'],
      ['pet','ナデナデ……オネシマ……'],
      ['pet','チョット、ナデテ、ホシ……イイ？'],
      ['affection','チャル、アマエテ、イイ？'],
      ['play','チャル、イッショ、アソビタイ！'],
      ['curious','ニンゲンサン、ナニ、シテル？'],
      ['love','ニンゲンサン、スキ……']
    ],
    action:[
      ['look','アレ……ナンカ、キラキラ……'],
      ['walk','フウ……ヒトヤスミ……'],
      ['stretch','ン〜……キモチイイ……'],
      ['stretch','フワァ……ノビノビ……']
    ],
    thought:[
      ['warm','フフッ、オヘヤ、アッタカイ……'],
      ['room','チャル、コノヘヤ、スキ……'],
      ['petLife','カイチー、ナレテ、ヨカッタ……']
    ]
  },
  // These lines already have their final baby pronunciation.
  red:{
    call:[
      ['arrival','ピャーイ！ チャリュ、キチャ！'],
      ['affection','チャリュ、ギュッ、シチェ！'],
      ['lift','チャリュ、チャカイチャカイ、シチェ！']
    ],
    action:[['walk','ンショ、ンショ……ピャッ！'],['stretch','ピャーイ！ チャリュ、ノビノビ！']],
    thought:[['mother','ミャンミャニ、ゲンキナ、チャリュ、ミシェチャイ！']]
  },
  white:{
    call:[
      ['arrival','エヒッ！ エリーチョ、キチャ！'],
      ['praise','ケヘッ！ モッチョ、チャリュ、ホミェリュ！'],
      ['hold','チャリュ、ダッコ、ユリュシュ！']
    ],
    action:[['stretch','エヒヒッ！ チャリュ、ノビノビ！']],
    thought:[['pride','エヒヒッ！ チャリュ、イチバン！'],['happy','エリーチョ、シアワシェナリュ、ギミュ！']]
  }
};

// Pronunciation depends only on species and temperament. Keep the small, fixed
// vocabulary separate from per-game history and changing physical constraints.
const approachVoices=new WeakMap();
function approachVocabulary(kind,individual,original){
  const temperament=temperamentKeyFor(kind,individual);
  const key=kind+':'+temperament;
  if(!approachVoices.has(original))approachVoices.set(original,new Map());
  const cache=approachVoices.get(original);
  if(!cache.has(key)){
    const groups={};
    for(const [category,entries] of Object.entries(approachLines[temperament])){
      const common=category==='call'?[...original.map(text=>['here',text]),...entries]:entries;
      groups[category]=common.map(([topic,raw])=>({
        topic,category,weight:1,
        text:softenModestRequests(characterVoice(raw,kind,'happy',individual),kind,individual)
      }));
      for(const [topic,text] of approachLines[kind]?.[category]??[]){
        groups[category].push({topic,category,weight:3,text});
      }
    }
    cache.set(key,groups);
  }
  return cache.get(key);
}

export function chooseApproachLine({kind,individual,missingLimbs,original,first,key,walked,recent},random=Math.random){
  const vocabulary=approachVocabulary(kind,individual,original);
  // Partition one draw so dialogue variety doesn't add draws to the gameplay stream.
  const roll=random();
  const group=first||roll<.4?'call':roll<.8?'action':'thought';
  const fraction=first?roll:group==='call'?roll/.4:group==='action'?(roll-.4)/.4:(roll-.8)/.2;
  const lastTopic=recent.at(-1)?.topic;
  function pool(category){
    return vocabulary[category].filter(({topic,text})=>{
      if(topic==='walk'&&(!walked||key!=='walk'||missingLimbs&(limbs.leftLeg|limbs.rightLeg)))return false;
      if(topic==='stretch'&&!hasUsableArm(kind,missingLimbs))return false;
      return !recent.some(line=>line.text===text);
    });
  }
  let choices=pool(group);
  // A small pool may be exhausted. Never bring back one of the last five lines.
  if(!choices.length)choices=pool('call');
  const varied=choices.filter(line=>line.topic!==lastTopic);
  if(varied.length)choices=varied;
  // Reaching and looking up are also visible after the approach has stopped.
  if(group==='action'){
    const matching=choices.filter(line=>line.topic===key);
    if(matching.length)choices=matching;
  }
  return chooseWeighted(choices,()=>fraction);
}
