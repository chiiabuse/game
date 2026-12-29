import { bothReadings, registerVoiceLine, voiceLineMap } from './voice-rules.js';

const askingAgreement=bothReadings([
  'チャル、カワイイ、ネッ！？','ン？ チャル、カワイイ、ネッ？','クマチャ、ヨコス！ ネッ？','ナデナデ、タークタク、ネッ！？',
  'クマチャ！ チャル、カワイイ、ネッ！？','クマチャ！ チャリュ、シュゴイ、ネッ！？'
]);
const puzzlingFinds=bothReadings(['ココ、ナンコレ……','マズマズ！ ナンコレ！？']);
const startledQuestions=bothReadings([
  'ワッ！ ナニスン！？','アッ！ ナニスン！？','アワアワ……ナニスン？','……ツギ、ナニスン……？'
]);
const scoldings=bothReadings([
  'タタクノ、メッ！','ウゴクノ、メッ！','ウゴカス、ナ！ メッ！','ニンゲンシャン、メッ！',
  // femaleWording turns スンナ / クンナ into these short warnings.
  'ヘンナコト、スル、メッ！','ソレイジョウ、スル、メッ！','マタ、スル、メッ！','モウ、スル、メッ！',
  'コッチ、クル、メッ！','コロコロ！ コッチ、クル、メッ！',
  'カクス……メッ！ チャル、ミテル……','ホント……？ カクス、メッ！','タパスタ、ココ！ カクス、メッ！',
  'フワフワ、ココ……ウゴカス、メッ！','マタ、ウゴカス！ フワフワ、メッ！',
  'ベビ！ ナク、メッ！','ナク、メッ！ モーヤメッ！','シロベビ、ネンネ！ ウッサ、メッ！'
]);
const cryingForToy=bothReadings([
  'ヤッ！ クマチャ！ クマチャァァァー！','ビャァァー！ クマチャ、イナ！',
  'ヤダァァー！ サス、カエシテェェー！','クマチャ！ ドコ！ ビャァァー！'
]);

const guardedPet=bothReadings(['チャル、オボエテル！ タタクナ！']);
const guardedWatch=bothReadings(['チャル、マケナ……！']);

// Match the final bubble, including infant pronunciation. Explicit wording can
// disambiguate two lines sharing the same face (e.g. loneliness and grief).
function charuVoice({text,face,source,activity}){
  if(face==='alert'&&((source==='pet'&&guardedPet.has(text))||((source??activity)==='watch'&&guardedWatch.has(text))))return 48;
  if(/ビャァ|ガンバッタノニ|ガンバッチャノニ/.test(text))return 49;
  if(/サミシ|シャミシ|ホシカッタ|カワイイ……ノニ|マツ……|マチュ……|ナノニ……/.test(text))return 47;
  if(/^[^、]+……？|ナニ……？/.test(text))return 46;
  if(/ハヨッ！|アッチイケ|ワ(?:ル|リュ)ナ！|ジャマ、|クソニンゲン|クショニンゲン/.test(text))return 48;
  if(face==='cry')return 49;
  if(face==='angry'||face==='frustrated')return 48;
  if(face==='scared'||face==='hurt'||face==='worried'||/コワイ|イヤ|ヤメ|ヤミェ/.test(text))return 47;
  if(!/ギム|ギミュ/.test(text)&&/アマエ|アミャエ|ソバ、イテ|ショバ、イチェ|ギュッ|チャカイチャカイ|ナデ|ナヂェ/.test(text))return 45;
  if(face==='smug'||face==='scorn'||/エリート|エリーチョ|ヒーロー|ヒーリョー|ツヨツヨ|チュヨチュヨ|ギム|ギミュ/.test(text))return 44;
  if(/イイコ.*(?:ナル|ナリュ|スル|シュリュ|タベル|チャベリュ)/.test(text))return 47;
  if(face==='plead'||/カワイイ|イイコ/.test(text))return 45;
  if(face==='puzzled'||face==='surprise'||text.includes('？'))return 46;
  return 43;
}

