import { genericVoiceVolume, infantVoiceVolume, voiceLineMap, voicePriority } from './voice-rules.js';
import { genericClipId } from './voice-catalog.js';
export { voiceIds } from './voice-catalog.js';
import { nannareLines } from './nannare-dance.js';
import { spokenText } from './speech-text.js';
import { resolveVoicePair } from './voice-pairs.js';
import { genericVoice } from './generic-voice.js';
import { selectBunaVoice, bunaAgeReading } from './buna-voice.js';
import { isBunaInfant } from './infant-kind.js';
import { contextVoice } from './voice-context.js';

// Numbers are the approved recording IDs. Never infer an event from text alone.
const guardCries=voiceLineMap([['ヂィィー……！','21'],['ビャァァー！','22'],['ブブ……！','23'],['ブゥゥー！','24']]);
const firstCries=voiceLineMap([['ヂッ……','25'],['ヂヂッ……','26'],['ブ…','27'],['ブブ…','28']]);
const voiceImpacts=new Set(['poke','slap','kick','ballHit','clap','pluck','roughJiku','eventTrick']);
const voiceRewards=new Set(['feed','snack','pet','gift','pochette','cape','sasumata','ballPlay','washBody','eventGift']);

const infantCalls={
  red:voiceLineMap([['ピャーイ！','33'],['ピャッ！','165'],['ピャ？','166'],['ピャァ……','167']]),
  white:voiceLineMap([['エヒッ！',genericClipId(164,'white')],['エヒヒッ！','34'],
    ['ケヘッ！',genericClipId(133,'white')],['エヒ？','168']]),
  buna:voiceLineMap([['ブ！','27'],['ブッ！','27'],['ブブ！','28'],['ブブッ！','28'],['ブブ……','28'],
    ['ブ？','169'],['ブ……？','169'],['ブゥ……','170']])
};
const newbornCalls=voiceLineMap([['ヂヂヂッ……！','26'],['ヂィ……','171'],['ヂ……ヂ……','172']]);

// Match the mixed vocabulary at 60–120 s by the displayed line, not by age.
// Short Buna calls reuse the infant recordings. Never use the adult Buna voice.
function infantCall(kind,text){
  const buna=isBunaInfant(kind);
  if(!text||buna!==text.startsWith('ブ'))return;
  if(!buna&&kind!=='red'&&kind!=='white')return;
  const calls=buna?infantCalls.buna:infantCalls[kind];
  return calls.get(text)??newbornCalls.get(text)??firstCries.get(text)??guardCries.get(text);
}

// The chant is one interruptible voice, even at higher game speeds.
// Keep the same parts arrays so the audio player can reuse each rendered phrase.
function danceReadings(kind){
  const call={id:genericClipId(114,kind),from:0};
  return voiceLineMap(nannareLines.map(line=>{
    const parts=[call];
    for(const mark of line.match(/[！、](?=\s*ナンナレ)/g)??[]){
      parts.push(mark==='！'?180:80,call);
    }
    return [spokenText(line,kind),parts];
  }));
}
const adultChants=danceReadings('normal');
const babyChants=danceReadings('red');

function responseVoice(kind,text,source,baby){
  if(source==='threat'&&text.startsWith('キッ！'))return baby?'36':'31';
  if(source==='yanpaaFeed'&&text.startsWith('ヴェポッ！'))return baby?'39':'38';
  if(voiceRewards.has(source)){
    if(kind==='red'&&text.includes('ピャーイ！'))return '33';
    if(kind==='white'&&text.includes('エヒヒッ！'))return '34';
  }
  if(!voiceImpacts.has(source))return;
  if((source==='pluck'||source==='roughJiku')&&text==='イヂャァァイッ！')return genericClipId(69,kind);
  // One clip per bubble. In particular, ピャッ！ エワ゛ッ！？ starts with ピャッ.
  if(baby&&(text.startsWith('ピャッ！')||source==='slap'&&text.startsWith('ピャァッ！')))return '19';
  if(baby&&(text.startsWith('ビャァァァ')||source==='kick'&&text.startsWith('ピャァァァーーッ！')))return '15';
  if(/^アギョ(?:リャ|ラ)[アァー]/.test(text))return baby?'40':'14';
  if(text.startsWith('アギョ！'))return baby?'41':'17';
  if(text.startsWith('エワ゛ッ！'))return baby?'42':'18';
}

const mochiVoices={1:60,2:191,3:59,4:56,6:60,7:157,8:57,9:135,12:70,13:143,14:71,16:191,18:199,20:94};
function mochiVoice(source,kind,baby){
  const cue=Number(source.slice(5));
  if(cue===23)return {id:'215a',priority:voicePriority.reaction,rate:baby?1.4:1,volume:genericVoiceVolume};
  const id=genericClipId(mochiVoices[cue],kind);
  if(id)return {id,priority:voicePriority.generic,volume:genericVoiceVolume};
}

