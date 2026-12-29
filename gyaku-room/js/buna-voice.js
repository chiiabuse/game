import { isBunaDespairLine } from './buna-species.js';
import { genericVoiceVolume, registerVoiceLine, voiceLineMap, voicePriority } from './voice-rules.js';
// Adult Buna only. The keys are whole displayed lines, never song fragments.
// Slices are in ms at the quiet boundaries of the approved day86 / clear-actions WAVs.
// A number between slices is a pause. Repeating ニャ must not repeat the preceding ブ.
import { genericClipId } from './voice-catalog.js';

// Separate eligibility from pronunciation. A command and a contextual response
// may use the same reading at different priority without two text dictionaries.
function defineBunaPhrases(){
  const phrases=new Map();
  const slice=(number,from=0,to)=>({id:genericClipId(number,'buna'),from,to});
  const joy=slice(117),ask=slice(119),protest=slice(120),unsure=slice(122),startle=slice(123);
  const pair=slice(124),hungry=slice(126),tremble=slice(127),cheer=slice(129);
  // Separate words as in voice-pairs. Keep the short cuts inside ブブ and ニャニャ.
  const exclaim=180,ellipsis=240;
  const hit=slice(20),cry=slice(16);
  const bu=slice(120,0,103),bubu=slice(120,110),softBu=slice(127,0,136);
  const single=slice(124,0,290),quiet=slice(127,194),long=slice(129,104);
  const nya=slice(117,113),softNya=slice(126,362),askNya=slice(119,139);
  const sharpNya=slice(20,111),cryNya=slice(16,111);
  function add(scope,lines,...parts){
    const id=parts[0].id;
    const clip=parts.length===1&&!parts[0].from&&!parts[0].to?{id}:{id,parts};
    for(const text of lines)registerVoiceLine(phrases,text,{scope,clip});
  }

  // Life-only readings share cut points with everyday calls, but not their triggers.
  add('life',['ブニャァ〜……'],quiet);
  add('life',['ブブッ……ブニャッ！'],bubu,ellipsis,single);
  add('life',['ブニャ……ブ……？'],quiet,ellipsis,slice(122,162));
  add('life',['ブニャッ……ブブ……'],single,ellipsis,softBu,64,softBu);
  add('life',['ブニャ〜……ニャ……♪'],quiet,ellipsis,softNya);
  add('gift',['ブ……？ ブニャッ！'],slice(122,162),ellipsis,hit);
  add('gift',['ブッブッ♪ ブニャッ♪'],bubu,115,joy);
  add('gift',['ブッ！？ ブニャァ……'],startle,220,quiet);
  add('life',['ブ……？ ブニャ……？'],slice(122,162),ellipsis,ask);
  add('life',['ブッ！ ブブッ……！'],bu,205,bubu);
  add('life',['……ブ……'],softBu);
  add('common',['ブニャッ？ ブニャ〜！'],ask,190,joy);
  add('common',['ブ……ブニャ〜〜ッ！'],cheer);
  add('common',['ブニャ……♪ ブニャニャ！'],joy,ellipsis,single,nya);
  add('common',['ブッ……！？'],startle);
  add('common',['ブ……ブブッ……！'],softBu,ellipsis,bubu);
  add('common',['ブニャ'],single);
  add('common',['ブニャー'],slice(124,316));
  add('common',['ブニャ、ブニャ'],pair);
  add('common',['ブ……ニャニャ'],softBu,ellipsis,slice(124,114,284),softNya);
  add('common',['ブニャ♪','ブニャッ♪'],joy);
  add('common',['ブニャー♪','ブニャ〜！'],long);
  add('common',['ブニャ！ ブニャ♪'],joy,exclaim,long);
  add('common',['ブブニャ！','ブブニャ〜！'],cheer);
  add('common',['ブニャニャ〜♪'],joy,slice(129,226));
  add('happy',['ブニャニャ！'],joy,nya);
  add('common',['ブニャニャニャ♪'],joy,nya,slice(129,226));
  add('happy',['ブニャ！ ブニャニャ！'],joy,exclaim,joy,slice(129,226));

  add('common',['ブニャ？'],ask);
  add('common',['ブニャニャ？'],single,askNya);
  add('common',['ブニャ、ブ？'],single,74,slice(122,162));
  add('common',['ブニャー、ブニャ？'],slice(124,316),68,ask);
  add('common',['ブブ……？'],unsure);
  add('common',['ブニャ……？'],ask);
  add('common',['ブ……ニャ？'],softBu,ellipsis,askNya);
  add('alert',['ブ……ニャ……？'],softBu,ellipsis,askNya);
  add('common',['ブ……ブニャ……？'],softBu,ellipsis,ask);
  add('alert',['ブ……ブニャ？'],softBu,ellipsis,ask);
  add('alert',['ブ、ブニャ……？'],softBu,55,ask);
  add('alert',['ブニャニャ……？'],single,askNya);
  add('reaction',['ブニャ……ニャ？'],quiet,ellipsis,askNya);
  add('alert',['ブニャ……ニャ……？'],quiet,ellipsis,askNya);
  add('alert',['ブニャ……ブニャ？'],quiet,ellipsis,ask);
  add('alert',['ブニャ、ブ……'],single,72,softBu);
  add('reaction',['ブブ、ニャ……'],unsure,74,softNya);

  add('cheer',['ブニャァ……！'],long);
  add('despair',['ブ……'],softBu);
  add('despair',['ブ……ニャ……'],softBu,ellipsis,softNya);
  add('despair',['ブ……ニャー……'],hungry);
  add('despair',['ブ……ブ……'],softBu,ellipsis,softBu);
  add('soft',['ブニャ……'],quiet);
  add('soft',['ブ……ニャ'],hungry);
  add('soft',['ブブ……'],softBu,42,softBu);
  add('common',['ブー……ニャ……'],hungry);
  add('common',['ブニャァ……'],quiet);
  add('common',['ブ……ニャ……ブ……'],hungry,ellipsis,softBu);
  add('common',['ブニャ……ブー……'],quiet,ellipsis,slice(126,0,325));
  add('common',['ブ……ブニャ……'],tremble);
  add('distress',['ブ……ブニャァ……！'],softBu,ellipsis,cry);
  add('guard',['ブ、ブニャ……'],tremble);
  add('common',['ブブ……ニャ……'],softBu,slice(122,0,146),ellipsis,softNya);
  add('common',['ブ……ブ……ニャ……'],softBu,ellipsis,hungry);
  add('reaction',['ブ、ブ……ニャァ……'],softBu,61,hungry);
  add('common',['ブブ……ブニャ……'],softBu,tremble);
  add('reaction',['ブニャッ……'],slice(127,194,525));
  add('guard',['ブニャー……'],quiet);
  add('guard',['ブニャ……ブ……'],quiet,ellipsis,softBu);
  add('guard',['ブニャ、ブニャ……'],single,65,quiet);
  add('mealReply',['ブ……ニャァ……'],hungry);
  add('reaction',['ブニャァ……ブニャ……'],quiet,ellipsis,slice(124,316));
  add('reaction',['ブニャァー……ブニャァ……'],quiet,ellipsis,quiet);
  add('reaction',['ブニャ……ニャ……'],quiet,ellipsis,softNya);

  add('common',['ブブブッ！'],protest);
  add('common',['ブブブブッ！'],bu,14,protest);
  add('common',['ブブッ！ ブブブッ！'],bubu,exclaim,protest);
  add('soft',['ブ……ニャ〜'],softBu,ellipsis,softNya);
  add('soft',['ブニャ……ブニャ……','ブニャ……ブニャ〜'],quiet,ellipsis,quiet);
  add('soft',['ブニャ〜……','ブニャ〜……♪','ブニャ……♪','ブニャー……♪'],quiet);
  add('soft',['ブ……ニャ……♪'],softBu,ellipsis,softNya);
  add('soft',['ブニャニャ……'],quiet,softNya);
  add('distress',['ブニャ……！'],quiet);
  add('common',['ブブッ！ ブニャッ！','ブブッ！ ブニャ！'],bubu,exclaim,hit);
  add('common',['ブッ！？'],startle);
  add('surprised',['ブ……！？'],startle);
  add('common',['ブブッ！？'],bu,12,startle);
  add('common',['ブッ！ ブニャ！？'],startle,exclaim,hit);
  add('common',['ブッ！ ブブッ！？'],startle,exclaim,bu,12,startle);
  add('meal',['ブッ！ ブブッ！'],slice(120,225),exclaim,bubu);
  add('angry',['ブニャッ！'],hit);
  add('angry',['ブニャーッ！'],slice(16,0,375));
  add('surprised',['ブニャ！？','ブニャー！？'],hit);
  add('reaction',['ブニャッ？'],ask);
  add('reaction',['ブニャ……！？'],hit);
  add('meal',['ブニャッ！？'],hit);
  add('angry',['ブニャニャッ！'],hit,sharpNya);
  add('surprised',['ブニャニャ！？'],hit,sharpNya);
  add('reaction',['ブニャニャッ！？'],hit,sharpNya);
  add('angry',['ブニャ！ ブニャッ！','ブニャー！ ブニャッ！'],hit,exclaim,hit);
  add('angry',['ブッ！ ブニャニャ！','ブッ！ ブニャニャッ！'],startle,exclaim,hit,sharpNya);
  // Impact readings also used by the corresponding poison cries. A leading ブッ or a second cry remains part of the same hit.
  add('hit',['ブニャァッ！','ブニャッ！！','ブニャァッ……！'],hit);
  add('hit',['ブブッ！'],bubu);
  add('hit',['ブッ！ ブニャーッ！','ブッ！ ブニャァッ！'],startle,exclaim,hit);
  add('hit',['ブニャニャッ！！'],hit,sharpNya);
  add('hit',['ブブニャーッ！！'],bu,10,hit);
  add('hit',['ブニャァァー！','ブニャーー！','ブニャァァ……','ブニャーーッ！','ブニャァァッ！！',
    'ブニャァァァーーッ！！','ブニャァァーッ！','ブニャアァァーーッ！'],cry);
  add('hit',['ブニャニャァー！','ブニャニャァァー！','ブニャニャァァ……','ブニャニャァァーーッ！'],hit,cryNya);
  add('hit',['ブブニャァァーーッ！！'],bu,10,cry);
  add('hit',['ブッ！ ブニャァァァーーッ！'],startle,exclaim,cry);
  add('hit',['ブニャーーッ！ ブニャァァーーッ！'],slice(16,0,424),exclaim,cry);
  add('hit',['ブニャァァーーッ！ ブブーーッ！'],cry,exclaim,bu,14,slice(126,0,325));
  add('hit',['ブニャッ！ ブニャッ！'],hit,exclaim,hit);
  add('hit',['ブニャ！ ブニャニャッ！'],hit,exclaim,hit,sharpNya);
  add('hit',['ブニャッ！ ブブッ！'],hit,exclaim,bubu);
  add('hit',['ブニャッ！ ブニャ〜♪','ブニャッ！？ ブニャ〜♪'],hit,exclaim,long);
  return phrases;
}
const bunaPhrases=defineBunaPhrases();
export function bunaAgeReading(text){
  const reading=bunaPhrases.get(text);
  // The ordinary ending shares a quiet phrase with the despair pool.
  if(reading?.scope==='life'||text==='ブ……ニャ……')return reading?.clip;
}