// Test specific openings before matching entire situational lines. A matched
// opening can still be ineligible because of the expression or the wording.
const positiveVoice=(_text,face)=>!['hurt','scared','cry'].includes(face);
const upbeatVoice=(text,face)=>positiveVoice(text,face)&&face!=='angry'&&face!=='frustrated';
const voiceOpenings=[
  [51, /^イヤァ/],
  [50, /^イヤッ/],
  [52, /^ヤ(?:メ|ミェ)ッ/],
  [188, /^モーヤ(?:メ|ミェ)ッ！(?: |$)/],
  [53, /^モーヤ(?:メ|ミェ)ッ?(?:…|、|$)/],
  [56, /^ハァ+ッ?[！？]/],
  [57, /^フッ！/],
  [58, /^フフン！/],
  [59, /^(?:ムオ|ミュオ)ッ[！？]/],
  [60, /^わァ/, positiveVoice],
  [61, /^エッ[？！…]/],
  [64, /^エヘヘ/],
  [65, /^(?:ムォクサ|ミュォクシャ)ッ/],
  [66, /^ア〜ン[♡、]/, positiveVoice],
  [68, /^ナン(?:デ|ヂェ)…/],
  [69, /^イヂャイ/],
  [134, /^(?:クンクン……)?(?:ウマウマ|ウミャウミャ)(?:…*？|、ナイカナ|……クレル……？|……クリェリュ……？)/],
  [70, /^(?:ウマウマ|ウミャウミャ)[！…]/],
  [71, /^ニンゲン[！、]/],
  [72, /^ニンゲン(?:サン|シャン)(?:…|、(?:ソバ|ショバ|.*オネシ))/u, text=>!/アリガ|スキ|シュキ/.test(text)],
  [74, /^ナンコ(?:レ|リェ)[！？…]/],
  [75, /^…*ウゥ…/],
  [76, /^ナニ(?:ス|シュ)ン[！？…]/],
  [77, /^(?:メ|ミェ)ッ！/],
  [87, /^(?:セ|シェ)ッ！/],
  [89, /^(?:セ|シェ)ッ(?:…|、|$)/],
  [90, /^(?:アッ……)?ゴ(?:メナサ|ミェナシャ)(?:…|！|、|$)/],
  [93, /^ヒッ[！…]/],
  [98, /^ク(?:ソ|ショ)ニンゲン[！、]/],
  [109, /^(?:タパスタ|タパシュチャ|チャパシュチャ)！/, positiveVoice],
  [114, /^ナンナ(?:レ|リェ)ッ?[！、]/],
  [92, /^…*コワイ[！…、]/],
  [99, /^ハヨッ[！、]/],
  [232, /^ハヨ[！、]/],
  [103, /^フンッ！/],
  [107, /^ナ(?:デナデ|ヂェナヂェ)(?:…|？|、スル？|、シュリュ？)/],
  [115, /^ベビチャン[、…]/],
  [135, /^(?:タークタク|チャークチャク)[！、]/, positiveVoice],
  [139, /^(?:ポンポン[、…]+)?ペーコペコ[！…、]/],
  [141, /^カイチー[！、]/, positiveVoice],
  [152, /^オカワリ！/, positiveVoice],
  [156, /^ア(?:レ|リェ)…*？/],
  [164, /^エヒッ！/, positiveVoice],
  [133, /^ケヘッ！(?: |$)/, upbeatVoice]
];
// Index the two exact-match groups separately to preserve their different priorities.
function indexReadings(groups){
  const index=new Map();
  for(const [number,lines] of groups){
    for(const text of lines)registerVoiceLine(index,text,number);
  }
  return index;
}
const contextualVoices=indexReadings([
  [67,askingAgreement],
  [74,puzzlingFinds],
  [76,startledQuestions],
  [77,scoldings],
  [111,bothReadings(['フワフワ……','フワフワ、キモチイイ……','フワフワ……アッタカ……',
    'フワフワ……スキ……','フワフワ……ヌークヌク……','アッ……フワフワ……'])]
]);

// A window thought can have the content face even when the baby misses its mother.
// Prefer the wording and keep previously matched cries and protests above these.
const softMotherCalls=bothReadings([
  'ミャンミャ……ドコ……？','ミャンミャ……ドコ……','ミャンミャ、アイタイ……グスッ……',
  'ミャンミャノ、ソバ、イキタイ……',
  'ミャンミャ……ミャンミャ……','ミャンミャ……アチュイ……','ミャンミャ……チャリュ、ヒチョリ……'
]);
const loudMotherCalls=bothReadings([
  'ミャンミャ……ドコ？','ミャンミャニ、アイタイ！','ビャァァー！ ミャンミャニ、アイタイ！',
  'ミャンミャ！ チャリュ、コワイ……！','ミャンミャ、ドコォー！',
  'ミャンミャ、ドコ！ ビャァァー！','ビャァァー！ ミャンミャ、ドコォー！',
  'ホッペ、イヂャイ……！ ミャンミャ！ ミャンミャァァー！','コリェ、ヤヂャ！ ミャンミャァァー！'
]);

// Match complete idle lines. Do not voice every mention of a nap or a stretch.
const everydayLines=indexReadings([
  [43,bothReadings(['……チャル、ミテル……'])],
  [57,bothReadings(['ゴシゴシ……フッ！'])],
  [58,bothReadings(['ノラ、ミジメ！ チャル、カイチー！'])],
  [60,bothReadings(['オハナ、イッパイ……ヒラヒラ……'])],
  [70,bothReadings(['アッ……！ ウマ……'])],
  [76,bothReadings(['ニンゲン……ナニスン？'])],
  [80,bothReadings(['フワァ……'])],
  [82,bothReadings(['フワフワ、ダイスキ！'])],
  [83,bothReadings(['ンショ……ンショ……'])],
  [85,bothReadings(['クンクン……コッチ？'])]
]);
const scaredGreeting=bothReadings(['ニンゲンサン、ミテル……']);

