import { profiles } from './profile-data.js';
import { createBehaviorStates } from './profile-state.js';
import { deathCauseInfo } from './vital-state.js';
import { freezingDamage } from './outdoor-state.js';
import { readEmotions } from './emotion-core.js';
import { resolveIdleFace, resolvePose } from './display-policy.js';
import { bunaPose } from './buna-species.js';
import { despairRecoveryMoment } from './despair-state.js';
import { satisfiedSongStep } from './afterglow-plan.js';

export const observationCategories=[
  {id:'individual',name:'個体'},
  {id:'death',name:'死因'},
  {id:'behavior',name:'通常行動'},
  {id:'reaction',name:'反応・状態の変化'},
  {id:'item',name:'持ち物との行動'},
  {id:'waste',name:'ヤンパァ関連'}
];
const observationStorageKey='chii-silhouette-observations-v1';
const behaviorRecordIds=new Map();
const behaviorRecords=[];
const namedBehaviors=new Map();
// Reference images use the game's automatic pose/face rules in the representative kind's ordinary state.
function behaviorAppearance(kind,key){
  const emotions=readEmotions(null,kind);
  const pose=resolvePose({kind,key,emotions,distanceMode:'neutral',baby:profiles[kind].baby});
  return {pose:kind==='buna'?bunaPose(pose):pose,face:resolveIdleFace(kind,key,emotions)};
}
const songAppearance=satisfiedSongStep('normal',{satisfaction:90,fear:0,hate:0});
const recoveredAppearance=despairRecoveryMoment('evil');
// Adult definitions come first so common behaviors use an adult reference image.
for(const kind of ['normal','evil','red','white','buna']){
  for(const state of createBehaviorStates(kind,profiles[kind])){
    const title=state.observationName;
    let id=namedBehaviors.get(title);
    if(!id){
      id='behavior.'+kind+'.'+state.key;
      namedBehaviors.set(title,id);
      behaviorRecords.push({id,category:'behavior',title,description:state.key==='sleep'?'布団にもぐり、すやすやと眠っている。':state.text,
        kind,behaviorKey:state.key,...behaviorAppearance(kind,state.key),inFuton:state.key==='sleep'});
    }
    behaviorRecordIds.set(kind+':'+state.key,id);
  }
}
function observationEntry(id,category,title,description,art={}){
  return {id,category,title,description,kind:'normal',pose:'sit',face:'neutral',...art};
}
// Group by the reference character, then order by behavior content within it.
// Both adult temperaments share a block; discovery order never changes it.
const behaviorCharacterOrder={normal:0,evil:0,red:1,white:2,buna:3};
// Place future behaviors in the matching content group; IDs remain the save keys.
const behaviorDisplayOrder=new Map([
  // 周囲の確認・移動
  ['behavior.red.guard','behavior.normal.sniff','behavior.white.look','behavior.normal.look',
    'behavior.normal.guard','behavior.normal.walk','behavior.buna.walk','behavior.windowView','behavior.cornerHide'],
  // 食事・食後の動作
  ['behavior.evil.sniff','behavior.red.sniff','behavior.normal.crumb','behavior.red.wash',
    'behavior.buna.crumb','behavior.evil.crumb','behavior.white.crumb','behavior.drinkWater','behavior.evil.wash','behavior.groom','behavior.buna.wash'],
  // 感情表現：上機嫌・甘えから、不安・抗議・威嚇へ
  ['behavior.sing','behavior.white.guard','behavior.red.crumb','behavior.red.look',
    'behavior.evil.walk','behavior.evil.look','behavior.threaten','behavior.nannare','behavior.outdoorCold'],
  // 体を伸ばす動作
  ['behavior.normal.stretch','behavior.buna.stretch'],
  // 布団・睡眠
  ['behavior.white.blanket','behavior.normal.blanket','behavior.evil.blanket',
    'behavior.red.blanket','behavior.buna.blanket','behavior.normal.sleep','behavior.floorSleep','behavior.soloJiku','reaction.jikuRequest']
].flat().map((id,index)=>[id,index]));
const orderedBehaviors=[
  observationEntry('reaction.jikuRequest','behavior','チンヨチをせがむ','こちらを見上げてチンヨチを求めた。成体のブナも鳴き声で訴える。',{pose:'fists',face:'worried'}),
  ...behaviorRecords,
  observationEntry('behavior.groom','behavior','毛並みを整える','手でそっと顔の周りの毛並みを整えている。',{femaleMoment:'groom'}),
  observationEntry('behavior.soloJiku','behavior','ソロジク','夜、こちらに背を向けて座り、ひとりで過ごしている。',{pose:'backSit',face:'neutral'}),
  observationEntry('behavior.floorSleep','behavior','床で眠る','布団のない夜、床で小さくなって眠っている。',{pose:'crouch',face:'sleep'}),
  observationEntry('behavior.cornerHide','behavior','部屋の隅でうずくまる','隠れ場所がなく、部屋の隅まで逃げてうずくまっている。',{kind:'normal',pose:'crouch',face:'worried'}),
  observationEntry('behavior.windowView','behavior','窓を見に行く','窓辺まで歩いていき、しばらく外を眺めている。',{kind:'normal',pose:'backSit',face:'neutral'}),
  observationEntry('behavior.drinkWater','behavior','水を飲む','水入れに口を寄せ、こくこくと水を飲んでいる。',{pose:'collapsed'}),
  observationEntry('behavior.sing','behavior','歌う','機嫌がよく、にこにこしながら歌っている。',{pose:songAppearance.pose,face:songAppearance.face}),
  observationEntry('behavior.threaten','behavior','威嚇する','両腕では右手を左手で支え、片腕では残った腕を突き上げる。涙目でこらえながらプルプル震えて威嚇している。',{kind:'evil',pose:'threat',face:'worried'}),
  observationEntry('behavior.outdoorCold','behavior','屋外で寒さに震える','屋外に放置され、寒さに震えて部屋へ入れてほしいと訴えた。',{outdoors:true,pose:'crouch',face:'scared'}),
  observationEntry('behavior.nannare','behavior','ナンナレダンス','何とかなるよう祈り、ナンナレと繰り返しながら腕を上下にぐるぐる回している。',{pose:'nannare',face:'surprise'})
].sort((a,b)=>(behaviorCharacterOrder[a.kind]??4)-(behaviorCharacterOrder[b.kind]??4)
  ||(behaviorDisplayOrder.get(a.id)??Number.MAX_SAFE_INTEGER)-(behaviorDisplayOrder.get(b.id)??Number.MAX_SAFE_INTEGER));
