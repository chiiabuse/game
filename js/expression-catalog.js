import { limbs } from './limb-loss.js';

// ID pairs are independent: the detail view can mix a pose and an expression.
export const gestureExpressions={shieldEyes:'cry',
  headTilt:'puzzled',
  claspHands:'implore',
  shyRub:'bashful',
  askSoftly:'timid',
  marvel:'delighted',
  turnAway:'averted',
  clenchHands:'frustrated',
  recoil:'flinch',
  wipeTears:'sniffle',
  scanRoom:'searching',
  pumpArm:'determined',
  crossLegs:'uneasy',
  hideHands:'forcedSmile',
  cryShout:'outraged'};
export function gestureAvailable(pose,kind,missing){
  if(kind==='buna')return false;
  if(pose==='headTilt')return true;
  if(['askSoftly','crossLegs','hideHands','turnAway'].includes(pose)&&missing&(limbs.leftLeg|limbs.rightLeg))return false;
  return !(missing&(limbs.leftArm|limbs.rightArm));
}
