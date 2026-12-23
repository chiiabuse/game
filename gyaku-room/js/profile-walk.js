import { searchLegOrigin } from './search-motion.js';
import { allBodyParts } from './limb-loss.js';
import { isCrumbActivity } from './profile-data.js';

// These are presentation poses. They never change the destination, the movement clock or the save.
export const profileWalkFrames=12;
const walkRates={normal:16,evil:21,red:18,white:18,buna:9};
export const profileWalkRate=kind=>walkRates[kind];
export const isProfileWalk=pose=>pose==='walkLeft'||pose==='walkRight';
export const profileWalker=(kind,missing=0)=>kind==='buna'||(Object.hasOwn(walkRates,kind)&&!(missing&allBodyParts));
const profileFaces=new Set(['neutral','smile','cry','angry','alert','plead','smug','worried','content','relieved','scared','surprise']);
export const profileFaceAvailable=face=>profileFaces.has(face);

export function walkingProfile({kind,missing,face,x,y,target,key,free,fleeing,walkingToFuton,afterglow,trip,approachingToilet}){
  if(!profileWalker(kind,missing)||!profileFaceAvailable(face))return;
  // Timed walks keep their original heading through the last frame, including on the way back.
  let origin;
  if(trip){
    if(!approachingToilet||trip.assisted||trip.rough||trip.protest||trip.spot!=='sheet')return;
    origin=trip;
  }else if(afterglow){
    const {step,approachRoute,age}=afterglow;
    if(!approachRoute)return;
    if(step.type==='favoriteSearch'){
      origin=searchLegOrigin(approachRoute,age,step.duration);
      if(!origin)return;
    }else if(step.type==='windowApproach'||step.type==='waterApproach')origin=approachRoute;
    else return;
  }else if(!walkingToFuton&&!fleeing){
    if(!free||key!=='walk'&&key!=='blanket'&&!isCrumbActivity(kind,key))return;
  }

  const dx=target.x-(origin?.x??x),dy=target.y-(origin?.y??y);
  // Ordinary walks ease into their target. Ignore the slow final adjustment and depth-only moves.
  const lastStep=!origin&&free&&key==='walk'&&kind!=='evil';
  const minTravel=lastStep?11:kind==='red'||kind==='white'?17:32;
  if(Math.abs(dx)<minTravel||Math.abs(dx)<Math.abs(dy)*.8)return;
  return dx<0?'walkLeft':'walkRight';
}