export const observationCatalog=[
  ...['injury','hunger','poisoning','cold','toiletEating','toiletBlocked'].map(cause=>
    observationEntry('death.'+cause,'death',deathCauseInfo(cause).label,deathCauseInfo(cause).log,{pose:'collapsed',face:'despair',dead:true})),
  ...orderedBehaviors,
  observationEntry('individual.adult','individual','白鼠種（成体）','白い体をした、成体の白鼠種。',{pose:'stand'}),
  observationEntry('individual.red','individual','赤ベビ','薄赤い体をした幼体。舌足らずに話す。',{kind:'red'}),
  observationEntry('individual.white','individual','エリートベビ','白い体と、くるんとした前髪を持つ幼体。',{kind:'white'}),
  observationEntry('individual.buna','individual','白ブナ','手足・耳・尻尾がなく、腹這いで動く成体。',{kind:'buna',pose:'crawl'}),
  observationEntry('individual.redBuna','individual','赤ブナ','赤ベビが手足・耳・尻尾をすべて失い、ブナになった姿。',{kind:'buna',originalKind:'red',pose:'crawl'}),
  observationEntry('individual.eliteBuna','individual','エリートブナ','白ベビが手足・耳・尻尾をすべて失った姿。元の前髪と服装を残している。',{kind:'buna',originalKind:'white',pose:'crawl'}),
  observationEntry('reaction.despair','reaction','絶望する','反発する気力を失い、何もかも諦めて伏せた。',{pose:'collapsed',face:'despair'}),
  observationEntry('reaction.recovered','reaction','絶望から立ち直る','絶望状態から抜け出し、再び周囲に反応した。',{kind:'evil',pose:recoveredAppearance.pose,face:recoveredAppearance.face}),
  observationEntry('reaction.freezing','reaction','寒さで動けなくなる','寒さに耐えきれず、伏せたまま動けなくなった。',{outdoors:true,freezing:true,damage:freezingDamage,pose:'collapsed',face:'despair'}),
  observationEntry('reaction.ballMemory','reaction','以前ぶつけられたボールを警戒する','ボールをぶつけられた経験を思い出し、転がるボールを警戒した。',{face:'alert'}),
  observationEntry('reaction.handMemory','reaction','撫でる手に身構える','叩かれたり追い払われたりした経験を思い出し、撫でる手にも身を縮めた。',{pose:'crouch',face:'alert'}),
  observationEntry('reaction.clapAnticipation','reaction','再び手を叩かれることを警戒する','さっきの音を覚えていて、手が合わさる前から身を縮めた。',{pose:'crouch',face:'scared'}),
  observationEntry('reaction.relieved','reaction','警戒が和らぎ、ほっとする','怖い思いをした後、今は大丈夫だと感じて、ほっとした反応を見せた。',{pose:'fists',face:'relieved'}),
  observationEntry('reaction.attachmentLoss','reaction','大切な持ち物を失い、強く反応する','長く持っていたぬいぐるみやポシェットを取り上げられ、強くこたえた。',{pose:'fists',face:'cry'}),
  observationEntry('item.cuddle','item','ぬいぐるみと寄り添う','クマのぬいぐるみを大切そうにそばに寄せている。',{prop:'toy',pose:'fists',face:'smile'}),
  observationEntry('item.toyTalk','item','ぬいぐるみに話しかける','クマのぬいぐるみを友達のように扱い、話しかけている。',{prop:'toy',pose:'sit',face:'smile'}),
  observationEntry('item.toyRock','item','ぬいぐるみをあやす','両腕でクマを抱え、ゆらゆらとあやしている。',{prop:'toy',femaleMoment:'toyRock'}),
  observationEntry('item.toyNuzzle','item','ぬいぐるみに頬ずりする','クマにそっと頬を寄せている。成体のブナも同じしぐさをする。',{prop:'toy',femaleMoment:'toyNuzzle'}),
  observationEntry('item.toySleep','item','ぬいぐるみと眠る','クマのぬいぐるみをそばに寄せ、一緒に眠っている。',{prop:'toy',pose:'prone',face:'sleep',inFuton:true}),
  observationEntry('item.toyPride','item','ぬいぐるみを見せる','クマのぬいぐるみをこちらに見せている。',{prop:'toy',pose:'fists',face:'smug'}),
  observationEntry('item.pochettePride','item','ポシェットを見せる','お気に入りのポシェットをこちらに見せている。',{prop:'pochette',pose:'fists',face:'smug'}),
  observationEntry('item.dressUp','item','ポシェットで着飾る','ポシェットを身につけ、体を傾けてポーズを取っている。',{prop:'pochette',femaleMoment:'dressUp'}),
  observationEntry('item.sasumataPride','item','さすまたを見せる','さすまたを少し持ち上げ、こちらに見せている。',{prop:'sasumata',pose:'stand',face:'smug'}),
  observationEntry('item.sasumataPlay','item','さすまたで遊ぶ','機嫌よく声を上げ、さすまたを突き出して遊んだ。',{prop:'sasumata',pose:'stand',face:'smile'}),
  observationEntry('item.heroPlay','item','ヒーローごっこをする','マントとさすまたを身につけ、ヒーロー気取りで部屋を巡回した。',{kind:'evil',prop:'sasumata',pose:'stand',face:'smug'}),
  observationEntry('item.babyHeroPlay','item','ヒーローごっこをする（ベビ）','マントをなびかせて短く歩き、片腕を突き上げてヒーローになりきった。',{kind:'red',prop:'cape',pose:'stand',face:'smug'}),
  observationEntry('item.sasumataThreat','item','さすまたで威嚇する','さすまたを持ち、トーバツを叫んで威嚇した。',{prop:'sasumata',pose:'threat',face:'worried'}),
  observationEntry('item.capePride','item','マントを見せる','赤いマントを着け、ヒーローになった気分でこちらへ見せた。',{kind:'evil',prop:'cape',pose:'fists',face:'smug'}),
  observationEntry('item.favoriteDebut','item','お気に入りの誕生','大切にしてきた持ち物が、特別な宝物になった。',{prop:'toy',pose:'fists',face:'smile'}),
  observationEntry('item.favoriteSearch','item','大切なものを探す','奪われたお気に入りを探し、返してほしいと訴えている。',{pose:'reach',face:'worried'}),
  observationEntry('item.favoriteReunion','item','大切なものとの再会','奪われたお気に入りが手元に戻ってきた。',{prop:'toy',pose:'fists',face:'cry'}),
  observationEntry('waste.sheet','waste','シートでヤンパァをする','ペットシートにヤンパァをした。'),
  observationEntry('waste.miss','waste','シートを外す','ペットシートを外し、床にヤンパァをした。'),
  observationEntry('waste.protest','waste','抗議のヤンパァ','抗議するように、わざと床にヤンパァをした。',{face:'smug'}),
  observationEntry('waste.outdoors','waste','屋外でヤンパァをする','屋外でヤンパァをした。排泄物は屋外に残るが表示されない。',{outdoors:true,pose:'crouch',face:'scared'}),
  observationEntry('waste.assisted','waste','ポンヨチでヤンパァをする','お腹を押してもらい、ヤンパァが出た。',{kind:'buna',pose:'supine'}),
  observationEntry('waste.rough','waste','ポンヨチ（虐）でヤンパァをする','お腹を拳で叩かれた衝撃で、ヤンパァが出た。',{kind:'buna',pose:'supine',face:'hurt'}),
  observationEntry('waste.hungerMeal','waste','空腹でヤンパァを食べる','飢えをしのぐため、ヤンパァを食べた。',{pose:'collapsed',face:'despair'}),
  observationEntry('waste.despairMeal','waste','絶望してヤンパァを食べる','何もかも諦めたまま、ヤンパァを食べた。',{pose:'collapsed',face:'despair'})
];
// Records saved before an entry moved categories still count once.
const canonicalObservationId=id=>id==='reaction.outdoorCold'?'behavior.outdoorCold':id;
const observationIds=new Set(observationCatalog.map(entry=>entry.id));
const observationsByCategory=new Map(observationCategories.map(category=>[category.id,[]]));
for(const entry of observationCatalog)observationsByCategory.get(entry.category).push(entry);
const observationHighlights={favoriteDebut:'item.favoriteDebut',favoriteReunion:'item.favoriteReunion',song:'behavior.sing',toySleep:'item.toySleep',toiletProtest:'waste.protest',assistedToilet:'waste.assisted',toiletSuccess:'waste.sheet',toiletMiss:'waste.miss',despairMeal:'waste.despairMeal',despair:'reaction.despair',recovered:'reaction.recovered'};

