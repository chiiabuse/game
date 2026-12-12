import { hasUsableArm, limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';
import { traitFactor } from './individuality.js';
export function pochetteIsWorn(kind,baby){return !baby&&kind!=='buna';}
export function readAttachment(saved) {
  return Object.fromEntries(['kumacha','pochette','sasumata','cape'].map(key=>[key,Number.isFinite(saved?.[key])?Math.min(86400,Math.max(0,saved[key])):0]));
}
export function lossAttachmentScale(action, attachment, toyPresent, pochettePresent, individual=null,sasumataPresent=false,capePresent=false) {
  const seconds=action==='takeCape'&&capePresent?attachment.cape:action==='takeSasumata'&&sasumataPresent?attachment.sasumata:action==='toy'&&toyPresent?attachment.kumacha:action==='takePochette'&&pochettePresent?attachment.pochette:0;
  return 1+Math.min(.8,seconds/600*traitFactor(individual,'attachment',1.2));
}
export function itemMomentSteps({kind,baby,toyPresent,pochettePresent,armedAdult,holding,night,modest}){
  const result=[];
  if(toyPresent)result.push({type:'toySleep',duration:20,pose:'prone',face:'sleep',text:'クマのぬいぐるみをそばに引き寄せ、一緒に眠っている。',lines:['クマチャ……ネンネ……','……スゥ……']});
  if(night)return result;
  if(toyPresent)result.push({
    type:'toyTalkPrepare',toyTalk:true,duration:1.5,pose:'sit',face:'neutral',lines:[],
    text:holding?'クマのぬいぐるみを顔の近くに寄せている。':'床のクマのぬいぐるみに顔を近づけている。'
  });
  if(pochettePresent)result.push({type:'pochettePride',duration:7,pose:baby?'sit':'fists',face:'smug',text:baby?'おもちゃのポシェットを両手で押さえ、得意そうに見せている。':'身につけたポシェットを手で押さえ、得意そうに自慢している。',lines:['ポシェ！ チャルノ！','ポシェ、カワイイ！ ミテ！',...(kind==='buna'?[]:["ポシェ！ チャル、ニアウ？"])]});
  if(toyPresent)result.push({type:'toyPride',duration:7,pose:baby?'sit':'fists',face:'smug',text:'クマのぬいぐるみを、得意そうにこちらに見せている。',lines:['クマチャ！ チャルノ！','クマチャ、カワイイ！ ミテ！',...(kind==='buna'?[]:["チャルノ、クマチャ！ ミテ、ミテ！"])]});
  if(armedAdult)result.push({
    type:'sasumataPride',duration:7,pose:'stand',face:modest?'smile':'smug',
    text:modest?'さすまたを少し持ち上げ、うれしそうにこちらへ見せている。':'さすまたを少し持ち上げ、得意そうにこちらへ見せている。',
    lines:modest?['サス……ミテ……！','チャル、サス、ニアウ……？','サス、モッテル……ウレシッ！']:
      ['サス！ チャルノ！ ミテ！','フッ！ チャル、サス、ニアウ！','チャルノ、サス！ カッコイイ！']
  });
  return result;
}

const toyTalkLines={
  modest:['クマチャ、ゲンキ……？','クマチャ、イッショ、アソブ？','クマチャ、チャル、スキ……？','チャル、クマチャ、ダイスキ！','クマチャ、ズット、イッショ、ネ……','クマチャ、ヨシヨシ……'],
  brazen:['クマチャ！ チャル、カワイイ、ネッ！？','クマチャ、チャル、ホメテ！','チャル、エリート！ クマチャ、ワカル？','クマチャ！ オマ、チャルノ、ドレー！','クマチャ、チャル、マモル、ギム！','クマチャ！ ヘンジ、シロ！'],
  red:['クマチャ……ミャンミャ、ドコ……？','クマチャ、ミャンミャ、アイチャイ……','クマチャ、チャリュ、チャミチ……','クマチャ！ チャリュ、オチョモダチ！','クマチャ、イッチョ、ネンネ、チュリュ？','クマチャ、ギュッ、チテ……'],
  white:['エヒッ！ クマチャ、チャリュ、エリーチョ！','クマチャ！ チャリュ、シュゴイ、ネッ！？','ケヘッ！ チャリュ、ヒーリョー！ クマチャ、ワカリュ？','クマチャ、チャリュ、ショーチョー！','エヒヒッ！ クマチャ、チャリュ、ウヤマエ！','クマチャ、エリートナ、チャリュノ、ドレー！'],
  buna:['ブニャ……？','ブニャニャ！','ブニャー……ブニャ……','ブッ！ ブニャニャ！']
};
const toyTalkDescriptions={
  modest:'クマのぬいぐるみに、優しく話しかけている。',
  brazen:'クマのぬいぐるみに、何やら偉そうに語りかけている。',
  red:'クマのぬいぐるみに、小さな声で話しかけている。',
  white:'クマのぬいぐるみに、得意げに自分のことを語っている。',
  buna:'クマのぬいぐるみに顔を寄せ、何度も鳴いている。'
};
export function toyTalkSteps(preparation,kind,individual){
  const temperament=temperamentKeyFor(kind,individual);
  const baby=kind==='red'||kind==='white';
  const group=baby||kind==='buna'?kind:temperament;
  const lines=kind==='buna'?toyTalkLines.buna:toyTalkLines[temperament];
  // Baby-only lines already use the final pronunciation.
  const candidates=baby?[...lines,...toyTalkLines[kind].map(text=>({text,weight:3}))]:lines;
  return [preparation,{type:'toyTalk',toyTalk:true,duration:6.5,pose:'sit',face:'smile',text:toyTalkDescriptions[group],
    lines:candidates,literal:true,prevoiced:true}];
}
export function toyTalkFace(text,kind,individual){
  if(kind==='buna')return 'neutral';
  if(kind==='red'){
    if(text.includes('ミャンミャ')||text.includes('チャミチ'))return 'cry';
    return text.includes('……')||text.endsWith('？')?'plead':'smile';
  }
  if(temperamentKeyFor(kind,individual)==='modest')return text.endsWith('！')?'smile':'neutral';
  return text.includes('カワイイ')||text.includes('ヒーリョー')?'smile':'smug';
}
export function finishToyTalk(emotions,kind){
  const bonus=kind==='red'||kind==='white'?1:0;
  emotions.hate=Math.max(0,emotions.hate-1-bonus);
  emotions.fear=Math.max(0,emotions.fear-2-bonus);
  emotions.satisfaction=Math.min(100,emotions.satisfaction+2+bonus);
}

// Pivot at the feet and keep an unheld bear on the floor throughout.
export function toyTalkFrame(afterglow,kind,missingLimbs){
  const preparing=afterglow?.step.type==='toyTalkPrepare';
  if(!preparing&&afterglow?.step.type!=='toyTalk')return null;
  const {age,step}=afterglow;
  const approach=preparing?Math.min(1,age/step.duration):1;
  const listening=preparing?0:Math.min(1,Math.max(0,(age-4.5)/.5));
  const holding=hasUsableArm(kind,missingLimbs);
  const nod=preparing?0:Math.sin(age*4)*.035*(1-listening);
  const side=holding&&(missingLimbs&limbs.leftArm)?1:-1;
  const tilt=side*((holding?.11:.23)*approach+nod-.12*listening);
  return {holding,tilt,approach,side};
}
