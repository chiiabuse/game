import { bothReadings, genericVoiceVolume, voicePriority } from './voice-rules.js';
import { genericClipId } from './voice-catalog.js';

// Index by displayed text once. The same words may have different readings
// when faces or actions are disjoint. Missing actions means any action.
const contextReadings=new Map();
function overlaps(left,right){
  return !left||!right||left.some(value=>right.includes(value));
}
function registerContextReading(index,number,faces,actions,lines,priority){
  const rule={number,faces,actions,priority};
  for(const text of lines){
    const existing=index.get(text);
    if(!existing){
      index.set(text,[rule]);
      continue;
    }
    if(existing.some(other=>overlaps(faces,other.faces)&&overlaps(actions,other.actions))){
      throw new Error('Overlapping voice conditions: '+text);
    }
    existing.push(rule);
  }
}

// Authored spellings are exact. Alternative readings cover both pronunciations.
function addReading(number,faces,actions,lines,priority=voicePriority.context){
  registerContextReading(contextReadings,number,faces,actions,lines,priority);
}
function addAlternative(number,faces,actions,lines,priority=voicePriority.alternative){
  registerContextReading(contextReadings,number,faces,actions,bothReadings(lines),priority);
}

// 01–12  An existing phrase inside a longer reply.
addReading(80,['plead','smile'],['stretch'],[
  'フワァ……チョット、ノビル……','フワァ……チョッチョ、ノビリュ……'
]);
addReading(107,['smile'],['pet','stretch'],[
  'ピャッ！ ナヂェナヂェ、シチェ！','ココ！ ナデナデ！',
  'ココ！ ナヂェナヂェ！'
]);
addReading(139,['smile'],null,[
  'ハヤク！ チャル、ペーコペコ！','ハヤク！ チャリュ、ペーコペコ！'
]);
addReading(31,['angry','worried'],['poke','slap','kick','ballHit','clap','shoo','scold','ignore','tease','shift','blanket'],[
  'キッ！ オマ、チャル、オコラセタ！','キッ！ チャリュ、オコリュ！',
  'キッ！ ヤメッ！','キッ！ ヤメッ！ チャル、オコル！',
  'キッ！ クソニンゲン！ モーヤメッ！','キッ！ エラソ、スルナ！',
  'キッ！ オマ、ヨワイ！'
]);
addReading(77,['angry','worried'],['poke','slap','kick','ballHit'],['チーギャク、スル、メッ！']);
addReading(53,['scared'],['poke','slap','kick','ballHit','clap','shoo','ignore','shift','blanket'],['モウ……ヤメッ……ネ？']);
addReading(109,['smile'],null,[
  'チョーダイ！ タパスタ！','チョーヂャイ！ チャパシュチャ！',
  'ミエタ！ アッタ！ タパスタ！','ミエチャ！ アッチャ！ チャパシュチャ！',
  'フン！ ヤット、タパスタ！'
]);
addReading(104,['smile'],null,[
  'マント！ チャル、エリートヒーロー！',
  'エリーチョニ、チャパシュチャ！ アチャリミャエ！',
  'エリートニ、タパスタ！ アタリマエ！'
]);
addReading(90,['scared'],['scold'],['モウ、シナ……ゴメナサ……']);
addReading(72,['smile'],['eventGift'],bothReadings(['ニンゲンサン、モコモコ、ナデテ……？']));
addReading(61,['worried'],['eventGift'],bothReadings(['アッ……モコモコ、イッチャウ……']));
addReading(199,['worried'],['eventGift'],bothReadings(['……メェ……？ モウ、オシマイ……？']));
addReading(106,['smile'],['eventGift'],['ニンゲンサン……アリガトッ！']);
addReading(115,['worried'],null,['ナカ、イレテ……ベビチャン、シンパイ……']);
addReading(138,['smile'],null,[
  'コレ、アマアマ！ チャルノ！','イチゴ……！ アマアマッ！'
]);

