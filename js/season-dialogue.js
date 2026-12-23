import { spokenText } from './speech-text.js';
import { temperamentKeyFor } from './temperament.js';
import { hasUsableArm } from './limb-loss.js';
import { seasonIds } from './season.js';

// The numbers match the reviewed script. 47–52 and 69–72 are already in baby speech.
export const seasonLines={
  1:'アレ……？ オソト、ポカポカ……',
  2:'フワァ…… チャル、ココ、スキ！',
  3:'オハナ……チャルノ、トコ、キタ……',
  4:'オハナ！ コッチ、コイッ！',
  5:'ア……オハナ、ミエナク、ナル……！',
  6:'マダ、アソブ！ クラク、スンナ！',
  7:'オハナ……バイバイ……',
  8:'オイ！ チャル、マダ、アソブッ！',
  9:'ハッパ……マッカ。キレイ……！',
  10:'チャル、タパスタ、サガス！',
  11:'アッ！ ドングリ、ミツケタ！',
  12:'アッ！ ドングリ！ サスガ、チャル。エリート！',
  13:'フフッ…… ウマウマ……',
  14:'ドングリ、タリナッ！ ドコッ！？',
  15:'チャル、ヒトリデ、ミツケタ……エヘヘ……',
  16:'ハァ？ チャル、マダ、ドングリ、サガス！',
  17:'アツッ……！ ココ、アチチッ！',
  18:'アッツ！ オマ、チャル、ヤク！？',
  19:'ヨル、ナノニ……ムシムシ……',
  20:'ハァ？ ヨルモ、アッツイ！',
  21:'ニンゲンサン……ミズ、チョット……オネシマ……',
  22:'クソニンゲン！ ツメタイ、ミズ！ ハヨ、ヨコス、ギム！',
  23:'フゥ……アツサ、チョット、マシ……',
  24:'マダ、アツイッ！ ナカ、イレロ！',
  25:'ア……マタ、アツク、ナル……？',
  26:'アヂュイ！ フザケンナ！ ハヨ、ナカ、イレロ！',
  27:'ハッ……ハッ……ミズ……ノミタ……',
  28:'ハァ……ハァ……オイ……キイテル……？',
  29:'アレ……？ カラダ……ウゴカナ……',
  30:'ナカ……イレ……ハヤ……',
  31:'ミ……ズ……',
  32:'ア……ァ……',
  33:'ナカ……スズシ……',
  34:'フゥーッ！ チャル、ノドカワイタ！',
  35:'ハァ……ミズ……ノンデ、イイ……？',
  36:'ハァ……ハァ……ハヨ、ミズ、モッテコイ……！',
  37:'ハァ……オヘヤ……モドレタ……',
  38:'ハァ……ハァ……ハァ……',
  39:'ユキ……！ オヘヤ、イレテ！ オネシマ……',
  40:'ツメタッ！ ユキ、ヤメッ！',
  41:'アノ、オハナ……マタ、ミタイ……',
  42:'マタ、チャル、オハナ、ツカマエルッ！',
  43:'アノトキ……ミズ、ホシカッタ……',
  44:'アッツイ、トコ……モウ、ダスナッ……！',
  45:'ドングリ、ウマウマ……フフッ！',
  46:'ドングリ、マタ、タベタッ！ ニンゲン、ハヨ、ヨウイスル、ギム！',
  47:'ヒリャヒリャ、キリェイ……',
  48:'ミャンミャ……アチュイ……',
  49:'アチュイッ！ ナカ、イリェリョッ！',
  50:'チャリュ、エリーチョ！ アチュイ、ヤッ！',
  51:'ムフッ……モイッコ、アリュ……？',
  52:'ケヘッ！ エリーチョ、ミッケチャ！',
  53:'オハナ、イッパイ……ヒラヒラ……',
  54:'ニンゲン！ ヒラヒラ、ヒトツ、トッテコイ！',
  55:'アノ、クモ……クマチャ、ミタイ……',
  56:'クモ、デッカ！ アレ、アマアマ！？',
  57:'ハッパ……ナイナッタ……',
  58:'アッ！ マタ、オチタ！',
  59:'ソト……マッシロ……',
  60:'フフン！ チャル、ヌークヌク！',
  61:'ハァ……ハァ……アタマ、クラクラ、スル……',
  62:'ニンゲンサン……オミズ、スコシ、オネシマ……',
  63:'チャル……イイコ、スル……！ ナカ、イレテ……！',
  64:'オヘヤ、スズシソ……',
  65:'ハァ……ハァ……オマ、ココ、キテミロッ……！',
  66:'ミズ……！ アマアマ、イラナ……ミズッ！',
  67:'ハヨ……ナカ、イレロッ……！ チャル、シヌゾッ！？',
  68:'オマ、ダケ、スズシ……！ ズルイッ……！',
  69:'アチ、アチ……！ ミャンミャ……チャシュ……チャシュ……！',
  70:'ビャァァァーーッ！ ミズッ！ ハヨ、ノミャシェリョッ！',
  71:'チャリュ、エリーチョ……！ ナンヂェ、ショチョ……！？',
  72:'ハァハァ……エリーチョ、アチュアチュ……！ アリエニャッ……！',
};
export function seasonLine(id,kind,individual){
  if((id>=47&&id<=52)||(id>=69&&id<=72))return seasonLines[id];
  // Only the original adult lines are numbered in modest/brazen pairs.
  const n=id<=60&&temperamentKeyFor(kind,individual)==='brazen'?id+1:id;
  return spokenText(seasonLines[n],kind);
}

