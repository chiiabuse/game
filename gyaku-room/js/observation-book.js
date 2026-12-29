import { eventSchedule, eventIsActive } from './events/event-manager.js';
import { profiles } from './profile-data.js';
import { createBehaviorStates } from './profile-state.js';
import { deathCauseInfo } from './vital-state.js';
import { temperatureCollapseDamage } from './outdoor-state.js';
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
  {id:'waste',name:'ヤンパァ関連'},
  {id:'family',name:'妊娠・出産・育児'}
];
const observationStorageKey='chii-silhouette-observations-v1';
const behaviorRecordIds=new Map();
const behaviorRecords=[];
const namedBehaviors=new Map();
// Reference images use the game's automatic pose/face rules in the representative kind's ordinary state.
function behaviorAppearance(kind,key){
  if(key==='walk'&&kind==='normal')return {pose:'walkRight',face:resolveIdleFace(kind,key,readEmotions(null,kind))};
  if(kind==='red'&&key==='guard')return {pose:'scanRoom',face:'searching'};
  if(kind==='white'&&key==='look')return {pose:'headTilt',face:'puzzled'};
  const emotions=readEmotions(null,kind);
  const pose=resolvePose({kind,key,emotions,distanceMode:'neutral',baby:profiles[kind].baby});
  return {pose:kind==='buna'?bunaPose(pose):pose,face:resolveIdleFace(kind,key,emotions)};
}
const songAppearance=satisfiedSongStep('normal',{satisfaction:90,fear:0,hate:0});
const recoveredAppearance=despairRecoveryMoment('evil');
// Keep diary wording separate from the narration shown during play.
const behaviorNotes={
  'behavior.normal.look':'こちらをじっと見上げている。何か言いたそうだ。',
  'behavior.normal.guard':'いつでも逃げ込めるように、段ボールのそばで様子をうかがっている。',
  'behavior.normal.crumb':'床に落ちていた餌の欠片を拾って食べた。',
  'behavior.evil.crumb':'餌の欠片をかき集め、大事そうに抱え込んだ。別に取るつもりはない。',
  'behavior.evil.walk':'力いっぱい足を踏み鳴らしている。トストスとしか音がしない。',
  'behavior.evil.look':'何やら不満があるようで、こちらに向かって抗議してきた。',
  'behavior.normal.stretch':'小さな体をいっぱいに伸ばしている。',
  'behavior.normal.blanket':'布団の端に触れ、感触を確かめている。',
  'behavior.evil.blanket':'敷いてやった布団を、自分の方へ引きずっていった。',
  'behavior.normal.sleep':'布団にもぐり、すやすやと眠っている。',
  'behavior.red.guard':'きょろきょろと辺りを見回している。',
  'behavior.red.sniff':'小さな鼻をひくひくさせて、餌をねだっている。',
  'behavior.red.wash':'餌の欠片を食べている。口に入った分よりも、床に落とした分の方が多そうだ。',
  'behavior.red.look':'母親を探しているのか、「ミャンミャ」と泣き出した。',
  'behavior.white.look':'こちらの手元をじっと見ている。何かもらえると思っているらしい。',
  'behavior.white.crumb':'餌の欠片を見つけ、小さな手で持ち上げた。',
  'behavior.white.guard':'得意げに胸を張っている。今のところ、巻き毛と体色以外に違いはない。',
  'behavior.white.blanket':'布団のどこで眠るか吟味している。こだわりがあるようだ。',
  'behavior.buna.crumb':'床に落ちた餌の欠片に、そっと顔を寄せた。',
  'behavior.buna.wash':'床に頬をこすりつけ、口元をぬぐった。今度は床が汚れた。',
  'behavior.buna.blanket':'布団に頬を寄せ、気持ちよさそうにしている。'
};
// Adult definitions come first so common behaviors use an adult reference image.
for(const kind of ['normal','evil','red','white','buna']){
  for(const state of createBehaviorStates(kind,profiles[kind])){
    const title=state.observationName;
    let id=namedBehaviors.get(title);
    if(!id){
      id='behavior.'+kind+'.'+state.key;
      namedBehaviors.set(title,id);
      behaviorRecords.push({id,category:'behavior',title,description:behaviorNotes[id]??state.text,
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
    'behavior.normal.guard','behavior.cornerHide',
    'behavior.normal.walk','behavior.approach','behavior.buna.walk',
    'behavior.windowView','behavior.windowMemory','behavior.windowPeek'],
  // 食事・食後の動作
  ['behavior.evil.sniff','behavior.red.sniff','behavior.normal.crumb','behavior.red.wash',
    'behavior.buna.crumb','behavior.evil.crumb','behavior.white.crumb','behavior.drinkWater','behavior.evil.wash','behavior.groom','behavior.buna.wash'],
  // 感情表現：上機嫌・甘えから、不安・抗議・威嚇へ
  ['behavior.sing','behavior.white.guard','behavior.red.crumb','behavior.red.look',
    'behavior.evil.walk','behavior.evil.look','behavior.threaten','behavior.nannare'],
  // 季節ごとの屋外行動
  ['behavior.springWarmth','behavior.petal','behavior.springDance','behavior.outdoorHeat',
    'behavior.autumnLeaves','behavior.nut','behavior.outdoorCold'],
  // 体を伸ばす動作
  ['behavior.normal.stretch','behavior.buna.stretch'],
  // 布団・睡眠
  ['behavior.white.blanket','behavior.normal.blanket','behavior.evil.blanket',
    'behavior.red.blanket','behavior.buna.blanket','behavior.normal.sleep','behavior.floorSleep','behavior.soloJiku','reaction.jikuRequest']
].flat().map((id,index)=>[id,index]));
const orderedBehaviors=[
  observationEntry('reaction.jikuRequest','behavior','チンヨチをせがむ','こちらを見上げてチンヨチをせがんできた。正直気持ち悪い。',{pose:'fists',face:'worried'}),
  ...behaviorRecords,
  observationEntry('behavior.groom','behavior','毛並みを整える','念入りに顔の周りの毛並みを整えている。違いはよく分からなかった。',{femaleMoment:'groom'}),
  observationEntry('behavior.soloJiku','behavior','ソロジク','夜、こちらに背を向けて何やら始めた。一応、人目は気にするようだ。',{pose:'backSit',face:'neutral'}),
  observationEntry('behavior.floorSleep','behavior','床で眠る','布団のない夜、床で小さくなって眠っている。',{pose:'crouch',face:'sleep'}),
  observationEntry('behavior.cornerHide','behavior','部屋の隅でうずくまる','部屋の隅で小さくなっている。隠れているつもりらしい。',{kind:'normal',pose:'crouch',face:'worried'}),
  observationEntry('behavior.approach','behavior','自分から近づいてくる','呼んでもいないのに、機嫌よく寄ってきた。',{snapshot:true}),
  observationEntry('behavior.windowView','behavior','窓を見に行く','窓辺まで歩いていき、しばらく外を眺めている。',{snapshot:true}),
  observationEntry('behavior.windowMemory','behavior','窓辺で思い出す','窓の外を眺めている。以前、外に出されたときのことを覚えているようだ。',{snapshot:true}),
  observationEntry('behavior.windowPeek','behavior','窓から覗く野良個体','窓の下から野良個体が顔を出した。どうやらこちらも観察されているらしい。',{snapshot:true}),
  observationEntry('behavior.drinkWater','behavior','水を飲む','水入れに口を寄せ、こくこくと水を飲んでいる。',{pose:'collapsed'}),
  observationEntry('behavior.sing','behavior','歌う','上機嫌で歌い始めた。本人は随分と楽しそうだ。',{pose:songAppearance.pose,face:songAppearance.face}),
  observationEntry('behavior.threaten','behavior','威嚇する','涙目でプルプル震えながら威嚇してきた。特に効果はないようだ。',{kind:'evil',pose:'threat',face:'worried'}),
  observationEntry('behavior.springWarmth','behavior','春の陽気にひたる','春の日差しを浴びて、気持ちよさそうに体を伸ばした。',{snapshot:true}),
  observationEntry('behavior.petal','behavior','花びらを追う','舞い落ちる花びらを夢中で目で追っている。',{outdoors:true,season:'spring',mode:'petal',time:2.4}),
  observationEntry('behavior.springDance','behavior','春の踊り','花びらを追ったあと、ご機嫌で体を左右に揺らした。',{outdoors:true,season:'spring',mode:'dance',time:1.1}),
  observationEntry('behavior.outdoorHeat','behavior','暑さにあえぐ','夏の日差しに汗びっしょりになり、苦しそうに息をしている。',{outdoors:true,season:'summer',time:.8}),
  observationEntry('behavior.autumnLeaves','behavior','紅葉を眺める','体を少し傾けて、真っ赤に染まった葉を眺めていた。',{snapshot:true}),
  observationEntry('behavior.nut','behavior','木の実を食べる','落ち葉の下からドングリを見つけて食べた。食べ物を探すのだけは妙に上手い。',{outdoors:true,season:'autumn',mode:'nut',time:2.9}),
  observationEntry('behavior.outdoorCold','behavior','屋外で寒さに震える','寒さに震えながら、窓越しに部屋へ入れてほしいと訴えている。',{outdoors:true,pose:'crouch',face:'scared'}),
  observationEntry('behavior.nannare','behavior','ナンナレダンス','「ナンナレ」と繰り返しながら腕をぐるぐる回している。これで何とかなると思っているらしい。',{pose:'nannare',face:'surprise'})
].sort((a,b)=>(behaviorCharacterOrder[a.kind]??4)-(behaviorCharacterOrder[b.kind]??4)
  ||(behaviorDisplayOrder.get(a.id)??Number.MAX_SAFE_INTEGER)-(behaviorDisplayOrder.get(b.id)??Number.MAX_SAFE_INTEGER));
function deathEntry(cause,description){
  const {label,log}=deathCauseInfo(cause);
  return observationEntry('death.'+cause,'death',label,description??log,{snapshot:true});
}
export const observationCatalog=[
  deathEntry('injury'),
  deathEntry('hunger'),
  deathEntry('choking','食べ物を喉に詰まらせ、息ができなくなった。'),
  deathEntry('poisoning'),
  deathEntry('childbirth'),
  deathEntry('toiletEating'),
  deathEntry('toiletBlocked'),
  deathEntry('cold'),
  deathEntry('heatstroke'),
  deathEntry('explosion','福袋から飛び出したお年玉が目の前で爆発し、命を落とした。'),
  deathEntry('lifespan','眠るように、静かに息を引き取った。'),
  ...orderedBehaviors,
  observationEntry('individual.adult','individual','白鼠種（成体）','白い体をした、成体の白鼠種。',{pose:'stand'}),
  observationEntry('individual.red','individual','赤ベビ','薄赤い体をした幼体。舌足らずに話す。',{kind:'red'}),
  observationEntry('individual.white','individual','白ベビ','白い体と、額の巻き毛が特徴の幼体。',{kind:'white'}),
  observationEntry('individual.buna','individual','ブナ','手足・耳・尻尾がなく、腹這いで動く成体。',{kind:'buna',pose:'crawl'}),
  observationEntry('individual.redBuna','individual','赤ブナ','赤ベビが手足・耳・尻尾をすべて失い、ブナになった姿。',{kind:'buna',originalKind:'red',pose:'crawl'}),
  observationEntry('individual.eliteBuna','individual','白ブナ','白ベビが手足・耳・尻尾をすべて失い、ブナになった姿。',{kind:'buna',originalKind:'white',pose:'crawl'}),
  observationEntry('reaction.despair','reaction','絶望する','反発する気力を失い、何もかも諦めて伏せた。',{pose:'collapsed',face:'despair'}),
  observationEntry('reaction.recovered','reaction','絶望から立ち直る','少し元気を取り戻した。中には、さっそく胸を張るのもいる。',{kind:'evil',pose:recoveredAppearance.pose,face:recoveredAppearance.face}),
  observationEntry('reaction.freezing','reaction','寒さで動けなくなる','寒さに耐えきれず、伏せたまま動けなくなった。',{outdoors:true,freezing:true,damage:temperatureCollapseDamage,pose:'collapsed',face:'despair'}),
  observationEntry('reaction.overheated','reaction','暑さで動けなくなる','暑さに耐えきれず、伏せたまま浅い呼吸を繰り返した。',{outdoors:true,season:'summer',damage:temperatureCollapseDamage,time:.27}),
  observationEntry('reaction.ballMemory','reaction','以前ぶつけられたボールを警戒する','ボールを転がしても、目で追うだけ。どうやらぶつけたのを覚えていたようだ。',{face:'alert'}),
  observationEntry('reaction.handMemory','reaction','撫でる手に身構える','撫でようと手を伸ばしたら、身を縮めた。前に手で叩かれたのを覚えていたようだ。',{pose:'crouch',face:'alert'}),
  observationEntry('reaction.clapAnticipation','reaction','再び手を叩かれることを警戒する','手を叩いた音を覚えていて、手が合わさる前から身を縮めて震えていた。',{pose:'crouch',face:'scared'}),
  observationEntry('reaction.relieved','reaction','警戒が和らぎ、ほっとする','こちらを警戒していたが、ようやくほっとした顔を見せた。',{pose:'fists',face:'relieved'}),
  observationEntry('reaction.attachmentLoss','reaction','大切な持ち物を失い、強く反応する','大事にしていた物を取り上げたところ、大泣きした。',{pose:'fists',face:'cry'}),
  observationEntry('reaction.siblingShock','reaction','きょうだいの異変に驚く','目の前できょうだいが潰されると、そばにいたベビが一瞬、驚いた顔をした。',{snapshot:true}),
  observationEntry('reaction.reclaimBaby','reaction','ベビを取り戻そうとする','ベビを捨てようとすると、母親が必死に返してくれと訴えてきた。',{familyScene:true,kind:'normal',pose:'reach',face:'cry'}),
  observationEntry('reaction.noticeMissing','reaction','いなくなったことに気づく','ベビの死骸を捨てると、母親がひと言。世話はしなくても、いたことは覚えていたらしい。',{snapshot:true,kind:'evil'}),
  observationEntry('reaction.worryBaby','reaction','ベビを心配する','窓の外から、室内に残したベビの身を案じた。',{familyScene:true,kind:'normal',pose:'fists',face:'worried'}),
  // 保存済みの確認状況を引き継ぐため、分類変更後も旧IDを使う。
  observationEntry('behavior.secretTrip','family','コソジク','窓の外でこっそり姿を消した。声の大きさにまでは気が回らなかったらしい。',{familyScene:true,kind:'evil',pose:'stand',face:'smug'}),
  observationEntry('reaction.forcedTrip','family','ムリジク','窓の外で野良に襲われ、おびえた様子を見せた。',{familyScene:true,kind:'normal',pose:'fists',face:'scared'}),
  observationEntry('family.rub','family','お腹を撫でる','膨らんだお腹をそっと撫でた。',{familyScene:true,kind:'normal',pose:'sit',face:'smile'}),
  observationEntry('family.birth.red','family','赤ベビを産む','小さな赤ベビが産声を上げた。',{familyScene:true,kind:'normal',pose:'sit',face:'smile'}),
  observationEntry('family.birth.white','family','白ベビを産む','白ベビが生まれた。頭にはもう巻き毛がある。',{familyScene:true,kind:'normal',pose:'sit',face:'smile'}),
  observationEntry('family.birth.buna','family','赤ブナを産む','小さな赤ブナが生まれた。',{familyScene:true,kind:'buna',pose:'rise',face:'smile'}),
  observationEntry('family.birth.whiteBuna','family','白ブナを産む','白ブナが生まれた。小さな額に巻き毛がひとつ。',{familyScene:true,kind:'buna',pose:'rise',face:'smile'}),
  observationEntry('family.birth.outdoors','family','屋外で出産する','窓の外で母親が出産した。場所を選んでいる余裕はなかったようだ。',{snapshot:true}),
  observationEntry('family.stillbirth','family','死産','生まれたベビは産声を上げなかった。',{snapshot:true}),
  observationEntry('family.carry','family','抱っこでお散歩','生まれたばかりのベビを胸に抱き、母親が部屋の中を散歩している。',{snapshot:true}),
  observationEntry('family.rock','family','ベビをあやす','ベビを抱き上げ、優しく揺らした。',{familyScene:true,kind:'normal',pose:'sit',face:'smile'}),
  observationEntry('family.nuzzle','family','ベビに頬ずりする','愛おしそうにベビに頬を寄せた。',{familyScene:true,kind:'normal',pose:'reach',face:'content'}),
  observationEntry('family.talk','family','ベビに話しかける','母親がベビの顔をのぞき込み、何やら話しかけている。',{familyScene:true,kind:'normal',pose:'sit',face:'smile'}),
  observationEntry('family.nurse','family','ベビに授乳する','お腹を空かせたベビに授乳した。',{snapshot:true,kind:'normal',pose:'sit',face:'content'}),
  observationEntry('family.sleep','family','ベビと一緒に眠る','ベビに寄り添い、眠りについた。',{familyScene:true,kind:'normal',pose:'sit',face:'sleep'}),
  observationEntry('family.pride','family','ベビを自慢する','得意げにベビを見せてきた。褒めてほしいのは自分の方らしい。',{familyScene:true,kind:'evil',pose:'fists',face:'smug'}),
  observationEntry('family.neglect','family','育児放棄','泣いているベビの世話をしようとしない。',{familyScene:true,kind:'evil',pose:'stand',face:'smug'}),
  observationEntry('family.changed','family','心変わり','白い子が生まれた途端、それまで育てていた子の世話をやめた。',{familyScene:true,kind:'evil',pose:'sit',face:'smug'}),
  observationEntry('family.scoldCry','family','泣き声に悪態をつく','世話をせずにいたベビが泣くと、母親がうるさいと怒った。',{snapshot:true,kind:'evil'}),
  observationEntry('family.follow','family','それでも母を追う','世話をしてもらえないベビが、おそるおそる母親の後を追い始めた。',{snapshot:true,kind:'evil'}),
  observationEntry('family.rebuff','family','追いついた子を追い払う','ベビがようやく母親に追いついたが、そばにいられたのは一瞬だった。',{snapshot:true,kind:'evil'}),
  observationEntry('family.guard','family','ベビガード','攻撃を避けようと、母親が我が子を盾にした。ダメージは防げていない。',{familyScene:true,kind:'evil',pose:'fists',face:'scared'}),
  observationEntry('family.grief','family','ベビの死を悲しむ','育てていたベビがもう動かないことに気づき、母親が泣き出した。',{familyScene:true,kind:'normal',pose:'crouch',face:'cry'}),
  observationEntry('family.indifferent','family','わが子の死にもそっけない','世話をしなかったベビが目の前で死んだ。母親はそっけなくひと言だけ。',{snapshot:true,kind:'evil'}),
  observationEntry('item.cuddle','item','ぬいぐるみと寄り添う','クマのぬいぐるみを大切そうにそばに寄せている。',{prop:'toy',pose:'fists',face:'smile'}),
  observationEntry('item.toyTalk','item','ぬいぐるみに話しかける','クマのぬいぐるみに話しかけている。返事がなくても話は弾むらしい。',{prop:'toy',pose:'sit',face:'smile'}),
  observationEntry('item.toyRock','item','ぬいぐるみをあやす','両腕でクマを抱え、ゆらゆらとあやしている。',{prop:'toy',femaleMoment:'toyRock'}),
  observationEntry('item.toyNuzzle','item','ぬいぐるみに頬ずりする','クマのぬいぐるみに、そっと頬をすり寄せた。',{prop:'toy',femaleMoment:'toyNuzzle'}),
  observationEntry('item.toySleep','item','ぬいぐるみと眠る','クマのぬいぐるみをそばに寄せ、一緒に眠っている。',{prop:'toy',pose:'prone',face:'sleep',inFuton:true}),
  observationEntry('item.toyPride','item','ぬいぐるみを見せる','得意げにクマのぬいぐるみを見せてきた。貰い物のくせに。',{prop:'toy',pose:'fists',face:'smug'}),
  observationEntry('item.ballReturn','item','ボールを転がし返す','ボールに追いつくと、こちらへ転がし返してきた。',{snapshot:true}),
  observationEntry('item.pochettePride','item','ポシェットを見せる','お気に入りのポシェットをこちらに見せている。',{prop:'pochette',pose:'fists',face:'smug'}),
  observationEntry('item.dressUp','item','ポシェットで着飾る','ポシェットを身につけ、体を傾けてポーズを取っている。',{prop:'pochette',femaleMoment:'dressUp'}),
  observationEntry('item.sasumataPride','item','さすまたを見せる','さすまたを少し持ち上げ、こちらに見せている。',{prop:'sasumata',pose:'stand',face:'smug'}),
  observationEntry('item.sasumataPlay','item','さすまたで遊ぶ','機嫌よく声を上げ、さすまたを突き出して遊んだ。',{prop:'sasumata',pose:'stand',face:'smile'}),
  observationEntry('item.sasumataThreat','item','さすまたで威嚇する','さすまたを構え、こちらに向かって「トーバツ」と叫んだ。',{prop:'sasumata',pose:'threat',face:'worried'}),
  observationEntry('item.capePride','item','マントを見せる','赤いマントを得意げに見せてきた。すっかりヒーローのつもりだ。',{kind:'evil',prop:'cape',pose:'fists',face:'smug'}),
  observationEntry('item.heroPlay','item','ヒーローごっこをする','マントをまとい、さすまたを手に部屋をひと回り。今日も異常なし。',{kind:'evil',prop:'sasumata',pose:'stand',face:'smug'}),
  observationEntry('item.babyHeroPlay','item','ヒーローごっこをする（ベビ）','マントをなびかせて数歩。片腕を突き上げてヒーローになりきった。',{kind:'red',prop:'cape',pose:'stand',face:'smug'}),
  observationEntry('item.favoriteDebut','item','お気に入りの誕生','大切にしてきた持ち物が、特別な宝物になった。',{prop:'toy',pose:'fists',face:'smile'}),
  observationEntry('item.favoriteSearch','item','大切なものを探す','奪われたお気に入りを探し、返してほしいと訴えている。',{pose:'reach',face:'worried'}),
  observationEntry('item.favoriteReunion','item','大切なものとの再会','取り上げたお気に入りの宝物を返した。',{prop:'toy',pose:'fists',face:'cry'}),
  observationEntry('waste.sheet','waste','シートでヤンパァをする','ペットシートにヤンパァをした。'),
  observationEntry('waste.miss','waste','シートを外す','ペットシートを外し、床にヤンパァをした。'),
  observationEntry('waste.protest','waste','抗議のヤンパァ','抗議するように、わざと床にヤンパァをした。',{face:'smug'}),
  observationEntry('waste.outdoors','waste','屋外でヤンパァをする','外でヤンパァをした。窓からはどこにしたのか見えなかった。',{outdoors:true,pose:'crouch',face:'scared'}),
  observationEntry('waste.assisted','waste','ポンヨチでヤンパァをする','仰向けにしたブナのお腹をそっと押すと、ヤンパァが出た。',{kind:'buna',pose:'supine'}),
  observationEntry('waste.rough','waste','ポンヨチ（虐）でヤンパァをする','お腹を拳で叩かれた衝撃で、ヤンパァが出た。',{kind:'buna',pose:'supine',face:'hurt'}),
  observationEntry('waste.hungerMeal','waste','空腹でヤンパァを食べる','飢えをしのぐため、ヤンパァを食べた。',{pose:'collapsed',face:'despair'}),
  observationEntry('waste.despairMeal','waste','絶望してヤンパァを食べる','何もかも諦めたのか、表情ひとつ変えずにヤンパァを食べた。',{pose:'collapsed',face:'despair'}),
  observationEntry('waste.yanpaaFeed','waste','ヤンパァを食べさせられる','餌皿にヤンパァを載せてやった。結局、残さず食べた。',{pose:'watchLeft',face:'surprise'})
];
// Records saved before an entry moved categories still count once.
const canonicalObservationId=id=>id==='reaction.outdoorCold'?'behavior.outdoorCold':id;
// Only the permanent categories participate in the original completion counts.
const observationEvents=eventSchedule.filter(event=>event.observations?.length);
const limitedCatalog=observationEvents.flatMap(event=>event.observations.map(entry=>({
  ...entry,event,eventLabel:event.label,eventDates:event.dateRange,category:'limited'
})));
const limitedEvents=new Map(limitedCatalog.map(entry=>[entry.id,entry.event]));
const observationIds=new Set([...observationCatalog,...limitedCatalog].map(entry=>entry.id));
function observationPeriod(event,now){
  let active=eventIsActive(event,now);
  return active?'active':now>=event.startsAt?'past':'hidden';
}
const observationsByCategory=new Map(observationCategories.map(category=>[category.id,[]]));
for(const entry of observationCatalog)observationsByCategory.get(entry.category).push(entry);
// The two causes stay in the permanent catalog and storage, even before reveal.
const newYearDebut=observationEvents.find(event=>event.id==='newYear');
const initialDeaths=observationsByCategory.get('death').filter(entry=>
  entry.id!=='death.choking'&&entry.id!=='death.explosion');
const observationHighlights={ballChase:'item.ballReturn',favoriteDebut:'item.favoriteDebut',favoriteReunion:'item.favoriteReunion',song:'behavior.sing',toySleep:'item.toySleep',toiletProtest:'waste.protest',assistedToilet:'waste.assisted',toiletSuccess:'waste.sheet',toiletMiss:'waste.miss',despairMeal:'waste.despairMeal',despair:'reaction.despair',recovered:'reaction.recovered'};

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
  function unlock(id,startedMeal=null){
    id=canonicalObservationId(id);
    if(!observationIds.has(id)||events&&unlocked.has(id))return;
    const event=limitedEvents.get(id);
    // An accepted dish may first stretch just after the event closes.
    if(event&&observationPeriod(event,Date.now())!=='active'&&
      !(startedMeal?.scene?.record===id&&event.meals?.includes(startedMeal)))return;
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
  // Use one instant for the tab, counts and cards, even at a campaign boundary.
  function limitedPeriods(){
    const now=Date.now();
    return new Map(observationEvents.map(event=>[event,observationPeriod(event,now)]));
  }
  function itemsFor(category,periods){
    if(category==='limited')return limitedCatalog.filter(entry=>periods.get(entry.event)!=='hidden');
    if(category==='death'&&(periods??limitedPeriods()).get(newYearDebut)==='hidden')return initialDeaths;
    return observationsByCategory.get(category)||[];
  }
  function progress(category,periods=category==='limited'?limitedPeriods():null){
    const items=itemsFor(category,periods);
    let found=0;
    for(const item of items)if(unlocked.has(item.id))found++;
    return {found,total:items.length};
  }
  function entries(category,periods=category==='limited'?limitedPeriods():null){
    return itemsFor(category,periods).map(entry=>{
      if(unlocked.has(entry.id))return {...entry,unlocked:true,isNew:discoveries.has(entry.id)};
      const past=entry.event&&periods.get(entry.event)==='past';
      return {id:entry.id,category,title:past?'開催期間外':'？？？',unlocked:false,
        description:past?'このイベントの開催期間は終了しました。':'まだ確認していません。',
        hint:entry.hint,eventLabel:entry.eventLabel,eventDates:entry.eventDates};
    });
  }
  return {unlock,refresh,clear,observeIndividual,entries,progress,limitedPeriods,restoreDiscoveries,
    saveDiscoveries:()=>({revision,ids:[...discoveries]}),
    observeBehavior:(kind,key)=>unlock(behaviorRecordIds.get(kind+':'+key)),
    observeHighlight:key=>unlock(observationHighlights[key])};
}
