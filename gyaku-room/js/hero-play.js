import { limbs } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';

// Reviewed baby spellings: present literally rather than converting オマ a second time.
const babyHeroLines={
  modest:['チャリュ、ヒーリョー、ナリュ！','ニンゲンシャン、ミチェ！ ヒーリョー！','ミチェ！ チャリュ、ヒーリョー！'],
  brazen:['ピャーイ！ チャリュ、エリーチョヒーリョー！','チャリュ、チュヨイ！ マケナッ！','ヒーリョー！ オマ、トーバチュ！'],
  white:['エヒッ！ チャリュ、エリーチョヒーリョー！','ケヘッ！ チャリュ、チュヨイ！ マケナッ！','エヒヒッ！ ヒーリョー！ オマ、トーバチュ！']
};
export function babyHeroPreparation(){
  return {type:'babyHeroPrepare',duration:2,pose:'stand',face:'smile',fixedFace:true,text:'マントをつけ、胸元に手を寄せてヒーローごっこの準備をしている。',lines:[]};
}
export function babyHeroSteps(prepare,kind,individual){
  const modest=temperamentKeyFor(kind,individual)==='modest';
  return [prepare,
    {type:'babyHeroPatrol',duration:5,pose:'stand',face:'smile',fixedFace:true,text:'マントを揺らし、にこにこしながらヒーロー気取りで歩いている。',lines:[]},
    {type:'babyHeroFinish',duration:3,pose:'stand',face:modest?'smile':'smug',fixedFace:true,literal:true,prevoiced:true,text:'片腕を斜め上に突き上げ、ヒーローの決めポーズを取っている。',lines:babyHeroLines[kind==='white'?'white':modest?'modest':'brazen']}
  ];
}
export function babyHeroFrame(moment){
  switch(moment?.step?.type){
    case 'babyHeroPrepare':return 0;
    case 'babyHeroPatrol':return 1+Math.floor(Math.max(0,moment.age??0)*2)%2;
    case 'babyHeroFinish':return 3;
    default:return null;
  }
}
// A short rounded arm with a fixed root, mirrored when only the left arm remains.
export function babyHeroArmsSVG(fill,frame,missing,{interiorColor=null,clip='',white=false}={}){
  const right=!(missing&limbs.leftArm),left=!(missing&limbs.rightArm);
  if(!right&&!left)return '';
  const raised=frame===3;
  const arm=raised&&white?'M38 160 Q23 147 16 133 C10 119 27 113 34 124 Q44 139 54 147'
    :raised?'M58 157 C47 149 31 137 23 125 C16 114 20 103 29 104 C41 105 44 120 49 128 C57 138 67 143 73 146'
    :frame===2?'M69 153 C57 145 44 145 43 155 C42 166 59 172 74 165':'M69 153 C57 146 44 147 43 157 C42 168 59 174 74 165';
  const resting='M175 143 Q180 159 168 160 Q155 160 157 148';
  const mirror=right?'':'translate(208 0) scale(-1 1)';
  const stroke=interiorColor?'#000000':'#49302b';
  // Clip only elite clothing. Red babies retain the open lines on their black body.
  const lines=interiorColor?'<g data-inner-boundary="baby-hero"'+(clip?' clip-path="url(#'+clip+')"':'')+' fill="none" stroke="'+interiorColor+'" stroke-width="2.4"><g transform="'+mirror+'"><path d="'+arm+'"/>'
    +(right&&left?'<path d="M168 157 Q161 157 160 151"/>':'')+'</g></g>':'';
  return '<g data-pose-detail="baby-hero"><g transform="'+mirror+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4.5">'
    +(right&&left?'<path data-hero-arm="resting-left" d="'+resting+'"/>':'')
    +'<path data-hero-arm="'+(right?'right':'left')+'" d="'+arm+'"/></g>'+lines+'</g>';
}

// Adult and baby hero sequences share timing and patrol movement.
export function heroPlayPreparation(modest){
  return {type:'heroPlayPrepare',duration:2,pose:'stand',face:modest?'smile':'smug',fixedFace:true,text:'マントをつけ、床のさすまたを手に取って構えている。',lines:[]};
}
export function heroPlaySteps(prepare){
  const modest=prepare.face==='smile';
  return [prepare,
    {type:'heroPatrol',duration:5,pose:'stand',face:prepare.face,fixedFace:true,text:'マントを揺らし、さすまたを持ってヒーロー気取りで部屋を巡回している。',lines:modest
      ?['チャル、ヒーロー、ミタイ……！','サス、モッテ……パトロール！','ニンゲンサン、ミテ！ ヒーロー！']
      :['フッ！ チャル、エリートヒーロー！','チャル、パトロール！ ザコ、デテコイ！','マント！ サス！ チャル、ムテキ！']},
    {type:'heroPlayFinish',duration:3,pose:'stand',face:prepare.face,fixedFace:true,text:modest?'さすまたを斜め上へ構え、にっこりとヒーローの決めポーズを取っている。':'さすまたを斜め上へ構え、得意げにヒーローの決めポーズを取っている。',lines:[]}
  ];
}
// Reconstruct total sequence time so a large simulation step still travels only during patrol.
export function heroPatrolProgress(moment,seconds=0){
  let total=moment.age+seconds;
  for(let index=0;index<moment.index;index++)total+=moment.steps[index].duration;
  return Math.min(1,Math.max(0,(total-moment.steps[0].duration)/moment.steps[1].duration));
}

export function isHeroPatrol(type){
  return type==='heroPatrol'||type==='babyHeroPatrol';
}
