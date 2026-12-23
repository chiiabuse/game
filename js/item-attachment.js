import { hasUsableArm, limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';
import { traitFactor, traitLevel } from './individuality.js';

export function toySleepChance(individual,baby){
  return Math.min(1,.5+.25*traitLevel(individual,'attachment')+(baby?.25:0));
}
export function pochetteIsWorn(kind,baby){return !baby&&kind!=='buna';}
const attachmentItems=['kumacha','pochette','sasumata','cape'];
// Cumulative percentages in attachmentItems order. Equal bounds skip sasumata.
function favoriteBounds(originalKind,sex){
  if(originalKind==='red'||originalKind==='white')return [40,60,60,100];
  const buna=originalKind==='buna';
  return sex==='female'?[40,80,buna?80:90,100]:[15,30,buna?30:65,100];
}

function favoriteRoll(id){
  let hash=2166136261;
  for(const char of 'favorite-'+id)hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
  return hash%100;
}

const attachmentLimit=86400;
const favoriteThresholds=[240,150,90];
export function advanceAttachment(attachment,individual,seconds,kumacha,pochette,sasumata,cape){
  if(kumacha)attachment.kumacha=Math.min(attachmentLimit,attachment.kumacha+seconds);
  if(pochette)attachment.pochette=Math.min(attachmentLimit,attachment.pochette+seconds);
  if(sasumata)attachment.sasumata=Math.min(attachmentLimit,attachment.sasumata+seconds);
  if(cape)attachment.cape=Math.min(attachmentLimit,attachment.cape+seconds);
  updateFavorite(attachment,individual);
}
function updateFavorite(attachment,individual){
  if(attachment.favorite)return;
  const seconds=favoriteThresholds[traitLevel(individual,'attachment')];
  if(attachment[attachment.candidate]>=seconds-1e-9)attachment.favorite=attachment.candidate;
}

export function readAttachment(saved,originalKind,individual,roll){
  const attachment=Object.fromEntries(attachmentItems.map(key=>[key,Number.isFinite(saved?.[key])?Math.min(attachmentLimit,Math.max(0,saved[key])):0]));
  if(!individual)return attachment;
  const bounds=favoriteBounds(originalKind,individual.sex);
  const valid=key=>attachmentItems.includes(key)&&(key!=='sasumata'||bounds[2]>bounds[1]);
  const draw=roll??favoriteRoll(individual.id);
  attachment.favorite=valid(saved?.favorite)?saved.favorite:null;
  attachment.candidate=attachment.favorite??(valid(saved?.candidate)?saved.candidate:attachmentItems[bounds.findIndex(limit=>draw<limit)]);
  attachment.announced=!!attachment.favorite&&saved?.announced===true;
  attachment.searchPending=saved?.searchPending===true&&attachment.announced;
  attachment.nextSearchAt=Number.isFinite(saved?.nextSearchAt)?Math.max(0,saved.nextSearchAt):0;
  updateFavorite(attachment,individual);
  return attachment;
}
export function lossAttachmentScale(action, attachment, toyPresent, pochettePresent, individual=null,sasumataPresent=false,capePresent=false) {
  const seconds=action==='takeCape'&&capePresent?attachment.cape:action==='takeSasumata'&&sasumataPresent?attachment.sasumata:action==='toy'&&toyPresent?attachment.kumacha:action==='takePochette'&&pochettePresent?attachment.pochette:0;
  return 1+Math.min(.8,seconds/600*traitFactor(individual,'attachment',1.2));
}
// A single eligibility check also handles losing an arm or an item mid-action.
export function femaleMomentAllowed(type,{kind,missingLimbs,toyPresent,pochettePresent}){
  if(type==='toyNuzzle')return toyPresent;
  if(kind==='buna')return false;
  if(type==='toyRock')return toyPresent&&!(missingLimbs&(limbs.leftArm|limbs.rightArm));
  if(type==='groom')return hasUsableArm(kind,missingLimbs);
  return type==='dressUp'&&pochettePresent;
}
export function groomingStep(modest){
  const lines=modest?['ホッペ、キレイニ……','チャル、キレイ、ナッタ？']:['プリチーホッペ、ツヤツヤ！','チャル、モット、プリチー！'];
  return {type:'groom',duration:6,pose:'reach',face:'content',text:'頬の毛並みを丁寧に整えている。',lines,femaleMoment:true,fixedFace:true};
}
export function femaleMoments(context,modest,afraid){
  const steps=[];
  function add(type,duration,pose,face,text,lines){
    if(femaleMomentAllowed(type,context))steps.push({type,duration,pose,face,text,lines,femaleMoment:true,fixedFace:true});
  }
  const nuzzlePose=hasUsableArm(context.kind,context.missingLimbs)?'reach':'sit';
  if(afraid){
    add('toyNuzzle',6,nuzzlePose,'worried','怖がって、クマのぬいぐるみに頬を寄せている。',
      modest?['クマチャ……イッショ、イテ……','クマチャ……コワイヨ……']:['クマチャ！ チャル、マモレ！','クマチャ……ハナレル、メッ！']);
    return steps;
  }
  add('toyRock',8,'sit','smile','クマのぬいぐるみを抱き、左右に揺らしてあやしている。',
    modest?['クマチャ、ヨシヨシ……','ダイジョブ、チャル、イルヨ！']:['チャル、アヤスノ、ジョーズ！','クマチャ！ カワイイ、チャルガ、ヨシヨシ、スルネ！']);
  add('dressUp',7,'open','smile','ポシェットを身につけ、左右に体を傾けてポーズを取っている。',
    modest?['ミテ……チャル、ニアッテル？','ポシェ、ツケタラ、カワイイ？']:['ア〜ン♡ チャル、ムチャ、プリチー！','チャル、ポシェ、ニアウ！ ハヨ、ホメル、ネッ！？']);
  add('toyNuzzle',6,nuzzlePose,'content','クマのぬいぐるみに、うれしそうに頬ずりしている。',
    modest?['クマチャ、フワフワ……','クマチャ、アッタカイ……']:['フフン！ チャルノ、フワフワ！','クマチャ、スリスリ、ユルス！']);
  return steps;
}

export function itemMomentSteps({kind,baby,toyPresent,pochettePresent,armedAdult,holding,modest}){
  const result=[];
  if(toyPresent)result.push({
    type:'toyTalkPrepare',toyTalk:true,duration:1.5,pose:'sit',face:'neutral',lines:[],
    text:holding?'クマのぬいぐるみを顔の近くに寄せている。':'床のクマのぬいぐるみに顔を近づけている。'
  });
  if(pochettePresent)result.push({type:'pochettePride',duration:7,pose:baby?'sit':'fists',face:modest?'smile':'smug',fixedFace:modest,text:baby?'おもちゃのポシェットを両手で押さえ、得意そうに見せている。':'身につけたポシェットを手で押さえ、得意そうに自慢している。',lines:['ポシェ！ チャルノ！','ポシェ、カワイイ！ ミテ！',...(kind==='buna'?[]:["ポシェ！ チャル、ニアウ？"])]});
  if(toyPresent)result.push({type:'toyPride',duration:7,pose:baby?'sit':'fists',face:'smug',text:'クマのぬいぐるみを、得意そうにこちらに見せている。',lines:['クマチャ！ チャルノ！','クマチャ、カワイイ！ ミテ！',...(kind==='buna'?[]:["チャルノ、クマチャ！ ミテ、ミテ！"])]});
  if(armedAdult)result.push({
    type:'sasumataPride',duration:7,pose:'stand',face:modest?'smile':'smug',
    text:modest?'さすまたを少し持ち上げ、うれしそうにこちらへ見せている。':'さすまたを少し持ち上げ、得意そうにこちらへ見せている。',
    lines:modest?['サス……ミテ……！','チャル、サス、ニアウ……？','サス、モッテル……ウレシッ！']:
      ['サス！ チャルノ！ ミテ！','フッ！ チャル、サス、ニアウ！','チャルノ、サス！ カッコイイ！']
  });
  return result;
}

const femaleToyTalk={
  modest:['クマチャ、キョウモ、カワイイネ！','クマチャ、サミシク、ナイ？','クマチャ、チャルガ、イッショダヨ……'],
  brazen:['クマチャ！ チャルノ、リボン、カワイイ、ネ？','クマチャ、チャルミタイニ、プリチー！','フフン！ チャルガ、イチバン、カワイイ！']
};
const toyTalkLines={
  modest:['クマチャ、ゲンキ……？','クマチャ、イッショ、アソブ？','クマチャ、チャル、スキ……？','チャル、クマチャ、ダイスキ！','クマチャ、ズット、イッショ、ネ……','クマチャ、ヨシヨシ……'],
  brazen:[
    {text:'クマチャ！ チャル、カワイイ、ネッ！？',sex:'female'},
    'クマチャ、チャル、ホメテ！','チャル、エリート！ クマチャ、ワカル？',
    {text:'クマチャ！ オマ、チャルノ、ドレー！',sex:'male'},
    'クマチャ、チャル、マモル、ギム！',
    {text:'クマチャ！ ヘンジ、シロ！',sex:'male'}
  ],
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
  const sex=individual?.sex;
  const lines=kind==='buna'?toyTalkLines.buna:toyTalkLines[temperament]
    .filter(line=>baby||!line.sex||line.sex===sex)
    .map(line=>line.text??line);
  if(!baby&&kind!=='buna'&&sex==='female')lines.push(...femaleToyTalk[temperament]);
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

const favoriteDialogue={
  kumacha:{
    modest:['クマチャ、チャルノ、ダイジナ、タカラモノ！', 'クマチャ、ズーット、イッショ、ネ！', 'フフッ……クマチャ、ダイスキ……'],
    brazen:['クマチャ、プリチーナ、チャルノ、タカラモノ！', 'クマチャ！ チャルノ、イチバン！', 'クマチャ！ オマ、チャルノ、ダイジナ、コブン！'],
  },
  pochette:{
    modest:['ポシェ、チャルノ、ダイジナ、タカラモノ！', 'フフッ！ チャルノ、ダイジナ、ポシェ！', 'ポシェ、カワイイ……チャル、ウレシ……'],
    brazen:['ポシェ、プリチーナ、チャルノ、タカラモノ！', 'チャルノ、ポシェ！ ザコノラ、ウラヤマシ、ネ！？', 'プリチーポシェ！ チャル、モット、プリチー！'],
  },
  sasumata:{
    modest:['サス、チャルノ、ダイジナ、タカラモノ！', 'サス、ズット、イッショ！ チャル、ツヨナル！', 'チャルノ、ダイジナ、サス！ ヤーッ！'],
    brazen:['サス、エリートナ、チャルノ、タカラモノ！', 'サス、モッタ、チャル……サイキョー！', 'コノ、サスデ、ザコノラ、トーバツ！'],
  },
  cape:{
    modest:['マント、チャルノ、ダイジナ、タカラモノ！', 'マント、ヒラヒラ！ チャル、ダイスキ！', 'チャル、ホントノ、ヒーロー、ミタイ！'],
    brazen:['マント、エリートナ、チャルノ、タカラモノ！', 'エリートマント！ チャル、サイキョー！', 'チャルノ、ジマンノ、マント！ カッコイイ！'],
  },
};

export const favoriteNames={kumacha:'クマのぬいぐるみ',pochette:'ポシェット',sasumata:'さすまた',cape:'マント'};
const favoritePoses={kumacha:'cuddle',pochette:'pochettePride',sasumata:'sasumataPride',cape:'capePride'};
const favoritePrefixes={white:['エヒッ！','エヒヒッ！','ケヘッ！'],red:['ピャーイ！','ピャッ！']};
export function withBabyPrefix(text,kind,chance,random=Math.random){
  const prefixes=favoritePrefixes[kind];
  if(!prefixes||prefixes.some(prefix=>text.startsWith(prefix))||random()>=chance)return text;
  return prefixes[Math.floor(random()*prefixes.length)]+' '+text;
}

export function favoriteLine(item,kind,individual,first,random=Math.random){
  const modest=temperamentKeyFor(kind,individual)==='modest';
  const options=favoriteDialogue[item][modest?'modest':'brazen'];
  const restricted=item==='kumacha'&&!modest&&individual.sex==='female';
  const line=first?options[0]:options[restricted||random()<.5?1:2];
  return withBabyPrefix(line,kind,first?1:.5,random);
}

export function favoriteReunion(item,kind,missing){
  const holding=hasUsableArm(kind,missing);
  let type=favoritePoses[item];
  if(!holding&&item==='kumacha')type='toyTalkPrepare';
  if(!holding&&item==='sasumata')type='favoriteDebut';
  const pose=kind==='buna'?'rise':item==='sasumata'?'stand':holding?'fists':'sit';
  return {type,pose,duration:6,face:'smile',fixedFace:true,lines:[],
    text:'戻ってきた'+favoriteNames[item]+'をうれしそうに見ている。'};
}
export function favoriteDebut(item,kind,individual,missing){
  return {...favoriteReunion(item,kind,missing),text:favoriteNames[item]+'がお気に入りになった。',
    lines:[favoriteLine(item,kind,individual,true)]};
}

const favoriteExchangeLines={
  loss:{
    kumacha:{modest:['ヤッ！ クマチャ！ クマチャァァァー！', 'オネシマ……クマチャダケ、トラナ……'],brazen:['ハァ！？ チャルノ、ダイジナ、クマチャ！ カエセ！', 'クマチャァァァー！ クソニンゲン！ ユルサナッ！']},
    pochette:{modest:['アッ……チャルノ、ダイジナ、ポシェ……！', 'ポシェ、トラナ……オネシマ……オネシマ……'],brazen:['チャルノ、プリチーポシェ！ ナニスン！？', 'ポシェェェーッ！ オマ、ドロボー！']},
    sasumata:{modest:['サス……チャルノ、タカラモノ……！', 'ヤダァァー！ サス、カエシテェェー！'],brazen:['オマ、サスドロボー！ フザケンナ！', 'チャルノ、サスガァァァー！ クソニンゲン！']},
    cape:{modest:['マント……マダ、ヒーロー、シタイ……！', 'イヤッ！ マント、タカラモノ！ トラナイデ！'],brazen:['チャルノ、エリートマント！ カエセェェェー！', 'ハァ！？ チャル、ヒーロー！ マント、ヒツヨー！']},
  },
  search:{
    kumacha:{modest:['クマチャ……ドコ……？', 'クマチャ、イナイ……チャル、サミシ……'],brazen:['オイ！ チャルノ、クマチャ、ドコ！？', 'ニンゲン！ クマチャ、カエス、ギム！']},
    pochette:{modest:['ポシェ……マタ、ツケタイ……', 'ニンゲンサン……ポシェ、カエシテ、ホシ……'],brazen:['チャルノ、ポシェ、マダ！？', 'ポシェ、ナイ！ プリチーボディ、サミシ！']},
    sasumata:{modest:['サス……ドコ、イッタ……？', 'チャル、マタ、サス、アソビタイ……'],brazen:['オマ、サス、ドコ、カクシタ！？', 'サス、ナイ！ トーバツ、デキナッ！ ハヨ！']},
    cape:{modest:['マント……マタ、ヒーロー、ナリタイ……', 'ニンゲンサン……マント、モイッカイ……'],brazen:['エリートヒーロー、マント、ナイ！ ナンデ！？', 'ニンゲン！ チャルノ、マント、ハヨ！']},
  },
  return:{
    kumacha:{modest:['クマチャ……！ アイタカッタ……！', 'クマチャ……モウ、ハナレナイ、ネ……！'],brazen:['クマチャァァー！ オマ、ドコ、イッテタ！？', 'フンッ！ ヤット、チャルノ、クマチャ、モドッタ！']},
    pochette:{modest:['ポシェ！ チャルノ、ポシェ！ アリガトゴザマス！', 'ヨカッタ……ポシェ、モドッタ……！'],brazen:['フフン！ ヤッパ、ポシェ、チャルノ、モノ！', 'ポシェ！ コレデ、チャル、プリチー、カンセー！']},
    sasumata:{modest:['サス！ オカエリ！ チャル、ウレシッ！', 'サス……マタ、イッショ……！'],brazen:['エリートサス、フッカツ！ ヤーッ！', 'フッ！ コレデ、チャル、マタ、ムテキ！']},
    cape:{modest:['マント！ マタ、ヒーロー、ナレル！', 'チャルノ、マント……アリガト、ニンゲンサン！'],brazen:['エリートヒーロー、フッカツ！ エイオー！', 'ヤッパ、チャルニ、マント、ヒツヨー！']},
  },
};
const favoriteTake={kumacha:'toy',pochette:'takePochette',sasumata:'takeSasumata',cape:'takeCape'};
const favoriteGive={kumacha:'gift',pochette:'pochette',sasumata:'sasumata',cape:'cape'};

export function favoriteExchange(attachment,action,held,strength){
  const item=attachment.favorite;
  if(!attachment.announced||!item)return null;
  if(held&&action===favoriteTake[item])return {item,loss:true};
  if(!held&&action===favoriteGive[item])return {item,loss:false,strength};
  return null;
}

export function favoriteSearchChance(strength){
  if(strength>=80)return .60;
  if(strength>=60)return .40;
  if(strength>=40)return .25;
  return strength>=20?.10:.05;
}

export function favoriteSearchStep(item,kind,individual,missing){
  const modest=temperamentKeyFor(kind,individual)==='modest';
  const pose=kind==='buna'?'rise':hasUsableArm(kind,missing)?'reach':'sit';
  const text='お気に入りの'+favoriteNames[item]+(modest?'を探し、泣きながら部屋を移動している。':'を探し回り、返すように訴えている。');
  return {type:'favoriteSearch',duration:8,pose,face:modest?'cry':'angry',fixedFace:true,
    text,lines:favoriteExchangeLines.search[item][modest?'modest':'brazen']};
}

export function favoriteReaction(exchange,phase,kind,individual,memory){
  const {item,loss,strength}=exchange;
  const name='お気に入りの'+favoriteNames[item];
  if(!loss&&phase===0&&strength>=20){
    const wary=strength>=60;
    return {face:wary?'alert':'worried',tone:'cautious',lines:wary?memory.lines:memory.later,
      text:name+'が戻り、'+(wary?'また奪われないか警戒している。':'少し戸惑っている。')};
  }
  const group=loss?'loss':'return';
  const lines=favoriteExchangeLines[group][item][temperamentKeyFor(kind,individual)];
  return {face:loss?'cry':'smile',tone:loss?'sad':'happy',lines,
    text:name+(loss?'を奪われ、大泣きしている。':'が戻り、大喜びしている。')};
}
