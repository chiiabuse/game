import { actionLines } from './action-data.js';
import { temperamentKeyFor } from './temperament.js';

const itemScenes={
  toyShown:{
    lines:[
      ['わァ！ クマチャ！','クマチャ、チョーダイ！','クマチャ、ミセテ！','クマチャ、ダッコ、イイ？'],
      ['アレ……クマチャ、ドコ？','クマチャ、モット、ミセテ！','カクスナ！ クマチャ、ミタイ！','クマチャ……ダッコ、シタカッタ……']
    ]
  },
  toyTaken:{
    openingTone:'surprise',
    brazenLater:'クマチャ、カエス、ギム！',
    lines:[
      ['アッ！ チャルノ、クマチャ！','クマチャ！ ソレ、チャルノ！','ヤッ！ クマチャ、トンナ！','クマチャ！ チャル、モッテル！'],
      ['クマチャ、カエシテ！','チャルノ、クマチャ……ドコ……','クマチャ、カクスナ！ チャルノ！','イヤッ！ クマチャ、カエセ！']
    ],
    openingText:'手放したくないクマのぬいぐるみを見て、手を伸ばした。'
  },
  pochetteTaken:{
    openingTone:'surprise',
    brazenLater:'ポシェ、モツ、ケンリ！ カエセ！',
    lines:[
      ['アッ！ ポシェ！','ヤッ！ チャルノ、ポシェ！','ポシェ、トンナ！','イヤッ！ ソレ、チャルノ！'],
      ['ポシェ、カエシテ！','ポシェ、ナイナッタ……','チャルノ、ポシェ！ カエセ！','ポシェ……モウ、トンナ……']
    ]
  },
  giftReturn:{
    lines:[
      ['わァ！ クマチャ、モドッタ！','チャルノ、クマチャ！ オカエリ！','クマチャ！ コッチ、オイデ！','クマチャ、イタ！ ヨカッタ！'],
      ['クマチャ！ マタ、イッショ！','オカエリ、クマチャ！ ギュッ！','クマチャ、ズット、イッショ！','チャルノ、クマチャ！ アッタカイ！']
    ],
    guarded:['クマチャ……モドッタ……？','クマチャ……コンド、イッショ、イイ？'],
    openingText:'戻ってきたクマのぬいぐるみに気づき、手を伸ばした。'
  },
  pochetteReturn:{
    lines:[
      ['わァ！ ポシェ、モドッタ！','ポシェ！ チャルノ、アッタ！','チャルノ、ポシェ！ ヨカッタ！','ピンクポシェ！ オカエリ！'],
      ['ポシェ、マタ、イッショ！','ポシェ、モドッタ！ ミテ！','チャルノ、ピンクポシェ！ ウレシイ！','ポシェ！ ココ、オイトク！']
    ],
    guarded:['ポシェ……モドッタ……？','ポシェ……コンド、モッテテ、イイ？'],
    openingText:'戻ってきたポシェットに気づき、顔を上げた。'
  },
  futonReturn:{
    lines:[
      ['わァ！ フワフワ、モドッタ！','フワフワ！ ココ、アッタ！','チャルノ、フワフワ！ ヨカッタ！','フワフワ、オカエリ！'],
      ['フワフワ！ マタ、ネンネ！','フワフワ、モドッタ！ アッタカイ！','フワフワ、ココ！ ウレシイ！','フワフワ、キモチイイ！ ヨカッタ！']
    ],
    guarded:['フワフワ……モドッタ……？','コンドハ、ココ、ネテ、イイ……？']
  }
};

export function itemSceneFor(action,counts,toyHeld){
  if(action==='toy')return toyHeld?'toyTaken':'toyShown';
  if(action==='takePochette')return 'pochetteTaken';
  if(action==='cape'&&counts.takeCape>0)return 'capeReturn';
  if(action==='sasumata'&&counts.takeSasumata>0)return 'sasumataReturn';
  if(action==='restore')return 'futonReturn';
  if(action==='gift'&&counts.gift>0)return 'giftReturn';
  if(action==='pochette'&&counts.pochette>0)return 'pochetteReturn';
  return null;
}

export function itemSceneDialogue(scene,kind,individual){
  const dialogue=itemScenes[scene]||null;
  // The scene pool replaces the default toy replies. Keep the gentle adult's loss line reachable.
  if(scene==='toyShown'&&kind==='normal'){
    const [opening,later]=dialogue.lines;
    return {...dialogue,lines:[opening,[...later,actionLines.normal.toy[1]]]};
  }
  if(!dialogue?.brazenLater||temperamentKeyFor(kind,individual)!=='brazen')return dialogue;
  const [opening,later]=dialogue.lines;
  return {...dialogue,lines:[opening,[...later.slice(0,-1),dialogue.brazenLater]]};
}