// 13–26  An equivalent reaction in the same situation.
addReading(154,['plead','smile'],['stretch'],[
  'ンショ……カラダ、ノビル……','ンショ……カリャヂャ、ノビリュ……'
]);
addReading(111,['smile'],['blanket'],[
  'ココ、アッタカイ……','ココ、アッチャカイ……'
]);
addReading(134,['plead'],['sniff'],[
  'タパスタ……アル？','チャパシュチャ……アリュ？'
]);
addReading(67,['smile'],null,[
  'マント……チャル、ニアウ……？','ミャンチョ……チャリュ、ニアウ……？',
  'ニンゲンサン、チャル、ニアウ……？'
]);
addReading(44,['smile'],['cape'],[
  'コレデ、チャル、ムテキ！','ミャンチョ！ チャリュ、チュヨイ！'
]);
addReading(61,['neutral','surprise'],null,[
  'アッ！ フワフワ、ウゴイタ！','アッ！ フワフワ、ウゴイチャ！',
  'アッ！ ポシェ！','アッ！ チャルノ、クマチャ！',
  'アッ！ チャリュノ、クミャチャ！'
]);
addReading(68,['alert'],['gift','pochette','sasumata','cape'],[
  'クマチャ……マタ、カクス……？','クミャチャ……ミャチャ、カクシュ……？',
  'ポシェ……マタ、トル……？','ポシェ……ミャチャ、チョリュ……？',
  'マント……マタ、トル……？','ミャンチョ……ミャチャ、チョリュ……？',
  'サス……マタ、トル……？'
]);
addReading(95,['cry','scared'],['takeCape','takeSasumata','shift'],[
  'アッ……サス……！','アッ……マント……！','マダ、マント、ツケタイ……',
  'フワフワ、モドシテ！','フワフワ、モドシチェ！'
]);
addReading(159,['angry'],['takeCape','takePochette'],[
  'カエス！ チャルノ、マント！','ヤッ！ チャリュノ、ミャンチョ！',
  'ポシェ、モツ、ケンリ！ カエス！'
]);
addReading(60,['delighted','smile'],null,[
  'オハナサン、マッテ、マッテ！','オハナシャン、ミャッチェ、ミャッチェ！'
]);
addAlternative(58,['smile','smug'],null,[
  'オハナ、ゼンブ、チャルノ！','ココ、チャルノ、イエ！'
],voicePriority.context);
addReading(164,['smile'],null,['フフッ！ ベビチャン、ゴキゲン？']);
addReading(64,['smile'],['pet'],[
  'エヘ……ナデナデ、スキ！','エヘ……ナヂェナヂェ、シュキ！'
]);

addAlternative(76,['surprise'],['slap'],['ナンスル！ チャルノ、カオ！']);
addAlternative(61,['surprise'],['slap'],['ア……カオ……！']);
addAlternative(76,['scared','alert'],['scold','settle'],['エ……ナンスル……？','……ナニ、スル……？']);
addAlternative(61,['surprise'],['poke','clap'],[
  'アッ！ ビックリ……！','ワッ！ ビックリ！','イキナリ！ チャル、ビックリ！'
]);
addAlternative(61,['neutral','scared'],['scold'],['ナニ！？ チャル、ナニシタ！']);
addAlternative(18,['scared','surprise'],['scold','shoo'],[
  'エワ゛ッ！ オオキイ、コエ！','エワ゛ッ！ オイハラウナ！','エワ゛ッ！ オイハラワナイデ！'
]);
addAlternative(19,['neutral','scared'],['scold','shoo'],[
  'ピャッ！ オオキイ、コエ！','ピャッ！ オイハラウナ！','ピャッ！ オイハラワナイデ！',
  'ピャッ！ チャル……？','ピャッ！ ナニ！'
]);
addAlternative(69,['hurt','cry'],['poke','ballHit'],['ヤッ！ イヂャイ！','ビャー！ イヂャイ！']);
addAlternative(52,['angry','worried','scared'],['shoo','poke','guard'],[
  'オイハラワナイデ！ ヤメッ！','オイハラウナ！ ヤメッ！','ツツクナ！ ヤメッ！',
  'ツツクノ、ヤメ！ ヤメッ！','ソレイジョウ、スンナ！'
]);
const stopPleaActions=['clap','shift','slap','watch','look'];
const stopPleas=[
  'タタクノ、ヤメ！ モーヤメッ！','ビックリ……モーヤメッ！',
  'ココ、アッタ！ モーヤメッ！','ヤッ！ ソト、モーイヤ！ モーヤメッ！'
];
addAlternative(53,['scared','worried','surprise'],stopPleaActions,stopPleas);
addAlternative(188,['angry'],stopPleaActions,stopPleas);
addAlternative(50,['angry','scared','worried','cry'],['clap','ignore','guard','blanket'],[
  'ソノ、オト、イヤッ！','ムシ、イヤッ！ ヘンジ、シテ！','マズマズ、イヤッ！','フワフワ、ナイ！ イヤッ！'
]);
addAlternative(50,['surprise','neutral','cry'],['takePochette','takeCape','blanket'],[
  'ヤッ！ チャルノ、ポシェ！','ヤッ！ チャルノ、フワフワ！','ヤッ！ マダ、ツケタイ……'
]);
addAlternative(52,['worried','angry'],['slap','kick','poke','ballHit','clap'],[
  'オイ！ ソレイジョウ、スンナ！','チーギャク、スンナ！'
]);
addAlternative(92,['scared','alert'],['poke','clap','guard','ballHit','watch'],[
  'オテテ……フルエル……','コッチ、クンナ！'
]);

