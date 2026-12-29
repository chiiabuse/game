import { temperamentKeyFor } from './temperament.js';
import { traitFactor } from './individuality.js';
import { careIds } from './action-data.js';
import { fearVoiceLines } from './temperament-dialogue.js';
import { dialogueFace } from './dialogue-policy.js';
import { emotionFace, satisfiedSongMood } from './emotion-core.js';
import { babyVoice, satisfiedSongLyric } from './speech-text.js';
import { speechTiming } from './speech-presentation.js';

export const modestToiletMissFace='scared';
const toiletAfterglowReplies={
  toiletMiss:{
    brazen:{face:'angry',text:'床のヤンパァを見て、悪びれずに言い返した。',line:'チャル、ワルナイ！'},
    modest:{face:modestToiletMissFace,fixedFace:true,text:'床のヤンパァを見て、怯えながら小さく謝った。',line:'アッ……ゴメナサ！'}
  },
  dirtySheet:{
    brazen:{face:'angry',text:'汚れたシートを見て、替えるように要求した。',line:'ヤンパァ、キレイキレイ、スル、ギム！',bunaLine:'ブブッ！ ブニャッ！'},
    modest:{face:'plead',text:'汚れたシートを見て、替えてほしそうにしている。',line:'キレイキレイ、オネシマ……',bunaLine:'ブ……ブニャ……'}
  }
};
const toiletVariants={
  toiletMiss:{
    modest:["シッパイ……ゴメナサ……","ゴメナサ……ハズレタ……"],
    brazen:["ヤンパァ、スッキリ！","フゥ……チャルノ、エリートヤンパァ、デタ！"]
  },
  dirtySheet:{
    modest:["トイレ、キレイ、オネシマ……"],
    brazen:["トイレ、キタナ！","トイレ、キレイニスル、ギム！"]
  },
  reminder:{
    modest:["ヤンパァ、カタヅケ、オネシマ……","キレイキレイ、オネシマ……"],
    brazen:["ヤンパァ、カタヅケロ！","ハヨ、ヤンパァ、ステル、ギム！"]
  },
  cleanup:{
    modest:["キレイ！ アリガト！","キレイキレイ……ヨカッタ……"],
    brazen:["フン！ ヤット、ヤンパァ、キレイ！","キレイキレイ、オソイ！"]
  }
};
const toiletPrimaryLines={
  reminder:{modest:'ヤンパァ、キレイキレイ、オネシマ……',brazen:'ヤンパァ、カタヅケル、ギム！'},
  cleanup:{modest:'キレイキレイ、アリガト！',brazen:'キレイキレイ、トーゼン！'}
};
export function toiletSceneLines(scene,brazen){
  const temperament=brazen?'brazen':'modest';
  const line=toiletAfterglowReplies[scene]?.[temperament].line??toiletPrimaryLines[scene][temperament];
  return [line,...toiletVariants[scene][temperament]];
}

const toiletProtestLines=[
  'フッ！ ビビッタカ？',
  'チャルニ、サカラウ、メッ！',
  'チャルノ、カチ！ クソニンゲン、メッ！',
  'チャル、マケナ！ ワカッタカ！'
];
// Keep the follow-up window equally long at every game speed.
const toiletResponseWindow=6;
const toiletSuccessScenes={
  modest:{
    pose:'fists',face:'plead',text:'シートでできた。褒めてほしそうに、じっとこちらを見ている。',
    lines:['ニンゲンサン……ミテタ？','チャル、チャント、デキタ……！','チャル、エライ……？'],
    praise:{
      opening:'シートでできたことを褒めながら、頭を撫でた。',
      first:['ホメテ、クレル……？','ナデナデ……？'],
      later:['エヘヘ……ホメテ、モラッタ！','ニンゲンサン、アリガト！','チャル、ツギモ、ガンバル！'],
      text:'シートでできたことを褒められ、嬉しそうに目を細めた。'
    }
  },
  brazen:{
    pose:'reach',face:'smug',text:'シートでできたと得意げに、ご褒美を要求している。',
    lines:['チャル、エライ！ ゴホウビ！','フッ！ チャル、カンペキ！ ホメロ！','ヤンパァ、デキタ！ ウマウマ、ハヨ！'],
    praise:{
      opening:'シートでできたご褒美に、頭を撫でた。',
      first:['フフン！ ホメロ！','ナデナデ、タークタク、ネッ！？'],
      later:['フッ！ ヤッパ、チャル、エリート！','モット、モット、ホメロ！','ナデナデ、ヨシ！ ツギ、アマアマ、ハヨ！'],
      text:'ご褒美に撫でられ、満足そうに笑った。'
    }
  }
};

