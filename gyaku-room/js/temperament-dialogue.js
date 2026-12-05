import { temperamentKeyFor } from './temperament.js';
import { hateRules } from './emotion-config.js';

const strongFearReplies={
  brazen:{
    tone:'angry',
    distanceText:'身をすくめながらも、こちらをにらんでいる。',
    lines:[
      'ミルナ！ コッチ、クンナ！','オイ！ ソレイジョウ、スンナ！',
      'イマナラ、ユルス！','ニンゲン！ モーヤメッ！',
      'チャル、マケナ！ アッチイケ！','ソコ、イロ！ コッチ、クンナ！'
    ]
  },
  modest:{
    tone:'afraid',
    distanceText:'体を縮め、震える声で許しを求めている。',
    lines:[
      'セッ……モーヤメッ……','ゴメナサ……チャル、モウ、シナ……',
      'セッ、チャル、コワイ……','セッ……ユルシテ……オネシマ……',
      'セッ……コッチ、コナイデ……','セッ……ソコニ、イテ……オネシマ……'
    ]
  }
};

export function strongFearReply(kind,individual,fear){
  return fear>=70?strongFearReplies[temperamentKeyFor(kind,individual)]:undefined;
}

const satisfiedCareVoices={
  brazen:{
    reason:'entitlement',
    common:['チャル、エリート！ アタリマエ！','チャル、エリート！','フッ！ コレ、トーゼン！','チャル、エライ！ オセワ、スル、ギム！'],
    actions:{
      feed:['エリートニ、タパスタ！ アタリマエ！','タパスタ！ チャル、タベル、ケンリ！'],
      snack:['エリートニ、アマアマ！ トーゼン！','アマアマ、クレル、ギム！'],
      pet:['エリートノ、チャル！ ナデナデ、トーゼン！','チャル、カワイイ！ ナデナデ、ギム！'],
      washBody:['チャル、キレイ！ アワアワ、トーゼン！','アワアワ！ チャル、アラウ、ギム！'],
      treat:['エリート、チャルノ、テアテ！ トーゼン！','チャルノ、テアテ！ スル、ギム！'],
      gift:['エリートノ、クマチャ！ トーゼン！','コレ、チャルノ！ アタリマエ！'],
      pochette:['エリートニ、ピッタリ！ トーゼン！','ポシェ、チャルノ！ アタリマエ！'],
      restore:['フワフワ、チャルノ！ トーゼン！','チャル、フワフワデ、ネル、ケンリ！']
    }
  },
  modest:{
    reason:'gratitude',
    common:['アリガト！ チャル、ウレシイ！','ニンゲンサン、アリガト！','アリガト！ ヤサシイネ！','オセワ、アリガト！ チャル、シアワセ！'],
    actions:{
      feed:['アリガト！ タパスタ、スキ！','タパスタ、ウマウマ！ アリガト！'],
      snack:['アマアマ、アリガト！','アリガト！ コレ、ウマウマ！'],
      pet:['ナデナデ、アリガト！','アリガト！ キモチイイ！'],
      washBody:['アワアワ、アリガト！','ニンゲンサン、アリガト！ チャル、キレイ！'],
      treat:['テアテ、アリガト！','アリガト！ カラダ、ラク！'],
      gift:['クマチャ、アリガト！','アリガト！ クマチャ、ダイジニ、スル！'],
      pochette:['ポシェ、アリガト！','アリガト！ チャル、コレ、スキ！'],
      restore:['フワフワ、アリガト！','アリガト！ ココ、アッタカイ！']
    }
  }
};

export function satisfiedCareReply(kind,individual,action,emotions){
  if(emotions.satisfaction<60||emotions.fear>=35||emotions.hate>=45)return undefined;
  const voice=satisfiedCareVoices[temperamentKeyFor(kind,individual)];
  if(!voice)return undefined;
  return {reason:voice.reason,lines:[...voice.common,...(voice.actions[action]||[])]};
}