addAlternative(83,['smile','alert','angry'],['walk'],['ンショ……ココ、ナニ？']);
addAlternative(157,['neutral'],['blanket','shift'],['フワフワ、ドコ！？','フワフワ、ドコイク！']);
addAlternative(61,['neutral'],['blanket','shift'],['アッ！ フワフワ！','フワフワ、ニゲチャ！']);
addAlternative(159,['angry'],['shift'],['フワフワ、モドシテ！']);
addAlternative(95,['cry','worried','scared'],['takeSasumata'],[
  'カエス！ チャルノ、サス！','サス！ チャルノ！'
]);
addAlternative(113,['smile'],['gift'],['オカエリ、クマチャ！ ギュッ！']);
addAlternative(67,['alert'],['cape','pochette'],['マント……ツケテテ、イイ？','ポシェ……コンド、モッテテ、イイ？']);
addAlternative(134,['alert'],['feed','snack'],['コレ……アマイ……？','コレ……チャルノ、タパスタ……？']);
addAlternative(157,['scared','cry'],['tease'],['アレッ！ タパスタ、ドコ！']);
addAlternative(50,['angry'],['scold'],['オコルナ！ チャル、イヤ！']);
addAlternative(92,['cry'],['poke','clap'],['ビャァァー！ チャル、コワイ！']);
addAlternative(109,['plead'],['sniff'],['タパスタ、チョーダイ！']);
addAlternative(43,['smile'],['settle'],['……チャル……ココ……']);

// Command replies from play review. Keep the pause in アマアマ…… distinct
// from an excited opening, and use the second word after tasting the snack.
addAlternative(138,['smile'],['snack'],['アマアマ……モラッテ、イイ？']);
addAlternative(70,['smile'],['snack'],['アマアマ……ウマウマ……！']);
addAlternative(177,['smile'],['ignore'],['ニンゲンサン！ ナーニ？','ニンゲンサン、ヨンダ？']);
addAlternative(19,['surprise'],['shift'],['ピャッ！？']);
addAlternative(148,['smile'],['washBody'],['ピャッ！ アワアワ！']);
const hiddenBearPlea=['クマチャ、カクサナイデ！ チャルノ！'];
addAlternative(183,['scared'],['toy'],hiddenBearPlea,voicePriority.soft);
addAlternative(63,['cry'],['toy'],hiddenBearPlea);
addAlternative(184,['smile','content','relieved'],['treat'],['ラクナッタ……チャル、ウゴケル！'],voicePriority.soft);

// Softer readings for questions, hesitation, and relief after an action.
// Do not override an existing interjection or an explicit request.
addAlternative(174,['smile','alert'],['walk'],['コッチ……イコ……']);
addAlternative(191,['alert'],['guard'],['……？']);
addAlternative(177,['alert','plead','searching'],['look','watch'],[
  '……コッチ、ミテル……？','アッ……コッチ、ミテル？','ハッパサン、シタ……ナンカ、アル……？'
],voicePriority.soft);
addAlternative(177,['neutral'],['shift','shoo'],['ア……ジャマ……？','ア……ウゴイタ……','アッチ……イク……？']);
addAlternative(178,['angry','alert'],['ignore'],['オイ！ ムシ、スルナ！','ヨンダ！ ナンデ、ミナ！']);
addAlternative(182,['angry'],['look'],['ハッパ、ジャマッ！ ドケッ！']);
addAlternative(184,['smile','content','relieved'],['settle','relax','washBody','returnBox'],[
  '……フウ……','……ホッ……','アッ……ハコ、モドッタ……'
],voicePriority.soft);
addAlternative(186,['alert','smile','content','plead'],['gift'],[
  'ギュッ……クマチャ、アッタカ……','クマチャ……ソバ、イテ……','クマチャ……イッショ、ネ……',
  'クマチャ……コンド、イッショ、イイ？','クマチャ……モドッタ……？','クマチャ……ズット、チャリュノ？'
],voicePriority.soft);

