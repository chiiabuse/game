// Chewing sounds are the intentional hiragana exception, including for babies.
export function normalizeChewing(text){
  return text.replace(/(?:ハンチャ|ウンチャ|ンチャ)(?:ッチャ)*|ムチャ(?=$|[\s、。！？!?…♪・]|ムチャ|ウンチャ|ンチャ)/g,sound=>sound.replace(/[ァ-ヶ]/g,kana=>String.fromCharCode(kana.charCodeAt(0)-0x60)));
}
const babySyllables={サ:'シャ',ス:'シュ',セ:'シェ',ソ:'ショ',タ:'チャ',ツ:'チュ',テ:'チェ',ト:'チョ',ラ:'リャ',ル:'リュ',レ:'リェ',ロ:'リョ',ダ:'ヂャ',ヅ:'ヂュ',デ:'ヂェ',マ:'ミャ',ム:'ミュ',メ:'ミェ'};
const babySyllablePattern=new RegExp(['(?<![ァ-ヶー])メェ',...Object.values(babySyllables),...Object.keys(babySyllables)].join('|'),'g');
export const satisfiedSongLyric='ヤヤ〜ンパパ♪ ル〜ララ〜♪ フフフンフ〜♪';
export function babyVoice(line){
  // Match already softened syllables as units: applying this twice must be safe.
  return normalizeChewing(line).replaceAll('ヤヤ〜ンパパ','ヤヤ〜ンピャピャ').replaceAll('ヤンパァ','ヤンピャァ').replace(babySyllablePattern,unit=>babySyllables[unit]||unit);
}
export function spokenText(text,kind){
  // Keep the authored red-baby washing line intact without changing ダ in other lines.
  if(kind==='red'&&text==='アワアワ、ダケ、ネ……？')return text;
  const baby=kind==='red'||kind==='white';
  const voiced=baby?babyVoice(text):normalizeChewing(text);
  // Family words such as ピャッピャ are whole words, not isolated cries.
  return voiced.replace(/(?<![ァ-ヶー])(?:ピャ|ビャ)[ァッー〜]*(?=$|[\s、。！？!?…♪・])/g,sound=>{
    if(baby)return sound;
    return sound.startsWith('ビャ')?'アギョ'+sound.slice(2):'エワ゛ッ';
  }).replace(/(?<![ァ-ヶー])((?:ピャ|ビャ)[ァッー〜]*)(?=$|[\s、。？?…♪・])/g,'$1！');
}
