// Numbers follow the approved dialogue list. Only the active subject speaks.
export const christmasLines={
  gift:{
    modest:[{no:3,text:'わァ……！ チャル、サンタサン！'},{no:4,text:'ニンゲンサン……アリガトッ！'}],
    brazen:[{no:5,text:'フフン！ ヤッパ、チャル、ニアウ！'},{no:6,text:'チャル、エリートサンタ！'}],
    buna:[{no:25,text:'ブニャッ！ ブニャ〜♪'}],
  },
  tree:{
    modest:[{no:7,text:'わァ……！ オホシサマ、ピカッ！'},{no:8,text:'モウチョット……トドク……？'}],
    brazen:[{no:9,text:'テッペン、キラキラ、チャルノッ！'},{no:10,text:'ニンゲン！ アレ、トッテコイ！'}],
    buna:[{no:26,text:'ブニャァ……！'}],
  },
  stocking:{
    modest:[{no:11,text:'アレ……？ カラッポ……？'},{no:12,text:'ネンネ、シタラ……ハイル？'}],
    brazen:[{no:13,text:'ナンッ！？ カラッポ！？'},{no:14,text:'サンタ！ チャルニ、アマアマ、クレル、ギム！'}],
    buna:[{no:27,text:'ブ……？ ブブッ？'}],
  },
  bells:{
    modest:[{no:15,text:'リン、リン♪ モッカイッ♪'},{no:16,text:'エヘヘ……チャル、ウゴクト、リンッ♪'}],
    brazen:[{no:17,text:'リンリン♪ チャル、エリートッ♪'},{no:18,text:'キケッ！ チャルノ、リンリン！ イイオト！'}],
    buna:[{no:28,text:'ブッブッ♪ ブニャニャ〜♪'}],
  },
  sleigh:{
    modest:[{no:19,text:'アッ……！ サンタサン！'}],
    brazen:[{no:20,text:'オイ！ サンタ！ ココッ！'}],
    buna:[{no:29,text:'ブッ！ ブニャッ！'}],
  },
  farewell:{
    modest:[{no:21,text:'バイバイ……！ マタ、キテネ！'},{no:22,text:'エヘヘ……ホントニ、イタ……！'}],
    brazen:[{no:23,text:'ハァ！？ チャル、ムシシタ！'},{no:24,text:'オイッ！ モドッテコイッ！'}],
    buna:[{no:30,text:'ブニャ〜〜ッ！'}],
  },
  rewear:{
    modest:[{no:31,text:'エヘヘ……マタ、サンタサン♪'},{no:32,text:'ニンゲンサン、チャル、ニアウ……？'}],
    brazen:[{no:33,text:'フッ！ マタ、キセタク、ナッタ、ネ？'},{no:34,text:'モッカイ、カワイイ、イウ、ギム！'}],
    buna:[{no:35,text:'ブニャッ♪ ブニャニャッ♪'}],
  },
  undress:{
    modest:[{no:36,text:'アッ……モウ、オシマイ……？'},{no:37,text:'マタ、キセテ、クレル……？'}],
    brazen:[{no:38,text:'ハァ！？ ソレ、チャルノッ！ カエセッ！'},{no:39,text:'チャル、サンタ、ナル、ケンリ！'}],
    buna:[{no:40,text:'ブッ！？ ブニャァ……'}],
  },
  parcel:{
    modest:[{no:41,text:'わァ！ サンタサン、キタッ！'}],
    brazen:[{no:42,text:'トーゼン！ チャル、イイコ！'}],
    buna:[{no:43,text:'ブニャッ！？ ブニャ〜♪'}],
  },
  badSmell:{
    modest:[{no:44,text:'ムォクサッ！？ エ……コレ……？'}],
    brazen:[{no:45,text:'ムォクサッ！？ コレ、ヤンパァ！？'}],
    buna:[{no:46,text:'ブッ！？ ブエェッ！'}],
  },
  badGift:{
    modest:[{no:47,text:'チャル……ワルイコ……？'}],
    brazen:[{no:48,text:'サンタ！ ゼッタイ、ユルサナッ！'}],
    buna:[{no:49,text:'ブ……ブニャァァ……'}],
  },
  waryParcel:{
    modest:[{no:50,text:'コレ、ホントノ……？'}],
    brazen:[{no:51,text:'フンッ！ コンドコソ、イーモノ、ヨコス！'}],
    buna:[{no:52,text:'ブ……？ ブニャ……？'}],
  },
  badAgain:{
    modest:[{no:53,text:'チャル、イイコニ、シタノニ……'}],
    brazen:[{no:54,text:'サンタ、アヤマル、ギム！'}],
    buna:[{no:55,text:'ブニャァ！ ブニャァァッ！'}],
  },
  peekInside:{
    modest:[{no:56,text:'ナンモ、ナイ……？'}],
    brazen:[{no:57,text:'ハァ！？ イーモノ、ドコッ！？'}],
    buna:[{no:58,text:'ブ……？ ブニャッ？'}],
  },
  springHit:{
    modest:[{no:59,text:'アギョラアァァーーッ！？'}],
    brazen:[{no:60,text:'アギョラアァァーーッ！？'}],
    buna:[{no:61,text:'ブニャアァァーーッ！'}],
  },
  springLand:{
    modest:[{no:62,text:'グスッ……イヂャイ……'}],
    brazen:[{no:63,text:'ナンナン、コレ……！？'}],
    buna:[{no:64,text:'ブェ……ブニャァァ……'}],
  },
};

export function christmasLine(scene,buna,brazen,random=Math.random){
  const options=christmasLines[scene][buna?'buna':brazen?'brazen':'modest'];
  return options[options.length===1?0:Math.floor(random()*options.length)].text;
}
