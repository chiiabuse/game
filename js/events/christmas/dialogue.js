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
};

export function christmasLine(scene,buna,brazen,random=Math.random){
  const options=christmasLines[scene][buna?'buna':brazen?'brazen':'modest'];
  return options[options.length===1?0:Math.floor(random()*options.length)].text;
}
