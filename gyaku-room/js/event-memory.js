import { traitFactor } from './individuality.js';
import { washingHandMemory } from './washing-data.js';
import { babyVoice } from './speech-text.js';
import { isBrazenRed, isBrazenBuna } from './temperament.js';

// Separate experiences from the current mood: calming down does not erase what happened.
export const eventMemoryLimits={trigger:18,maximum:100,calmDecayPerSecond:.1};
const memoryEvents={
  slap:{key:'hand',amount:60},poke:{key:'hand',amount:30},shoo:{key:'hand',amount:25},
  ballHit:{key:'ball',amount:55},
  tease:{key:'food',amount:65},toy:{key:'kumacha',amount:55},
  takeCape:{key:'cape',amount:65},takeSasumata:{key:'sasumata',amount:65},
  takePochette:{key:'pochette',amount:65},blanket:{key:'futon',amount:55},shift:{key:'futon',amount:25}
};
const memoryCare={pet:'hand',washBody:'hand',feed:'food',snack:'food',gift:'kumacha',cape:'cape',sasumata:'sasumata',pochette:'pochette',restore:'futon',ballPlay:'ball'};
const memoryOrigins={takeCape:'マントを奪われた',takeSasumata:'さすまたを奪われた',slap:'頬を叩かれた',poke:'小突かれた',shoo:'手で追い払われた',tease:'餌を見せて隠された',toy:'クマのぬいぐるみを隠された',takePochette:'ポシェットを奪われた',blanket:'布団を取り上げられた',shift:'布団をずらされた',ballHit:'ボールをぶつけられた'};
const bearWarning='クマチャ、トンナ……！';
const memoryCues={
  ball:{
    pose:'sit',
    first:'転がるボールを警戒し、その場を動かない。',
    second:'ボールが止まっても、まだ距離を取っている。',
    afterglow:'床に止まったボールから目を離さない。',
    lines:['コロコロ……マタ、ブツケル……？','コロコロ……ココカラ、ミテル……'],
    evilLines:['チャル、オボエテル！ コロコロ、ブツケナ！','……コロコロ、コッチ、コナイデ……'],
    later:['……コロコロ、トマッタ……','……ソコ、イテ……']
  },
  hand:{
    pose:'crouch',
    first:'近づく手を見て、身を縮め、頬をかばった。',
    second:'手の動きを確かめながら、そっと撫でられている。',
    afterglow:'撫でる手が離れても、こちらの手元を追っている。',
    lines:['マタ、タタク……？ ヤメテ……','モウ、タタカナ……？','ナデル、ダケ……？ タタク、イヤ……'],
    babyLines:['ミャチャ、チャチャク……？ ヤッ……','チャチャカナ……？ ナヂェル、ヂャケ……？','コワイ……ショッチョ、ナヂェチェ……'],
    evilLines:['マタ、タタク！ ヤメッ！','チャル、オボエテル！ タタクナ！','タタクナ！ ナデル、ダケ！'],
    later:['……ソット……ネ？','……チャル、ミテル……']
  },
  food:{
    pose:'fists',
    first:'差し出された餌を疑い、すぐには手を伸ばさず見比べている。',
    second:'餌が隠されないか確かめながら、少しずつ食べている。',
    afterglow:'食べ終わっても、餌を持っていた手と器を見比べている。',
    lines:['タパスタ……マタ、カクス……？','ホント……？ カクス、メッ！'],
    evilLines:['マタ、カクス！ チャル、オボエテル！','タパスタ、ココ！ カクス、メッ！'],
    later:['……タパスタ……アル……','カクス……メッ！ チャル、ミテル……']
  },
  kumacha:{
    pose:'fists',
    first:'戻ったクマのぬいぐるみを抱え込み、また隠されないか手元を見ている。',
    second:'クマのぬいぐるみを胸元へ引き寄せ、こちらを気にしている。',
    afterglow:'クマのぬいぐるみを抱き直し、取られないように押さえている。',
    lines:['クマチャ……マタ、カクス……？',bearWarning],
    evilLines:['クマチャ、チャルノ！ モウ、トンナ！','マタ、カクス！ クマチャ、トンナ！'],
    later:['クマチャ……ココ……トンナ……','クマチャ、ギュッ……チャルノ……']
  },
  pochette:{
    pose:'fists',
    first:'戻ったポシェットを押さえ、また奪われないか身構えている。',
    second:'ポシェットを手で押さえたまま、こちらの動きを見ている。',
    afterglow:'ポシェットから手を離さず、こちらを気にしている。',
    lines:['ポシェ……マタ、トル……？','ポシェ、トンナ……！'],
    evilLines:['ポシェ、チャルノ！ トンナ！','マタ、トル！ チャル、オボエテル！'],
    later:['ポシェ……ココ……チャルノ……','ポシェ、トンナ……メッ！']
  },
  cape:{
    pose:'fists',
    first:'戻ってきたマントを気にしながら、こちらを見ている。',
    second:'マントを着けたまま、また取られないかこちらをうかがっている。',
    afterglow:'マントの裾を振り返り、こちらの様子を見ている。',
    lines:['マント……マタ、トル……？','マント……ツケテテ、イイ？'],
    evilLines:['チャルノ、マント！ モウ、トンナ！','マント！ コンドハ、ズット、チャルノ！'],
    later:['マント……モウ、トラナ……？','マント、ズット、ツケタイ……']
  },
  sasumata:{
    pose:'fists',
    first:'戻ってきたさすまたとこちらを交互に見ている。',
    second:'さすまたを抱え、また取られないか警戒している。',
    afterglow:'そばに置いたさすまたを気にしながら、こちらを見ている。',
    lines:['サス……マタ、トル……？','サス、モッテテ、イイ……？'],
    evilLines:['サス、チャルノ！ モウ、トンナ！','チャルノ、サス！ トル、メッ！'],
    later:['サス……モウ、トラナ……？','サス……コレ、チャルノ……']
  },
  futon:{
    pose:'fists',
    first:'戻った布団を握り、また動かされないか確かめている。',
    second:'布団の端を押さえ、こちらの手が離れるのを待っている。',
    afterglow:'布団の端を握ったまま、こちらの手元を警戒している。',
    lines:['フワフワ……マタ、トル……？','フワフワ、ココ……ウゴカス、メッ！'],
    evilLines:['フワフワ、チャルノ！ トンナ！','マタ、ウゴカス！ フワフワ、メッ！'],
    later:['フワフワ……ココ……ネ？','フワフワ、トンナ……チャルノ……']
  }
};