// Some calls are also used in the hit or landing pools. The same text can have
// a different priority on contact, during a reaction and on a quiet walk.
const sharedImpacts=new Set([
  'ブニャ！ ブニャ♪','ブニャ！ ブニャニャ！','ブニャッ！','ブニャ！ ブニャッ！',
  'ブニャァー……ブニャァ……','ブニャ！？','ブニャニャ！？','ブニャー！？','ブニャニャッ！？','ブニャッ！？'
]);
const bunaReactionSources=new Set([
  'poke','slap','kick','ballHit','clap','pluck','roughJiku','roughJikuReply','eventTrick','shoo','scold',
  'ignore','tease','toy','takePochette','takeSasumata','takeCape','shift','blanket'
]);
export function genericRepeatSeconds({kind,source}={}){
  return kind==='buna'&&(bunaReactionSources.has(source)||source==='yanpaaFeed')?3:10;
}
const bunaContexts={
  happy:(face)=>face==='content'||face==='smile',
  alert:(face)=>face==='alert'||face==='scared',
  guard:(face,action)=>['scared','worried'].includes(face)&&['guard','look'].includes(action),
  angry:(face,action)=>face==='angry'&&['guard','look','takeBox','watch'].includes(action),
  surprised:(face,action)=>face==='surprise'&&['guard','look','takeBox'].includes(action)
};

