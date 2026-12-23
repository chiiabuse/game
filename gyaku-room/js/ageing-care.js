// These actions keep their feeding or comfort timing and expression at rest.
// Other commands keep their ordinary reaction, including contact and recoil.
const restingCareActions=new Set(['feed','snack','ballPlay','pet']);
export function ageCommandPosture(action,stage,guard){
  if(!stage)return {};
  if(restingCareActions.has(action))return {ageStage:stage};
  return guard?{}:{floorRest:true};
}

// A quiet posture is independent of despair. Keep reactions to taste and memory.
export function ageingCareFace(r){
  if(r.memory?.key==='hand'||r.ballPlay?.tone==='afraid')return 'scared';
  if(r.feeding&&!r.fed)return r.feeding.style==='cautious'?'scared':'neutral';
  if(r.foodType==='disciplineFeed')return 'hurt';
  if(r.ballPlay||r.memory&&!r.phase)return 'neutral';
  return 'content';
}

// Keep normal command effects and dialogue. Only describe the actions still visible.
const floorActivities={
  scold:'伏せたまま、叱る声を聞いている。',
  clap:'突然の音に、伏せたまま驚いている。',
  shoo:'伏せたまま、目の前の手を警戒している。',
  ignore:['呼ばれて、こちらを見ている。','返事がなく、こちらの様子をうかがっている。'],
  tease:['差し出された餌に気づいた。','餌が隠れると、伏せたまま声を上げた。'],
  toy:'目の前でクマのぬいぐるみが隠された。',
  takePochette:'伏せたまま、ポシェットを取り上げられた。',
  shift:'布団が横へずれた。伏せた場所から動かずにいる。',
  blanket:'伏せたまま、布団を取り上げられた。',
  restore:'戻ってきた布団に気づいた。',
  treat:'伏せたまま、手当てを受けている。',
  washBody:'トレイに伏せたまま、体を洗われている。',
  gift:'顔のそばに、クマのぬいぐるみを置いてもらった。',
  pochette:'伏せたまま、ポシェットを受け取った。'
};
export function ageingCommandText(r,fallback){
  if(r.itemScene==='toyTaken')return 'クマのぬいぐるみを取り上げられた。';
  const text=floorActivities[r.action];
  return Array.isArray(text)?text[r.phase?1:0]:text||fallback;
}
