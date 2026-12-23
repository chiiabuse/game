import { limbs } from './limb-loss.js';

// Two separate strokes keep the same limb mask as the standing poses.
export function flailingArms(frame){
  return frame
    ?'M31 148 Q10 149 15 171 Q20 179 36 157 M175 144 Q181 113 191 116 Q202 119 183 154'
    :'M31 144 Q25 113 15 116 Q4 119 23 154 M175 148 Q196 149 191 171 Q186 179 170 157';
}
export function groomingArms(frame){
  const lift=Math.round(9*Math.sin(frame*Math.PI/4));
  return 'M35 146 Q21 138 35 '+(114+lift)+' C47 '+(101+lift)+' 61 '+(115+lift)+' 50 '+(128+lift)+' L45 145'
    +' M172 146 Q186 138 172 '+(114-lift)+' C160 '+(101-lift)+' 146 '+(115-lift)+' 157 '+(128-lift)+' L162 145';
}

// Each window shows only a short section of the existing silhouette stroke.
const standingRoots=[
  [limbs.leftArm,25,143,19,15],[limbs.rightArm,160,143,24,15],
  [limbs.leftLeg,55,197,25,13],[limbs.rightLeg,132,197,25,13],
  [limbs.tail,145,179,30,14]
];
const seatedRoots=[
  [limbs.leftArm,16,158,25,16],[limbs.rightArm,161,158,26,16],
  [limbs.leftLeg,36,187,34,17],[limbs.rightLeg,136,187,35,17],
  [limbs.tail,161,174,25,13]
];
const crouchingRoots=[
  [limbs.leftArm,23,166,25,17],[limbs.rightArm,159,166,24,17],
  [limbs.leftLeg,34,192,34,17],[limbs.rightLeg,138,192,33,17],
  [limbs.tail,161,183,25,17]
];
const proneRoots=[
  [limbs.leftArm,5,182,27,17],[limbs.rightArm,169,181,27,17],
  [limbs.leftLeg,46,204,25,10],[limbs.rightLeg,130,204,24,10],
  [limbs.tail,172,192,31,16]
];
const collapsedRoots=[
  [limbs.leftEar,43,91,20,14],[limbs.rightEar,136,93,22,15],
  [limbs.leftArm,21,187,20,15],[limbs.rightArm,108,204,22,12],
  [limbs.leftLeg,48,205,24,12],[limbs.rightLeg,187,200,23,11],
  [limbs.tail,201,171,18,28]
];
const supineRoots=[
  [limbs.leftEar,25,25,19,23],[limbs.rightEar,102,18,23,19],
  [limbs.leftArm,132,40,17,18],[limbs.rightArm,113,123,22,15],
  [limbs.leftLeg,170,126,22,14],[limbs.rightLeg,207,46,19,20],
  [limbs.tail,227,98,16,18]
];

function croppedOutline(outline,roots,missing,id,transform=''){
  const windows=roots.filter(([part])=>missing&part);
  if(!windows.length)return '';
  const clips=windows.map(([,x,y,w,h])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>').join('');
  return '<g data-missing-roots="true" transform="'+transform+'"><defs><clipPath id="'+id+'">'+clips+'</clipPath></defs>'
    +'<path d="'+outline+'" clip-path="url(#'+id+')" fill="none" stroke="#a63e48"/></g>';
}

// A converted Buna retains the visible near-side loss marks. Native Buna have none.
const crawlRoots=[
  [limbs.leftEar,60,94,17,12],[limbs.leftArm,43,207,20,11],
  [limbs.leftLeg,157,207,19,11],[limbs.tail,195,176,10,14]
];
export function crawlProfileRoots(outline){
  return croppedOutline(outline,crawlRoots,limbs.leftEar|limbs.leftArm|limbs.leftLeg|limbs.tail,'crawl-limb-roots');
}
export function collapsedLimbRootsSVG(outline,missing){
  return croppedOutline(outline,collapsedRoots,missing,'collapsed-limb-roots');
}
export function supineLimbRootsSVG(outline,missing){
  return croppedOutline(outline,supineRoots,missing,'supine-limb-roots');
}

export function bodyLimbRootsSVG(outline,pose,missing){
  const roots=pose==='prone'?proneRoots:pose==='crouch'?crouchingRoots:pose==='sit'?seatedRoots:standingRoots;
  return croppedOutline(outline,roots,missing,'body-limb-roots');
}

export function earRootsSVG(head,headTransform,white,missing){
  const roots=white?[[limbs.leftEar,47,23,21,13],[limbs.rightEar,136,20,26,16]]
    :[[limbs.leftEar,49,14,23,17],[limbs.rightEar,131,12,24,18]];
  return croppedOutline(head,roots,missing,'ear-roots',headTransform);
}