function everydayVoice(kind,text,face){
  if(positiveVoice(text,face)&&face!=='angry'){
    if(kind==='red'&&text.startsWith('ピャーイ！ '))return 33;
    if(kind==='white'&&text.startsWith('エヒヒッ！ '))return 34;
  }
  if(face==='scared'&&scaredGreeting.has(text))return 72;
  return everydayLines.get(text);
}

// These full lines would otherwise always take the generic チャル or フッ opening.
const proudElite=bothReadings(['チャル、エリート！','サス！ チャル、エリート！',
  'ケヘッ！ ヤッパ、エリート！','チャル、エリート！ クマチャ、ワカル？',
  'エヒッ！ クマチャ、チャリュ、エリーチョ！','アッ！ ドングリ！ サスガ、チャル。エリート！']);
const showOff=bothReadings(['チャル、ミテ！','ネェ！ チャル、ミテ！']);
const battleCalls=new Set(['トーバツ！','トーバツ、エイオー！','フッ！ チャル、トーバツ！',
  'ヒーロー、オマ、トーバツ！','チャル、エリートヒーロー！ オマ、トーバツ！','コノ、サスデ、ザコノラ、トーバツ！']);

function requestVoice(text,face){
  if(/(?:^|[、…！ ])オネシ(?:マ|ミャ)(?:…|！|、|$)/.test(text))return 86;
  if(/(?:^|[、…！ ])(?:タス|チャシュ)(?:…|！|$)/.test(text))return 94;
  if(/(?:^|[、！ ])ヨコ(?:ス|シュ)！/.test(text))return 100;
  if(/(?:^|[、！ ])ギ(?:ム|ミュ)！/.test(text))return 101;
  if(!positiveVoice(text,face))return;
  if(/(?:^|[、！ ])ミ(?:テ|チェ)！/.test(text))return 102;
  if(/^(?:エリート|エリーチョ)！/.test(text))return 104;
  if(/(?:^|[、…！ ])アリガ(?:ト|チョ)(?:！|…|$)/.test(text))return 106;
  if(/^ク(?:マ|ミャ)チャ[！、]/.test(text))return 113;
}

// Contextual readings for the landing reply only, including protests without a matching opening.
const jikuReplies=voiceLineMap([
  ['イヂャァァイッ！ イヂャイヨォォ！',69],['ヒドイ！ ナンデ……！？',195],
  ['ビャァァァーーッ！ モーヤメテェェ！',53],['アギョォォォーーッ！ ナニスン！？',76],
  ['コレ、チーギャク！ チーギャクゥゥ！',56]
]);

// Full readings disambiguate playful calls from fear, grief and refusals.
// A ball or a gift can appear in both kinds of line.
const sleepyLines=bothReadings([
  'ココ、ネンネ！','ココ、ネンネ……','ココ、ネンネ……イイ……？','アッタカ……ネンネ……',
  '……マダ、ネンネ……','ベビ、ネンネ！ マンマモ、ネンネ！','チャリュ……ネンネ……',
  'チャリュ、ネンネ、チュリュ……','チャリュ、ネンネ……イイ？'
]);
const ballCalls=bothReadings(['コロコロ！','コロコロ、キタ！','コロコロ！ チャル、オイカケル！','コロコロ！ モウイッカイ！']);
const stretches=bothReadings(['ノビノビ〜','ノビノビ……','ンー……ノビノビ……','カラダ、ノビノビ……','ン〜ッ！ ノビノビ！']);
const prettyBoasts=bothReadings(['チャルノ、プリチーボディ、カワイイダロ？','チャル、モット、プリチー！']);
const adultChuckles=new Set(['フフッ！ チャル、タノシ！','フフッ！ チャルノ、ダイジナ、ポシェ！']);

function vocabularyVoice(kind,text,face){
  if(/(?:^|[、…！ ])カエ(?:セ|シェ)ッ?！/.test(text))return 159;
  if(/(?:^|[、…！ ])カエシ(?:テ|チェ)[！…、]/.test(text))return 95;
  if(/(?:^|[、… ])ナイナッ(?:タ|チャ)(?:…|！|$)/.test(text)&&!/^ジャ(?:マ|ミャ)、|^ホッ/.test(text))return 143;
  if(/(?:^|[、… ])ドコ…*？/.test(text)&&!text.includes('ミャンミャ'))return 157;
  if(/[、… ]コワイ…/.test(text))return 92;
  if(/[、… ]ペーコペコ…/.test(text))return 139;
  if(sleepyLines.has(text))return 153;
  if(!upbeatVoice(text,face))return;
  if(stretches.has(text))return 154;
  if(ballCalls.has(text))return 147;
  if(/^(?:タパスタ|チャパシュチャ|アワアワ|ナデナデ|ナヂェナヂェ)、(?:タークタク|チャークチャク)！/.test(text))return 135;
  if(/^(?:アマアマ|アミャアミャ)[！、]/.test(text)&&!/(?:トンナ|チョンナ|カクス|カクシュ|シュンナ)/.test(text))return 138;
  if(/^アワアワ[！、]/.test(text)&&!text.includes('ダケ'))return 148;
  if(/^ポシェ[！、]/.test(text)&&!/(?:トンナ|チョンナ|トラナ|チョリャナ|ナイ！|イヤッ)/.test(text))return 146;
  if(/^プリチー(?:！|ナ、|ホッペ|ポシェ|$)/.test(text))return 142;
  if(kind==='normal'||kind==='evil'){
    if(/^サス(?:！|、(?:モッ|チャル|エリート|ズット))/.test(text))return 137;
    if(adultChuckles.has(text))return 164;
  }
}