export function toiletAfterglowStep(type,brazen,baby,buna){
  if(type==='toiletSuccess')return {
    type,duration:toiletResponseWindow,fixedFace:true,...toiletSuccessScenes[brazen?'brazen':'modest']
  };
  if(type==='toiletProtest')return {
    type,duration:toiletResponseWindow,pose:'stand',face:'smug',fixedFace:true,literal:true,
    text:'床にヤンパァをして、得意そうにこちらを見ている。',lines:toiletProtestLines
  };
  const {face,fixedFace,text,line,bunaLine}=toiletAfterglowReplies[type][brazen?'brazen':'modest'];
  const literal=buna&&Boolean(bunaLine);
  const utterance=literal?bunaLine:line;
  const duration=type==='dirtySheet'?speechTiming(baby&&!literal?babyVoice(utterance):utterance,3).duration:toiletResponseWindow;
  return {type,duration,pose:brazen?'stand':'crouch',face,fixedFace,text:!buna&&type==='toiletMiss'&&brazen?'床のヤンパァを見て、悪びれる様子もなく声を漏らした。':text,lines:buna?[utterance]:toiletSceneLines(type,brazen),literal};
}

export function drinkingSteps(kind,baby,brazen,travel,hungry=false){
  const buna=kind==='buna';
  const drinking=hungry?'空腹を紛らわせようと、水を飲んでいる。':buna?'腹ばいで水面に口をつけ、水を飲んでいる。':
    baby?'水入れに顔を突っ込んで、夢中で水を飲んでいる。':'水入れに口を寄せ、こくこくと水を飲んでいる。';
  const steps=[
    {type:'waterApproach',approachTarget:true,duration:travel,pose:'stand',face:'neutral',lines:[],
      text:buna?'水入れのそばまで床を這っている。':'水入れに向かって歩いている。'},
    {type:'drinkWater',duration:4,pose:'collapsed',face:'neutral',text:drinking,lines:[]}
  ];
  if(hungry){
    steps.push({type:'waterRequest',hungryDrink:true,duration:4,pose:'sit',face:brazen?'angry':'plead',fixedFace:true,
      text:brazen?'水を飲んでも物足りず、餌を要求している。':'水を飲んだ後も、お腹が空いているようだ。',
      lines:brazen?['ミズ、ダケ！？ タパスタ、ヨコセ！','ポンポン、ペーコペコ！ ミズ、イラナッ！']:
        ['ミズ、ノンデ……ガマン……','ニンゲンサン……タパスタ、オネシマ……']});
  }else if(!buna&&brazen&&Math.random()<.3){
    steps.push({type:'waterRequest',duration:4,pose:'sit',face:'angry',fixedFace:true,
      text:'水を飲み終えると、新しい水に替えるよう要求した。',
      lines:['ミズ、カエロ！','ニンゲン！ アタラシ、ミズ、ヨコセ！','ハヨ、ミズ、カエル、ギム！']});
  }
  return steps;
}

export function satisfiedSongStep(kind,emotions){
  if(!satisfiedSongMood(emotions))return null;
  const buna=kind==='buna';
  return {
    type:'sing',duration:6,pose:'stand',face:'smile',
    text:'安心した様子で、にこにこしながら歌っている。',
    lines:[buna?'ブニャ〜ンブニャ♪ ブ〜ニャニャ〜♪ ブブブニャブ〜♪':satisfiedSongLyric],literal:buna
  };
}

// Keep Buna's existing input pool and voice selection unchanged.
const afterglowVariants={
  sniff:['……ウゥ……グスッ……','……ヒック……'],
  cuddle:['クマチャ……ソバ……','クマチャ……ギュウ……'],
  relax:['……フウ……ヨカッタ……','……ホッ……モウ、ヘイキ……？'],
  careSettle:['……ン……ダイジョブ……','……チャル……ココ……'],
  adverseSettle:['モーヤメ、ネッ！？','……ナニ、スル……？']
};
function afterglowLines(scene,base,kind){
  return kind==='buna'?base:[...base,...afterglowVariants[scene]];
}

const careSettled={
  feed:'食べ終え、餌皿のそばでじっとしている。',
  snack:'おやつを食べ終え、その場で一息ついている。',
  pet:'撫でる手が離れ、じっとしている。',
  washBody:'体を洗い終え、トレイから出た。',
  treat:'手当てが終わり、その場でじっとしている。',
  ballPlay:'ボール遊びを終え、動きを止めた。',
  gift:'ぬいぐるみのそばでじっとしている。',
  restore:'布団が戻り、動きを止めた。',
  pochette:'ポシェットを渡され、じっとしている。',
  sasumata:'さすまたを渡され、じっとしている。',
  cape:'マントを着けたまま、じっとしている。'
};