export function readOutsideMemory(data){
  if(!seasonIds.includes(data?.season))return null;
  return {season:data.season,petal:data.season==='spring'&&data.petal===true,
    ate:data.season==='autumn'&&data.ate===true,frightened:data.frightened===true};
}

// Called only after the usual distress, hunger and family priorities.
export function weatherLines({kind,individual,season,night,damage,memory,entering,lightingChanged},fallback){
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const line=id=>({text:seasonLine(id,kind,individual)});
  const mix=(...ids)=>[...ids.map(line),...fallback];
  if(season==='summer'){
    if(lightingChanged)return [line(night?23:25)];
    if(damage>=50){
      if(kind==='buna'||damage>=80)return [line(27)];
      const ids=brazen?[65,66,67,68]:[61,62,63,64];
      if(kind==='red')ids.push(brazen?70:69);
      if(kind==='white')ids.push(71,72);
      return [line(27),...ids.map(line)];
    }
    if(entering)return [line(night?19:17)];
    if(kind==='red'||kind==='white')return mix(kind==='white'?50:brazen?49:48,21);
    return mix(21);
  }
  if(season==='winter')return night?mix(39):fallback;
  // Carry the intent through voice selection, including baby wording and Buna calls.
  const requests=fallback.map(raw=>({raw,outdoorGesture:'call'}));
  if(season==='spring'){
    if(lightingChanged&&night&&(!brazen||memory?.petal))return [{...line(5),outdoorGesture:'dusk'}];
    if(!night&&(lightingChanged||entering))return [{...line(1),outdoorGesture:'spring'}];
    return [{...line(3),outdoorGesture:'spring'},...requests];
  }
  const autumn={...line(9),outdoorGesture:'autumn'};
  return entering||lightingChanged?[autumn]:memory?.ate?requests:[autumn,...requests];
}

export function mildReturnLines(kind,individual,memory){
  if(!memory||memory.frightened)return null;
  if(memory.petal)return [seasonLine(7,kind,individual),...(kind==='red'?[seasonLines[47]]:[])];
  if(memory.ate)return [seasonLine(15,kind,individual)];
  return null;
}

// Remember the last outing independently of the view through the window today.
export function windowReaction({season,memory,experienced,kind,individual,missing},random=Math.random){
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const generic=brazen?'モウ、ソト、ダスナ！':'オソト、チョット、コワ……';
  if(experienced&&!memory)return {hesitant:true,line:spokenText(generic,kind)};
  if(memory&&random()<.5){
    if(memory.season==='winter')return {hesitant:true}; // original cold pool
    if(memory.season==='summer')return {hesitant:true,line:seasonLine(43,kind,individual)};
    if(memory.frightened)return {hesitant:true,line:spokenText(generic,kind)};
    if(memory.ate)return {hesitant:false,line:seasonLine(45,kind,individual)};
    if(memory.petal&&(!brazen||hasUsableArm(kind,missing)))
      return {hesitant:false,line:seasonLine(41,kind,individual)};
  }
  return windowScenery(season,kind,individual);
}

// Refresh the scenery without rolling again for a past experience.
export function windowScenery(season,kind,individual){
  const current=seasonLine(53+2*seasonIds.indexOf(season),kind,individual);
  return {hesitant:false,line:current,scenery:season};
}