// Full utterances whose key word can follow a different opening (チャル, フンッ, etc.).
// Index the displayed adult and baby forms once, without matching song fragments.
const expressiveLines=new Map();
function expressive(number,lines,when){
  const reading={number,when};
  for(const line of bothReadings(lines))registerVoiceLine(expressiveLines,line,reading);
}
// Single readings for pairs 59, 60, 85 and 86 also cover high speed or a missing second clip.
expressive(206,['モッチョ！ アミャアミャ！'],e=>e.kind==='red'&&e.source==='snack'&&e.face==='smile');
expressive(134,['ウミャウミャ、ドコ……？'],e=>e.kind==='red');
expressive(111,['フワフワ、チャリュノ！'],e=>e.kind==='red'&&(e.source??e.activity)==='blanket'&&e.face==='smile');
expressive(137,['サス……ミテ……！'],e=>e.kind==='normal'&&(e.source??e.activity)==='sasumataPride'&&e.face==='smile');
expressive(173,['オソト……ナツカシ……','オソト、イマモ、ミンナ、イルカナ……？',
  'オソト……サムカッタ……','オソト、チョット、コワ……','アレ……？ オソト、ポカポカ……',
  'チャル……モウ、ソト、イヤ……']);
expressive(174,['アンヨ……トストス……']);
expressive(176,['ホッペ、キレイニ……','ゴシゴシ……キレイ……','チャル、キレイ、ナッタ！',
  'チャル、キレイ、ナッタ？','キレイキレイ……ヨカッタ……','ハッパサン、キレイ……',
  'ヒリャヒリャ、キリェイ……','ハッパ……マッカ。キレイ……！',
  'チャル、キレイ！ アワアワ、トーゼン！','チャル、キレイ！ アワアワ、モット！']);
expressive(177,['チャル……？ ナニ……？','チャリュ、エリーチョ！ ナニ？','ナニ？ チャル、ヨンダ？','ナニ？ チャル、ココイル！','ナニ？ チャル、キイテル！',
  '……ナニ、シテル？','ニンゲン……ナニ？','ニンゲンサン……ナニ？',
  'ニンゲン、ナニ、シテル？','ニンゲンサン、ナニ、シテル？','……ナニ？',
  'チャル、ココ！ ナニ？','オ？ チャル、ヨンダ？','ア……ヨンダ……？','ヨンダ……？',
  'ナン……？','ナン……？ サッキマデ、ウルサ……','ベビ？ ナンカ、シズカ、ネ？']);
expressive(178,['ニンゲンサン！ キイテ！','ニンゲン！ キイテ！','チャル、ココ！ キイテ！',
  'チャリュ、エライ！ キイチェ！']);
expressive(180,['ホメテ、クレル……？','ゼンブ、タベタ……ホメテ……？','クマチャ、チャル、ホメテ！',
  'チャル、エライ……？','チャル、オカタヅケ、シタ！ ホメル、ネッ？']);
expressive(181,['ポンポン……ズット、イヂャイ……','……デモ、ポンポン、ペコペコ……',
  'ポンポン、ポカポカ、スル……','ポンポン、オモイ……デモ、ウレシ……',
  'アッ……ポンポン……！','ナンカ……ポンポン、ムカムカ、スル……','アレ……？ ポンポン、ヘン……？',
  'アレ……？ ポンポン、ベビチャン、イル……？',
  'ベビチャン、ポンポン、ペコペコ……？','ポンポン、イッパイ、ナッタ？','ポンポン、ペコペコ、ダッタ……？ ゴメナサ……']);
expressive(182,['チャル、エリート！ マズマズ、イラナッ！','ポンポン、ペーコペコ！ ミズ、イラナッ！',
  'アカベビ、モウ、イラナッ！','ドーセ、アカベビ。チャル、イラナッ！',
  'フンッ！ ヤッパ、ブナ、イラナッ！','……エリートベビ、イル！ コイツ、イラナッ！',
  'コレ、ジャマッ！','ザコベビ、ジャマッ！ アッチッ！','コンナノ、タパスタ、チガッ！']);