// Brief, interruptible follow-through; no extra stat changes or saved action counts.
export function planAfterglow(action, face, emotions, hasToy, scaredByScolding=false,kind=null,individual=null,random=Math.random,favoriteToy=false) {
  const care=careIds.includes(action), steps=[];
  if(scaredByScolding){
    steps.push({type:'scoldFear',duration:4.5,pose:'crouch',face:'scared',fixedFace:true,
      text:'体を縮めたまま、怯えながらこちらの様子をうかがっている。',lines:['……']});
  }else if(['cry','worried','scared','hurt'].includes(face)||(!care&&(emotions.fear>=35||emotions.satisfaction<35))) {
    steps.push({type:'sniff',duration:4.5,pose:'fists',face:'cry',text:'泣いた余韻が残り、小さく鼻をすすっている。',lines:afterglowLines('sniff',['スン……ヒック……','……グスッ……'],kind)});
  }
  if(!scaredByScolding&&(emotions.fear>=35||emotions.hate>=45)) {
    steps.push({type:'watch',duration:5.5,pose:'fists',face:dialogueFace('cautious',emotions),text:'体を固くし、こちらの手元を警戒している。',lines:fearVoiceLines('watch',kind,individual,['ナニスン……？ コナイデ……','……ソバ、コナイデ……','……コッチ、ミテル……？','……コワイ……ソバ、コナイデ……'])});
  }
  const cuddleChance=(emotions.fear>=70?.7:emotions.fear>=35?.4:.15)*traitFactor(individual,'attachment',.6);
  if(hasToy&&(action==='gift'||random()<cuddleChance*(favoriteToy?1.5:1))) {
    steps.push({type:'cuddle',favoriteItem:favoriteToy?'kumacha':null,duration:5,pose:'fists',face:emotionFace(emotions,'content'),text:'クマのぬいぐるみを胸元へ引き寄せ、抱き直した。',lines:afterglowLines('cuddle',['クマチャ……ギュッ……','クマチャ……ココ……'],kind)});
  } else if(care&&face==='relieved'&&emotions.fear<25&&emotions.hate<35) {
    steps.push({type:'relax',duration:5,pose:'sit',face:'relieved',text:'肩の力が抜け、涙を残してほっと息をついた。',lines:afterglowLines('relax',['……ホッ……','チャル……アンシン……'],kind)});
  }
  if(!steps.length)steps.push({type:'settle',duration:4.5,pose:'fists',face:emotionFace(emotions,care?'content':'alert'),
    text:care?careSettled[action]:'すぐには動かず、こちらの様子をうかがっている。',
    lines:care?afterglowLines('careSettle',['……フウ……','……ン……'],kind):afterglowLines('adverseSettle',['……','ニンゲンサン……'],kind)});
  return steps;
}

const windowLines={
  modest:['オソト……ナツカシ……','オソト、イマモ、ミンナ、イルカナ……？'],
  brazen:['ノラ、ミジメ！ チャル、カイチー！','フフン！ チャル、ハウス、アル！ ザコノラ、ソトデ、サムサム！'],
  red:['ミャンミャ……ドコ……？','ミャンミャ、アイタイ……グスッ……'],
  white:['エヒヒッ！ チャリュ、エリーチョ！ ザコノリャ、ショチョヂェ、シャミュシャミュ！','ケヘッ！ オショト、ヒリョイ！']
};
export function windowSteps(kind,individual,hesitant,travel,view=null){
  const steps=[];
  if(hesitant)steps.push({type:'windowPause',duration:1.5,pose:kind==='buna'?'curl':'crouch',
    face:'worried',text:'窓の方を見て、少しためらっている。',lines:[]});
  steps.push({type:'windowApproach',approachTarget:true,duration:travel,pose:kind==='buna'?'crawl':'stand',
    face:hesitant?'worried':'neutral',text:'窓辺へ向かっている。',lines:[]});
  steps.push(windowViewStep(kind,individual,hesitant,view));
  return steps;
}
export function windowViewStep(kind,individual,hesitant,view){
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const baby=kind==='red'||kind==='white';
  const ordinary=windowLines[kind]??windowLines[brazen?'brazen':'modest'];
  const lines=view?.scenery?[view.line,...ordinary.filter(text=>view.scenery==='winter'||!/サムサム|シャミュシャミュ/.test(text))]
    :view?.line?[view.line]:hesitant
    ?brazen?['モウ、ソト、ダスナ！','ソト、サムサム、イヤッ！']:['オソト……サムカッタ……','オソト、チョット、コワ……']
    :ordinary;
  return {type:'windowView',scenery:view?.scenery,recalling:!!view&&!view.scenery,duration:6,pose:kind==='buna'?'backRise':'backSit',
    face:hesitant?'worried':'content',fixedFace:true,prevoiced:!!view?.line||baby&&!hesitant,
    text:'窓辺で、じっと外を眺めている。',lines:(view?.line||baby&&!hesitant)&&kind!=='buna'?lines.map(text=>({text})):lines};
}
