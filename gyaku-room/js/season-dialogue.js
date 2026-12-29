import { spokenText } from './speech-text.js';
import { temperamentKeyFor } from './temperament.js';
import { hasUsableArm } from './limb-loss.js';
import { hateRules } from './emotion-config.js';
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

// Review IDs belong to the spring/autumn script, independently of seasonLines.
export const mildLines={
  1:{text:'わァ……！ オハナ、イッパイ！',tone:'happy',log:'桜の花を見上げて、にっこりしている。'},
  2:{text:'オハナサン、マッテ、マッテ！',tone:'happy',log:'舞い落ちる花びらに手を伸ばしている。'},
  3:{text:'ムオッ！ ココ、チャルノ、ニワ！？',tone:'surprise',log:'辺りを見回し、胸を張っている。'},
  4:{text:'オハナ、ゼンブ、チャルノ！',tone:'happy',log:'桜の下で、両腕を大きく広げている。'},
  5:{text:'ハッパサン、キレイ……',tone:'happy',log:'首をかしげ、赤く染まった葉を眺めている。'},
  6:{text:'ハッパサン、シタ……ナンカ、アル……？',tone:'neutral',log:'身をかがめ、落ち葉の下をのぞき込んでいる。'},
  7:{text:'ハッパ、ジャマッ！ ドケッ！',tone:'angry',log:'むっとした顔で、落ち葉を手で払っている。'},
  8:{text:'ニンゲン！ ドングリ、サガス、ギム！',tone:'neutral',log:'こちらへ手を伸ばし、ドングリを探すよう求めている。'},
  9:{text:'ドングリ、モイッコ、アル……？',tone:'happy',log:'木の実を食べ終え、また地面を探している。'},
  10:{text:'フンッ！ チャル、カリノ、テンサイ！',tone:'happy',log:'胸を張り、片腕を高く上げている。'},
  11:{text:'フゥ……チョット、ツカレタ……',tone:'neutral',log:'目を細め、その場に座り込んだ。'},
  12:{text:'チャル、チョット、アキタ！',tone:'neutral',log:'座ったまま、体を左右に揺らしている。'},
  13:{text:'ニンゲンサン……オムカエ、マダ……？',tone:'afraid',log:'身を乗り出し、こちらを見上げている。'},
  14:{text:'チャル、ヒトリ……サミシイ……',tone:'sad',log:'涙目で座り込み、胸元に手を寄せている。'},
  15:{text:'チャル、アソビ、オワッタ！ ハヨッ！',tone:'angry',log:'足を踏み鳴らし、こちらを急かしている。'},
  16:{text:'ズット、ソト、イヤッ！ ハヨ、モドス、ギム！',tone:'angry',log:'両腕を上げて跳ねながら、部屋へ戻せと訴えている。'},
};

export function mildVisitStage(age,quiet=false){
  if(age<30)return 'curious';
  if(age<60||quiet)return 'playing';
  if(age<120)return 'bored';
  return age<180?'lonely':'waiting';
}

export function outdoorDistress(emotions){
  return emotions.fear>=70||emotions.hate>=hateRules.strongThreshold;
}

// Roll for the topic first. Excluding recent lines must not change the odds.
const requestChance={curious:0,playing:0,bored:.3,lonely:.6,waiting:1};
function mildWeatherLines({kind,individual,season,night,memory,entering,lightingChanged,visitStage,distressed},fallback,random){
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const requests=fallback.map(raw=>({raw,outdoorGesture:'call'}));
  if(distressed)return requests;
  const original=(id,outdoorGesture)=>({text:seasonLine(id,kind,individual),outdoorGesture});
  const cue=n=>({text:spokenText(mildLines[n].text,kind),outdoorGesture:n});
  const spring=season==='spring';
  if(spring&&lightingChanged&&night&&(!brazen||memory?.petal))return [original(5,'dusk')];
  if(!night&&(lightingChanged||entering))return [spring?original(1,'spring'):original(9,'autumn')];
  const chance=requestChance[visitStage];
  if(chance===1||chance>0&&random()<chance){
    if(visitStage==='lonely')return brazen?[cue(15),cue(16),...requests]:[cue(13),...requests];
    return requests;
  }
  if(visitStage==='lonely')return brazen?[cue(12)]:[cue(14)];
  if(visitStage==='bored')return [cue(brazen?12:11)];
  if(spring){
    const flowers=brazen?[cue(3),cue(4)]:[cue(1)];
    if(!night&&memory?.petal)flowers.push(original(3,'spring'));
    if(!night&&visitStage==='playing')flowers.push(original(1,'spring'));
    return flowers;
  }
  // Looking under leaves is independent of actually finding and eating a nut.
  if(night)return brazen?[cue(7),cue(8)]:[cue(6)];
  const leaves=brazen?[cue(7),cue(8)]:[cue(6),cue(5)];
  if(!memory?.ate&&visitStage==='playing')leaves.push(original(9,'autumn'));
  return leaves;
}

// Called only after the usual distress, hunger and family priorities.
export function weatherLines(context,fallback,random=Math.random){
  const {kind,individual,season,night,damage,entering,lightingChanged}=context;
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
  return mildWeatherLines(context,fallback,random);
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
