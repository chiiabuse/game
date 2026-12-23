import { physicalReplyCandidates } from './command-reply-variety.js';
import { actionLines } from './action-data.js';
import { dialogueKind } from './buna-species.js';
import { temperamentKeyFor } from './temperament.js';
import { babyVoice } from './speech-text.js';
import { toneWeights } from './emotion-core.js';
import { dialogueTone, actionBaseTone, careCandidates } from './dialogue-policy.js';
import { emotionalLines, idleExtras, idleOverrides, guardedCare, repeatLines, responseExtras, responseGroups } from './dialogue-data.js';
import { idleSceneVariants, guardedCareVariants, sceneReplyVariants, pickupSceneVariants } from './dialogue-variants.js';
import { strongFearReply, satisfiedCareReply, fearVoiceCandidates } from './temperament-dialogue.js';
import { redTemperamentAdverseCandidates, redTemperamentIdleCandidates, redTemperamentCareCandidates } from './red-temperament-dialogue.js';
import { individualCareCandidates } from './individuality.js';
import { memoryCareCandidates } from './event-memory.js';

const fearResponseActions=['scold','poke','slap','kick','ballHit','shoo','clap'];
const actionsWithoutPleading=['slap','kick','ballHit'];
const damageComplaintActions=new Set(['poke','slap','kick','ballHit']);
const damageComplaintLines=['コレ、チーギャク！','チーギャク、スンナ！'];
// Food permission requests belong to modest individuals, including shared lines.
const brazenFoodPhrases=new Map(Object.entries({
  'タベテ、イイ……？':'タベル……トンナ……',
  'タベテ……イイ……？':'タベル……トンナ……',
  'モラッテ、イイ？':'モラウ！ チャルノ！',
  'ホント、イイ……？':'チャルノ、ネ……？'
}).flatMap(([from,to])=>[[from,to],[babyVoice(from),babyVoice(to)]]));
const brazenFoodPattern=new RegExp([...brazenFoodPhrases.keys()].join('|'),'g');

const tapLines={
  evil:[['ナニ！ ミルナ！','angry'],['オイ、ナンノヨウ！','angry'],['チャルニ、ナンカヨウ？','neutral'],['ナニ？ チャル、ココイル！','neutral']],
  normal:[['……ナニ？','neutral'],['チャル、ヨンダ？','neutral'],['ナニカ、アル？','neutral'],['アッ……コッチ、ミテル？','cautious']],
  red:[['ニンゲンサン？','neutral'],['……ナーニ？','neutral'],['チャル、ココ……','neutral'],['ピャッ！？','surprise']],
  white:[['チャル、ミテ！','happy'],['ケヘッ！ ヨンダ？','happy'],['エリート、ココ！','happy'],['ナニ？ チャル、キイテル！','neutral']],
  sleep:[['……ン……？','neutral'],['むちゃ……','sleep'],['……マダ、ネンネ……','sleep']]
};

export function tapReplyCandidates(key,kind,individual){
  const lines=key==='sleep'?tapLines.sleep:tapLines[dialogueKind(kind,individual)];
  return lines.map(([text,tone])=>({text,tone,weight:1}));
}

export function careReplyCandidates({base,action,phase,kind,emotions,baby,individual,canRelieve,remembered,scene}){
  const guarded=scene?.guarded||[...guardedCare[action][dialogueKind(kind,individual)],...(guardedCareVariants[action]||[])];
  // Keep the cautious request, but save its chewing sound for the first bite.
  const guardedLines=action==='feed'&&phase===0?guarded.map(text=>text.split(' ハンチャッチャ')[0]):guarded;
  const guardedCandidates=careCandidates(base,guardedLines,emotions,baby,canRelieve);
  const candidates=individualCareCandidates(fearVoiceCandidates(guardedCandidates,action,kind,individual,'cautious'),individual,action,baby,kind);
  const rememberedReplies=memoryCareCandidates(redTemperamentCareCandidates(candidates,action,kind,individual),remembered,phase);
  const food=action==='feed'||action==='snack';
  const replies=food&&temperamentKeyFor(kind,individual)==='brazen'
    ?rememberedReplies.map(reply=>({...reply,text:reply.text.replace(brazenFoodPattern,phrase=>brazenFoodPhrases.get(phrase))}))
    :rememberedReplies;
  if(phase<=0||remembered)return replies;
  const temperamentReply=satisfiedCareReply(kind,individual,action,emotions);
  if(!temperamentReply)return replies;
  const {lines,reason}=temperamentReply;
  // Give these lines most of the happy weight and keep caution and relief available.
  const happyWeight=replies.reduce((total,reply)=>total+(reply.tone==='happy'?reply.weight:0),0);
  return [
    ...replies.map(reply=>reply.tone==='happy'?{...reply,weight:reply.weight*.25}:reply),
    ...lines.map(text=>({text,tone:'happy',reason,weight:happyWeight*.75/lines.length}))
  ];
}