// These are displayed words, not the ordinary death cry. Use a single quiet
// fragment even at 4x. The last words have a real-time window independent of speed.
const ageReadings=voiceLineMap([
  ['フワァ……チャル、ネムイ……',222],['フワァ……ナンカ、ダルッ……',80],
  ['ニンゲンサン……チョット、ネンネ、イイ？',72],['ベビチャン……イッショ、ネンネ……',115],
  ['ニンゲン……チャル、ネンネ、スル。ジャマ、スンナ……',153],['ベビ……マンマ、チョット、ネンネ……',218],
  ['オヤスミ、ニンゲンサン……アリガト、ネ……',224],['ニンゲン……アシタモ、ソバ、イル、ギム……',101],
  ['ニンゲンサン……アシタモ、アソンデ、ネ……？',72],['アシタモ……タパスタ……タークタク……',109],
  ['ネンネ、シテモ……イジワル、シナ……？',153],['……チャル、マダ、オキテル……カラナ……',47],
  ['オネシマ……モウ、コッチ、コナイ、デ……',86],['クンナ……クソニンゲン……モウ、クンナ……',202],
  ['フッ……ヤット、オワリ……',73],['フッ……モウ、ナンモ、イラナ……',73]
]);
function ageReading(event){
  const {kind,text,final}=event;
  const clip=kind==='buna'?bunaAgeReading(text):
    kind==='normal'||kind==='evil'?{id:genericClipId(ageReadings.get(text),kind)}:null;
  if(!clip?.id)return;
  return {...clip,priority:final?voicePriority.final:voicePriority.generic,volume:genericVoiceVolume,rate:final ? .9 : .96};
}

function baseVoice(event){
  const {kind,text,source,childId,final}=event;
  const baby=kind==='red'||kind==='white';
  if(childId!=null){
    if(final)return {id:isBunaInfant(kind)?'29':'11',priority:voicePriority.infantFinal};
    if(source==='infant'){
      const id=infantCall(kind,text);
      if(id)return {id,infant:true,volume:infantVoiceVolume};
      return;
    }
    if(source==='birth'&&firstCries.has(text))return {id:firstCries.get(text),priority:voicePriority.birth,volume:infantVoiceVolume};
    if(source==='guard'&&guardCries.has(text))return {id:guardCries.get(text),priority:voicePriority.guard};
    return;
  }
  if(source==='lifespan')return ageReading(event);
  if(final)return {id:kind==='buna'?'08':baby?'11':'02',priority:voicePriority.final};
  if(typeof source==='string'&&source.startsWith('mochi')){
    if(source==='mochi19')return;
    const cue=mochiVoice(source,kind,baby);
    if(cue)return cue;
  }
  if(kind==='buna')return selectBunaVoice(event,voiceImpacts.has(source));
  // Food dialogue is tied to a bite. A preceding greeting need not leave a two-second gap.
  if((source==='feed'||source==='snack'||source==='crumb')&&!event.quiet&&!event.despair&&event.face!=='sleep'){
    const number=/(?:^| )はんちゃっちゃ[！、…]/.test(text)?131
      :source==='snack'&&text.startsWith('んちゃ！')?132:null;
    const voice=number&&genericClipId(number,kind);
    if(voice)return {id:voice,priority:voicePriority.reaction,volume:genericVoiceVolume,stopOnCommand:number===131};
  }
  const cue=source==='eventTrick'?event.giftVoice:null;
  if(cue?.number&&!event.quiet&&!event.despair&&event.face!=='sleep'&&event.face!=='despair'){
    const clip={id:genericClipId(cue.number,kind),priority:cue.context?voicePriority.context:voicePriority.generic,
      volume:genericVoiceVolume};
    if(cue.delay)clip.delay=cue.delay;
    return clip;
  }
  const id=responseVoice(kind,text,source,baby);
  if(id){
    const clip={id:String(id),priority:voicePriority.reaction};
    if(cue?.impactDelay)clip.delay=cue.impactDelay;
    return clip;
  }
  const number=genericVoice(event);
  // A context-specific match also takes precedence over a generic チャル.
  if(number>=43&&number<=49){
    const contextual=contextVoice(event);
    if(contextual)return contextual;
  }
  const clip=number&&genericClipId(number,kind);
  if(clip){
    if(number===114&&event.activity==='nannare'){
      const parts=(baby?babyChants:adultChants).get(text);
      if(parts)return {id:clip,parts,priority:voicePriority.generic,volume:genericVoiceVolume,stopOnCommand:true};
    }
    // The pause between the two murmurs covers 360 ms. Single murmurs share the cooldown.
    if(number===130&&text!=='むちゃむちゃ……')return {id:clip,priority:voicePriority.generic,volume:genericVoiceVolume,duration:.36};
    // A new command may arrive on the very frame a sniff or cuddle starts.
    const afterglowVoice=number===183||number===184||number===186;
    return {id:clip,priority:afterglowVoice?voicePriority.soft:voicePriority.generic,volume:genericVoiceVolume};
  }
  return contextVoice(event);
}

export function selectVoice(event,speed=1,buffer){
  return resolveVoicePair(event,baseVoice(event),speed,buffer);
}
