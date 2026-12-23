import { babyVoice, spokenText } from './speech-text.js';
import { temperamentKeyFor } from './temperament.js';
import { hateRules } from './emotion-config.js';

// One policy for dialogue meaning and its expression. Emotion affects selection,
// but must not turn a frightened or crying utterance into a smile afterwards.
export function dialogueTone(text, fallback='neutral', care=false){
  if(/イキターク|イキチャーク|^フッ……$/.test(text))return 'despair';
  if(/スゥ|シュゥ|ネンネ……$/.test(text))return 'sleep';
  if(/アンシン|ホッ(?!ペ)/.test(text))return 'relieved';
  if(/ビャ|グスッ|グシュッ|ヒック/.test(text))return 'sad';
  if(/イヂャイ|アギョ/.test(text))return 'pain';
  if(/コワイ|タシュ|チャシュ|タス！|セッ|シェッ/.test(text))return care?'cautious':'afraid';
  if(/ゴメナ|ゴミェナ/.test(text))return 'sad';
  if(/エワ゛|ビックリ/.test(text)||(fallback==='neutral'&&/^ピャッ[！？]+$/.test(text)))return 'surprise';
  if(/ミルナ|ミリュナ|キッ！|クソ|クショ|ハァ|オコ|ワルナ|ワリュナ|カエシ|カエス|カエシュ|イヤッ|ヤメッ|ヤミェッ|メッ！|ミェッ！|トンナ|チョンナ|トルナ|トリュナ|チョリュナ|カクスナ|カクシュナ/.test(text)){
    if(care)return 'cautious';
    return fallback==='afraid'?'afraid':'angry';
  }
  if(fallback!=='neutral')return fallback;
  if(/ピャーイ|エヒ|ケヘ|ウレシ|ウリェシ|シアワ|ヤヤ|ルパ|デキチャ|ヂェキチャ|ミチュケチャ|ウマウマ！|ウミャウミャ！/.test(text))return 'happy';
  if(/チョーダイ|チョーヂャイ|ヨコス|ヨコシュ|タパスタ|タパシュチャ|チャパシュチャ|オカワリ|オネガイ/.test(text))return 'plead';
  if(/ナイナッタ|ナイナッチャ/.test(text))return 'sad';
  return fallback;
}
export function isRedCrying(text,kind){return kind==='red'&&/ビャ/.test(text);}
const facesByTone={
  despair:'despair',pain:'hurt',sleep:'sleep',relieved:'relieved',surprise:'surprise',
  angry:'angry',afraid:'scared',sad:'cry',plead:'plead',hunger:'plead',content:'content'
};

export function dialogueFace(tone, emotions, fallback='neutral',utterance={}){
  if(isRedCrying(utterance.text||'',utterance.kind))return 'cry';
  if(tone==='happy')return fallback==='smug'?'smug':'smile';
  if(tone==='cautious')return emotions.fear>=75?'scared':'alert';
  if(tone==='angry'&&emotions.hate>=hateRules.strongThreshold)return 'worried';
  return facesByTone[tone]||fallback;
}
export function careCandidates(base, guarded, emotions, baby, canRelieve){
  const {hate:h,fear:f,satisfaction:s}=emotions;
  const happy=.3+s*s/700*(1-f/110), cautious=.3+f*f/550+h/40;
  return [
    ...base.map(text=>({text,tone:dialogueTone(text,'happy',true),weight:happy})),
    ...guarded.map(text=>({text,tone:dialogueTone(text,'cautious',true),weight:cautious})),
    ...(canRelieve?(baby?['チャリュ……アンシン……','モウ、ダイジョブ……']:['チャル……アンシン……','モウ、ダイジョブ……']).map(text=>({text,tone:'relieved',reason:'recovery',weight:happy*.35})):[])
  ];
}
export function actionBaseTone(kind,action,phase){
  if(phase===0)return ['tease','toy','ignore'].includes(action)?'happy':'neutral';
  return kind==='evil'?'angry':kind==='white'?'sad':'afraid';
}
export const idleFaces={
  evil:{guard:'smug',sniff:'plead',walk:'angry',crumb:'smile',wash:'scorn',look:'cry',blanket:'smile',stretch:'plead'},
  red:{guard:'scared',sniff:'plead',walk:'smile',crumb:'plead',wash:'smile',look:'cry',blanket:'smile',stretch:'smile'},
  white:{guard:'smile',sniff:'plead',walk:'smile',crumb:'smile',wash:'plead',look:'alert',blanket:'smile',stretch:'smile'},
  normal:{guard:'scared',sniff:'content',walk:'alert',crumb:'smile',wash:'neutral',look:'plead',blanket:'smile',stretch:'smile'}
};

