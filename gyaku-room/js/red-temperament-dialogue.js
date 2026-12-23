import { isBrazenRed } from './temperament.js';

const redDemands={feed:'タパスタ',snack:'アマアマ',gift:'クマチャ',pochette:'ポシェ',restore:'フワフワ'};
const redCareLines={
  washBody:{
    happy:['アワアワ！ チャル、カワイイ！','チャル、キレイ！ アワアワ、モット！'],
    cautious:['アワアワ、ダケ！ ヘンナコト、スンナ！','チャル、ミテル！ ソット、アラウ！']
  },
  pet:{
    happy:['チャル、エライ！ モット、ナデ！','ナデナデ！ チャル、カワイイ！'],
    cautious:['ナデル、ダケ！ ヘンナコト、スンナ！','チャル、ミテル！ ソット、ナデテ！']
  },
  treat:{
    happy:['チャル、エライ！ ジット、デキタ！','テアテ、デキタ！ チャル、モウ、ヘイキ！'],
    cautious:['テアテ、ダケ！ ソット、シテ！','チャル、ミテル！ イタク、シナイデ！']
  }
};
export function redTemperamentCareCandidates(candidates,action,kind,individual){
  if(!isBrazenRed(kind,individual))return candidates;
  const special=redCareLines[action];
  const item=redDemands[action];
  if(!special&&!item)return candidates;
  const happy=special?.happy??[item+'！ チャルノ！',item+'！ ハヤク、チョーダイ！'];
  const cautious=special?.cautious??[item+'、チャルノ！ ヘンナコト、スンナ！',item+'……チャル、モラウ！'];
  // Retain the mood-sensitive happy/cautious balance of the existing candidates.
  const average=tone=>{
    const group=candidates.filter(candidate=>candidate.tone===tone);
    return group.length?group.reduce((sum,candidate)=>sum+candidate.weight,0)/group.length:1;
  };
  const happyWeight=average('happy'),cautiousWeight=average('cautious');
  return [...candidates,...happy.map(text=>({text,tone:'happy',reason:'brazenRed',weight:happyWeight})),
    ...cautious.map(text=>({text,tone:'cautious',reason:'brazenRed',weight:cautiousWeight}))];
}
export function redTemperamentAdverseCandidates(action,phase,kind,individual,angerWeight){
  if(!isBrazenRed(kind,individual)||phase===0)return [];
  const lines=['チャル、ワルナイ！ ミャンミャニ、アイタイ！','イヤッ！ ミャンミャノ、トコ、カエリタイ！','ニンゲン！ モーヤメッ！'];
  if(['blanket','takePochette','toy','shift'].includes(action)){
    const item=action==='takePochette'?'ポシェ':action==='toy'?'クマチャ':'フワフワ';
    lines.push(item+'、チャルノ！ カエシテ！');
  }
  return lines.map(text=>({text,tone:'angry',reason:'brazenRed',weight:angerWeight}));
}
export function redTemperamentIdleCandidates(state,kind,individual){
  if(!isBrazenRed(kind,individual))return [];
  const lines={guard:['ニンゲン！ チャル、ミテル！'],look:['ニンゲン！ チャル、ミテ！','チャル、ココ！ オセワ！'],sniff:['タパスタ！ ハヤク、チョーダイ！'],blanket:['フワフワ、チャルノ！']};
  return (lines[state.key]||[]).map(text=>({text,tone:state.key==='sniff'?'plead':state.key==='blanket'?'happy':'angry',weight:2}));
}