// A later word can carry the meaning. Match complete lines for ambiguous
// requests, names and protests, so a complaint never becomes a cheerful call.
expressive(143,['エリーチョオケケシャン、ナイナッチャァァーー！ ビャァァーー！！']);
expressive(63,['チャリュ……ビャァァー！','チャリュ、ワリュナ！ ビャァァー！']);
expressive(68,['チャル……ナンデ……？','チャル……ナンデ……','チャル、ナンデ……！']);
expressive(69,['チャル、ココ、イヂャイ！','チャル、イヂャイ！ ヤメッ！','チャル、イヂャイィィーーッ！ ウゴケナ……']);
expressive(76,['チャルノ、ハコ！ ナニスン！？','チャルノ、プリチーポシェ！ ナニスン！？']);
expressive(77,['チャルノ、サス！ トル、メッ！','チャルニ、サカラウ、メッ！',
  'チャルノ、カチ！ クソニンゲン、メッ！','チャルノ、ヒミツ！ オマ、キク、メッ！']);
expressive(50,['チャル、イヤ！','チャル、サムサム、イヤッ！']);
expressive(52,['チャル……イヤ！ ヤメッ！','チャル、ワルナイ！ ヤメッ！','チャリュ、エリーチョ……ヤメッ！','チャリュ、エリーチョ……ヤメッ……！']);
expressive(98,['チャル、マケナ！ クソニンゲン、オボエテロ！','チャル、マケナ！ クソニンゲン、ユルサナッ！']);
expressive(99,['チャル、アソビ、オワッタ！ ハヨッ！']);
expressive(232,['チャル、ナンモ、シテナッ！ ハヨ、イレロ！','チャル、ナンモ、シテナッ！ ハヨ、イレル！',
  'ニンゲン！ モドス！ ハヨ！','ズット、ソト、イヤッ！ ハヨ、モドス、ギム！',
  'ナデナデ、ヨシ！ ツギ、アマアマ、ハヨ！','ア〜ン！ チャル、ツカレタ！ アマアマ、ハヨ！',
  'ビャァァァーーッ！ ミズッ！ ハヨ、ノミャシェリョッ！','ニンゲン！ ハヨ！ ベビ、ウマレル！',
  'ニンゲン！ ハヨ、ブナ、ステル！','ニンゲン！ ハヨ、ソレ、ステル！']);
expressive(139,['チャル、ペーコペコ！','チャルモ、ポンポン、ペーコペコ！']);
expressive(157,['チャルノ、クマチャ……ドコ……']);
expressive(159,['チャルノ、ポシェ！ カエス！','チャルノ、エリートマント！ カエセェェェー！']);
const upbeat=e=>upbeatVoice(e.text,e.face);
expressive(153,['チャル、ココ、ネンネ！','チャリュ、ネンネ！'],upbeat);
expressive(104,['チャル、エリート！ アタリマエ！','チャル、エリートヒーロー！','チャル、エリートサンタ！'],upbeat);
expressive(107,['チャル、ナデテ！'],upbeat);
expressive(109,['チャル、タパスタ、サガス！'],upbeat);
expressive(113,['チャルノ、クマチャ！','チャルノ、クマチャ！ エヘ！','チャルノ、クマチャ！ アッタカイ！',
  'チャルノ、クマチャ！ オカエリ！','チャル、クマチャ、ダイスキ！','チャリュ、クマチャ、シュキ！'],upbeat);
expressive(137,['チャル、サス、モッテル！','チャル、サス、モッテル……！','チャルノ、サス！ カッコイイ！'],
  e=>(e.kind==='normal'||e.kind==='evil')&&upbeat(e));
expressive(138,['チャリュノ？ アマアマ！'],upbeat);
expressive(141,['チャル、カイチー！ ザコノラ、チガッ！'],upbeat);
expressive(146,['チャルノ、ポシェ！','チャル、ポシェ、ニアウ！ ハヨ、ホメル、ネッ！？',
  'チャルノ、ピンクポシェ！ ウレシイ！','チャルノ、ポシェ！ ザコノラ、ウラヤマシ、ネ！？'],upbeat);
expressive(148,['チャル、アワアワ！'],upbeat);

// When a condition fails, keep looking for the usual opening or request.
expressive(159,['クマチャ、カエシテ！'],e=>e.source==='toy'&&e.face==='angry');
const charuStop=bothReadings(['チャル、イヤ！ モーヤメッ！']);
// Keep pain, threats, scolding a child and asking for an item on their own cues.
expressive(188,['ニンゲン！ モーヤメッ！','タタクナ！ モーヤメッ！','ウルサッ！ モーヤメッ！']);
expressive(188,[
  'クソニンゲン！ モーヤメッ！','イヤッ！ モーヤメッ！'
],e=>e.face==='angry');

