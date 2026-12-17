import { careIds, extraActions } from './action-data.js';
import { jikuCommandTitles } from './jiku-action.js';
import { toiletCommandTitles } from './toilet-state.js';

const careReactionTexts={
  treat:['手当てを受けたところを確かめ、ゆっくり体の力を抜いた。','手当てを受けたところを気にしながら、まだこちらの手元を見ている。'],
  snack:['シュークリームを頬張り、口元を白くして目を細めている。','こちらの手元を確かめながら、シュークリームを少しずつ食べている。'],
  pochette:['ポシェットをたすき掛けにして、うれしそうに胸を張った。','たすき掛けのポシェットを押さえ、取られないか気にしている。'],
  feed:['口いっぱいに頬張り、満足そうに食べている。','こちらの手元を気にしながら、少しずつ食べている。'],
  pet:['目を細めて、撫でられるままに座っている。','撫でる手を警戒しつつ、じっと感触を確かめている。'],
  washBody:['金属トレイで泡に包まれ、気持ちよさそうに体を洗われている。','金属トレイで泡に包まれ、洗う手を警戒している。'],
  gift:['クマのぬいぐるみを抱え込み、うれしそうに頬を寄せた。','取り返されないか気にしながら、クマのぬいぐるみを胸元に抱えた。'],
  restore:['布団をつかみ、安心したように座った。','戻った布団を握り、こちらの動きをうかがっている。'],
};
const babyPochetteReactionTexts=['大きなポシェットを転がし、クマの顔をつついて遊んでいる。','ポシェットを小さな手で押さえ、様子をうかがいながら遊んでいる。'];
const reactionToneTexts={
  pain:'目をぎゅっと閉じ、痛みに顔をゆがめている。',
  surprise:'体をびくっとさせ、目を見開いている。',
  plead:'こちらへ手を伸ばし、訴えかけている。',
  angry:'地団駄を踏み、こちらへ抗議している。',
  afraid:'身を縮めて、こちらの動きを警戒している。',
  sad:'涙をこぼし、こちらを見ている。',
  happy:'目を細めて、小さく笑った。'
};

// Text selection is separate from simulation state transitions.
export function reactionDescription(action, tone, kind, baby, face, reason) {
  if (careIds.includes(action)) {
    const guarded = tone === 'cautious';
    return {
      text:(action==='pochette'&&baby?babyPochetteReactionTexts:careReactionTexts[action])?.[guarded?1:0],
      mood: action === 'treat' ? null : tone === 'relieved' ? 'もう怖くないと感じ、涙を残してほっとしている。' : guarded ? 'うれしい気持ちはあるが、まだ安心しきれない。' : '世話を受けて、少し気持ちが和らいでいる。'
    };
  }
  if(reason==='temperamentFear'){
    if(tone==='angry')return {text:'体をこわばらせ、こちらをにらんで言い返している。',mood:'怖さをこらえ、これ以上近づかせまいとしている。'};
    return {text:tone==='sad'?'涙をこぼし、震える声で謝っている。':'身を縮めて、怯えた声をこぼしている。',mood:'また何かされるのを恐れ、身を守ろうとしている。'};
  }
  const fallback = action === 'tease' ? '食べ物を隠され、声を上げた。' : kind === 'evil' ? '地団駄を踏み、こちらへ抗議している。' : kind === 'white' ? '強がりながら、目に涙をためている。' : '目から涙をこぼし、こちらを見ている。';
  if(face==='scared')return {text:'怯えながら、こちらの様子をうかがっている。'};
  if(face==='alert')return {text:'涙は流さず、こちらの手元を注意深く見ている。'};
  if(face==='worried')return {text:tone==='angry'?'悔し涙をこらえ、こちらへ抗議している。':tone==='afraid'?'涙をこらえながら、こちらの手元を警戒している。':'目に涙をため、こちらを見つめている。'};
  return {
    text: reactionToneTexts[tone] || extraActions[action]?.second || fallback
  };
}

const itemActionNames={toyTaken:'ぬいぐるみを奪う',toyShown:'ぬいぐるみを見せて隠す',giftReturn:'ぬいぐるみを返す',
  pochetteReturn:'ポシェットを返す',capeReturn:'マントを返す',sasumataReturn:'さすまたを返す'};
const primaryActionNames={disciplineFeed:'しつけ用フードを与える',poisonFeed:'ちいコロリを与える',scold:'叱る',poke:'小突く',blanket:'布団を取り上げる',tease:'餌を見せて隠す',restore:'布団を返す',gift:'ぬいぐるみを渡す',toy:'ぬいぐるみを見せて隠す'};
export function actionTitle(action,scene){
  if(itemActionNames[scene])return itemActionNames[scene];
  return jikuCommandTitles[action]||toiletCommandTitles[action]||primaryActionNames[action]||extraActions[action].name;
}
export const commandWindupText={
  slap:'手が頬へ近づいている。',
  poke:'指が体へ近づいている。',
  kick:'足が体へ近づいている。',
  ballHit:'ボールが体へ飛んでくる。',
  clap:'目の前で、両手が近づいている。'
};
const primaryOpeningTexts={
  tease:'食べ物を見つけて、目を輝かせた。',
  restore:'戻った布団へ、手を伸ばした。',
  poke:'体がよろけ、目を見開いた。',
  scold:'声に驚いて、動きが止まった。',
  blanket:'消えた布団を、呆然と見ている。'
};
export function reactionOpeningText(action){
  return extraActions[action]?.first??primaryOpeningTexts[action];
}

// Preserve the active operation when weakness or despair limits movement.
export function reducedReactionText(action,fallback){
  return extraActions[action]?.reducedText??fallback;
}
