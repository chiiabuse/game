import { babyVoice } from './speech-text.js';
import { genericClipId } from './voice-catalog.js';
import { registerVoiceLine, voicePriority, genericVoiceVolume } from './voice-rules.js';

// Approved lines 01–192 in listening order. Each row describes complete recordings
// and a gap in real milliseconds. Reuse one parts array per reading for the cache.
function defineVoicePairs(){
  const index={normal:new Map(),evil:new Map(),red:new Map(),white:new Map()};
  const adult=['normal','evil'],baby=['red','white'],all=[...adult,...baby];
  const modest=['normal','red'],brazen=['evil','white'];
  function add(kinds,text,first,gap,second,action,face,{babyText,...options}={}){
    let adultParts,babyParts;
    for(const kind of kinds){
      const young=baby.includes(kind);
      const line=young?(babyText??babyVoice(text)):text;
      const parts=()=>[{id:genericClipId(first,kind),from:0},gap,{id:genericClipId(second,kind),from:0}];
      const reading=young?(babyParts??=parts()):(adultParts??=parts());
      registerVoiceLine(index[kind],line,{action,face,parts:reading,...options});
    }
  }
  add(['evil'],'チャル、ムクムク！ オセワ、スル、ギム！',240,210,101,null,'angry');
  add(['evil'],'ア〜ン♡ チャルノ、エリートチンパァサン、ムクムク……！',66,220,240,null,'angry');
  add(['evil'],'ムオォォォー！ ムクムク！ ハヨ！ ハヨォォ！',240,195,99,null,'angry');
  add(['evil'],'モウ、ムクムク！ チンヨチ、ハヨォォ！',240,210,232,null,'angry');
  add(all,'ムオッ！ ナカミ、ハヨッ！',59,250,99,['eventGift','eventTrick']);
  add(all,'オトシダマ！ ヨコス、ギム！',100,110,101,'eventTrick');
  add(all,'チャル……イイコ、シタヨ……？',47,440,183,'eventTrick');
  add(all,'クソニンゲン！ フクロダケ、イラナッ！',98,400,182,'eventTrick');
  add(all,'わァ！ チャル、ヒツジサン！ メェ〜♪',60,200,43,'eventGift');
  add(all,'ハァ！？ チャルノ、ツノ、カエセッ！',56,330,159,'eventGift');
  add(all,'わァ！ ミテ！ ノビタ！',60,160,102,'mochi6');
  add(all,'イヤッ！ イヂャイ！',50,165,69,'slap','hurt');
  add(['white'],'イヂャイ！ モーヤミェッ！',69,185,188,'ballHit','hurt');
  add(brazen,'チャル、エリート！',44,70,104,'pet','smile');
  add(['evil'],'サス！ チャル、エリート！',137,205,104,'sasumata','smile');
  add(['red'],'ミャンミャ……ドコ……？',78,265,157,'windowView','content');
  add(['normal','white'],'チャル……ナンデ……',49,215,68,null,'cry',{babyText:'チャリュ……ナンヂェ……？'});
  add(['evil'],'クソニンゲン！ モーヤメッ！',98,165,188,'watch','angry');
  add(['white'],'エヒッ！ ミチェ！',164,170,102,'stretch','smile');
  add(all,'クンクン……ウマウマ？',85,205,134,'sniff');
  add(all,'アワアワ、タークタク！',148,75,135,'washBody','smile');
  add(adult,'フワフワ、キモチイイ……',111,95,207,'blanket','smile');
  add(baby,'ンショ……ンショ……',83,235,83,'walk','smile');
  add(['red'],'ミャンミャ……ミャンミャ……',78,325,78,null,'despair',{collapse:true});
  add(all,'イヂャイ！ ナニスン！',69,175,76,'slap','hurt');
  add(['red'],'ミャンミャ……ドコ……',78,270,157,null,['cry','scared']);
  add(all,'アマアマ、ウマウマ！',138,70,70,'snack','smile');
  add(['evil'],'サス！ チャルノ！',137,180,194,'sasumata','smile');
  add(['normal'],'サス、アリガト……！',137,85,106,'sasumata','smile');
  add(['normal'],'わァ！ サス……！',60,195,137,'sasumata','smile');
  add(modest,'……コワイ……コナイデ……',92,250,202,'guard','scared',{babyText:'……コワイ……コナイデ……'});
  add(['normal'],'コワイ……モーヤメッ……',92,260,53,null,'scared');
  add(['evil'],'クソニンゲン！ キイテ！',98,175,178,'look','angry');
  add(['normal'],'ニンゲンサン……ヒドイ……',72,235,195,null,'worried');
  add(modest,'アリガト！ キモチイイ！',106,200,207,'pet','smile');
  add(['white'],'カエシチェ！ カエシチェ！',95,210,95,'blanket','worried');
  add(['red'],'イヂャイ！ ヤミェッ！',69,170,52,'poke','hurt');
  add(['red'],'イヤッ！ ヤミェッ！',50,175,52,'clap','scared');
  add(modest,'アマアマ、アリガト！',138,80,106,'snack','smile');
  add(modest,'アワアワ、アリガト！',148,80,106,'washBody','smile');
  add(modest,'クマチャ、トラナイデ……！',186,90,193,'gift','alert');
  add(all,'クマチャ、フワフワ！',113,85,111,'gift','smile');

  // 32–49  Searching, requests and family
  add(all,'タパスタ、ドコ？',109,85,157,'sniff','plead');
  add(all,'フワフワ、ドコ！？',111,95,157,'blanket','neutral');
  add(modest,'クマチャ……ドコ……？',186,265,157,'favoriteSearch','cry');
  add(all,'アマアマ、モット！',138,75,206,'snack','smile');
  add(all,'モット、ナデナデ！',206,85,107,'pet','smile');
  add(['white'],'エヒッ！ アワアワ！',164,170,148,'washBody','smile');
  add(all,'わァ！ コロコロ！',60,190,147,'ballPlay','smile');
  add(modest,'ニンゲンサン、アリガト！',72,85,106,null,'smile');
  add(modest,'ナデナデ……オネシマ……',107,260,86,null,['smile','plead']);
  add(['normal'],'イヂャイ……コワイ……',69,245,92,'slap','hurt');
  add(modest,'セッ……モーヤメッ……',89,255,53,null,['scared','alert']);
  add(all,'ポシェ、ナイナッタ……',146,100,143,'takePochette',['scared','worried','angry','cry']);
  add(modest,'ポシェ、トラナイデ！',146,85,193,'takePochette',['angry','worried']);
  add(['evil','red','white'],'ポシェ、トンナ！',146,75,192,'takePochette',['angry','worried']);
  add(['normal'],'ベビチャン、ダイジョブ……？',115,100,208,'pregnancy','worried');
  add(['normal'],'ベビチャン、ペーコペコ？',115,90,139,null,['content','smile']);
  add(['normal'],'ベビチャン……ヨカッタ……！',115,275,213,null,['relieved','worried','plead','smile','hurt']);
  add(['normal'],'アレ……？ ベビチャン……？',156,290,115,null,'surprise');

  // 50–63  Meals and treats
  add(['normal'],'わァ！ ウマウマ！',60,185,70,'tease','smile');
  add(['normal'],'わァ！ タパスタ……！',60,195,109,'tease','smile');
  add(['evil'],'タパスタ！ ハヨ！',109,175,232,'walk','plead');
  add(all,'タパスタ、タークタク！',109,75,135,'feed','smile');
  add(all,'オカワリ！ タークタク！',152,185,135,'feed','smile');
  add(['normal'],'わァ！ アマアマ……！',60,195,138,'snack','smile');
  add(['white'],'ケヘッ！ アミャアミャ！',133,170,138,'snack','smile');
  add(['evil','red'],'アマアマ！ チャルノ！',138,180,194,'snack','smile');
  add(['red'],'チャパシュチャ！ チャリュノ！',109,180,194,'feed','smile');
  add(['red'],'モッチョ！ アミャアミャ！',206,175,138,'snack','smile');
  add(['red'],'ウミャウミャ、ドコ……？',134,105,157,null,['worried','cry']);
  add(['red'],'チャリュ、ペーコペコ！',43,80,139,'tease','smile');
  add(['red'],'チャリュ、チャパシュチャ！',43,75,109,'sniff','plead');
  add(['white'],'ハァ？ ナイナッチャ！',56,155,143,'tease',['angry','worried']);

  // 64–71  Calling for attention
  add(['normal'],'ニンゲンサン……ナニ？',72,230,177,'look','plead');
  add(['white'],'ニンゲン……ナニ？',71,210,177,'look','alert');
  add(['normal'],'ニンゲンサン！ キイテ！',72,180,178,'look','plead');
  add(['white'],'ニンゲン！ キイチェ！',71,175,178,'look','alert');
  add(['normal','white'],'チャル、ミテ！',44,70,102,'look',['plead','alert','smile','smug']);
  add(modest,'ニンゲンサン……ミテ……？',72,235,102,null,['smile','plead']);
  add(['evil','red','white'],'ナデナデ、タークタク！',107,75,135,null,['smile','smug']);
  add(['normal'],'チャル……？ ナニ……？',46,270,177,'ignore','smile');

  // 72–86  Care and possessions
  add(modest,'ナデナデ、アリガト！',107,85,106,'pet','smile');
  add(modest,'クマチャ、アリガト！',113,80,106,'gift','smile');
  add(modest,'ポシェ、アリガト！',146,80,106,'pochette','smile');
  add(modest,'フワフワ、アリガト！',111,90,106,'restore','smile');
  add(['normal'],'キレイ！ アリガト！',176,190,106,null,'smile');
  add(all,'チャル、アワアワ！',44,75,148,'washBody','smile');
  add(all,'アワアワ、フワフワ！',148,85,111,'washBody','smile');
  add(all,'アワアワ、モット！',148,75,206,'washBody','smile');
  add(all,'わァ！ クマチャ！',60,190,113,'toy','smile');
  add(['normal'],'わァ！ ポシェ……！',60,195,146,'pochette','smile');
  add(['evil','red'],'クマチャ！ チャルノ！',113,180,194,'gift','smile');
  add(['normal','evil','red'],'ポシェ！ チャルノ！',146,180,194,['pochette','pochettePride'],['smug','smile']);
  add(['red'],'チャリュノ、フワフワ！',194,85,111,'blanket','neutral');
  add(['red'],'フワフワ、チャリュノ！',111,80,194,'blanket','smile');
  add(['normal'],'サス……ミテ……！',137,225,102,'sasumataPride','smile');

  // 87–93  Lost possessions
  add(all,'クマチャ、カエシテ！',113,85,95,'toy',['scared','worried']);
  add(all,'フワフワ、カエシテ！',111,95,95,'blanket',['scared','worried','angry']);
  add(all,'ポシェ、カエシテ！',146,85,95,'takePochette',['scared','worried']);
  add(['normal'],'クマチャ……ナイナッタ……',186,255,143,'toy',['scared','cry']);
  add(brazen,'クマチャ、トンナ……！',113,90,192,'gift',['alert','scared']);
  add(brazen,'チャルノ！ メッ！',194,175,77,'blanket',['angry','worried']);
  add(['normal'],'カエシテ……ネ？',95,240,67,'blanket','scared');

  // 94–104  Protests
  add(['evil'],'ナニスン！？ コロコロ！',76,200,147,'ballHit','neutral');
  add(['normal'],'エッ！？ コロコロ！',61,195,147,'ballHit','neutral');
  add(['evil'],'キッ！ ヤメッ！',31,170,52,'poke','angry');
  add(['evil'],'オマ！ メッ！',54,165,77,['poke','clap'],['worried','angry']);
  add(['red'],'ニンゲンシャン、ミェッ！',72,85,77,null,['worried','angry']);
  add(['red'],'クショニンゲン、ミェッ！',98,70,77,null,['worried','angry']);
  add(['evil'],'クソニンゲン！ イヤッ！',98,170,50,'scold',['worried','angry']);
  add(['evil'],'イヤッ！ クソニンゲン！',50,165,98,'look',['worried','angry']);
  add(['evil'],'ナイナッタ！ クソニンゲン！',143,180,98,'tease',['worried','angry']);
  add(['evil'],'ハァ！？ チャルノ！',56,190,194,'shift',['worried','angry']);
  add(all,'イヤッ！ モーヤメッ！',50,175,188,null,['worried','angry']);

  // 105–116  Fear and grief
  add(['normal'],'セッ……オネシマ……',89,255,86,'scold','scared');
  add(['red'],'ニンゲンシャン……コワイ……',72,260,92,'scold','scared');
  add(modest,'ニンゲンサン……ナニスン？',72,235,76,'guard','scared');
  add(['evil','red','white'],'ニンゲン……ナニスン？',71,220,76,'guard',['smile','smug','scared']);
  add(modest,'ナニスン……？ コナイデ……',76,270,202,'watch','alert',{babyText:'ナニシュン……？ コナイデ……'});
  add(['normal','evil','white'],'モーヤメ、ネッ！？',53,95,67,'settle','alert');
  add(modest,'チャル、イヤ！',49,85,50,'walk','worried');
  add(['normal'],'ヒドイ！ ナンデ……！？',195,200,68,'roughJikuReply','hurt');
  add(['normal'],'ニンゲンサン……オネシマ……',72,245,86,null,'worried');
  add(['evil'],'オマ、キチヤンパァ……！',54,85,145,'yanpaaFeed');
  add(['normal'],'ナンデ……？ ヒドイ……',68,280,195,null,'cry');
  add(['normal'],'イヤッ！ オキテッ……！',50,205,97,null,'cry');

  // 117–131  Recovery, play and repeated calls
  add(all,'……ウゥ……グスッ……',75,255,183,'sniff','cry');
  add(all,'……ン……ダイジョブ……',184,245,208,'settle',['smile','relieved']);
  add(all,'モウ、ダイジョブ……',199,100,208,null,'relieved',{fallback:true});
  add(all,'アレ、コロコロ……？',156,95,147,'ballPlay',['alert','scared','smile'],{fallback:true});
  add(modest,'コロコロ……コナイデ……',147,260,202,'ballPlay','scared',{babyText:'コリョコリョ……コナイデ……',fallback:true});
  add(['evil'],'アワアワ……ナニスン？',148,230,76,'washBody',['alert','scared']);
  add(['evil'],'クソニンゲン……ナニ？',98,235,177,'look',['angry','worried'],{fallback:true});
  add(['red'],'ニンゲン……コワイ……',71,255,92,'scold','scared');
  add(['white'],'アミャアミャ……チョンナ……',138,255,192,'snack',['alert','scared'],{fallback:true});
  add(['red'],'チャリュノ？ アミャアミャ！',194,195,138,'snack','smile');
  add(['red'],'クミャチャ……チャリュノ……？',186,250,194,'gift',['alert','scared'],{fallback:true});
  add(['white'],'エヒッ！ チャリュノ！',164,185,194,['tease','feed'],'smile');
  add(adult,'イヂャイ……イヂャイ……！',69,245,69,null,'clenched');
  add(all,'タス……タス……',94,280,94,null,'despair',{fallback:true,collapse:true,babyText:'チャシュ……チャシュ……'});
  add(modest,'グスッ……イヂャイ……',183,250,69,'eventTrick');

  // 132–150  Pregnancy, parenting and baby replies
  add(['normal'],'アレ……？ ポンポン、ヘン……？',156,245,181,'pregnancy','worried');
  add(['normal'],'ベビチャン……コワイ、ネ……',115,255,92,'pregnancy','worried');
  add(['normal'],'ゴメンネ……マンマ、ゴメンネ……',204,295,204,'pregnancy','worried');
  add(['evil'],'ハァッ！？ ポンポン、イヂャイ！',181,100,69,null,'worried',{single:['56a']});
  add(['normal'],'ニンゲンサン！ ベビチャン、ミテ！',115,85,102,null,'smile');
  add(['normal'],'ベビチャン……ダッコ、シタカッタ……',115,265,203,null,'worried');
  add(['normal'],'ニンゲンサン！ カエシテ！ オネシマ！',95,200,86,null,'cry');
  add(['normal'],'セッ！ セーーッ！ ベビチャン、カエシテ！',115,95,95,null,'cry',{single:['87a']});
  add(['normal'],'ベビチャン……ゴメナサ……ゴメナサ……',115,275,90,null,'cry',{single:['204a']});
  add(['normal'],'マンマ、イナイ……ベビチャン、サミシ……！',218,95,201,null,'worried',{fallback:true});
  add(['evil'],'オマ……ネンネ……？ オキテ……？',153,285,97,null,'worried');
  add(['normal'],'ベビチャン、ネンネ、シテル……？',115,100,153,null,'despair',{fallback:true});
  add(['red'],'ミャンミャ！ チャリュ、コワイ……！',79,215,92,null,'scared');
  add(['red'],'ミャンミャ、アイタイ……グスッ……',78,290,183,'windowView','content',{babyText:'ミャンミャ、アイタイ……グスッ……'});
  add(['white'],'チャリュ、エリーチョ！ ヒドイ！',104,195,195,null,['angry','worried']);
  add(['white'],'チャリュ、エリーチョ！ ナンヂェ！？',104,195,68,null,['worried','cry'],{single:['47b','49b']});
  add(['white'],'チャリュ、エリーチョ……ヤミェッ！',104,235,52,null,['angry','worried']);
  add(['white'],'ヤミェッ！ チャリュ、エリーチョ！',52,220,104,'poke',['angry','worried']);
  add(['white'],'エヒッ！ エリーチョ、キチャ！',164,175,104,null,['smile','smug']);

  // 151–163  Toys and belongings
  add(all,'ミテ！ チャル、コロコロ！',102,210,147,'ballPlay','smile');
  add(all,'ポシェ、ミテ！ チャルノ！',146,85,102,'pochette','smile');
  add(adult,'クマチャ、カワイイ！ ミテ！',113,225,102,'toyPride',['smile','smug']);
  add(adult,'クマチャ、イタ！ ヨカッタ！',113,220,213,'gift','smile');
  add(adult,'チャルノ、ポシェ！ ヨカッタ！',146,195,213,'pochette','smile');
  add(modest,'ヨカッタ……ポシェ、モドッタ……！',213,245,146,'pochette','smile');
  add(['evil','red','white'],'チャルノ、ポシェ！ カエセ！',146,195,159,'takePochette',['angry','worried','scared']);
  add(['evil'],'クソニンゲン！ サス、トンナ！',137,90,192,'takeSasumata',['angry','worried']);
  add(['normal'],'サス、カエシテ……オネシマ……',137,100,95,'takeSasumata',['angry','worried']);
  add(['evil'],'フッ！ チャル、トーバツ！',57,190,105,'sasumata','smile');
  add(['normal'],'わァ！ マント、アリガト……！',60,215,106,'cape','smile');
  add(['normal'],'アレ……ハコ、ドコ……？',156,260,157,'takeBox','surprise');
  add(modest,'チャルノ、アンヨ、ナイナッタ……',174,95,143,null,'cry');

  // 164–182  Food, care and protests
  add(adult,'ニンゲンサン……タパスタ、オネシマ……',109,100,86,'waterRequest','plead',{single:['72a']});
  add(['normal'],'タパスタ、ウマウマ！ アリガト！',109,90,70,'feed','smile',{single:['106a']});
  add(['evil'],'ウマウマ！ ハヨ、ヨコス！',70,220,100,'tease','smile');
  add(['evil'],'エリートニ、アマアマ！ トーゼン！',138,185,214,'snack','smile');
  add(['evil'],'エリートノ、クマチャ！ トーゼン！',113,185,214,'gift','smile');
  add(['normal'],'アリガト！ コレ、ウマウマ！',106,200,70,'snack','smile');
  add(['evil'],'チャル、モット、プリチー！',206,90,142,'groom','content');
  add(['evil'],'フッ！ コレ、トーゼン！',57,190,214,null,'smile');
  add(['normal'],'アレ……？ オソト、ポカポカ……',156,240,173,null);
  add(adult,'ノラ……コワイ……グスッ……',92,250,183,null,['cry','scared']);
  add(adult,'エッ！ ナンデ、オコル！',61,175,68,'scold',['angry','worried']);
  add(modest,'イヤッ！ コッチ、コナイデ！',50,215,202,'shoo','scared',{babyText:'イヤッ！ コッチ、コナイデ！'});
  add(modest,'セッ、チャル、コワイ……',89,115,92,null,'scared');
  add(['red'],'イヤッ！ チャリュ、コワイ！',50,205,92,null,'scared');
  add(['normal'],'コワイ……ヤサシク、オネシマ……',92,270,86,'washBody',['alert','scared']);
  add(['normal'],'セッ……コッチ、コナイデ……',89,270,202,null,'scared');
  add(modest,'ナニスン……？ チャル、イヤ……',76,245,50,'guard','scared');
  add(['evil'],'オマ、ワルイ！ ヤメッ！',54,210,52,'slap',['angry','worried']);
  add(['evil'],'ムォクサッ！？ コレ、ヤンパァ！？',65,220,88,'eventTrick');

  // 183–186  Favorite items
  add(['white'],'エヒッ！ クミャチャ、プリチーナ、チャリュノ、チャカリャモノ！',164,185,113,null,['smile','smug']);
  add(['white'],'ケヘッ！ クミャチャ、プリチーナ、チャリュノ、チャカリャモノ！',133,185,113,null,['smile','smug']);
  add(['white'],'エヒッ！ ポシェ、プリチーナ、チャリュノ、チャカリャモノ！',164,185,146,null,['smile','smug']);
  add(['white'],'ケヘッ！ ポシェ、プリチーナ、チャリュノ、チャカリャモノ！',133,185,146,null,['smile','smug']);

  // 187–192  Reward cries keep their original reaction priority
  add(['red'],'ピャーイ！ ウミャウミャ！',33,185,70,'tease',['smile','smug'],{reward:true,fallback:true});
  add(['red'],'ピャーイ！ チャパシュチャ！',33,180,109,'feed',['smile','smug'],{reward:true});
  add(['red'],'ピャーイ！ アミャアミャ！',33,185,138,'snack',['smile','smug'],{reward:true});
  add(['red'],'ピャーイ！ クミャチャ！',33,185,113,'gift',['smile','smug'],{reward:true});
  add(['red'],'ピャーイ！ ポシェ！',33,185,146,'pochette',['smile','smug'],{reward:true});
  add(['white'],'エヒヒッ！ ポシェ、チャリュノ！',34,180,146,'pochette',['smile','smug'],{reward:true});
  // Tearful replies 01–03. Toy talk has its own baby spelling, including クマチャ.
  const toySob=(babyText,first,gap,second)=>
    add(['red'],babyText,first,gap,second,'toyTalk','cry',{babyText,fallback:true});
  toySob('クマチャ……ミャンミャ、ドコ……？',78,275,183);
  toySob('クマチャ、ミャンミャ、アイチャイ……',183,260,78);
  toySob('クマチャ、チャリュ、チャミチ……',201,285,183);
  // 04–07 and 09–10 are single soft readings in voice-context.js.
  add(['normal'],'マンマ、ゴメナサ……ミンナ、ゴメナサ……',90,290,183,null,'cry',{fallback:true});
  // 11–20. Keep the previous single voice when the pair cannot play.
  add(modest,'チャル、ヒトリ……サミシイ……',201,270,183,null,'cry');
  add(modest,'クマチャ、イナイ……チャル、サミシ……',201,305,183,'favoriteSearch','cry');
  add(['evil'],'ベビ……マンマ、サミシ……',183,265,201,null,'worried');
  add(['normal'],'マンマ、オテテ、ナイカラ……ゴメンネ……',183,270,204,null,'worried');
  add(['normal'],'ベビチャン……マンマ、ゴメナサ……！',204,295,183,null,'cry');
  add(['evil'],'チャル、オセワ、ガンバッタノニ……！',49,280,183,null,'cry');
  add(modest,'チャル、イイコニ、シタノニ……',49,300,183,'eventTrick','cry');
  add(['evil'],'チャル、カワイイ……ノニ……！',47,290,183,null,'cry');
  add(['white'],'チャリュ、エリーチョ……ナノニ……',47,290,183,null,'cry');
  add(['normal'],'チャル、ナンモ、シテナ……ノニ……',47,315,183,null,'scared');
  return index;
}