// Match the displayed line. A gasp, a sharp protest and a polite request for
// water need different readings even when they share the same first syllable.
expressive(216,['ハァ……ハァ……ッ！','ハァ……ハァ……ハァ……','ハァ……ハァ……アタマ、クラクラ、スル……',
  'ハァ……ハァ……オイ……キイテル……？','ハァ……ハァ……オマ、ココ、キテミロッ……！',
  'ハァ……ハァ……ハヨ、ミズ、モッテコイ……！','ハァハァ……エリーチョ、アチュアチュ……！ アリエニャッ……！']);
expressive(222,['チャル、ナンカ、ツカレル。ネム……']);
expressive(224,['ニンゲンサン……アリガト……','アッタカ……アリガト……','オセワ、アリガト……','ホッ……アリガト……']);
expressive(228,['サムイ……カエシテ……','サムイ……ナカ、イレテ……オネシマ……','ニンゲンサン……チャル、サムイ……',
  'サムイ……チャル、ガマン、デキナ……','ココ……サムイ……ミテ……','ヨル……サムイ……ナカ、イレテ……オネシマ……',
  'クラ……サム……ニンゲンサン……','ヨル……モット、サムイ……ナカ、イレテ……','マダ、チョット、サムイ……',
  'サムイ！ ハヨ、ナカ、イレロ！','サムイ！ ハヨ、ナカ、イレル！','サムイ！ ハヨ、ナカ、イレル、ギム！',
  'ソト、マックラ！ サムイ！ ハヨ、イレロ！','マダ、サムイ！ ハヨ、アッタメロ！']);
expressive(229,['アツッ……！ ココ、アチチッ！','アッツ！ オマ、チャル、ヤク！？','マダ、アツイッ！ ナカ、イレロ！',
  'アチュイッ！ ナカ、イリェリョッ！','アヂュイ！ フザケンナ！ ハヨ、ナカ、イレロ！','チャリュ、エリーチョ！ アチュイ、ヤッ！']);
expressive(230,['ニンゲンサン……ミズ、チョット……オネシマ……','ニンゲンサン……オミズ、スコシ、オネシマ……',
  'ハッ……ハッ……ミズ……ノミタ……','ハァ……ミズ……ノンデ、イイ……？','アノトキ……ミズ、ホシカッタ……',
  'ミズ……！ アマアマ、イラナ……ミズッ！','ミズ、ノンデ……ガマン……']);

// Despair has its own short allow-list. モウ alone is not a cue for other lines.
// A collapse uses the despair face even when the individual is not in despair.
// Keep the temperature lines separate from the quiet replies to commands.
const collapseReadings=indexReadings([
  [156,bothReadings(['アレ……？ カラダ……ウゴカナ……'])],
  [94,bothReadings(['ニンゲンサン……タスケテ……'])],
  [47,bothReadings(['チャル……イイコ、スル……','チャル……シヌ……？'])],
  [228,bothReadings(['サム……モームリ……','サム……カラダ、ウゴカナ……'])],
  [230,['ミ……ズ……']],
  [75,bothReadings(['ナカ……イレロ……',
    'ナカ……イレ……ハヤ……','ア……ァ……','チャリュ……エリーチョ、ナノニ……'])]
]);
const despairReadings=voiceLineMap([
  ['……モウ、ナンデモ、イイ……',199],['……モウ、ツカレタ……',199],['……ナン……？',177],
  ['……オワッタ……？',191],['……ァ……ァ……',75],
  ['……ナデナデ……？',107],['……ナヂェナヂェ……？',107],
  ['チャル、ナンノタメ、ウマレタ……？',47],['チャリュ、ナンノチャミェ、ウミャリェチャ……？',47],
  ['テアテ……ダケ……？',191],['……ソット、ネ……',67],
  ['……ショッチョ、ネ……',67],['フウ……カラダ、ラク……',184],
  ['フッ……',73],['コンナコトナラ、モウ、イキターク……',190],['コンナコチョナリャ、モウ、イキチャーク……',190],
  ['モウ……ナンデモ……イイ……',199],['モウ……ナンヂェモ……イイ……',199]
]);

// Match the actual statement, not just a word (シヌ？, サミシク、ナイ？ and
// モット、サムイ have quite different meanings from the recorded phrases).
expressive(189,['シニターク！','シニターク……！','ベビ、イラナ……！ チャル、タス……！ シニターク……！']);
expressive(191,['ンン……？','……ン……？','ンン……？ チャルノ、ポンポン、ナンカ、ヘン！']);
expressive(194,['チャルノ！ アゲナ！','チャルノ！','コレ、チャルノ！','ココ、チャルノ！','ソレ、チャルノ！','チャルノ！ メッ！','チャルノ、フワフワ！']);
expressive(195,['ヒドイ……','ニンゲンサン……ヒドイ……','チャリュ、エリーチョ！ ヒドイ！']);
expressive(201,['チャル、ヒトリ……サミシイ……','クマチャ、イナイ……チャル、サミシ……','ベビ……マンマ、サミシ……',
  'ミャンミャ、ドコ？ チャリュ、サミシ……','クリャイ！ ミャンミャ、イナイ……シャミシ……']);