export const faceTones={smile:"happy",smug:"happy",cry:"sad",worried:"cautious",alert:"cautious",hurt:"pain",despair:"despair",scared:"afraid",angry:"angry",plead:"plead",sleep:"sleep",relieved:"relieved",content:"content"};

// Apply personality even to shared idle/aftermath dialogue, without changing other profiles.
export function characterVoice(text,kind,tone='neutral',individual=null){
  return personalizeDialogue(spokenText(text,kind),kind,tone,individual);
}

const modestRequests={
  ツツクナ:'ツツクノ、ヤメ',
  タタクナ:'タタクノ、ヤメ',
  ブツケナ:'ブツケナイデ',
  オコルナ:'オコルノ、コワ',
  オイハラウナ:'オイハラワナイデ',
  カクスナ:'カクサナイデ',
  ウゴカスナ:'ウゴカサナイデ',
  サワルナ:'サワラナイデ',
  スルナ:'シナイデ',
  カエセ:'カエシテ',
  トンナ:'トラナイデ',
  ヨコセ:'カエシテ'
};
const modestBabyRequests=Object.fromEntries(
  Object.entries(modestRequests).map(([command,request])=>[babyVoice(command),babyVoice(request)])
);
const modestRequestPattern=new RegExp(
  [...Object.keys(modestRequests),...Object.keys(modestBabyRequests)].join('|'),'g'
);

export function softenModestRequests(text,kind,individual){
  if(kind==='buna'||temperamentKeyFor(kind,individual)!=='modest')return text;
  const baby=kind==='red'||kind==='white';
  return text.replace(modestRequestPattern,command=>
    modestBabyRequests[command]??(baby?babyVoice(modestRequests[command]):modestRequests[command]));
}

const humanAddressPattern=/(クソニンゲン|クショニンゲン|ドレーニンゲン|ドリェーニンゲン)|ニンゲン(?:サン|シャン)?/g;
const modestApproachRequest='ソバ、イテ？';
const modestBabyApproachRequest=babyVoice(modestApproachRequest);
export function personalizeDialogue(text,kind,tone,individual){
  if(kind==='buna')return text;
  const temperament=temperamentKeyFor(kind,individual);
  if(!temperament)return text;

  // This also receives lines already softened by the baby voice.
  const modestWording=temperament==='modest'?text.replace(/オ(?:セワ|シェワ)、ネ？/g,kind==='red'?modestBabyApproachRequest:modestApproachRequest):text;
  const approachWording=modestWording.replace(/ク(?:ル|リュ)ナ|クンナ|コナイ(?:デ|ヂェ)/g,temperament==='brazen'?'クンナ':'コナイデ');
  const baby=kind==='red'||kind==='white';
  const stopWording=approachWording.replace(/ヤメテ|ヤメロ|ヤミェチェ|ヤミェリョ/g,
    temperament==='brazen'?(baby?'ヤミェッ':'ヤメッ'):(baby?'ヤミェ……オネシミャ':'ヤメ……オネシマ'));
  const brazen=temperament==='brazen';
  const phrasing=brazen?stopWording.replace(/シナイ(?:デ|ヂェ)/g,baby?'シュンナ':'スンナ'):stopWording;
  const insulting=tone==='angry'||tone==='pain';
  const address=brazen?(insulting?(baby?'クショニンゲン':'クソニンゲン'):'ニンゲン'):(baby?'ニンゲンシャン':'ニンゲンサン');
  return phrasing.replace(humanAddressPattern,
    (_,existing)=>existing||address);
}

// Apply after temperament wording, including prevoiced approach lines.
const femaleLines=new Map([
  ['オイ！ チャル、ミロ！','ネェ！ チャル、ミテ！'],
  ['チャル、アソンデヤル！','チャル、アソンデ、アゲル！'],
  ['チャル、マケナ！ クソニンゲン、オボエテロ！','チャル、マケナ！ クソニンゲン、ユルサナッ！']
]);
const femalePhrases={
  'カワイイダロ？':'カワイイ、ネ？','ミロ！':'ミテ！','ワカッタカ！':'ワカッタ？',
  'キケ！':'キク！','イレロ！':'イレル！','ヨコセ！':'ヨコス！','カエセ！':'カエス！',
  'クンナ！':'クル、メッ！','スンナ！':'スル、メッ！'
};
const femalePhrasePattern=new RegExp('(^|[、。！？…\\s])('+Object.keys(femalePhrases).join('|')+')','g');
export function femaleWording(text,kind,individual){
  if(individual?.sex!=='female'||(kind!=='evil'&&kind!=='buna')||temperamentKeyFor(kind,individual)!=='brazen')return text;
  return femaleLines.get(text)??text.replace(femalePhrasePattern,(_,prefix,phrase)=>prefix+femalePhrases[phrase]);
}
