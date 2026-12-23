import { bunaFormName } from './profile-data.js';
import { birthHistory, newbornNames } from './family.js';
import { favoriteNames } from './item-attachment.js';

export const jikuLossText='チンパァは機能喪失した。';

// Definition order resolves ties within a priority and category round.
const highlightTypes={
  pregnancy:{group:'family',text:'初めてベビを身ごもった。'},
  firstBirth:{group:'family',text:'初めてベビを出産した。'},
  firstNurse:{group:'family',text:'初めてベビにお乳をあげた。'},
  babyGuard:{group:'family',text:'いざとなると、我が子を盾にした。'},
  abandonedFollow:{group:'family',text:'育児を放棄されたベビが、おそるおそる母ちいの後を追った。'},
  petal:{group:'outdoors',text:'ひらひらと舞い落ちる桜の花びらを、目で追った。'},
  acorn:{group:'outdoors',text:'落ち葉の中から、ドングリを見つけた。'},
  overheated:{group:'condition',text:'暑さで、とうとう動けなくなった。'},
  freezing:{group:'condition',text:'寒さで、とうとう動けなくなった。'},
  poisoned:{group:'condition',text:'中毒の症状が出始めた。'},
  drowsy:{group:'condition',text:'うとうとと体が傾き、はっと起き直した。'},
  sasumataGift:{group:'care',text:'さすまたを初めて受け取った。'},
  capeGift:{group:'care',text:'マントを初めて受け取った。'},
  changedCare:{group:'family',text:'白ベビの誕生を機に、赤ベビへの態度が一変した。'},
  infantDeath:{group:'family',text:'ベビを1匹失った。'},
  stillbirth:{group:'family',text:'ベビは産声を上げなかった。'},
  neglect:{group:'family',text:'生まれたベビの育児を放棄した。'},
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
  becameBuna:/すべて失い、[赤白]?ブナになった。$/,
  recovered:/得意げに声を上げている。$/,
  despair:/つらい状態が長く続き、伏せたまま反発することもやめた。$/,
  ballMemory:/ボールをぶつけられたことを思い出し、/,
  ballChase:/追いついたボールを(?:転がし返した|鼻先で転がし返している)。$/
});

