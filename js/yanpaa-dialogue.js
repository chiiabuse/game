const modest={
  refuse:['イヤッ！ ヤンパァ、イヤッ！','ニンゲンサン、タパスタ、オネシマ……！'],
  yield:['……ヒトクチ、ダケ……？','チャル、イイコ……タベル……'],
  chew:['むちゃ……クサウマ……','んちゃ……ウゥッ……'],
  finish:['ゼンブ、タベタ……ホメテ……？','オクチ……マダ、クサクサ……']
};
const brazen={
  refuse:['ハァ！？ コレ、チーギャク！ ウマウマ、ヨコス、ギム！','キッ！ クソニンゲン！ オマ、タベロッ！'],
  yield:['……ツギ、ゼッタイ、ウマウマ！ ヤクソク！','オマ、キチヤンパァ……！'],
  chew:['ン゛ッ……クサッ……！','ヴェポッ！ オ゛ェェッ！'],
  finish:['ミズッ！ ハヨ、ヨコス、ギム！','チャル、ツヨツヨ……！ マケナッ……！']
};
const buna={smell:'ブニャッ！？',refuse:'ブッ！ ブブッ！',chew:'ブニャ……ブニャ……',finish:'ブ……ニャァ……'};
export function yanpaaLine(r,phase,random=Math.random){
  if(r.buna)return buna[phase];
  if(phase==='smell')return r.rest?'ムォクサッ……モウ、イイ……':'ムォクサッ！';
  if(phase==='yield'&&r.weak)return '……デモ、ポンポン、ペコペコ……';
  if(phase==='chew'&&r.desperate)return '……クサウマ……';
  const choices=(r.brazen?brazen:modest)[phase];
  return choices?.[Math.floor(random()*choices.length)];
}
