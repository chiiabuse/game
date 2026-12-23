import { curlPart, supportsLimbLoss } from './limb-loss.js';
import { crawlProfileRoots } from './limb-root-art.js';
import { profileWalkFrames } from './profile-walk.js';
import { injuryStage, injurySVG } from './injury-art.js';
import { ribbonSVG } from './ribbon-art.js';

export const adultProfileHead='M47 147 C27 134 16 118 17 96 C18 62 40 34 84 25 C78 16 82 4 92 2 C102 0 110 9 108 19 C152 20 186 49 190 89 C192 105 187 118 178 128';
export const babyProfileHead='M39 145 C18 132 9 112 12 88 C16 55 44 34 87 23 C81 14 86 4 95 3 C105 2 113 11 111 20 C154 20 190 46 195 86 C197 108 191 125 178 137';

// A single left-facing outline. Frame zero is the sample stance used in details.
// The near foot joins the belly and the far foot passes behind it.
export function profileWalkArt(kind,pose,frame,damage,ribbon,features,detailColor,layers){
  const wide=kind==='evil';
  const phase=frame*Math.PI*2/profileWalkFrames;
  const swing=Math.sin(phase);
  const stride=Math.round(swing*(wide?24:15));
  const crossing=Math.cos(phase);
  const lift=Math.round(wide?7*Math.max(0,crossing)*Math.abs(swing):12*Math.max(0,-crossing)**2);
  const farLift=Math.round(wide?7*Math.max(0,-crossing)*Math.abs(swing):11*Math.max(0,crossing)**2);
  const angle=Math.round(swing*(wide?43:32));
  const near=122+stride,far=116-stride;
  const tail='<circle cx="168" cy="176" r="9" stroke-width="3.5"/>';
  // Move the attachment partway along the curve so a large step keeps its thickness.
  const root=Math.round(stride*.52);
  const foot=`<path d="M${106-root} 191 Q${far-8} ${214-farLift} ${far} ${214-farLift}
    Q${far+8} ${216-farLift} ${129-root} 191Z"/>`;
  const outline=`${adultProfileHead}
    Q174 186 ${134+root} ${199-root*.4}
    L${near+6} ${211-lift} Q${near} ${222-lift} ${near-6} ${211-lift}
    L${116+root} ${202-root*.12} C86 204 65 184 50 155`;
  const stage=injuryStage(damage);
  const wounds=stage?'<g transform="translate(16 6) scale(.86 .94)">'+injurySVG(stage,'head')+'</g>'
    +'<g transform="translate(47 4) scale(.62 .98)">'+injurySVG(stage,'body')+'</g>':'';
  const handFill=layers?(detailColor?'#000000':'#fffefd'):'none';
  const arm=`<path transform="rotate(${angle} 110 150)" d="M102 151 C99 159 95 166 98 169 C103 175 113 165 118 156" fill="${handFill}"/>`;
  const hand=detailColor?`<g data-inner-boundary="limb" fill="none" stroke="${detailColor}" stroke-width="3.2">${arm}</g>`:arm;
  // The ribbon stays on her left (screen right head-on). In right profile the
  // near ear occludes it. Draw it outside the mirror so the knot never flips.
  const right=pose==='walkRight';
  const direction=right?' transform="translate(208 0) scale(-1 1)"':'';
  const body=`<g data-profile="${pose}"${direction}>${tail}${foot}<path d="${outline}"/>${wounds}${features}${layers?.cape??''}${layers?.hat??''}${hand}</g>`;
  if(!ribbon)return body;
  return right?ribbonSVG(112,14,-6)+body:body+ribbonSVG(97,18,6);
}