// Build candidates without choosing a reply or changing simulation state.
export function adverseReplyCandidates({base,action,phase,kind,emotions,individual,scene,repeatCount=1}){
  const weights=toneWeights(emotions,individual,kind);
  const voice=dialogueKind(kind,individual);
  const openingTone=phase===0?scene?.openingTone:null;
  const tone=openingTone||actionBaseTone(voice,action,phase);
  let items=base.map(text=>{
    const tag=dialogueTone(text,tone);
    return {text,tone:tag,weight:(weights[tag]||(tag==='pain'?weights.afraid:weights.neutral))*2};
  });
  // Openings and item scenes use their specific dialogue pools.
  if(scene)return items;
  if(phase<=0)return physicalReplyCandidates(items,{action,phase,kind,individual,fear:emotions.fear,repeatCount});
  // Later general reactions may express distress. Physical blows exclude generic pleading.
  for(const tag of ['angry','afraid','sad','plead']){
    if(tag==='plead'&&actionsWithoutPleading.includes(action))continue;
    for(const text of emotionalLines[voice][tag]){
      items.push({text,tone:dialogueTone(text,tag),weight:weights[tag]});
    }
  }
  items.push(...redTemperamentAdverseCandidates(action,phase,kind,individual,weights.angry));
  items=fearVoiceCandidates(items,'general',kind,individual,'afraid');
  items=physicalReplyCandidates(items,{action,phase,kind,individual,fear:emotions.fear,repeatCount});
  // Only post-contact physical reactions; Buna retains its dedicated voice path.
  if(kind!=='buna'&&temperamentKeyFor(kind,individual)==='brazen'&&damageComplaintActions.has(action)){
    for(const text of damageComplaintLines)items.push({text,tone:'angry',weight:weights.angry});
  }
  const fearReply=fearResponseActions.includes(action)&&strongFearReply(kind,individual,emotions.fear);
  if(fearReply){
    // Keep a 75% share before repeat filtering, regardless of the base pool size.
    const weight=3*items.reduce((total,item)=>total+item.weight,0)/fearReply.lines.length;
    for(const text of fearReply.lines)items.push({text,tone:dialogueTone(text,fearReply.tone),weight,reason:'temperamentFear'});
  }
  return items;
}

export function idleReplyCandidates(state,kind,baby,individual=null,wokeUp=false,arriving=false){
  const {key,say}=state;
  if(arriving&&key==='guard'){
    return pickupSceneVariants[temperamentKeyFor(kind,individual)].map(text=>({text:baby?babyVoice(text):text,tone:'happy',weight:1}));
  }
  const voice=dialogueKind(kind,individual);
  if(kind==='red'&&key==='sleep'){
    return [say,...idleOverrides.red.sleep].map(text=>({text,tone:'sleep',weight:1}));
  }
  const motherCall=kind==='red'&&key==='look';
  const extras=[...(idleOverrides[voice]?.[key]||idleExtras[key]),...(motherCall?[]:idleSceneVariants[key]||[])];
  if(wokeUp&&key==='stretch')extras.push('チャル、オキタ！');
  const lines=[say,...(baby?extras.map(babyVoice):extras)];
  const tone=key==='sleep'?'sleep':key==='look'&&voice==='evil'?'angry':'neutral';
  return [...lines.map(text=>({text,tone:dialogueTone(text,tone),weight:1})),...(motherCall?[]:redTemperamentIdleCandidates(state,kind,individual))];
}

export function attachmentReplyCandidates(action,reaction,baby){
  if(!reaction||reaction.action!==action||reaction.lossScale<1.1)return [];
  const item=action==='toy'?'クマチャ':action==='takePochette'?'ポシェ':null;
  if(!item)return [];
  return [item+'！ ズット、イッショ！',item+'！ カエシテ！ モーヤメッ！'].map(line=>baby?babyVoice(line):line);
}

export function commandReplyLines(action,phase,voice,scene,attachment,count){
  if(scene)return [...scene.lines[phase===0?0:1],...attachment];
  const lines=actionLines[voice][action];
  if(phase===2){
    const later=[lines[1],...attachment];
    if(count>=2)later.push(repeatLines[voice][count>=3?1:0]);
    return later;
  }
  const extra=responseExtras[voice][responseGroups[action]]?.[phase]||[];
  const variants=[...extra,...sceneReplyVariants(action,phase),...attachment];
  return [lines[phase],...variants.filter(text=>action!=='clap'||!text.includes('イヂャイ'))];
}
