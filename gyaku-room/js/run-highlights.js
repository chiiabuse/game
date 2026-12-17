import { favoriteNames } from './item-attachment.js';

export const jikuLossText='チンパァは機能喪失した。';

// Order entries by priority for the result screen when choices compete.
const highlightTypes={
  jikuLoss:{group:'condition',text:jikuLossText},
  becameBuna:{group:'condition',text:'すべての部位を失い、ブナになった。'},
  recovered:{group:'condition',text:'絶望から立ち直った。'},
  despairMeal:{group:'condition',text:'絶望したままヤンパァを食べ、身体ダメージを受けた。'},
  despair:{group:'condition',text:'絶望し、伏せたまま動かなくなった。'},
  firstLoss:{group:'condition',text:'初めて体の一部を失った。'},
  nannare:{group:'reaction',text:'追い詰められ、ナンナレダンスを踊った。'},
  threaten:{group:'reaction',text:'涙をこらえながら、こちらを威嚇した。'},
  favoriteDebut:{group:'favorite',text:name=>name+'がお気に入りになった。'},
  favoriteLoss:{group:'favorite',text:name=>'お気に入りの'+name+'を奪われた。'},
  favoriteReunion:{group:'favorite',text:name=>'お気に入りの'+name+'が戻ってきた。'},
  heroPlay:{group:'play',text:'マントとさすまたを持ち、ヒーローになりきって巡回を始めた。'},
  babyHeroPlay:{group:'play',text:'マントを翻し、ヒーローごっこを始めた。'},
  sasumataPlay:{group:'play',text:'「ヤーッ！」と声を上げ、さすまたで遊んだ。'},
  capePride:{group:'play',text:'マントを見せびらかし、得意になっていた。'},
  returnedInside:{group:'outdoors',text:'屋外から部屋に戻った。'},
  song:{group:'daily',text:'安心して、にこにこしながら歌った。'},
  relieved:{group:'relationship',text:'警戒が和らぎ、ほっとした様子を見せた。'},
  friendlyApproach:{group:'relationship',text:'機嫌よく自分から近づいてきた。'},
  toiletProtest:{group:'toilet',text:'抗議するように、わざと床にヤンパァをした。'},
  assistedToilet:{group:'toilet',text:'ポンヨチをしてもらい、ペットシートにヤンパァをした。'},
  ballChase:{group:'daily',text:'追いついたボールを転がし返した。'},
  toySleep:{group:'daily',text:'クマのぬいぐるみをそばに引き寄せて眠った。'},
  bearGift:{group:'care',text:'クマのぬいぐるみを初めて受け取った。'},
  pochetteGift:{group:'care',text:'ポシェットを初めて受け取った。'},
  ballMemory:{group:'daily',text:'以前ぶつけられたボールを、警戒しながら目で追った。'},
  toiletCleanup:{group:'toilet',text:'トイレの汚れをきれいにしてもらった。'},
  toiletSuccess:{group:'toilet',text:'自分でペットシートにヤンパァをした。'},
  toiletMiss:{group:'toilet',text:'ペットシートを外し、床にヤンパァをした。'}
};
const highlightDefinitions=Object.entries(highlightTypes);
// Older saves can only show moments evidenced by their remaining narrative log.
const legacyHighlightPatterns=Object.entries({
  becameBuna:/すべて失い、ブナになった。$/,
  recovered:/得意げに声を上げている。$/,
  despair:/つらい状態が長く続き、伏せたまま反発することもやめた。$/,
  ballMemory:/ボールをぶつけられたことを思い出し、/,
  ballChase:/追いついたボールを(?:転がし返した|鼻先で転がし返している)。$/
});

export function readRunHighlights(saved,logs){
  if(saved&&typeof saved==='object'){
    return Object.fromEntries(Object.keys(highlightTypes).flatMap(key=>{
      const entry=saved[key];
      if(!Number.isFinite(entry?.time)||entry.time<0)return [];
      if(highlightTypes[key].group==='favorite'){
        if(!Object.hasOwn(favoriteNames,entry.item))return [];
        return [[key,{time:entry.time,item:entry.item}]];
      }
      return [[key,{time:entry.time}]];
    }));
  }
  const highlights={};
  for(let index=logs.length-1;index>=0;index--){
    const entry=logs[index];
    if(!Number.isFinite(entry?.time)||entry.time<0||typeof entry.text!=='string')continue;
    for(const [key,pattern] of legacyHighlightPatterns)if(pattern.test(entry.text))addRunHighlight(highlights,key,entry.time);
  }
  return highlights;
}

export function addRunHighlight(highlights,key,time,item){
  if(highlights[key])return false;
  highlights[key]=highlightTypes[key]?.group==='favorite'?{time,item}:{time};
  return true;
}

export function listRunHighlights(highlights,limit=10){
  let moments=[];
  for(const [key,{group,text}] of highlightDefinitions){
    const entry=highlights[key];
    if(entry)moments.push({group,time:entry.time,text:typeof text==='function'?text(favoriteNames[entry.item]):text});
  }
  if(moments.length>limit){
    // Keep the opening and the latest three milestones in a ten-row result.
    // Count reserved rows toward their groups before filling other slots.
    const timeline=[...moments].sort((a,b)=>a.time-b.time);
    const recentCount=Math.min(limit,Math.ceil(limit*.3));
    const reserved=new Set(timeline.slice(timeline.length-recentCount));
    if(reserved.size<limit)reserved.add(timeline[0]);
    const groupCounts=new Map();
    for(const {group} of reserved)groupCounts.set(group,(groupCounts.get(group)??0)+1);
    for(const moment of moments){
      if(reserved.has(moment)){
        moment.round=-1;
        continue;
      }
      moment.round=groupCounts.get(moment.group)??0;
      groupCounts.set(moment.group,moment.round+1);
    }
    moments.sort((a,b)=>a.round-b.round);
    moments=moments.slice(0,limit);
  }
  return moments.sort((a,b)=>a.time-b.time).map(({time,text})=>({time,text}));
}