// Care and birth. Match the mother's whole line, never the infant's bubble.
// The short answers stand in for a longer sentence only in the same mood.
addReading(115,['content','smile','relieved','worried','surprise'],null,[
  'オマタセ、ベビチャン！',
  'ベビチャン！ マンマ、カエッタ！','ベビチャン！ マンマ、ココォォー！',
  'アイタカッタ……ベビチャン……！'
]);
addReading(218,['content','smile','relieved','worried','surprise'],null,[
  'マンマ、キタヨ……','マンマ、ココ、イルヨ……','マンマ、ココ、イル、ネ……？',
  'マンマ、ダヨ……？ ベビチャン……？','マンマ、ダヨ……','マンマ、モウ、ハナレナ……！',
  'チャル、マンマ、ナル……？','マンマ、ココ！ ベビチャン……？'
]);
addReading(220,['content','smile','relieved','worried','surprise'],null,[
  'ベビ！ マンマ、ダイスキ、ネッ！？','ベビ！ マンマノ、オカオ、ミル！','ベビ！ チャルガ、マンマ！ ワカッタ？',
  'ベビ！ マンマ、アイタカッタ？','ベビ！ マンマ、スグ、カエル！','ベビ！ マンマ、ココ！ ……キイテル？',
  'ベビ！ マンマ、イナクテ、サミシ……アレ？','ベビ！ マンマ、カエッタ！ ……ン？','ベビ！ マンマ、キタ！ ……アレ？'
]);
addReading(67,['smile','content'],null,[
  'イッパイ、ノンデ、ネ……','ナカナイ、ナカナイ……ネ？',
  'オテテ、イマ、ナイ、ダケ……ネッ？','イッパイ、マンマト、アソブ、ネッ！'
]);
addReading(184,['content','smile','relieved'],null,[
  'ホッペ、スリスリ……','フフッ……ムニムニ……'
],voicePriority.soft);
addReading(109,['content'],null,['ベビ！ タパスタノ、ジカン！']);
addReading(58,['content','smile','relieved'],null,[
  'マンマニ、カンシャ、スル！','ベビ、マンマノ、イウコト、キク！','フフッ！ チャルニ、ニテル？'
]);
addReading(104,['content','smile','smug','relieved'],null,[
  'エリートノ、ミルク！ ブナ、ナオル！','ホラ！ エリートマンマ、イル！','オマ、ブナ、デモ、エリート！',
  'マキマキ、エリートノ、アカシ！','エリートホッペ、スリスリ！','マンマミタイニ、エリート、ナル！',
  'コレカラ、エリート、ナル！','ベビ！ エリートマンマ、カエッタ！','エ、エリートハ、エリート……！',
  'ブナ……デモ、アカベビ、ヨリ、エリート！'
]);
addReading(142,['smile','smug'],null,['ベビ！ マンマ、プリチー、ネッ！？','アカイノモ……マァ、プリチー！']);
addReading(141,['smug'],null,['ベビモ、カイチー！ エリートイッカ！']);
addReading(54,['smug'],null,['オマ、コンナ、カワイイ、ベビ、ミタコト、アル？']);
addReading(102,['smug','smile'],null,['シロベビ！ ウラヤマシ、ダロ！','アッ！ マキマキオケケサン！']);
addReading(60,['smile'],null,['ウマレタ……カワイイ……！','アッ！ コッチ、オテテ、アンヨ、アル！']);
addReading(59,['clenched'],null,['ムオォォーーッ！ デル！ ベビチャン、デル！','ムオォォーーッ！ デル！ ベビ、デル！','ムォォォーーッ！']);
addReading(75,['clenched'],null,['ウゥゥ……ッ！','ウゥゥゥーーッ！']);
addReading(50,['worried','cry','angry'],null,['ヤッ！ チョッ、マッ……！','ヤッ！ ヤッ！ コレ、ユメ！ ユメェェェーッ！','ヤッパ、イヤァァッ！ マキマキ、アルノニィィッ！']);
addReading(18,['surprise'],null,[
  'エワ゛ッ！？ シロベビ、ウゴカナッ！？','エワ゛ッ！？ ベビ、シンデル……？',
  'エワ゛ッ！？ シンダノ、ウマレタ！','エワ゛ッ！？ ブナ！？ シンデル！？','エワ゛ッ！？ ブナァァァ！？'
]);
addReading(191,['neutral','worried','surprise','smile','content'],null,[
  '……ンン？','ンン？ ザコブナ、シンダ？','オマ、ホントニ、ブナ……？','ブナ……ケド……プリチー……？',
  'エリート……ブナ……エリート……？','エリートベビ！ マンマ、ダヨ！ ……ン？'
]);
addReading(156,['surprise','smile'],null,['アカベビ……？ アレ？ ウゴカナ……？','ヤッタァ！ シロベビ！ ……アレ？']);
addReading(61,['surprise'],null,['マキマキ！ ……エッ？ ブナ？ シンデル？','エリートベビ！ ……ブナ……？ ウゴカナッ……？']);
addReading(97,['cry'],null,['エライッテ、イッテルッ！ オッキ、シテェェッ！']);
addReading(90,['cry'],null,['マンマ、ゴメナサ……ベビチャンタチ、ゴメナサ……']);
// Only the tearful search and specific loss replies, never a general cry fallback.
addAlternative(183,['cry'],['favoriteSearch'],[
  'ポシェ……マタ、ツケタイ……','マント……マタ、ヒーロー、ナリタイ……'
],voicePriority.soft);
addReading(183,['cry'],null,[
  'オヘンジ……シテ……！','エヒッ……モイッカイ……','ベビチャンタチ……シアワセナルタメ、ウマレタノニ……'
],voicePriority.soft);
addReading(183,['surprise'],null,['マダ……オテテ、ハエテ、ナイノニ……！'],voicePriority.soft);
addReading(183,['cry'],null,['アカベビデモ、ダイジニ、シタノニ……','ブナ、シンダ……デモ……エリート……','エリート、チガ……デモ、チャルノ、ベビ……'],voicePriority.soft);
addReading(213,['relieved'],null,['ホッ……シンデル。ヨカッタ……']);
addReading(83,['averted'],null,['ンショッ！']);
addReading(55,['angry'],null,['オマ……チャルノ、ベビ、ナニシタ……？']);
addReading(77,['angry','content'],null,['ザコベビ！ コッチ、クンナッ！','ザコブナ！ コッチ、クンナッ！','ウルサイッ！ ザコベビ！','ハイハイ。イマ、アゲルカラ、ダマル！']);