// Independent of individual saves. Store only discoveries; never import old logs or dates.
export function createObservationBook(storage,events=null){
  const unlocked=new Set();
  const discoveries=new Set();
  function restoreDiscoveries(saved){
    refresh();
    discoveries.clear();
    if(saved?.revision!==revision||!Array.isArray(saved.ids))return;
    for(const id of saved.ids)if(unlocked.has(id))discoveries.add(id);
  }
  let revision=0;
  let lastSnapshot;
  function save(nextRevision,ids){
    const snapshot=JSON.stringify({revision:nextRevision,unlocked:ids});
    storage.setItem(observationStorageKey,snapshot);
    lastSnapshot=snapshot;
  }
  function refresh(){
    try{
      const snapshot=storage.getItem(observationStorageKey)||'[]';
      if(snapshot===lastSnapshot)return;
      lastSnapshot=snapshot;
      const data=JSON.parse(snapshot);
      const savedRevision=Number.isSafeInteger(data?.revision)&&data.revision>=0?data.revision:0;
      if(savedRevision<revision)return;
      if(savedRevision>revision){unlocked.clear();discoveries.clear();revision=savedRevision;}
      const ids=Array.isArray(data)?data:data?.unlocked;
      if(Array.isArray(ids))for(const oldId of ids){const id=canonicalObservationId(oldId);if(observationIds.has(id))unlocked.add(id);}
    }catch{/* Records remain available in memory if browser storage is unavailable. */}
  }
  refresh();
  // Repeated outdoor observations can occur every frame. Browser storage events
  // keep the in-memory set current when another tab clears the book.
  events?.addEventListener('storage',event=>{
    if(event.key===observationStorageKey)refresh();
  });
  function unlock(id){
    id=canonicalObservationId(id);
    if(!observationIds.has(id)||events&&unlocked.has(id))return;
    // Always merge before writing. Without an event source, poll on every request.
    refresh();
    if(unlocked.has(id))return;
    unlocked.add(id);
    discoveries.add(id);
    try{save(revision,[...unlocked]);}catch{}
  }
  function clear(){
    refresh();
    const next=revision+1;
    try{save(next,[]);}
    catch{return false;}
    revision=next;
    unlocked.clear();
    discoveries.clear();
    return true;
  }
  function observeIndividual(kind,originalKind=kind){
    const form=kind==='buna'?(originalKind==='red'?'redBuna':originalKind==='white'?'eliteBuna':'buna'):kind==='red'||kind==='white'?kind:'adult';
    unlock('individual.'+form);
  }
  function progress(category){
    const items=observationsByCategory.get(category);
    let found=0;
    for(const item of items)if(unlocked.has(item.id))found++;
    return {found,total:items.length};
  }
  function entries(category){
    return (observationsByCategory.get(category)||[])
      .map(entry=>unlocked.has(entry.id)?{...entry,unlocked:true,isNew:discoveries.has(entry.id)}:{id:entry.id,category,title:'？？？',description:'まだ確認していません。',unlocked:false});
  }
  return {unlock,refresh,clear,observeIndividual,entries,progress,restoreDiscoveries,
    saveDiscoveries:()=>({revision,ids:[...discoveries]}),
    observeBehavior:(kind,key)=>unlock(behaviorRecordIds.get(kind+':'+key)),
    observeHighlight:key=>unlock(observationHighlights[key])};
}