const voicePairs=defineVoicePairs();
const doubleSpeedPairSeconds=1.1;

function matchesVoiceCondition(condition,value){
  return !condition||(Array.isArray(condition)?condition.includes(value):condition===value);
}

function matchingVoicePair(event){
  if(event.childId!=null||event.final||event.quiet||event.despair||event.face==='sleep')return;
  const rule=voicePairs[event.kind]?.get(event.text);
  if(!rule||!matchesVoiceCondition(rule.action,event.source??event.activity)||
    !matchesVoiceCondition(rule.face,event.face))return;
  // Removing the blanket is followed by a separate sob just 1.3 seconds later.
  if(event.source==='blanket'&&event.text==='ミャンミャ……ドコ……')return;
  // A collapse and a stillbirth can show the despair face without actual despair.
  if(rule.collapse&&!event.temperatureCollapse)return;
  return rule;
}

// A previously silent, approved line uses its first word at high speed or
// while the second recording loads. Do not change an existing single reading.
function voicePairFallback(rule){
  if(!rule.fallback)return;
  const id=rule.parts[0].id;
  return rule.reward?{id,priority:voicePriority.reaction}:
    {id,priority:voicePriority.generic,volume:genericVoiceVolume};
}

function voicePairParts(rule,clip,speed,buffer){
  const {parts,reward,single}=rule;
  const [first,gap,second]=parts;
  // Only an approved cheer can extend a dedicated reaction. Never join an impact or bite.
  if(reward){
    if(clip.priority!==voicePriority.reaction||clip.id!==first.id)return;
  }else if(clip.priority>voicePriority.generic||
    (clip.id!==first.id&&clip.id!==second.id&&!single?.includes(clip.id)))return;
  const a=buffer(first.id),b=buffer(second.id);
  if(!a||!b||speed===2&&a.duration+gap/1000+b.duration>doubleSpeedPairSeconds)return;
  return parts;
}

// Selection without a mixer (greetings and previews) uses the single reading.
// Match once, including when the rule itself supplies that reading.
export function resolveVoicePair(event,base,speed,buffer){
  const canJoin=buffer&&speed!==4;
  if(base?.parts||base&&!canJoin)return base;
  const rule=matchingVoicePair(event);
  if(!rule)return base;
  const clip=base??voicePairFallback(rule);
  if(!clip||!canJoin)return clip;
  const parts=voicePairParts(rule,clip,speed,buffer);
  return parts?{...clip,id:parts[0].id,parts}:clip;
}