// Fear still controls the body and tone. Brazen individuals usually conceal it in words.
const brazenFearVoices={
  general:['チャル、マケナ……！','イヤッ！ モーヤメッ！','ニンゲン！ ソレイジョウ、スンナ！','チャル、ワルナイ！','コッチ、クンナ！','コワイ……ケド、チャル、マケナ！'],
  pet:['ナデル、ダケ！','ヘンナコト、スンナ！','チャル、ミテル……！','オテテ、ソット！','タタクノ、メッ！','コワイ……ナデル、ダケ！'],
  washBody:['アワアワ、ダケ！','ヘンナコト、スンナ！','チャル、ミテル……！','アラウ、ダケ！','ソット、アラウ！','コワイ……アワアワ、ダケ！'],
  timidPet:['オテテ、ソット！','ナデル、ダケ……ワカッタカ！','チャル、ミテル！ ソット！','タタクノ、メッ！','ヘンナコト、スンナ！','コワイ……ケド、チャル、マケナ！'],
  timidWash:['アワアワ、ソット！','アラウ、ダケ……ワカッタカ！','チャル、ミテル！ ソット！','ポンポン、オスナ！','ヘンナコト、スンナ！','コワイ……アラウ、ダケ！'],
  clapBefore:['マタ、スンナ！','オテテ、トメロ！','チャル、ミテル！ ヘンナコト、スンナ！','ソノ、オト、イヤッ！','チャル、マケナ……！','コワイ……マタ、オト……？'],
  clapAfter:['モウ、スンナ！','ソノ、オト、イヤッ！','チャル、マケナ……！','モーヤメッ！ ソコ、イロ！','ニンゲン！ モーヤメッ！','オト、コワイ……モーヤメッ！'],
  ballStart:['コロコロ！ コッチ、クンナ！','ソコ、トマレ！','チャル、マケナ……！','チャル、ココ、イル！ クンナ！','コッチ、コロガスナ！','コワイ……コロコロ、トマレ！'],
  ballStop:['コロコロ、ソコ、イロ！','モウ、コッチ、コロガスナ！','チャル、マケナ……！','チャル、ココカラ、ミテル！','ウゴクノ、メッ！','コワイ……モウ、ウゴクナ！'],
  hide:['コッチ、クンナ！','チャル、ココカラ、ミテル！','ソレイジョウ、スンナ！','ニンゲン！ モーヤメッ！','チャル、マケナ……！','コワイ……ケド、クンナ！'],
  watch:['チャル、ミテル……！','ヘンナコト、スンナ！','モーヤメッ！ ソコ、イロ！','ニンゲン！ モーヤメッ！','チャル、マケナ……！','コワイ……ケド、チャル、ミテル！']
};
export function fearVoiceLines(scene,kind,individual,fallback){
  return temperamentKeyFor(kind,individual)==='brazen'?(brazenFearVoices[scene]??fallback):fallback;
}
// Preserve the total weight of caution/fear, independently of how many lines it has.
export function fearVoiceCandidates(candidates,scene,kind,individual,tone){
  const lines=fearVoiceLines(scene,kind,individual,null);
  if(!lines)return candidates;
  // Keep each candidate's original position, weight and reason so other tones
  // retain their draw intervals as well as their total probability.
  return candidates.flatMap(item=>item.tone!==tone?[item]:lines.map(text=>({...item,text,weight:item.weight/lines.length})));
}
// Additional modest replies retain the original anticipation/aftermath face and tone.
const modestClapVariants={
  low:[['オテテ……マタ、ナラス……？','オト、パン、シナイデ……'],['ビックリ！ モウ、ヤメ……','モウ、オト、シナ……？']],
  high:[['ヤッ！ オト、イヤ……！','イヤ……！ ソコ、イテ……'],['オト……モーヤメッ……','オテテ、パン、シナイデ……オネシマ……']]
};
const brazenClapVariants={
  angry:[['オテテ、パン、ヤメッ！','コレイジョ、ヤメッ！'],['ウルサッ！ モーヤメッ！','ハァ？ オト、ナラスナ！']],
  cautious:[['マタ、パン、スル……？'],['……オト、デカッ！','エ゛ワ゛ッ！？ ナニスン！？']]
};
export function clapAnticipationReply(emotions,kind,individual,afterSound){
  const {hate,fear}=emotions;
  const scene=afterSound?'clapAfter':'clapBefore';
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  let reply;
  if(fear>=75)reply={lines:fearVoiceLines(scene,kind,individual,[afterSound?'オト、コワイ……':'コワイ……マタ、オト……？']),tone:'afraid',face:'scared'};
  else if(afterSound&&fear>=68)reply={lines:fearVoiceLines(scene,kind,individual,['オト……モウ、シナイ……？']),tone:'afraid',face:'worried'};
  else if(hate>=hateRules.strongThreshold&&brazen)reply={lines:[afterSound?'ソノ、オト、イヤッ！':'マタ、スンナ！'],tone:'angry',face:'angry'};
  else reply={lines:[afterSound?'……モウ、オト、シナイ？':'マタ、オト……？'],tone:'cautious',face:'alert'};
  if(brazen){
    const extra=kind!=='buna'&&brazenClapVariants[reply.tone]?.[afterSound?1:0];
    return extra?{...reply,lines:[...reply.lines,...extra]}:reply;
  }
  return {...reply,lines:[...reply.lines,...modestClapVariants[reply.tone==='afraid'?'high':'low'][afterSound?1:0]]};
}