expressive(202,['……ソバ、コナイデ……','……ショバ、コナイデ……','……コワイ……コナイデ……',
  '……コワイ……ソバ、コナイデ……','コロコロ……コナイデ……','……コロコロ、コッチ、コナイデ……']);
expressive(203,['クマチャ、ダッコ、イイ？','チャリュ、ダッコ、ユリュシュ！','ミャンミャニ、ダッコ、シテホシ……',
  'ベビチャン……ダッコ、シタカッタ……','クマチャ……ダッコ、シタカッタ……']);
expressive(204,['ゴメンネ……マンマ、ゴメンネ……','マンマ、オテテ、ナイカラ……ゴメンネ……',
  'ベビチャン……マンマ、ゴメナサ……！','ベビチャン……ゴメナサ……ゴメナサ……','シッパイ……ゴメナサ……']);
expressive(206,['モット、ナデナデ！','モット、モット、ホメロ！','フッ！ モット、ナデ！',
  'アマアマ、モット！','アマアマ！ モット、タベタイ！','アワアワ、モット！','フッ！ アワアワ、モット！',
  'チャル、エライ！ モット、ナデ！','アマアマ、スキ！ モット！']);
expressive(207,['キモチイイ……フウ……','ン〜……キモチイイ……','ソコ、キモチイイ！','フワフワ、キモチイイ！','チャル……キモチイッ！']);
expressive(208,['……ダイジョブ？','ベビチャン、ダイジョブ……？']);
expressive(213,['ヨカッタ……ポシェ、モドッタ……！','クマチャ、イタ！ ヨカッタ！','アッタカ……ヨカッタ……',
  'ベビチャン……ヨカッタ……！','チャルノ、フワフワ！ ヨカッタ！','チャルノ、ポシェ！ ヨカッタ！',
  'フワフワ、キモチイイ！ ヨカッタ！','……フウ……ヨカッタ……']);

// Both smelling and the follow-through after crying use "sniff". Match the
// utterance as well. Keep the red baby's window call and unrelated groans.
const sniffing=bothReadings(['スン……ヒック……','……ヒック……','……グスッ……','……ウゥ……グスッ……']);
const sobbing=bothReadings([
  'グスッ……イヂャイ……','グスッ……チャル、カナシイ……？','グスッ……チャルノ……エリートベビ……',
  'グスッ……！ チャルノ、プリチーエリートシロベビ……！','ノラ……コワイ……グスッ……'
]);
const tearfulLines=bothReadings([
  'ベビチャンタチ、ツメタイ……！',
  'ベビチャン……ツメタイ……','ベビチャン、オーキク、ナル、ハズ……','マンマ、モット、オセワ、シタカッタ……',
  'ベビチャン、シアワセナルタメ、ウマレタノニ……','ミンナ……シアワセナルタメ、ウマレタノニ……'
]);
const wakeCalls=new Set([
  'オマ……ネンネ……？ オキテ……？','ベビチャン……？ オッキ、シナ……？','ミンナ……オッキ、シナ……？',
  'チガ……ネンネ、シテル、ダケ……','チガッ……！ ネンネ、シテル、ダケ……！'
]);
const reassured=bothReadings(['……ン……ダイジョブ……','……ン……']);
const cuddling=bothReadings(['クマチャ……ギュッ……','クマチャ……ギュウ……','クマチャ……ソバ……','クマチャ……ココ……']);

// Only a sleep bubble can use the murmur. Meal and outdoor lines may contain the same syllables.
const bedtimeReadings=indexReadings([
  [218,['マンマノ、ソバ、オイデ……']],
  [220,['ベビ！ ネンネノ、ジカン！']],
  [222,['フワァ……ネミュ……','エリーチョ……ネミュ……']],
  [223,['オヤスミ……ベビチャン……','クマチャ、イッチョ、ネンネ、チュリュ？','クマチャ！ チャリュト、ネンネ！']],
  [224,bothReadings(['ニンゲンサン……アリガト……'])],
  [228,bothReadings(['サム……フーカフカ……'])]
]);
const toiletMealLines=bothReadings(['クサウマ……クサウマ……','……クサウマ……','むちゃ……クサウマ……']);
const sleepMurmurs=new Set(['むちゃむちゃ……','むちゃ……','……むちゃ……','……スゥ……むちゃ……','……シュゥ……むちゃ……']);

// Only the symptom bubble qualifies. A normal meal or game during the countdown
// keeps its own reading. Avoid cheerful food and toy calls when too weak to move.
const poisonHelp=bothReadings(['ウゥ……タス！ タス！']);
const poisonGasp=bothReadings(['ハァ……ハァ……クルシ……']);
const poisonBelly=bothReadings(['ポンポン……ズット、イヂャイ……']);
const poisonQuestion=bothReadings(['チャル、ナンノタメ、ウマレタ……？']);
function poisonReading(text,face){
  if(face==='scared')return 191;
  if(face==='despair'&&poisonQuestion.has(text))return 47;
  if(face!=='hurt')return;
  if(poisonGasp.has(text))return 216;
  if(poisonHelp.has(text))return 94;
  if(poisonBelly.has(text))return 181;
  return 75;
}

