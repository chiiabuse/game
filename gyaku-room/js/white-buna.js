// Review IDs 01–48. Only a brazen mouse uses these lines.
export const whiteBunaLines={
  1:'アッ！ マキマキオケケサン！',
  2:'フフン！ ヤッパ、エリートベビ！',
  3:'……ンン？',
  4:'アレ……？ オテテ……？',
  5:'エワ゛ッ！？ ブナァァァ！？',
  6:'ハァァ！？ エリートナノニ、ブナ！？',
  7:'ブナ……デモ、マキマキ……',
  8:'エリート……ブナ……エリート……？',
  9:'エ、エリートハ、エリート……！',
  10:'マキマキ、アル！ ダカラ、セーフ！',
  11:'マキマキ！ ……エッ？ ブナ？ シンデル？',
  12:'エリートベビ！ ……ブナ……？ ウゴカナッ……？',
  13:'ブナ、シンダ……デモ……エリート……',
  14:'グスッ……チャル、カナシイ……？',
  15:'クソニンゲン！ オマ、チャルノ、エリート、カエセッ！',
  16:'ヤッパ、イヤァァッ！ マキマキ、アルノニィィッ！',
  17:'オマ、ブナ、デモ、エリート！',
  18:'マキマキ、エリートノ、アカシ！',
  19:'ブナ……ケド……プリチー……？',
  20:'ア〜ン♡ オカオ、ダケ、チャルニ、ニテル！',
  21:'オキタラ……オテテ、アンヨ、ハエル……',
  22:'ネンネ、シテ……エリートベビ、ナル……',
  23:'オマ、ホントニ、ブナ……？',
  24:'オテテ、イマ、ナイ、ダケ……ネッ？',
  25:'ミテ！ マキマキ！ ソコダケ、ミル！',
  26:'ニンゲン！ ブナ、チガッ！ エリート！',
  27:'イッパイ、ノム！ オテテ、アンヨ、ハエル！',
  28:'エリートノ、ミルク！ ブナ、ナオル！',
  29:'……マダ、ハエナイ、ネ……',
  30:'タークタク、ノンダ！ アシタ、タノシミ！',
  31:'ブナ……デモ、アカベビ、ヨリ、エリート！',
  32:'オマ、マキマキ、ナイ！ コッチ、アル！',
  33:'アッ！ コッチ、オテテ、アンヨ、アル！',
  34:'ア〜ン♡ ホントノ、エリートベビ！',
  35:'フンッ！ ヤッパ、ブナ、イラナッ！',
  36:'オマ、マキマキ、アルダケ！',
  37:'ウッサ！ ニセモノ、エリート！',
  38:'オマ、ブナ！ チャルノ、ベビ、チガッ！',
  39:'アレ……？ ブ、ブ、イワナイ……？',
  40:'オマ……ネンネ……？ オキテ……？',
  41:'マダ……オテテ、ハエテ、ナイノニ……！',
  42:'ヤッ！ チャルノ、マキマキベビ！',
  43:'ブナデモ、イイ！ オキテェェェッ！',
  44:'グスッ……チャルノ……エリートベビ……',
  45:'ブナ……？ デモ……チャル、エリートノ、マンマ……',
  46:'ブナ……シンダ……チャルモ……？',
  47:'……エリートベビ、イル！ コイツ、イラナッ！',
  48:'ヤッパ、オテテ、アンヨ、アルホウ、イイ！'
};
function pairId(first,random){
  return first+Number(random()>=.5);
}
export function whiteBunaPair(first,random=Math.random){
  return whiteBunaLines[pairId(first,random)];
}

// Seconds from registration. Leave the first cry visible before the mother's
// first line. The final line accompanies the normal three-second release.
const welcomeSteps={
  accept:[[1.5,1,'smile'],[4,3,'neutral'],[5.5,5,'surprise'],[8,7,'worried'],[10.5,9,'smile']],
  replace:[[1.5,33,'smile'],[4.5,35,'smug']]
};
welcomeSteps.prefer=[...welcomeSteps.accept,[13.5,31,'smug']];
welcomeSteps.reject=[...welcomeSteps.accept.slice(0,-1),[10.5,47,'smug']];
export function planWelcome(event,random=Math.random){
  if(!event.brazen||event.child.dead||event.farewell)return;
  const key=event.mixedBirth?(event.abandoned?'reject':event.changed?'prefer':'accept'):
    event.changedKinds?.includes('whiteBuna')?'replace':null;
  if(key)event.welcome={key,ids:welcomeSteps[key].map(([,first])=>pairId(first,random))};
}
export function validWelcome(plan){
  return Object.hasOwn(welcomeSteps,plan?.key)&&Array.isArray(plan.ids)&&plan.ids.length===welcomeSteps[plan.key].length&&
    welcomeSteps[plan.key].every(([,first],i)=>plan.ids[i]===first||plan.ids[i]===first+1);
}
export function welcomeDelay(event){
  return event.welcome?welcomeSteps[event.welcome.key].at(-1)[0]:0;
}
export function welcomeStage({welcome},sinceBirth,restoring=false){
  const steps=welcomeSteps[welcome.key];
  // During normal playback only a new cue needs a speech object. On resume
  // recover the current cue with its remaining time, even if it was shown.
  const index=steps.findLastIndex(([at])=>sinceBirth>=at);
  if(index<0||(!restoring&&index===welcome.index))return;
  const [at,,face]=steps[index];
  const until=steps[index+1]?.[0]??at+3;
  if(sinceBirth>=until)return;
  return {index,face,utterance:whiteBunaLines[welcome.ids[index]],duration:until-sinceBirth};
}