// Reuse the exact phrase at a lower priority when the expression fits.
// A cry after a command may have no command source of its own.
function bunaAlternative(scope,face,action,text){
  if(!action)return false;
  if(scope==='hit'){
    if(face==='hurt'&&['jikuResult','guard','look'].includes(action))return true;
    if(action==='dirtySheet'&&text==='ブニャッ！ ブニャッ！')return true;
    return face==='cry'&&text.endsWith('！');
  }
  if(scope==='cheer')return face==='delighted'&&action==='look';
  if(scope==='happy')return face==='smug'&&(action==='look'||action==='toyPride');
  if(scope==='soft')return face==='plead'||face==='neutral'||face==='relieved'||face==='content';
  if(scope==='reaction'){
    if(face==='alert')return true;
    if(face==='cry'||face==='worried')return ['sniff','guard','look'].includes(action);
    if(face==='surprise'||face==='delighted')return ['takeBox','look','guard'].includes(action);
    return action==='look'&&(face==='searching'||face==='scared');
  }
  if(scope==='mealReply')return face==='cry'||face==='worried';
  if(scope==='guard')return face==='cry'&&action==='sniff';
  if(scope==='alert')return face==='searching'&&action==='look';
  return false;
}

// These two sad lines also occur on contact, where the impact reading wins.
const sobs=voiceLineMap([['ブニャァァ……',185],['ブニャニャァァ……',187]]);

