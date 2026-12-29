import { isBrazenBuna } from './temperament.js';
// Choose semantic dialogue before translating it to Buna-only vocalizations.
export function dialogueKind(kind,individual=null){return kind==='buna'?(isBrazenBuna(kind,individual)?'evil':'normal'):kind;}
const bunaVoices={
  neutral:['ブニャ','ブニャー','ブニャ？','ブ……ニャ','ブニャ、ブニャ','ブニャニャ？','ブブ……','ブニャ……'],
  happy:['ブニャ♪','ブニャニャ！','ブニャ〜！','ブニャー♪','ブブニャ！','ブニャニャニャ♪','ブニャッ♪','ブニャ！ ブニャ♪'],
  angry:['ブブブッ！','ブニャッ！','ブニャニャッ！','ブブッ！ ブニャ！','ブニャーッ！','ブブブブッ！','ブニャ！ ブニャッ！','ブッ！ ブニャニャ！'],
  afraid:['ブ……ブニャ……','ブニャ……？','ブブ……ニャ……','ブニャッ……','ブニャ……ブ……','ブ……ニャ……？','ブニャー……','ブニャ、ブニャ……'],
  sad:['ブニャァァー！','ブニャーー！','ブ……ニャァ……','ブニャァ……ブニャ……','ブニャニャァー！','ブ、ブニャ……','ブニャァァ……','ブニャ……ニャ……'],
  pain:['ブニャーーッ！','ブニャァッ！','ブブッ！','ブニャッ！！','ブニャァァー！','ブッ！ ブニャーッ！','ブニャニャッ！！','ブニャァッ……！'],
  surprise:['ブニャ！？','ブッ！？','ブニャッ？','ブブッ！？','ブニャニャ！？','ブ……！？','ブニャー！？','ブッ！ ブニャ！？'],
  cautious:['ブニャ……？','ブ……ニャ？','ブブ……？','ブニャ、ブ……','ブニャ……ブニャ？','ブ……ブニャ……？','ブニャニャ……？','ブブ、ニャ……'],
  relieved:['ブニャ……','ブ……ニャ〜','ブニャ〜……','ブニャ……♪','ブ……ニャ……♪','ブニャニャ……','ブニャー……♪','ブニャ……ブニャ……'],
  hunger:['ブニャァ……','ブ……ニャ……ブ……','ブー……ニャ……','ブニャ……ブー……'],
  sleep:['ブ……','ブニャ……','ブ……ニャ……','ブニャー……','ブブ……','ブ……ニャー……','ブニャ……ニャ……','ブ……ブ……'],
  despair:['ブ……','ブニャ……','ブ……ニャ……','ブニャー……','ブ……ブ……','ブニャ……ニャ……','ブブ……','ブ……ニャー……']
};
const bunaVoiceVariants={
  neutral:['ブニャ、ブ？','ブ……ニャニャ','ブニャー、ブニャ？'],
  happy:['ブニャニャ〜♪','ブニャ！ ブニャニャ！','ブブニャ〜！'],
  angry:['ブブッ！ ブブブッ！','ブニャー！ ブニャッ！','ブッ！ ブニャニャッ！'],
  afraid:['ブ……ブ……ニャ……','ブニャ……ニャ……？','ブブ……ブニャ……'],
  sad:['ブニャァー……ブニャァ……','ブ、ブ……ニャァ……','ブニャニャァァ……'],
  pain:['ブニャァァッ！！','ブッ！ ブニャァッ！','ブブニャーッ！！'],
  surprise:['ブニャニャッ！？','ブッ！ ブブッ！？','ブニャ……！？'],
  cautious:['ブ……ブニャ？','ブニャ……ニャ？','ブ、ブニャ……？'],
  relieved:['ブニャ〜……♪','ブ……ニャァ……','ブニャ……ブニャ〜'],
  sleep:['ブ……ニャー……ブ……','ブニャ……ブ……','ブ……ニャ……ニャ……'],
  despair:['ブ……ブ……ニャ……','ブニャ……ブ……','ブ……ニャァ……']
};
for(const [tone,lines] of Object.entries(bunaVoiceVariants))bunaVoices[tone].push(...lines);
const bunaKickVoices=['ブニャァァァーーッ！！','ブニャニャァァーーッ！','ブブニャァァーーッ！！','ブニャーーッ！ ブニャァァーーッ！','ブッ！ ブニャァァァーーッ！','ブニャァァーーッ！ ブブーーッ！'];
export function isBunaDespairLine(text){return bunaVoices.despair.includes(text);}
const bunaFaceTones={smile:'happy',smug:'happy',content:'happy',cry:'sad',clenched:'sad',hurt:'pain',scared:'afraid',alert:'cautious',sleep:'sleep',despair:'despair',surprise:'surprise',relieved:'relieved',averted:'angry'};
export function bunaUtterance({tone='neutral',face='neutral',previous='',action=''},random=Math.random){
  const faceTone=bunaFaceTones[face];
  const key=face==='worried'?(tone==='angry'?'angry':'sad'):faceTone||tone;
  const pool=action==='kick'&&key==='pain'?bunaKickVoices:bunaVoices[key]||bunaVoices.neutral;
  const candidates=pool.filter(text=>text!==previous);
  return candidates[Math.min(candidates.length-1,Math.floor(random()*candidates.length))];
}
const bunaPoseAliases={stand:'crawl',fists:'curl',open:'rise',stomp:'squirm',crouch:'curl',prone:'flat',sit:'crawl',reach:'rise'};
export function bunaPose(pose){
  return bunaPoseAliases[pose]||pose;
}

