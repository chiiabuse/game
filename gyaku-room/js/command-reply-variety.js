import { temperamentKeyFor } from './temperament.js';
import { traitValue } from './individuality.js';

const variedActions=new Set(['poke','slap','clap','scold','shoo','ballHit']);
export const commandReplyWindow=12;
export function commandReplyGroup({text,tone}){
  if(/イヂャイ|アギョ/.test(text))return 'pain';
  if(/エワ゛|ビックリ|ビックリュ|^ピャッ[！？]|^ワッ！/.test(text))return 'startle';
  if(/セッ|シェッ|タス！|タシュ|チャシュ|ユルシテ|ユリュシチェ|オネシマ|オネシミャ/.test(text))return 'plea';
  if(/ヤメ|ヤミェ|イヤ|ヤッ！|シナイ|シナ……|シュンナ|スンナ|メッ！|ミェッ！|タタクナ|チャチャクナ|ツツクナ|チュチュクナ/.test(text))return 'refusal';
  if(/コワ|オト|オチョ/.test(text))return 'fear';
  if(/マケナ|ミャケナ|ワルナ|ワリュナ|ニラ|キッ！|ハァ|クソ|クショ|エリート|エリーチョ/.test(text))return 'defiance';
  return tone==='angry'?'defiance':tone==='afraid'||tone==='cautious'?'fear':tone==='sad'?'sad':tone;
}

// Pure selection policy: no damage, emotions, timers or random numbers change here.
export function commandReplyCandidates(items,{action,phase,elapsed,repeatStreak,kind,individual,emotions,commandCount},history){
  if(!variedActions.has(action))return items;
  const recent=history.filter(entry=>entry.action===action&&elapsed>=entry.at&&elapsed-entry.at<=commandReplyWindow);
  const last=recent.at(-1);
  const alternatives=last?items.filter(item=>item.text!==last.text):items;
  const candidates=alternatives.length?alternatives:items;
  const repeat=repeatStreak.action===action&&repeatStreak.count>=2||recent.some(entry=>entry.count!==undefined&&entry.count!==commandCount);
  if(!last||!repeat)return candidates;
  const fear=Math.max(0,Math.min(1,(emotions.fear+(traitValue(individual,'timidity')-.5)*20)/100));
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const recentGroups=new Set(recent.slice(-2).map(entry=>entry.group));
  return candidates.map(item=>{
    const group=commandReplyGroup(item);
    const repeated=group===last.group;
    // Keep every valid meaning available; one-category pools never become empty.
    let factor=repeated?.3:recentGroups.has(group)?.65:1;
    if(phase>0){
      if(group==='defiance')factor*=brazen?1.2-.3*fear:.6;
      if(group==='fear'||group==='plea')factor*=.8+.4*fear;
    }
    return {...item,weight:item.weight*factor};
  });
}
export function rememberCommandReply(history,reply,action,elapsed,count){
  if(!variedActions.has(action))return;
  history.push({action,at:elapsed,count,text:reply.text,group:commandReplyGroup(reply)});
  history.splice(0,Math.max(0,history.length-8));
}

// Repeated physical commands use anticipation before contact and pain only afterwards.
const physicalReplyVariants={
  poke:{
    brazen:{
      low:[['オイ！ チャル、ツツクナ！','angry'],['チャル、ヘイキ！ ソンナノ！','angry']],
      high:[['オテテ、ミテル！ モーヤメッ！','afraid'],['ヤッ！ チャル、マケナ……！','afraid']]
    },
    modest:{
      low:[['ソコ……ツツクノ、ヤメ……','afraid'],['オテテ、ソット……オネシマ……','afraid']],
      high:[['モウ、ツツク、ヤメ……オネシマ……','afraid'],['ツンツン、モーイヤ……','afraid']]
    }
  },
  slap:{
    brazen:{
      low:[['ホッペ、イヂャイ！ ナニスン！','pain'],['チャル、マケナ！ タタクナ！','angry']],
      high:[['パァン、ヤメロ！ クソニンゲン！','angry'],['チャル、マケナ！ クソニンゲン、オボエテロ！','angry',true]]
    },
    modest:{
      low:[['ホッペ……ヒリヒリ……','pain'],['タタクノ、ヤメ……オネシマ……','afraid']],
      high:[['ホッペ、イヂャイ……モウ、ヤメ……','pain'],['タタクノ、ヤメ……オネシマ……','afraid']]
    }
  }
};
const redMotherReplies={poke:['ミャンミャニ、ダッコ、シテホシ……','sad'],slap:['ホッペ、イヂャイ……！ ミャンミャ！ ミャンミャァァー！','pain']};
export function physicalReplyCandidates(items,{action,phase,kind,individual,fear,repeatCount=1}){
  const variants=physicalReplyVariants[action];
  if(!variants||repeatCount<2)return items;
  const selected=variants[temperamentKeyFor(kind,individual)][fear>=70?'high':'low'];
  const additions=kind==='red'&&fear>=70?[...selected,redMotherReplies[action]]:selected;
  if(phase===0){
    const anticipation=additions.filter(([,tone,afterContactOnly])=>tone!=='pain'&&!afterContactOnly);
    const weight=items.reduce((total,item)=>total+item.weight,0)*.25/anticipation.length;
    return [...items.map(item=>({...item,weight:item.weight*.75})),...anticipation.map(([text,tone])=>({text,tone,weight}))];
  }
  const totals=new Map(),counts=new Map();
  for(const item of items)totals.set(item.tone,(totals.get(item.tone)||0)+item.weight);
  for(const [,tone] of additions)counts.set(tone,(counts.get(tone)||0)+1);
  // Redistribute within the original tones; adding text must not make anger or fear
  // more probable just because that category now has more sentences.
  return [
    ...items.map(item=>counts.has(item.tone)?{...item,weight:item.weight*.65}:item),
    ...additions.filter(([,tone])=>totals.get(tone)>0).map(([text,tone])=>({text,tone,weight:totals.get(tone)*.35/counts.get(tone)}))
  ];
}