export function genericVoice(event){
  const {kind,text,face,despair,quiet,source,activity}=event;
  if(quiet||!text)return;
  if(face==='sleep'){
    if(despair||source)return;
    if(sleepMurmurs.has(text))return 130;
    if(sleepyLines.has(text))return 153;
    return bedtimeReadings.get(text);
  }
  if(!['normal','evil','red','white'].includes(kind))return;
  // The same chewing line occurs in both hunger and despair.
  if(toiletMealLines.has(text))return 238;
  if(event.poisonSymptom){
    const symptom=poisonReading(text,face);
    if(symptom)return symptom;
  }
  if(!despair&&event.temperatureCollapse&&face==='despair'){
    if(kind==='red'&&text==='ミャンミャ……ミャンミャ……')return 78;
    const reading=collapseReadings.get(text);
    if(reading)return reading;
  }
  if(despair)return face==='scared'&&text==='……コッチ、ミテル……？'?177:despairReadings.get(text);
  if(face==='despair'){
    if(text==='ニンゲンサン……ベビチャン、ウゴカナ……')return 72;
    if(text==='ユメ……コレユメ……')return 75;
    return;
  }
  const adult=kind==='normal'||kind==='evil';
  if(kind==='evil'&&!source&&/(?:^|[、！ ])ムクムク[！…]/.test(text))return 240;
  if(adult&&source==='roughJikuReply'){
    const reply=jikuReplies.get(text);
    if(reply)return reply;
  }
  if(adult&&wakeCalls.has(text))return 97;
  const scene=source??activity;
  if((scene==='sniff'&&sniffing.has(text))||sobbing.has(text))return 183;
  if((face==='cry'||face==='worried')&&tearfulLines.has(text))return 183;
  if(scene==='settle'&&reassured.has(text))return 184;
  if(scene==='cuddle'&&cuddling.has(text))return 186;
  if(charuStop.has(text))return face==='angry'?188:53;
  const reading=expressiveLines.get(text);
  if(reading&&(!reading.when||reading.when(event)))return reading.number;
  // Requests may have been softened by temperament before pronunciation.
  if(/(?:^|[、！… ])(?:トンナ|チョンナ)(?:……)?！/.test(text))return 192;
  if(/(?:^|[、！… ])(?:トラナイデ|チョリャナイヂェ)(?:！|……|$)/.test(text))return 193;
  if(/(?:^|[、！ ])(?:トーゼン|チョーゼン)！/.test(text))return 214;
  // Keep イヤッ and the dedicated ピャッ ahead of the pain cue.
  if((kind==='red'||kind==='white')&&source==='slap'&&/^(?:ホッペ、|チャリュ、)イヂャイ[！…]/.test(text))return 69;
  // Only the standalone toilet call, including the actual baby pronunciation.
  if(!source&&(text==='ヤンパァ！'||text==='ヤンピャァ！'))return 88;
  // These words also occur after an unrelated interjection or pronoun.
  if(/(?:^|[、！ ])キチヤン(?:パ|ピャ)ァ[！…]/.test(text))return 145;
  if(adult&&/(?:^|[、！ ])ジクジル[！、]/.test(text))return 136;
  if(positiveVoice(text,face)){
    if(text==='チャリュ、チャパシュチャ！'||text==='チャリュ、タパシュチャ！')return 109;
    if(proudElite.has(text))return 104;
    if(prettyBoasts.has(text))return 142;
    if(showOff.has(text))return 102;
    if(battleCalls.has(text))return 105;
  }
  if(/^オ(?:マ|ミャ)[、！ァ]/.test(text)){
    if(!text.includes('！')||text.startsWith('オマ、ブナ、デモ、エリート！'))return;
    if(/コロシタ|ユルサナ|ユリュシャナ|ドロボー|ドリョボー|フザケンナ|ァッ！/.test(text))return 55;
    return 54;
  }
  for(const [number,pattern,allows] of voiceOpenings){
    if(pattern.test(text)&&(!allows||allows(text,face)))return number;
  }
  if(face==='cry'&&cryingForToy.has(text))return 63;
  const contextual=contextualVoices.get(text);
  if(contextual)return contextual;
  if(kind==='red'){
    if(loudMotherCalls.has(text))return 79;
    if(softMotherCalls.has(text))return 78;
  }
  const number=(!source&&everydayVoice(kind,text,face))||vocabularyVoice(kind,text,face)||requestVoice(text,face);
  if(number)return number;
  // A pronoun carries the emotion only when no more specific reading fits.
  if(/^チャ(?:ル|リュ)/.test(text))return charuVoice(event);
}