// Baby clothes and facial features are supplied only by the illustrated edition.
function youngProfile(pose,contents){
  const mirror=pose==='walkRight'||pose==='watchRight'?' transform="translate(208 0) scale(-1 1)"':'';
  return `<g ${pose==='sideSip'||pose==='sideMeal'||pose==='watchLeft'||pose==='watchRight'?'data-side-activity':'data-profile'}="${pose}"${mirror}>${contents}</g>`;
}
export function profileCurl(white,missing,detail){
  if(!white||missing&curlPart)return '';
  const edge=detail?' data-white-curl="true" stroke="'+detail+'"':'';
  return '<path'+edge+' d="M60 45 C47 45 45 60 55 62 C65 65 70 55 64 51 L60 53" fill="none" stroke-width="4.5"/>';
}
export function babyWalkArt(kind,pose,frame,damage,missing,face,detail,clothes,layers){
  const white=kind==='white';
  const phase=frame*Math.PI*2/profileWalkFrames,swing=Math.sin(phase),up=-Math.cos(phase);
  const stride=Math.round(swing*(white?19:14)),root=Math.round(stride*.54);
  const n=118+stride,f=111-stride,fy=214-Math.round(9*Math.max(0,-up)**2),ny=211-Math.round(9*Math.max(0,up)**2);
  const far=`M${100-root} 190 Q${f-8} ${fy} ${f} ${fy} Q${f+8} ${fy+1} ${124-root} 190Z`;
  const tail='<circle cx="170" cy="173" r="9.5" stroke-width="3.5"/>';
  const head=babyProfileHead;
  const belly=`Q171 185 ${129+root} ${200-root*.34} L${n+7} ${ny} Q${n} ${ny+12} ${n-7} ${ny} L${109+root} ${203-root*.08} C75 205 51 183 43 153`;
  const body=white&&clothes?clothes(head,belly,far):`<path d="${far}"/><path d="${head} ${belly}"/>`;
  const stage=injuryStage(damage);
  const marks=stage?'<g transform="translate(18 7) scale(.84 .94)">'+injurySVG(stage,'head')+'</g>'
    +(white?'':'<g transform="translate(47 7) scale(.62 .96)">'+injurySVG(stage,'body')+'</g>'):'';
  const stroke=detail?' data-inner-boundary="limb" fill="none" stroke="'+detail+'" stroke-width="3.4"':'';
  const arm=`<g${stroke} transform="translate(0 ${white?8:0}) rotate(${Math.round(swing*(white?34:24))} 115 156)"><path d="M108 158 C105 165 102 171 106 173 C111 176 119 168 122 161" fill="${layers?(detail?'#000000':white?'#fffefd':'#f7c9ce'):'none'}"/></g>`;
  return youngProfile(pose,tail+body+marks+profileCurl(white,missing,detail)+'<g transform="translate(-4 0)">'+face+'</g>'+(layers?.cape??'')+(layers?.hat??'')+arm);
}

const crawlOutline='M38 212 C19 211 10 200 9 181 C7 141 35 103 79 98 C114 94 144 110 155 141 C185 146 201 166 201 190 Q201 210 178 212 Q108 215 38 212Z';
export function bunaWalkArt(pose,frame,damage,missing,original,ribbon,face,detail,clothes,layers){
  // Anchor the belly to the floor throughout the contraction.
  const q=Math.sin(frame*Math.PI*2/profileWalkFrames);
  const transform=`translate(${104+4*q} 213) scale(${1+.08*q} ${1-.08*q}) translate(-104 -213)`;
  const white=original==='white';
  const skin='<path d="'+crawlOutline+'"/>'+(white&&clothes?clothes(crawlOutline):'');
  const roots=supportsLimbLoss(original)?crawlProfileRoots(crawlOutline):'';
  const stage=injuryStage(damage);
  const marks=stage?'<g transform="translate(11 99) scale(.75 .66)">'+injurySVG(stage,'head')+'</g>'
    +(white?'':'<g transform="translate(100 74) scale(.56 .62)">'+injurySVG(stage,'body')+'</g>'):'';
  const head='<g transform="translate(-5 73) scale(.915 .96)">'+profileCurl(white,missing,detail)+face+'</g>';
  const right=pose==='walkRight'||pose==='watchRight';
  const bow=ribbon?ribbonSVG(83,right?93:103,right?-6:6):'';
  return youngProfile(pose,`<g transform="${transform}">${right?bow:''}${skin}${roots}${marks}${head}${layers?.cape??''}${layers?.hat??''}${right?'':bow}</g>`);
}