addReading(72,['worried'],null,['ニンゲンサン！ ベビチャン、マッテル！']);
addReading(75,['worried'],null,['ベビノ、オセワ、デキナッ！']);
addReading(58,['smile','smug'],null,['マキマキ、アル！ ダカラ、セーフ！','ヤッパ、オテテ、アンヨ、アルホウ、イイ！']);
addReading(191,['worried'],null,['ブナ……デモ、マキマキ……']);
addReading(56,['angry'],null,['ナン！？ チャル、シロベビ、ウンダノニ！']);
addReading(89,['cry'],null,['ベビ、セッ！ チャル、ツギ、エリート、ウム……！']);

// Outdoor gestures can be announced before the rendered pose takes over.
addAlternative(177,['smile','content','delighted'],null,['ハッパサン、シタ……ナンカ、アル……？']);
addAlternative(191,['delighted','searching'],null,['ドングリ、モイッコ、アル……？','ムフッ……モイッコ、アル……？']);
addAlternative(60,['delighted'],null,['アッ！ ドングリ、ミツケタ！']);
addAlternative(70,['content'],null,['ドングリ、ウマウマ……フフッ！','フフッ…… ウマウマ……']);
addAlternative(80,['smug'],null,['フワァ…… チャル、ココ、スキ！']);
addAlternative(232,['worried','hurt'],null,[
  'ヨル！ ソト、ムチャサム！ ハヨ、ナカ、イレロ！','ヨル！ ソト、ムチャサム！ ハヨ、ナカ、イレル！'
]);
addAlternative(103,['smug'],null,['フン！ ヤット、ナカ！','フン！ ヤット、ヤンパァ、キレイ！']);
addAlternative(184,['relieved','hurt','worried','plead','smile'],null,[
  'ハァ……オヘヤ……モドレタ……','ナカ……スズシ……','フゥ……アツサ、チョット、マシ……','フゥ……チョット、ツカレタ……'
],voicePriority.soft);
addAlternative(75,['hurt','worried'],null,[
  'ハヨ……ナカ、イレロッ……！ チャル、シヌゾッ！？','ヤンパァ、ガマン、デキナ……'
]);
addAlternative(61,['neutral','worried'],null,['チャオ……エッ？ ソッチ、イク？']);