export function readRunHighlights(saved,logs){
  if(saved&&typeof saved==='object'){
    return Object.fromEntries(highlightDefinitions.flatMap(([key,type])=>{
      const entry=saved[key];
      if(!Number.isFinite(entry?.time)||entry.time<0)return [];
      if(type.group==='favorite'){
        if(!Object.hasOwn(favoriteNames,entry.item))return [];
        return [[key,{time:entry.time,item:entry.item}]];
      }
      if(key==='changedCare'&&Object.hasOwn(newbornNames,entry.newborn)&&Array.isArray(entry.former)&&
        entry.former.length<=2&&entry.former.every(k=>Object.hasOwn(newbornNames,k)))
        return [[key,{time:entry.time,newborn:entry.newborn,former:entry.former}]];
      if(key==='pregnancy'&&entry.initial===true)return [[key,{time:entry.time,initial:true}]];
      if(key==='despair'&&Number.isFinite(entry.latest)&&entry.latest>entry.time)
        return [[key,{time:entry.time,latest:entry.latest}]];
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

export function addRunHighlight(highlights,key,time,item,initial=false){
  if(highlights[key]){
    if(key==='despair'&&time>highlights[key].time)highlights[key].latest=time;
    return false;
  }
  const entry={time};
  if(highlightTypes[key]?.group==='favorite')entry.item=item;
  if(key==='changedCare'&&item?.changedKinds){
    entry.newborn=item.child.kind;
    entry.former=[...new Set(item.changedKinds)];
  }
  if(key==='pregnancy'&&initial)entry.initial=true;
  highlights[key]=entry;
  return true;
}

const important=new Set(['firstBirth','stillbirth','neglect','changedCare','jikuLoss','becameBuna','despair',
  'recovered','firstLoss','pregnancy','babyGuard','overheated','freezing','poisoned','drowsy']);
const gifts={kumacha:'bearGift',pochette:'pochetteGift',sasumata:'sasumataGift',cape:'capeGift'};
const routine=new Set(['returnedInside','toiletCleanup','toiletSuccess','toiletMiss',...Object.values(gifts)]);
const chronological=(a,b)=>(a.time??Infinity)-(b.time??Infinity);

// A child's history moves from children to departures. It remains the single
// source for both views, including older saves without a grief milestone.
function lossMoments(history,offset,journal){
  const entries=[];
  let count=0,latest=-Infinity;
  for(const c of history){
    if(c.stillborn||!c.dead&&!c.departed)continue;
    const at=c.departed?c.lossAt:c.diedAt;
    const time=Number.isFinite(at)&&at>=c.bornAt?Math.max(0,at+offset):null;
    if(journal){
      entries.push({key:'infantDeath',group:'family',time,text:newbornNames[c.kind]+'を失った。'});
    }else{
      // Unknown times sort last, as in chronological().
      count++;
      latest=Math.max(latest,time??Infinity);
    }
  }
  if(count)entries.push({key:'infantDeath',group:'family',time:latest===Infinity?null:latest,
    text:'ベビを'+count+'匹失った。'});
  return entries;
}

// Only compact overflowing results. The journal and the saved milestones
// always keep the original events. A combined row uses the later time.
function compactHighlights(moments,highlights,limit){
  const byKey=new Map(moments.map(m=>[m.key,m]));
  function combine(first,last,text){
    const a=byKey.get(first),b=byKey.get(last);
    if(byKey.size<=limit||!a||!b||a.time>b.time)return;
    byKey.delete(first);
    if(text)b.text=text;
  }
  const item=highlights.favoriteDebut?.item;
  if(item)combine(gifts[item],'favoriteDebut');
  combine('firstLoss','becameBuna');
  const taken=highlights.favoriteLoss?.item;
  if(taken&&taken===highlights.favoriteReunion?.item)
    combine('favoriteLoss','favoriteReunion','奪われたお気に入りの'+favoriteNames[taken]+'が戻ってきた。');
  combine('despair','recovered','一度は絶望したが、立ち直った。');
  return [...byKey.values()];
}

function selectHighlights(moments,limit){
  const chosen=new Set(),counts=new Map();
  function take(row){
    if(!row||chosen.size>=limit||chosen.has(row))return;
    chosen.add(row);
    counts.set(row.group,(counts.get(row.group)??0)+1);
  }
  take(moments.find(m=>m.key==='infantDeath'));
  // Earlier and recent events get preference within a tier. Fill other
  // places from the least represented categories, with stable ties.
  for(const tier of [m=>important.has(m.key),m=>!routine.has(m.key),m=>routine.has(m.key)]){
    if(chosen.size>=limit)break;
    const pool=moments.filter(m=>!chosen.has(m)&&tier(m));
    if(pool.length<=limit-chosen.size){pool.forEach(take);continue;}
    const timeline=[...pool].sort(chronological);
    take(timeline[0]);
    timeline.slice(-Math.ceil(limit*.3)).reverse().forEach(take);
    while(chosen.size<limit){
      let next,least=Infinity;
      for(const row of pool){
        const n=counts.get(row.group)??0;
        if(!chosen.has(row)&&n<least){next=row;least=n;}
      }
      take(next);
    }
  }
  return [...chosen];
}

export function listRunHighlights(highlights,limit=10,{pregnancy,clockOffset=0,despair,originalKind}={}){
  if(limit<=0)return [];
  const journal=limit===Infinity;
  const history=birthHistory(pregnancy);
  let moments=lossMoments(history,clockOffset,journal);
  const hasLoss=!!moments.length;
  for(const [key,{group,text}] of highlightDefinitions){
    const entry=highlights[key];
    if(!entry||key==='infantDeath'&&hasLoss)continue;
    let message=typeof text==='function'?text(favoriteNames[entry.item]):text;
    if(key==='becameBuna')message=message.replace('ブナ',bunaFormName(originalKind));
    if(key==='changedCare'&&entry.former)
      message=newbornNames[entry.newborn]+'の誕生を機に、'+entry.former.map(k=>newbornNames[k]).join('と')+'への態度が一変した。';
    else if(key==='changedCare'&&history.some(c=>c.kind==='whiteBuna'&&!c.stillborn))
      message='白ブナの誕生を機に、赤ブナへの態度が一変した。';
    if(key==='pregnancy'&&entry.initial)message='部屋に来たときには、すでにベビを身ごもっていた。';
    if(!journal&&despair?.active&&key==='recovered')continue;
    const time=!journal&&despair?.active&&key==='despair'?entry.latest??entry.time:entry.time;
    moments.push({key,group,time,text:message});
  }
  if(moments.length>limit)moments=compactHighlights(moments,highlights,limit);
  if(moments.length>limit)moments=selectHighlights(moments,limit);
  return moments.sort(chronological).map(({time,text})=>({time,text}));
}
