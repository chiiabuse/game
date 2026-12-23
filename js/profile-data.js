// Baby variants reuse different base behavior slots for finger sucking.
export function isFingerSucking(kind,key){
  return (kind==='red'&&key==='crumb')||(kind==='white'&&key==='wash');
}

export function isCrumbActivity(kind,key){
  return key===(kind==='red'?'wash':'crumb');
}

import { bunaStateDescriptions } from './buna-species.js';
// Individual profiles and their ordinary behavior.
export function sleepDuration(baby){return baby?18:24;}
export const baseStates = [
  {
    "key": "guard",
    "observationName": "警戒する",
    "text": "段ボールのそばで、じっとしている。",
    "say": "……ココ、ドコ？",
    "duration": 12,
    "tx": 615,
    "ty": 445
  },
  {
    "key": "sniff",
    "observationName": "匂いを嗅ぐ",
    "text": "小さな鼻を動かしている。",
    "say": "スン……スン……",
    "duration": 9,
    "tx": 560,
    "ty": 451
  },
  {
    "key": "walk",
    "observationName": "歩く",
    "text": "おそるおそる、歩き出した。",
    "say": "……ダイジョブ？",
    "duration": 13,
    "tx": 370,
    "ty": 480
  },
  {
    "key": "crumb",
    "observationName": "欠片を拾って食べる",
    "text": "床の欠片を、拾っている。",
    "say": "アッ……！ ウマ……",
    "duration": 11,
    "tx": 290,
    "ty": 493
  },
  {
    "key": "wash",
    "observationName": "顔をこする",
    "text": "ほっぺを、ごしごし。",
    "say": "ンショ……",
    "duration": 10,
    "tx": 345,
    "ty": 488
  },
  {
    "key": "look",
    "observationName": "こちらを見上げる",
    "text": "こちらを、じっと見上げている。",
    "say": "……チャル、ココ、イイ？",
    "duration": 11,
    "tx": 432,
    "ty": 470
  },
  {
    "key": "blanket",
    "observationName": "布団の感触を確かめる",
    "text": "布団の端を、確かめている。",
    "say": "フワフワ……アッタカ……",
    "duration": 12,
    "tx": 490,
    "ty": 519
  },
  {
    "key": "sleep",
    "observationName": "布団で眠る",
    "text": "布団のそばで、うとうと。",
    "say": "……スゥ……",
    "duration": sleepDuration(false),
    "tx": 485,
    "ty": 522
  },
  {
    "key": "stretch",
    "observationName": "背伸びする",
    "text": "小さく、背伸びをしている。",
    "say": "フワァ……",
    "duration": 9,
    "tx": 480,
    "ty": 510
  }
];

export const profiles = {
  "evil": {
    "name": "悪辣個体",
    "sub": "成体",
    "baby": false
  },
  "red": {
    "name": "赤ベビ",
    "sub": "幼体 / 通常個体",
    "feature": "薄赤い体・幼体発音で話す",
    "baby": true
  },
  "white": {
    "name": "白ベビ",
    "sub": "幼体",
    "feature": "白い体・くるんとした前髪",
    "baby": true
  },
  "normal": {
    "name": "善良個体",
    "sub": "成体",
    "baby": false
  },
  "buna": {
    "name": "ブナ",
    "sub": "成体",
    "feature": "手足・耳・尻尾なし / 腹這い移動 / ブニャ系の鳴き声",
    "baby": false
  }
};

// The same form key is used for adults and transformed babies.
export function bunaFormName(originalKind){
  return originalKind==='red'?'赤ブナ':originalKind==='white'?'白ブナ':profiles.buna.name;
}

export const stompActivity='足をトストスと踏み鳴らす。';
export const variants = {
  "evil": [
    [
      "周囲の様子をうかがっている。",
      "チャル、ココ、スム！"
    ],
    [
      "鼻を鳴らして、餌を探している。",
      "タパスタ！ ハヤク！",
      "餌を探す"
    ],
    [
      stompActivity,
      "タパスタ！ ハヨ！",
      "トストス"
    ],
    [
      "欠片をかき集め、抱え込んだ。",
      "チャルノ！ アゲナ！",
      "欠片を抱え込む"
    ],
    [
      "口元をぬぐって、知らん顔。",
      "ハンチャッチャ……タパスタ、スクナ！",
      "口元をぬぐう"
    ],
    [
      "不満そうに、こちらへ抗議している。",
      "イヤッ！ クソニンゲン！",
      "抗議する"
    ],
    [
      "布団を、引っ張っている。",
      "コレ、チャルノ！",
      "布団を引き寄せる"
    ],
    [
      "布団のそばで、ふんぞり返る。",
      "……タパスタ……"
    ],
    [
      "伸びをして、こちらに手を突き出した。",
      "オカワリ！"
    ]
  ],
  "red": [
    [
      "その場で、辺りを見回している。",
      "ミャンミャ……ドコ？",
      "辺りを見回す"
    ],
    [
      "鼻を動かし、おねだり。",
      "チャリュ、タパシュチャ！",
      "餌をねだる"
    ],
    [
      "短い足で、よちよち。",
      "ピャーイ！ チャリュ、デキチャ！"
    ],
    [
      "口元に腕を寄せ、つっぱつっぱ。",
      "つっぱ、つっぱ……",
      "つっぱつっぱする"
    ],
    [
      "欠片を、食べ散らかす。",
      "ハンチャッチャ、ウマウマ！",
      "欠片を食べる"
    ],
    [
      "母ちいを呼んで、泣き出した。",
      "ビャァァー！ ミャンミャニ、アイタイ！",
      "母ちいを呼んで泣く"
    ],
    [
      "布団を抱え、離さない。",
      "コレ、チャリュノ！",
      "布団を抱える"
    ],
    [
      "眠そうに、うとうとしている。",
      "ミャンミャト、ネンネ、シタイ……"
    ],
    [
      "両手を伸ばして、背伸びをした。",
      "ピャッ！ ナデナデ、シテ！"
    ]
  ],
  "white": [
    [
      "白ベビが、胸を張っている。",
      "チャリュ、ココ！",
      "胸を張る"
    ],
    [
      "小さな鼻で、匂いを確かめる。",
      "タパシュチャ、チョーダイ！"
    ],
    [
      "よちよちと、数歩だけ。",
      "ケヘッ！"
    ],
    [
      "小さな欠片を、見つけた。",
      "チャリュ、ミチュケチャ！",
      "欠片を持ち上げる"
    ],
    [
      "口元に腕を寄せ、つっぱつっぱ。",
      "つっぱ……エヒッ！",
      "つっぱつっぱする"
    ],
    [
      "こちらの手元をうかがっている。",
      "チャリュ……エリーチョ……！",
      "手元をうかがう"
    ],
    [
      "布団の場所を、選んでいる。",
      "ココ、チャリュノ！",
      "布団の場所を選ぶ"
    ],
    [
      "前髪を揺らして、こっくり。",
      "チャリュ……ネンネ……"
    ],
    [
      "体を伸ばして、背伸び。",
      "エヒッ！ ミチェ！"
    ]
  ]
};

variants.buna=bunaStateDescriptions;