// Memories, requests and quieter variants. Preserve the primary command reading.
addAlternative(186,['worried','scared','alert','smile'],null,[
  'クマチャ……イッショ、イテ……','クマチャ……ホントニ、モラウ……？','クマチャ……チャル、モラウ……？',
  'クマチャ……コンド、モラッテ、イイ……？','ギュッ……クマチャ、イッショ……','クマチャ……！ アイタカッタ……！',
  'クマチャ……モウ、ハナレナイ、ネ……！'
],voicePriority.soft);
addAlternative(186,['scared','worried'],['gift'],['クマチャ……ソバ、イテ……','クマチャ……イッショ、ネ……'],voicePriority.soft);
addAlternative(111,['smile','alert'],['restore','watch'],['フワフワ……ココ……ネ？','フワフワ……マタ、トル……？','フワフワ、モドッタ！ アッタカイ！','フワフワ！ ココ、アッタ！']);
addAlternative(90,['scared'],['scold'],['ウタ……メッ……？ ゴメナサ……','ポシェ……ミセル、ヤメ……ゴメナサ……','クマチャ……ミセル、ヤメ……ゴメナサ……','タパスタ……マツ……ゴメナサ……']);
addAlternative(52,['angry'],['clap','poke','slap'],['オテテ、パン、ヤメッ！','コレ、チーギャク！']);
addAlternative(53,['worried'],['clap'],['オト……モーヤメッ……']);
addAlternative(50,['scared'],['clap'],['ヤッ！ オト、イヤ……！']);
addAlternative(98,['worried','cry'],['clap','ignore','toy'],['オイ！ クソニンゲン！ キケ！','ウルサ！ クソニンゲン！','クマチャァァァー！ クソニンゲン！ ユルサナッ！']);
addAlternative(31,['worried'],['shoo'],['キッ！ チャル、イカナ！']);
addAlternative(143,['cry'],['jikuNoArms'],['オテテ、ナイッ！ ソロジク、デキナッ！']);
addAlternative(137,['smile','smug'],['sasumata','heroPatrol'],['サス……マタ、イッショ……！','マント！ サス！ チャル、ムテキ！']);
addAlternative(157,['cry'],['favoriteSearch'],['サス……ドコ、イッタ……？']);
addAlternative(191,['alert','scared'],null,['マタ、オト……？','オテテ……マタ、ナラス……？','エ……？','テアテ……ダケ……？','タパスタ……マタ、カクス……？']);
addAlternative(67,['alert','scared'],null,['……ソット……ネ？','……ソット、ネ……','ポシェ……チャルノ、ネ？','アマアマ……チャルノ、ネ？']);
addAlternative(191,['alert','smile','neutral','worried','smug'],['look','guard'],['ニンゲン……？','……チャル、ココ、イイ？']);
addAlternative(85,['alert','neutral','smile','content'],['sniff'],['スン……スン……']);
addAlternative(88,['angry','smug'],null,['ヤンパァ、カタヅケロ！','ヤンパァ、ココ、スル！ チャル、キメル！','ヤンパァ、デキタ！ ウマウマ、ハヨ！']);
addAlternative(148,['smile'],['washBody'],['コレ、アワアワ？']);
addAlternative(72,['smile'],null,['ア……ニンゲンサン……','ニンゲンサン、スキ……','ニンゲンサン！ チャル、ココ！']);
addAlternative(75,['cry'],['yanpaaFeed'],['んちゃ……ウゥッ……','オクチ……マダ、クサクサ……']);

export function contextVoice({kind,text,face,source,activity,despair,quiet}){
  if(quiet||despair||face==='despair'||face==='sleep')return;
  const rules=contextReadings.get(text);
  if(!rules)return;
  const action=source??activity;
  for(const {faces,actions,number,priority} of rules){
    if(!faces.includes(face)||actions&&!actions.includes(action))continue;
    const id=genericClipId(number,kind);
    if(id)return {id,priority,volume:genericVoiceVolume};
  }
}
