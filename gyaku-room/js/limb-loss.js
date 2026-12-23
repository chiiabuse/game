// Bit names follow the SVG's left/right. Keep their saved values stable;
// human-facing reports use the creature's own left/right (opposite in a front view).
export const limbs={leftArm:1,rightArm:2,leftLeg:4,rightLeg:8,leftEar:16,rightEar:32,tail:64};
// Explicit selection only. Keep this bit out of random losses and the seven-part Buna check.
export const curlPart=128;
const lossChances={
  poke:{adult:.10,baby:.15},
  slap:{adult:.25,baby:.40},
  ballHit:{adult:.40,baby:.65},
  kick:{adult:.70,baby:1}
};
const partBits=Object.values(limbs);
export const allBodyParts=partBits.reduce((mask,limb)=>mask|limb,0);

export function hasUsableArm(kind,missingLimbs=0){
  const arms=limbs.leftArm|limbs.rightArm;
  return kind!=='buna'&&(missingLimbs&arms)!==arms;
}

export function supportsLimbLoss(kind){
  return ['evil','normal','red','white'].includes(kind);
}

export function pickRemainingPart(missing,random=Math.random){
  const remaining=partBits.filter(part=>!(missing&part));
  return remaining[Math.floor(random()*remaining.length)]||0;
}

export function readMissingLimbs(value,originalKind){
  const limit=originalKind==='white'?allBodyParts|curlPart:allBodyParts;
  return Number.isInteger(value)&&value>=0&&value<=limit?value:0;
}

// After a successful hit roll, draw up to three distinct remaining body parts.
export function rollLimbLoss(missing,action,baby=false,random=Math.random){
  if((missing&allBodyParts)===allBodyParts||!Object.hasOwn(lossChances,action))return missing;
  const chance=lossChances[action][baby?'baby':'adult'];
  if(random()>=chance)return missing;
  const amountRoll=random();
  const count=amountRoll<.75?1:amountRoll<.93?2:3;
  const remaining=partBits.filter(part=>!(missing&part));
  if(count>=remaining.length)return missing|allBodyParts;

  let next=missing;
  for(let selected=0;selected<count;selected++){
    const index=Math.floor(random()*remaining.length);
    const [part]=remaining.splice(index,1);
    next|=part;
  }
  return next;
}

const limbLossNames=[
  [limbs.leftArm|limbs.rightArm,'オテテ'],
  [limbs.leftLeg|limbs.rightLeg,'アンヨ'],
  [limbs.leftEar|limbs.rightEar,'オミミ'],
  [limbs.tail,'シッポ']
];

const limbLossPartNames=[
  [limbs.rightArm,'左腕'],[limbs.leftArm,'右腕'],
  [limbs.rightLeg,'左脚'],[limbs.leftLeg,'右脚'],
  [limbs.rightEar,'左耳'],[limbs.leftEar,'右耳'],[limbs.tail,'尻尾'],[curlPart,'巻き毛']
];
export function limbName(part){
  return limbLossPartNames.find(([bit])=>bit===part)[1];
}
export function limbLossDescription(newlyMissing){
  const names=limbLossPartNames.filter(([part])=>newlyMissing&part).map(([,name])=>name);
  return names.length?names.join('・')+'を失った。':'';
}

export function limbLossLine(newlyMissing,temperament){
  if(newlyMissing===curlPart)return 'エリーチョオケケシャン、ナイナッチャァァーー！ ビャァァーー！！';
  const names=limbLossNames.filter(([mask])=>newlyMissing&mask).map(([,name])=>name);
  const adjective=temperament==='brazen'?'プリチー':'';
  return names.length?`チャルノ、${adjective}${names.join('、')}、ナイナッタ……`:'';
}
