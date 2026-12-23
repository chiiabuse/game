import { temperamentKeyFor } from './temperament.js';

const scoldResponses={
  capePride:{modest:{line:'ゴメナサ……マント、ミセタカッタ……',text:'マントを見せるのをやめ、小さく謝った。'},brazen:{line:'ハァ？ チャル、エリートヒーロー！',text:'マントの自慢を止められ、ヒーローなのにと言い返した。'}},
  sasumataPride:{
    modest:{line:'ゴメナサ……サス、ミセタカッタ……',text:'さすまたを見せるのをやめ、小さく謝った。'},
    brazen:{line:'ハァ？ サス、チャルノ！ ミセル、ケンリ！',text:'さすまたの自慢を止められ、こちらに言い返した。'}
  },
  sing:{
    modest:{line:'アッ……ゴメナサ……',text:'歌を止め、怯えた様子で小さく謝った。'},
    brazen:{line:'ハァ？ チャル、ウタウ、ケンリ！',text:'歌うのをやめ、涙をこらえながら、歌ってもいいと言い返した。'}
  },
  stomp:{
    modest:{line:'セッ……',text:'地団駄をやめ、小さく縮こまった。',bunaText:'体を揺するのをやめ、小さく縮こまった。'},
    brazen:{line:'ハァ？ チャル、ワルナイ！',text:'一瞬止まったあと、もう一度だけ足を踏み鳴らした。',bunaText:'一瞬止まったあと、もう一度だけ体を揺すった。',stomp:true}
  },
  toiletMiss:{
    modest:{line:'ゴメナサ……ツギ、シート……',text:'怯えながら謝り、次はシートですると小さな声で伝えた。'},
    brazen:{line:'ハァ？ チャル、ヤンパァ、スキナトコ、スル！',text:'床のヤンパァを見ながら、好きなところですると言い返した。'}
  },
  pochettePride:{
    modest:{line:'ゴメナサ……',text:'ポシェットを見せびらかすのをやめ、小さく謝った。'},
    brazen:{line:'ハァ？ ポシェ、チャルノ！ ミセル、ケンリ！',text:'ポシェットの自慢を止められ、こちらに言い返した。'}
  },
  toyPride:{
    modest:{line:'ゴメナサ……クマチャ、ミセルダケ……',text:'クマのぬいぐるみを自慢するのをやめ、申し訳なさそうにした。'},
    brazen:{line:'ハァ？ クマチャ、チャルノ！ ミセル、ケンリ！',text:'クマのぬいぐるみの自慢を止められ、こちらに言い返した。'}
  },
  hunger:{
    modest:{line:'ゴメナサ……マツ……',text:'餌をおねだりするのをやめ、しばらく待つことにした。'},
    brazen:{line:'ハァ？ タパスタ、マダ！？',text:'おねだりを止められ、餌はまだかと言い返した。'}
  },
  approach:{
    modest:{line:'アッ……コナイ、ホウ、イイ……？',text:'近寄るのをやめ、戸惑いながらこちらを見た。'},
    brazen:{line:'ハァ？ チャル、キタ、ダケ！',text:'その場で立ち止まり、近づいただけだと言い返した。'}
  }
};
const scoldVariants={
  capePride:{modest:['マント……ミセルノ、ダメ……？','ゴメナサ……モウ、ヤメル……'],brazen:['チャルノ、マント、ホメル、ギム！','ヒーロー、オマ、トーバツ！']},
  sasumataPride:{modest:['サス……ミセルノ、ダメ……？','ゴメナサ……モウ、ヤメル……'],brazen:['チャルノ、サス、ホメル、ギム！','サス、チャルニ、フサワシ！']},
  sing:{
    modest:["ゴメナサ……ウタ、ヤメル……","ウタ……メッ……？ ゴメナサ……"],
    brazen:["チャルノ、プリチーナ、ウタ、キケ！","ウタ、チャルノ、ケンリ！"]
  },
  stomp:{
    modest:["セッ！ トストス、ヤメル……","セッ！ オコルノ、ヤメ……"],
    brazen:["チャル、ワルナイ！","ハァ？ オマ、ウッサ！"]
  },
  toiletMiss:{
    modest:["ゴメナサ……ヤンパァ、シッパイ","ツギ、ヤンパァ、チャント、スル……"],
    brazen:["チャルノ、エリートヤンパァ！ ナニワルイ！？","ヤンパァ、ココ、スル！ チャル、キメル！"]
  },
  pochettePride:{
    modest:["ゴメナサ……ポシェ、ミセタカッタ……","ポシェ……ミセル、ヤメ……ゴメナサ……"],
    brazen:["チャルノ、ポシェ、ホメル、ギム！","プリチーナ、チャルニ、ポシェ、フサワシ！"]
  },
  toyPride:{
    modest:["ゴメナサ……クマチャ、ミセタカッタ……","クマチャ……ミセル、ヤメ……ゴメナサ……"],
    brazen:["チャルノ、クマチャ、ホメル、ギム！","プリチーナ、チャルニ、クマチャ、フサワシ！"]
  },
  hunger:{
    modest:["ゴメナサ……タパスタ、マツ……","タパスタ……マツ……ゴメナサ……"],
    brazen:["ハァ？ タパスタ、ハヨ！","ハヨ、タパスタ！ オマ、ノロマ！"]
  },
  approach:{
    modest:["チカヅク……ダメ……？","チャル、ソバ……ダメ……？"],
    brazen:["チャル、ワザワザ、ソバ、キタノニ！","ハァ？ クソニンゲン、ウッサ！"]
  }
};

const reviewedScoldText={
  sing:{brazen:'歌うのをやめ、涙をこらえながら、こちらに言い返した。'},
  toiletMiss:{modest:'床のヤンパァを見ながら、怯えた様子で小さく返事をした。',brazen:'床のヤンパァを見ながら、こちらに言い返した。'}
};
const scoldDistanceTypes={protest:'stomp',approach:'approach'};

export function isScoldedPride(type){
  return type==='pochettePride'||type==='toyPride'||type==='sasumataPride'||type==='capePride';
}

export function isToiletScoldContext(type){
  return type==='toiletMiss'||type==='toiletProtest';
}

export function scoldSceneType(stepType,distanceMode){
  const type=isToiletScoldContext(stepType)?'toiletMiss':stepType??scoldDistanceTypes[distanceMode];
  return Object.hasOwn(scoldResponses,type)?type:null;
}

export function scoldFace(temperament,scene){
  if(temperament==='modest')return 'scared';
  if(scene)return scene==='sing'?'worried':'angry';
}

export function scoldReactionFor(stepType,distanceMode,kind,individual){
  const type=scoldSceneType(stepType,distanceMode);
  if(!type)return null;
  const responses=scoldResponses[type];
  const temperament=temperamentKeyFor(kind,individual);
  const brazen=temperament==='brazen';
  const {line,text,bunaText,stomp}=responses[brazen?'brazen':'modest'];
  return {type,line,...(kind==='buna'?{}:{lines:[line,...scoldVariants[type][temperament]]}),text:kind==='buna'?(bunaText??text):(reviewedScoldText[type]?.[temperament]??text),
    face:scoldFace(temperament,type),pose:brazen?'fists':'crouch',stomp};
}