const firstToyGiftMemory={
  first:'差し出されたぬいぐるみが、また隠されないか気にしている。',
  lines:['クマチャ……マタ、カクス……？','クマチャ……コンド、モラッテ、イイ……？'],
  later:['クマチャ……ホントニ、モラウ……？','ギュッ……クマチャ、イッショ……']
};

const memoryKeys=Object.keys(memoryCues);
const foodCue=memoryCues.food;
const snackCue={
  ...foodCue,
  first:foodCue.first.replace(/餌/g,'シュークリーム'),
  second:foodCue.second.replace(/餌/g,'シュークリーム'),
  afterglow:foodCue.afterglow.replace(/餌/g,'シュークリーム'),
  lines:foodCue.lines.map(line=>line.replace(/タパスタ/g,'アマアマ')),
  evilLines:foodCue.evilLines.map(line=>line.replace(/タパスタ/g,'アマアマ')),
  later:foodCue.later.map(line=>line.replace(/タパスタ/g,'アマアマ'))
};

export function readEventMemory(saved){
  return Object.fromEntries(memoryKeys.map(key=>{
    const value=saved?.[key],source=value?.source;
    return [key,{
      strength:Number.isFinite(value?.strength)?Math.max(0,Math.min(eventMemoryLimits.maximum,value.strength)):0,
      source:memoryEvents[source]?.key===key?source:null
    }];
  }));
}
export function rememberEvent(memory,action,individual=null){
  const event=memoryEvents[action];
  if(!event)return;
  const entry=memory[event.key];
  entry.strength=Math.min(eventMemoryLimits.maximum,entry.strength+event.amount*traitFactor(individual,event.key==='hand'?'timidity':event.key==='food'?'appetite':'attachment',.6));
  entry.source=action;
}
export function softenEventMemory(memory,action){
  const key=memoryCare[action];
  if(key)memory[key].strength=Math.max(0,memory[key].strength-(key==='hand'?14:18));
}
export function fadeEventMemory(memory,seconds,calm,favorite=null){
  if(!calm||!Number.isFinite(seconds)||seconds<=0)return;
  const decay=seconds*eventMemoryLimits.calmDecayPerSecond;
  for(const key of memoryKeys){
    const entry=memory[key];
    if(entry?.strength>0)entry.strength=Math.max(0,entry.strength-decay*(key===favorite?.5:1));
  }
}
export function recallEvent(memory,action,kind,baby,individual=null,itemScene=null){
  const key=memoryCare[action],entry=memory[key];
  if(!entry||entry.strength<eventMemoryLimits.trigger)return null;
  // A hidden-food memory uses different wording when the offered item is a cream puff.
  const cue=action==='washBody'?washingHandMemory:action==='snack'?snackCue:memoryCues[key];
  const firstToyGift=key==='kumacha'&&itemScene!=='giftReturn';
  const brazen=kind==='evil'||(kind==='white'&&key==='cape')||isBrazenRed(kind,individual)||isBrazenBuna(kind,individual);
  const lines=brazen?cue.evilLines:baby&&cue.babyLines?cue.babyLines:cue.lines;
  const reply=firstToyGift?firstToyGiftMemory:{first:cue.first,lines,later:cue.later};
  const voice=line=>baby?babyVoice(line):line;
  const opening=reply.lines.map(voice);
  if(kind==='evil'&&key==='kumacha'&&!firstToyGift)opening.push(bearWarning);
  return {
    key,strength:entry.strength,pose:cue.pose,
    first:(memoryOrigins[entry.source]||'嫌な思いをした')+'ことを思い出し、'+reply.first,
    second:cue.second,afterglow:cue.afterglow,
    lines:opening,
    later:reply.later.map(voice)
  };
}
export function memoryCareCandidates(candidates,memory,phase){
  if(!memory)return candidates;
  const lines=phase===0?memory.lines:memory.later;
  const weight=phase===0?1:candidates.reduce((sum,item)=>sum+item.weight,0)*memory.strength/100/lines.length;
  const remembered=lines.map(text=>({text,tone:'cautious',reason:'memory',weight}));
  return phase===0?remembered:[...candidates,...remembered];
}