export function bunaNarration(text){
  return text
    .replace(/耳の近くへ手を寄せ、周囲を見回している。/g,'音のしたほうへ顔を向け、体を小さく縮めている。')
    .replace(/座ろうとした布団/g,'体を寄せようとした布団')
    .replace(/伸ばした手が止まった/g,'持ち上げた顔が止まった')
    .replace(/手元からポシェットが離れ/g,'そばのポシェットが奪われ')
    .replace(/布団の端を握った/g,'布団の端に頬を寄せた')
    .replace(/手を離さず/g,'体を離さず')
    .replace(/両手を伸ばし|手を伸ばし/g,'顔を寄せ')
    .replace(/短い手を差し出している/g,'顔を持ち上げている')
    .replace(/地団駄を踏み/g,'体を揺すり').replace(/地団駄/g,'体の揺れ')
    .replace(/胸を張って/g,'体を起こして').replace(/胸を張った/g,'体を起こした').replace(/胸を張り/g,'体を起こし')
    .replace(/頬に手を当て/g,'頬を床へ寄せ').replace(/頬をかばった/g,'顔を伏せた')
    .replace(/小さく背伸びし/g,'体を少し伸ばし').replace(/背伸び/g,'体伸ばし')
    .replace(/両手を広げ/g,'体を起こし').replace(/両手で押さえ/g,'体で押さえ')
    .replace(/ポシェットをたすき掛けにして/g,'ポシェットへ顔を寄せ')
    .replace(/たすき掛けのポシェットを押さえ/g,'床のポシェットへ顔を寄せ')
    .replace(/身につけたポシェット/g,'そばのポシェット')
    .replace(/大きなポシェットを転がし/g,'ポシェットを鼻先で転がし')
    .replace(/ポシェットを手で押さえ/g,'ポシェットを体で押さえ')
    .replace(/胸元へ引き寄せ/g,'顔のそばへ寄せ').replace(/胸元に抱えた/g,'体でそっと押さえた')
    .replace(/抱き直した/g,'顔を寄せ直した').replace(/抱き直し/g,'顔を寄せ直し').replace(/抱え込み/g,'体で押さえ')
    .replace(/肩の力/g,'体の力').replace(/座ったまま/g,'腹を床につけたまま')
    .replace(/座って/g,'腹這いになって').replace(/座った/g,'腹這いになった')
    .replace(/布団をつかみ/g,'布団に体を寄せ').replace(/布団をつかんで/g,'布団に体を寄せて')
    .replace(/布団を握り/g,'布団に頬を寄せ').replace(/短い足を動かし/g,'体を伸び縮みさせ');
}
export const bunaStateDescriptions=[
  ['段ボールのそばで、腹を床につけている。','……ココ、ドコ？','警戒する'],
  ['鼻先を動かし、餌を探している。','タパスタ……？','匂いを嗅ぐ'],
  ['体を伸び縮みさせ、床を這っている。','ンショ……','床を這う'],
  ['落ちている欠片へ、顔を寄せている。','タパスタ！','欠片に顔を寄せる'],
  ['頬を床に寄せ、口元をぬぐっている。','……フウ……','口元を床でぬぐう'],
  ['顔を持ち上げ、こちらを見ている。','……ナニ？','こちらを見上げる'],
  ['布団へ頬を寄せている。','フワフワ……','布団に頬を寄せる'],
  ['布団のそばで、平たくなって眠っている。','……スゥ……','布団で眠る'],
  ['体をゆっくり伸ばしている。','フワァ……','体を伸ばす']
];