function bunaReading(clip,priority){
  return {...clip,priority,volume:genericVoiceVolume};
}

export function selectBunaVoice({text,source,activity,face,quiet,despair,poisonSymptom,delivery},contact){
  const reading=bunaPhrases.get(text);
  if(!reading||reading.scope==='life')return;
  const {scope,clip}=reading;
  const impact=scope==='hit'||sharedImpacts.has(text);
  if(contact&&impact)return {...clip,priority:voicePriority.reaction};
  if(quiet||face==='sleep')return;
  if(source==='eventGift'&&(scope==='gift'||scope==='hit'))return bunaReading(clip,voicePriority.generic);
  if(source==='mochi21'||source==='mochi22')return bunaReading(clip,voicePriority.reaction);
  // Symptom cries share the exact reading, not the contact priority or its volume.
  if(poisonSymptom&&(face==='scared'||face==='hurt')){
    return bunaReading(clip,voicePriority.generic);
  }
  // Some despondent lines are also used during ordinary activities and sleep.
  if(despair||face==='despair'){
    if(isBunaDespairLine(text))return bunaReading(clip,voicePriority.soft);
    return;
  }
  if(scope==='despair'||scope==='soft'&&source==='yanpaaFeed')return;
  if(scope==='distress'){
    if(!source&&face==='hurt')return bunaReading(clip,voicePriority.context);
    return;
  }
  if(face==='cry'||face==='worried'){
    const sob=sobs.get(text);
    if(sob)return bunaReading({id:genericClipId(sob,'buna')},voicePriority.soft);
  }
  // Preserve the softer sobs above when a birth ends in loss.
  if(delivery&&['clenched','hurt','worried','surprise','cry'].includes(face)){
    return bunaReading(clip,voicePriority.generic);
  }
  const generic=source==='roughJikuReply'?impact:
    scope==='common'||(source==='yanpaaFeed'&&(scope==='meal'||scope==='mealReply'))||
    (bunaReactionSources.has(source)&&!['hit','happy','meal','soft','cheer'].includes(scope));
  if(generic)return bunaReading(clip,voicePriority.generic);
  const action=source??activity;
  if(bunaContexts[scope]?.(face,action))return bunaReading(clip,voicePriority.context);
  if(bunaAlternative(scope,face,action,text))return bunaReading(clip,voicePriority.alternative);
}
