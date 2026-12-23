import { whiteBunaLines } from './white-buna.js';
import { bunaUtterance } from './buna-species.js';
import { vitalLimits } from './vital-state.js';

// Fixed changes to hate, satisfaction and fear. These are not player actions.
const birthChanges={
  modest:   [[0,50,-15],[0,-60,25]],
  white:    [[0,60,-10],[40,-70,15]],
  whiteBuna:[[0,15,0],[40,-70,15]],
  red:      [[0,25,-5],[0,-30,10]],
  rejected: [[0,-15,0],[0,-5,5]],
  buna:     [[0,-30,5],[0,10,0]]
};
const farewellLines={
  45:{face:'hurt',utterance:whiteBunaLines[45]},
  46:{face:'cry',utterance:whiteBunaLines[46]},
  1:{face:'relieved',utterance:'ベビチャン……シアワセ、タークタク……ネ……'},
  2:{face:'relieved',utterance:'ニンゲンサン……ベビチャン、ヨロシク……オネシマ……'},
  3:{face:'relieved',utterance:'ベビチャン……ゴメナサ……マンマモ、イッショ……'},
  4:{face:'relieved',utterance:'ベビチャン……マンマト、ネンネ……シヨ……？'},
  5:{face:'hurt',utterance:'アギョ……！ エリートベビ……ウンダノニ……！'},
  6:{face:'hurt',utterance:'ヤッ……チャル……エリートノ、マンマ……ナルノニ……'},
  7:{face:'cry',utterance:'ベビ……チャル……マンマ、シタカッタ……'},
  8:{face:'cry',utterance:'ベビ、イラナ……！ チャル、タス……！ シニターク……！'},
  9:{face:'despair',utterance:'ナンデ……ブナノ、タメ……チャル、シヌ……？'},
  10:{face:'cry',utterance:'クソニンゲン……チャルモ、ベビモ……オマノ、セイ……！'},
  11:{face:'hurt',utterance:'エリートベビ……カエス……ギム……ヴェポ！'},
  12:{face:'despair',utterance:'チャル、シアワセナルタメ……ウマレタ……ノニ……！'}
};
const farewellPlans={
  modest:   [[1,2],[3,4]],
  white:    [[5,6],[10,11]],
  whiteBuna:[[45],[46]],
  red:      [[7],[12]],
  rejected: [[8],[12]],
  buna:     [[9],[12]]
};

export function applyBirthOutcome(group,dead,buna,vitals,emotions,random=Math.random){
  const outcome=dead?1:0;
  const delta=birthChanges[group][outcome];
  for(const [index,key] of ['hate','satisfaction','fear'].entries()){
    emotions[key]=Math.max(0,Math.min(100,emotions[key]+delta[index]));
  }
  vitals.damage=Math.min(vitalLimits.damage,vitals.damage+30);
  if(vitals.damage<vitalLimits.damage)return;
  const ids=farewellPlans[group][outcome];
  const id=ids.length===1?ids[0]:ids[Math.floor(random()*ids.length)];
  const {face}=farewellLines[id];
  const voice=buna?bunaUtterance({face:face==='relieved'?'despair':face,tone:face},random):undefined;
  return {id,voice};
}

export function birthFarewell(group,dead,choice){
  const ids=farewellPlans[group][dead?1:0];
  if(!ids.includes(choice?.id))return null;
  const line=farewellLines[choice.id];
  return {face:line.face,utterance:choice.voice||line.utterance};
}
