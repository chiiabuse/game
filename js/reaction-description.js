import { stompActivity } from './profile-data.js';
import { limbs } from './limb-loss.js';
import { careIds, extraActions } from './action-data.js';
import { jikuCommandTitles } from './jiku-action.js';
import { toiletCommandTitles } from './toilet-state.js';

// Describe the actor, never the player's hand (e.g. clapping or reaching for a limb).
const arms=limbs.leftArm|limbs.rightArm;
const legs=limbs.leftLeg|limbs.rightLeg;
export function limbAwareActivity(text,missing){
  if(!missing)return text;
  if((missing&legs)===legs)text=describeWithoutLegs(text);
  const missingArms=missing&arms;
  if(!missingArms)return text;
  if(missingArms!==arms)return text.replace('両手を伸ばし','片手を伸ばし');
  return describeItemsWithoutArms(describeGestureWithoutArms(text));
}

function describeWithoutLegs(text){
  return text.replace('地団駄を踏み、','体を揺らし、')
    .replace('地団駄をやめ','体を揺らすのをやめ')
    .replace('足を踏み鳴らした','体を揺らした')
    .replace(stompActivity,'体を揺らして抗議している。')
    .replace('小走りで近づいている','体を寄せている')
    .replace('歩いている','進んでいる').replace('歩き出した','動き出した')
    .replace('短い足で、よちよち。','少しずつ前へ進んでいる。')
    .replace('よちよちと、数歩だけ。','ほんの少し前へ進んだ。');
}
function describeGestureWithoutArms(text){
  return text
    .replace('両手を伸ばして、背伸びをした。','顔を上げて、体を伸ばした。')
    .replace('両手を伸ばした。','顔を向けた。').replace('、手を伸ばした。','、顔を向けた。')
    .replace('耳の近くへ手を寄せ、','音のした方を向き、')
    .replace('頬に手を当て、','顔をこわばらせ、')
    .replace('腕を震わせて威嚇','体を震わせて威嚇')
    .replace('口元に腕を寄せ、つっぱつっぱ。','口を小さく動かしている。')
    .replace('すぐには手を伸ばさず','すぐには食べず')
    .replace('伸ばした手が止まった','動きが止まった')
    .replace('こちらへ手を伸ばし','こちらを見上げ')
    .replace('短い手を差し出している','顔を上げている')
    .replace('こちらに手を突き出した','こちらを見上げた');
}
function describeItemsWithoutArms(text){
  return text
    .replace('手元からポシェットが離れ','そばのポシェットが離れ')
    .replace('クマのぬいぐるみを抱え込み、うれしそうに頬を寄せた。','そばのクマのぬいぐるみを、うれしそうに見つめている。')
    .replace('クマのぬいぐるみを胸元に抱えた','そばのクマのぬいぐるみを見つめている')
    .replace('クマのぬいぐるみを胸元へ引き寄せ、抱き直した。','クマのぬいぐるみのそばで、じっとしている。')
    .replace('クマのぬいぐるみを抱え込み、胸元へ引き寄せた。','クマのぬいぐるみに、そっと顔を寄せた。')
    .replace('クマのぬいぐるみを抱き直し、取られないように押さえている','クマのぬいぐるみのそばで、こちらを警戒している')
    .replace('クマのぬいぐるみを抱え込み、また','クマのぬいぐるみのそばで、また')
    .replace('クマのぬいぐるみを胸元へ引き寄せ、こちら','クマのぬいぐるみのそばで、こちら')
    .replace('戻ったポシェットを押さえ','戻ったポシェットを見て')
    .replace('さすまたを抱え、また','さすまたのそばで、また')
    .replace('たすき掛けのポシェットを押さえ','たすき掛けのポシェットを気にし')
    .replace('大きなポシェットを転がし、クマの顔をつついて遊んでいる','大きなポシェットのクマの顔を見つめている')
    .replace(/ポシェットを手で押さえたまま|ポシェットから手を離さず/u,'ポシェットのそばで')
    .replace('ポシェットを小さな手で押さえ、様子をうかがいながら遊んでいる','ポシェットのそばで、様子をうかがっている')
    .replace('欠片をかき集め、抱え込んだ。','欠片に顔を近づけた。')
    .replace('布団を、引っ張っている。','布団に、体を寄せている。')
    .replace(/布団の端を(?:押さえ|握ったまま)/u,'布団のそばで')
    .replace(/布団を(?:つかみ|握り)/u,'布団を見て')
    .replace('布団を抱え、離さない','布団のそばを離れない');
}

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
    return (action==='pochette'&&baby?babyPochetteReactionTexts:careReactionTexts[action])?.[guarded?1:0];
  }
  if(reason==='temperamentFear'){
    if(tone==='angry')return '体をこわばらせ、こちらをにらんで言い返している。';
    return tone==='sad'?'涙をこぼし、震える声で謝っている。':'身を縮めて、怯えた声をこぼしている。';
  }
  const fallback = action === 'tease' ? '食べ物を隠され、声を上げた。' : kind === 'evil' ? '地団駄を踏み、こちらへ抗議している。' : kind === 'white' ? '強がりながら、目に涙をためている。' : '目から涙をこぼし、こちらを見ている。';
  if(face==='scared')return '怯えながら、こちらの様子をうかがっている。';
  if(face==='alert')return '涙は流さず、こちらの手元を注意深く見ている。';
  if(face==='worried')return tone==='angry'?'悔し涙をこらえ、こちらへ抗議している。':tone==='afraid'?'涙をこらえながら、こちらの手元を警戒している。':'目に涙をため、こちらを見つめている。';
  return reactionToneTexts[tone] || extraActions[action]?.second || fallback;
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
