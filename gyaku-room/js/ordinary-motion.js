import { crumbGrip, crumbMotion, crumbScoop } from './crumb-motion.js';
import { seasonClips, seasonLimbArt } from './season-motion.js';
import { defaultOpeningDuration } from './impact-timing.js';
import { mealGrip } from './profile-activity.js';
import { feedingEatSeconds, feedingBites } from './feeding.js';
import { limbs, hasUsableArm } from './limb-loss.js';
import { isFingerSucking, isCrumbActivity } from './profile-data.js';

import { lastMotionFrame, walkStopDistance, propReachDistance, gesture, ramp, travelBeat, scentMotion, winterShiver } from './daily-motion.js';
export { lastMotionFrame, walkStopDistance } from './daily-motion.js';

// Internal drawing clips do not add activities or saved states.
const liftFrame=lastMotionFrame/2;
const armReach={adult:19,baby:17,side:26,sideRoot:36};
const steppingClips=new Set(['tiptoe','march']);
const ordinaryBases={
  swatLeft:'sit',swatRight:'sit',castAside:'sit',mealBite:'sit',snackBite:'sit',tuck:'stand',tuckLow:'crouch',talkBack:'stand',reachDish:'stand',greet:'stand',
  sniffLeft:'stand',sniffRight:'stand',tiptoe:'stand',march:'stand',rubCheeks:'sit',wipeMouth:'stand',
  restPaws:'sit',pickUp:'sit',scatter:'sit',gather:'sit',inspectCrumb:'sit',patBed:'sit',pullBed:'sit',hugBed:'sit',
  wave:'stand',protest:'stand',callMother:'stand',stretchUp:'stand',stretchOut:'stand',springOpen:'stand',
  bow:'stand',bowLow:'crouch',bowSit:'sit',warm:'stand',warmLow:'crouch',warmSit:'sit',
  hungry:'stand',hungryLow:'crouch',hungrySit:'sit',ask:'stand',pride:'stand',prideSit:'sit'
};
export const ordinaryAnimations=Object.fromEntries(Object.keys(ordinaryBases).map(name=>
  [name,{frames:lastMotionFrame+1,rate:1}]));
// Use the active behavior's clock; no timers or random draws in the renderer.
// A quick double push, a pause with both paws up, then one last push.
export function protestMotion(age){
  const t=age%2.85;
  const press=gesture(t,.14,.26,.47)+.92*gesture(t-.38,.12,.36,.71)+gesture(t-1.57,.19,.46,.87);
  const brace=gesture(t,.23,2.21,2.78);
  const strain=press*Math.sin(31*t);
  return {clip:'protest',frame:Math.round(lastMotionFrame*(.36*brace+.64*press)),
    dip:.025*press,tilt:-.035*brace+.013*strain,height:1-.046*press,width:1+.02*press};
}
// Share the painter's stopping distance and first non-resting scoop frame
// with the simulation, including mouth-only feeding when arms are absent.
export function reachingForCrumb(distance,age){
  return distance<=propReachDistance&&Math.round(lastMotionFrame*crumbScoop(age)/2)>0;
}

export function ordinaryMotion(kind,key,age,brazen,distance,missing=0){
  if(isFingerSucking(kind,key))return;
  const baby=kind==='red'||kind==='white';
  const low=!hasUsableArm(kind,missing);
  const time=age*(baby?1.22:1);
  const amplitude=baby?1.18:1;
  const beat=Math.sin(time*Math.PI*2);
  let clip,progress=0,tilt=0,height=1,width=1,dip=0;
  if(isCrumbActivity(kind,key))key='crumb';
  // Let the existing distance controller move the character before touching a prop.
  if((key==='crumb'||key==='blanket')&&distance>propReachDistance)key='walk';
  switch(key){
    case 'sniff':
      if(kind==='red')return;
      return scentMotion(kind,age,low);
    case 'walk': {
      if(distance<=walkStopDistance)return;
      const stride=travelBeat(kind,distance);
      const step=kind==='evil'?Math.sin(time*Math.PI*2.6):stride.swing;
      if(kind!=='evil')height+=kind==='white'?.035*stride.weight:-.043*stride.settle;
      clip=brazen?'march':'tiptoe';
      progress=(1+step)/2;
      tilt=step*(brazen?.055:.026);
      if(kind==='buna'){
        width=1+step*.085;
        height-=step*.08;
      }
      break;
    }
    case 'wash': {
      const t=time%4.65;
      const active=gesture(t,.56,2.45,3.84);
      clip='wipeMouth';
      progress=active*(.72+.28*Math.sin(Math.min(t,2.55)*7));
      tilt=active*.062*beat;
      if(low){
        const wipe=gesture(t-.52,.42,1.89,2.43);
        return {clip:null,frame:0,tilt:-.09*active,height:1-.18*active,width:1+.07*active,
          dip:.026*active,shiftX:10*wipe*Math.sin(t*6)};
      }
      break;
    }
    case 'crumb':return crumbMotion(kind,age,low);
    case 'blanket': {
      const t=time%4.6;
      clip=kind==='red'?'hugBed':kind==='evil'?'pullBed':'patBed';
      const choose=kind==='white'?gesture(time,.74,1.43,2.08):0;
      if(clip==='hugBed')progress=ramp(2,3.5,age);
      if(clip==='pullBed')progress=gesture(t,.96,1.82,3.34);
      if(clip==='patBed')progress=gesture(t,.4,2.9,3.35)*(.53-.47*Math.cos(t*7))*(1-.88*choose);
      if(low)progress=gesture(t,1.16,3.12,4.35);
      height-=progress*(low?.14:clip==='hugBed'?.095:.055);
      tilt=.087*choose+progress*(low?-.09:clip==='hugBed'?beat*.035:-.035);
      if(low)return {clip:null,frame:0,height,width:1+.05*progress,dip:.025*progress,tilt,bed:progress};
      break;
    }
    case 'look': {
      const t=time%5;
      const active=gesture(t,.85,2.6,3.6);
      if(kind==='evil')return protestMotion(age);
      clip=kind==='red'?'callMother':'wave';
      progress=active*(.78+.22*Math.sin(t*(brazen?9:6)));
      tilt=active*(Math.floor(time/5)%2?-1:1)*(brazen?.055:.095);
      if(kind==='normal'){
        const wait=gesture(t,.7,3.15,4.28);
        height+=wait*.052;
        tilt=.06*wait;
        progress=gesture(t-1.38,.44,1.62,2.2)*(.78+.22*Math.cos(8*t));
      }
      if(kind==='buna'){
        const gaze=gesture(t,.85,2.3,4.67);
        height+=gaze*.105;
        tilt=.075*gaze;
      }
      break;
    }
    case 'stretch': {
      clip=kind==='evil'?'stretchOut':'stretchUp';
      const reach=gesture(time-.5,1.8,4,5.8);
      const settle=gesture(time-5,.9,1,1.8);
      progress=clip==='stretchOut'?(.72+.28*ramp(3.5,4.25,time))*(ramp(.5,2.3,time)-ramp(5,6.3,time)):reach;
      const brace=gesture(time,.36,.45,.99);
      const exhale=gesture(time-3.38,.72,1.09,1.75);
      height+=reach*.085-settle*(kind==='buna'?.093:.046)-brace*.038-exhale*.032;
      if(kind==='evil')tilt=.06*(gesture(time-1,.76,1.45,2.2)-gesture(time-3.2,.58,1.17,2));
      if(kind==='red')height+=.047*gesture(time-6.5,.46,.46,.88);
      if(kind==='white')height+=.054*gesture(time-6.32,.52,1.77,2.52);
      if(kind==='buna')width+=.072*settle;
      width+=reach*(kind==='buna'?.085:-.03);
      break;
    }
    default:return;
  }
  if(kind==='buna'||low&&!steppingClips.has(clip))clip=null;
  return {clip,frame:Math.round(lastMotionFrame*progress),tilt:tilt*amplitude,height:1+(height-1)*amplitude,width,dip};
}

// Small gestures share the current activity or speech clock. Never advance simulation state.
export function isApologyLine(text){
  return /ゴメナ|ゴミェナ|シニタ|シニチャ|(?:^|[ …、！])(?:セ|シェ)ー*ッ/.test(text);
}
function bearGrip(frame,baby){
  // The bear and paws use the same nine positions, even when a frame is skipped.
  const lift=Math.min(1,frame/liftFrame);
  const sway=Math.max(0,frame-liftFrame)/liftFrame;
  return {x:103+16*(2*sway-1),y:190-(baby?22:34)*lift,tilt:.14*(2*sway-1)};
}
export function gestureMotion(kind,action,pose,age,missing=0){
  const noArms=!hasUsableArm(kind,missing);
  const baby=kind==='red'||kind==='white';
  const low=pose==='crouch',sit=pose==='sit';
  let clip=null,progress=0,height=1,tilt=0,shiftX=0;
  switch(action){
    case 'apology': {
      if(age<=0||age>=3.6||!['stand','fists','sit','crouch','rise','curl'].includes(pose))return;
      const clasp=gesture(age,.36,3.15,3.6);
      const bow=clasp*(.5-.5*Math.cos(age*Math.PI*2/1.1));
      clip=low?'bowLow':sit?'bowSit':'bow';
      progress=clasp;
      height-=.035*clasp+.14*bow;
      tilt=-.045*bow;
      break;
    }
    case 'hunger': {
      const reach=.64*gesture(age,1.38,2.51,3.16)+gesture(age-3.64,.63,1.59,2.23);
      clip=low?'hungryLow':sit?'hungrySit':'hungry';
      progress=reach*(.91+.09*Math.sin(age*17));
      height-=.07*(1-reach);
      tilt=.053*reach*Math.sin(age*3);
      break;
    }
    case 'peek': {
      const peek=gesture(age%7-1.6,1.25,2.6,3.25);
      shiftX=-(baby?51:67)*peek;
      tilt=-.085*peek;
      height+=.045*peek;
      break;
    }
    case 'cold': {
      if(pose==='reach')return gestureMotion(kind,'ask',pose,age,missing);
      if(pose==='stomp')return;
      const rub=gesture(age%3.6-.65,.28,1.63,2.1);
      const shake=winterShiver(age);
      clip=low?'warmLow':sit?'warmSit':'warm';
      progress=.5+.5*rub*Math.sin(age*13);
      height-=.027+shake*(.034+.017*Math.sin(age*21));
      tilt=.02*rub*Math.sin(age*9);
      break;
    }
    case 'cuddle':
    case 'toyPride': {
      if(noArms)return;
      // Hold the bear close; only a boast swings it from side to side.
      const holding=action==='cuddle';
      const lift=holding?1:gesture(age,1.35,5.9,7);
      const swing=holding||age<1.35?0:.5-.5*Math.cos((age-1.35)*Math.PI*4/4.55);
      const frame=Math.round(liftFrame*lift*(1+(age<5.9?swing:0)));
      return {clip:sit?'prideSit':'pride',frame,tilt:0,height:1,width:1,dip:0,bear:bearGrip(frame,baby)};
    }
    case 'guard': {
      if(kind==='red')return gestureMotion(kind,'watch',pose,age,missing);
      const startled=gesture(age-.67,.2,.59,1.04);
      const recover=gesture(age-2.81,.68,.99,1.64);
      const judge=gesture(age-1.4,1.13,2.62,3.84);
      const turn=kind==='evil'?startled-judge:startled-.33*recover;
      tilt=turn*(kind==='buna'?.032:.085);
      shiftX=turn*6;
      height-=startled*(kind==='buna'?.12:.045);
      break;
    }
    case 'watch': {
      const scan=age%5.5;
      const side=gesture(scan-.35,.55,1.3,1.9)-gesture(scan-2.8,.52,1.4,2);
      tilt=.083*side;
      shiftX=5*side;
      break;
    }
    case 'ask':
      if(noArms)return;
      clip='ask';
      progress=.5+.5*gesture(age%2.3,.28,1.35,1.75)*Math.sin(age*18);
      break;
    default:return;
  }
  return {clip:noArms?null:clip,frame:Math.round(lastMotionFrame*progress),height,width:1,tilt,dip:0,shiftX};
}

// Use the command clock for the actor, food and hand. No independent timers.
export function commandMotion(kind,reaction,pose,face,brazen,missing=0){
  if(!reaction||reaction.poisonImmobile||reaction.startedInDespair||
    ['prone','flat','collapsed','supine'].includes(pose))return;
  const {action,age}=reaction;
  const buna=kind==='buna';
  const noArms=!hasUsableArm(kind,missing);
  let clip=null,progress=0,tilt,height=1,dip=0,relaxed=false;
  switch(action){
    case 'gift':
      if(reaction.phase>0)return gestureMotion(kind,'cuddle',pose,age,missing);
      return;
    case 'yanpaaFeed':case 'feed':case 'snack': {
      const snack=action==='snack';
      const t=age-(snack?defaultOpeningDuration:reaction.feeding?.arrival);
      const duration=reaction.feeding?.chew??feedingEatSeconds;
      if(!(t>=0&&t<duration)||reaction.phase===0)return;
      // In sync with the five portions of the cream puff.
      const cycle=t*feedingBites/duration;
      const bite=cycle%1;
      // Hesitate over the first mouthful only. The five bites keep their clock.
      const reluctant=(reaction.foodType==='disciplineFeed'||action==='yanpaaFeed')&&cycle<1;
      const hesitation=reluctant?ramp(.35,.51,bite)*(1-ramp(.67,.93,bite)):0;
      progress=reluctant?gesture(bite,.36,.74,1)-.16*hesitation:gesture(bite,.39,.63,1);
      if(!snack&&pose==='sideMeal'){
        const frame=Math.round(lastMotionFrame*progress);
        // The paw returns empty after the bite. Buna eats directly from the bowl.
        const morsel=!buna&&!(action==='yanpaaFeed'&&noArms)&&frame>0&&bite<.52?mealGrip(frame/lastMotionFrame,kind):null;
        return {clip:'sideMeal',frame,tilt:.052*hesitation,height:1,width:1,dip:0,morsel};
      }
      clip=snack?'snackBite':'mealBite';
      const chew=progress*Math.sin(4*Math.PI*cycle);
      height+=.028*chew;
      dip=(1-progress)*(noArms?.067:.025);
      tilt=snack?.018*chew:-.082*(1-progress)+.018*chew+.053*hesitation;
      break;
    }
    case 'pet': {
      if(age>=6||reaction.memory?.key==='hand'&&reaction.phase===0||
        !['smile','content','relieved','neutral','smug'].includes(face))return;
      const contact=gesture(age,.5,5.5,6);
      tilt=contact*Math.sin(age*4)*(buna?.055:.037);
      dip=contact*(.012+.009*Math.cos(age*8));
      relaxed=contact>.55&&face!=='relieved';
      break;
    }
    case 'scold': {
      // A contextual single stamp already has its own stop and restart.
      if(age===0||reaction.scoldResponse?.stomp||age>=5)return;
      const active=gesture(age,.28,3.85,5);
      if(brazen&&pose!=='crouch'&&pose!=='curl'){
        clip='talkBack';
        const push=protestMotion(age);
        progress=active*push.frame/lastMotionFrame;
        tilt=active*push.tilt;
        height+=active*(push.height-1);
      }else{
        clip=pose==='crouch'?'tuckLow':'tuck';
        progress=active*(.92+.08*Math.sin(age*13));
        height-=progress*(buna?.15:.095);
        tilt=active*.024*Math.sin(age*15);
      }
      break;
    }
    case 'tease': {
      const hidden=age-defaultOpeningDuration;
      if(hidden>=1.1)return;
      // Hold the last reach briefly when the dish disappears, then draw back.
      progress=gesture(age,1.35,defaultOpeningDuration+.52,defaultOpeningDuration+1.1);
      clip='reachDish';
      tilt=progress*(buna?.14:.087);
      height+=progress*.044;
      break;
    }
    case 'ignore': {
      if(age>=3.6)return;
      const envelope=gesture(age,.33,1.55,3.6);
      const wave=Math.sin(12*age-1.45*age*age);
      progress=envelope*(.65+.35*wave);
      clip='greet';
      tilt=envelope*.065*wave;
      height+=.05*progress-.05*ramp(1.55,3.1,age)*(1-ramp(3.1,3.6,age));
      break;
    }
    default:return;
  }
  const frame=Math.round(lastMotionFrame*progress);
  const motion={clip:noArms?null:clip,frame,tilt,height,width:1,dip,relaxed};
  if(motion.clip==='mealBite'&&frame>0&&frame<lastMotionFrame){
    const p=frame/lastMotionFrame;
    const white=kind==='white';
    const [,,px,py]=white?whiteMealArm(p):armTargets(clip,p,1);
    const x=white?px+4:px;
    motion.morsel={x:missing&limbs.leftArm?206-x:x,y:py-(white?8:9)};
  }
  return motion;
}

// The white stroke defines the size of a paw against the black body.
// Ease back to the old inset near the sides and floor to keep the black rim.
function pawInset(x,y,tx,ty,edgeInset){
  const side=Math.min(x,tx,206-x,206-tx);
  const clearance=Math.min(side-armReach.sideRoot,(190-Math.max(y,ty))*.75);
  const overlap=Math.max(0,Math.min(1,clearance/10));
  return edgeInset-(edgeInset-.5)*overlap;
}
// Round the paw and leave the shoulder open. Both editions use the same attachment points.
function pawPath(x,y,tx,ty,r,inset=0){
  if(inset)r-=pawInset(x,y,tx,ty,inset);
  const d=Math.hypot(tx-x,ty-y)||1;
  const u=(tx-x)/d,v=(ty-y)/d;
  const point=(a,b)=>Math.round(x+a*u-b*v)+' '+Math.round(y+a*v+b*u);
  return 'M'+point(0,-r)+' Q'+point(d*.52,-r-2)+' '+point(d,-r)
    +' C'+point(d+r*1.33,-r)+' '+point(d+r*1.33,r)+' '+point(d,r)
    +' Q'+point(d*.55,r+2)+' '+point(0,r);
}
function armTargets(clip,p,side,baby){
  const wave=(2*p-1)*side;
  const left=side===1;
  switch(clip){
    case 'sniffLeft':case 'sniffRight': {
      const bend=p*(left===(clip==='sniffLeft')?1:.48);
      return [39,149+4*bend,36+14*bend,167-26*bend];
    }
    case 'protest':return [38,153-15*p,40+18*p,166-(left?39:35)*p];
    case 'march':case 'tiptoe': {
      const wide=clip==='march';
      return [37,150,22+wave*(wide?10:9),165-(wide?12:6)*Math.abs(wave)];
    }
    case 'bow':case 'bowLow':case 'bowSit': {
      const y=clip==='bowLow'?178:clip==='bowSit'?166:153;
      return [55,y,57+36*p,y+13-15*p];
    }
    case 'warm':case 'warmLow':case 'warmSit': {
      const y=clip==='warmLow'?177:clip==='warmSit'?164:155;
      return [60,y+10,92+wave*3,y-4+side*4-wave*6];
    }
    case 'hungry':case 'hungryLow':case 'hungrySit': {
      const y=clip==='hungryLow'?187:clip==='hungrySit'?181:177;
      return [56,y-18,88-34*p,y-40*p];
    }
    case 'ask':return [36,144,21+wave*4,118+wave*4];
    case 'pride':case 'prideSit': {
      const grip=bearGrip(lastMotionFrame*p,baby);
      return [48,164,73+side*(grip.x-103),grip.y-side*grip.tilt*25];
    }
    case 'greet':return [37,150,left?31-17*p:30,168-(left?58:6)*p];
    case 'swatLeft':case 'swatRight': {
      if(left!==(clip==='swatLeft'))return [51,160,65,172];
      return [48,155,40+6*p,123+86*p];
    }
    case 'castAside': {
      // Reach low, pull close, then sweep the paws out on release.
      const lift=Math.min(1,p*2),sweep=Math.max(0,p*2-1);
      return [52,164,68+14*lift-(left?60:26)*sweep,198-37*lift-25*sweep];
    }
    case 'mealBite':return [54,165,52+36*p,198-63*p];
    case 'snackBite':return [51,165,53+14*p,187-39*p];
    case 'tuck':case 'tuckLow': {
      const y=clip==='tuckLow'?181:155;
      return [49,y,48+38*p,y+15-20*p];
    }
    case 'talkBack':return [38,148,18,162-(left?37:32)*p];
    case 'reachDish':return left?[56,153,46+51*p,166-8*p]:[40,149,38-26*p,166-9*p];
    case 'wave':return [36,149,16,155-(left?37:4)*p];
    case 'callMother':return [47,151,52+p*11,163-p*45];
    case 'springOpen': {
      const a=.91-.82*p;
      return [44,157,44-19.5*Math.cos(a),157+19.5*Math.sin(a)];
    }
    case 'stretchUp':case 'stretchOut': {
      // Rotate short arms from the torso, below the cheeks and clear of the bib.
      const x=44,y=166;
      const angle=.52-(clip==='stretchOut'?.74:1.32)*p;
      return [x,y,x-armReach.side*Math.cos(angle),y+armReach.side*Math.sin(angle)];
    }
    case 'wipeMouth': {
      const sweep=left?p:0;
      return [53,152,59+55*sweep,164-43*Math.min(1,sweep*2)];
    }
    case 'restPaws':return [60,164,70+18*p,170-32*p];
    case 'rubCheeks':return [55,157,70-15*p,170-54*p];
    case 'scatter':return [53,164,60+26*p,185-44*p];
    case 'patBed':return [53,164,63+6*p,183+22*p];
    case 'pullBed':case 'hugBed':return [49,165,67+16*p,200-30*p];
    case 'pickUp':case 'gather':case 'inspectCrumb': {
      const grip=crumbGrip(clip,p);
      return [grip.x-12,164,grip.x,grip.y];
    }
  }
}
// The white baby's collar stays visible below the cheeks. Move the food with
// the same short arc as the paw, and let the head meet it at the last frame.
function whiteMealArm(p){
  return [57+18*p,175+2*p,44+46*p-21*Math.sin(Math.PI*p),192-39*p];
}
function armArc(x,y,r,angle){
  return [x,y,x+r*Math.cos(angle),y-r*Math.sin(angle)];
}
function armPoints(clip,p,side,baby,white=false){
  // These arcs already start on the clothing. Sliding the root would detach it.
  if(white){
    if(clip==='greet'&&side===1)return armArc(42-p,156-6*p,20+10*p,Math.PI+.85-1.96*p);
    if(clip==='hungryLow')return armArc(62,187,23+2*p,.13+1.75*p);
    if(clip==='mealBite')return whiteMealArm(p);
    if(clip==='protest')return armArc(43,154,18+7*p,-1.28+(side===1?2.18:2.05)*p);
    if(clip==='warmLow'){
      const rub=(2*p-1)*side;
      return [68,190,94+rub*2,179+rub*6];
    }
  }
  // Keep the paw at its contact point. Slide the shoulder on other long reaches.
  const target=armTargets(clip,p,side,baby);
  // Stretch already respects the reach limit. Sliding its shoulder would break the arc.
  if(clip==='stretchUp'||clip==='stretchOut'||clip==='springOpen')return target;
  const [x,y,tx,ty]=target;
  // Keep the open ends of side gestures inside the body outline.
  if(tx<armReach.sideRoot){
    const rootX=armReach.sideRoot;
    const span=Math.sqrt(Math.max(0,armReach.side**2-(rootX-tx)**2));
    return [rootX,ty+Math.max(-span,Math.min(span,y-ty)),tx,ty];
  }
  const reach=Math.hypot(tx-x,ty-y);
  const limit=baby?armReach.baby:armReach.adult;
  if(reach<=limit)return [x,y,tx,ty];
  const ratio=limit/reach;
  return [tx+(x-tx)*ratio,ty+(y-ty)*ratio,tx,ty];
}
// Expressions, clothing and wounds change the sprite, but not the paths of its paws.
// Keep at most one body configuration per clip, with at most nine frames each.
const geometryByClip=new Map();
const armMask=limbs.leftArm|limbs.rightArm;
const steppingMask=armMask|limbs.leftLeg|limbs.rightLeg;
// Build paths in the same coordinate system as the everyday gestures.
// Apply physical loss after reflecting target coordinates, never before.
function commandLimbArt(art,missing,baby,white){
  const arms=[],legs=[];
  for(const [i,arm] of [art.l,art.r].entries()){
    if(!(missing&(i?limbs.rightArm:limbs.leftArm))){
      const [x,y,tx,ty]=arm;
      const rootY=white?Math.max(art.base==='sit'?168:156,y):y;
      const limit=baby?20:26;
      const span=Math.hypot(tx-x,ty-rootY);
      const scale=span>limit?limit/span:1;
      arms.push([x,rootY,x+(tx-x)*scale,rootY+(ty-rootY)*scale]);
    }
    if(art.legs&&!(missing&(i?limbs.rightLeg:limbs.leftLeg)))legs.push(art.legs[i]);
  }
  const draw=(rows,r,inset)=>rows.map(row=>pawPath(...row,r,inset)).join(' ');
  return {base:art.base,headDip:art.head,stepping:!!art.legs,arms:draw(arms,10),armLines:draw(arms,10,3),
    feet:draw(legs,9),footLines:draw(legs,9,3)};
}
export function ordinaryArt(clip,frame,missing,baby,kind){
  if(clip==='commandPaws')return commandLimbArt(frame,missing,baby,kind==='white');
  if(Object.hasOwn(seasonClips,clip))return seasonLimbArt(clip,frame,missing,kind,pawPath);
  // These paws are drawn in front of the infant, after the body.
  if(clip==='cradleMother')return {base:'stand',arms:'',armLines:''};
  if(!Object.hasOwn(ordinaryBases,clip))return;
  const white=kind==='white';
  const stepping=steppingClips.has(clip);
  const mask=missing&(stepping?steppingMask:armMask);
  if(!Number.isInteger(frame)||frame<0||frame>lastMotionFrame)return buildGestureArt(clip,frame,mask,baby,stepping,white);
  let cached=geometryByClip.get(clip);
  if(!cached||cached.mask!==mask||cached.baby!==baby||cached.white!==white){
    cached={mask,baby,white,frames:[]};
    geometryByClip.set(clip,cached);
  }
  return cached.frames[frame]??=Object.freeze(buildGestureArt(clip,frame,mask,baby,stepping,white));
}
function buildGestureArt(clip,frame,missing,baby,stepping,white){
  const p=frame/lastMotionFrame;
  const arms=[],legs=[];
  for(const side of [1,-1]){
    const left=side===1;
    if(!(missing&(left?limbs.leftArm:limbs.rightArm))){
      // One-paw gestures switch sides when needed. A shared prop stays at its own coordinates.
      const mirror=!left&&(missing&limbs.leftArm)&&clip!=='pride'&&clip!=='prideSit'&&clip!=='swatRight';
      const [x,y,tx,ty]=armPoints(clip,p,mirror?1:side,baby,white);
      arms.push([left?x:206-x,y,left?tx:206-tx,ty,10]);
    }
    if(stepping&&!(missing&(left?limbs.leftLeg:limbs.rightLeg))){
      const lift=Math.max(0,(2*p-1)*-side);
      const size=clip==='tiptoe'?8:15;
      const x=left?69:139;
      legs.push([x,195,x-side*(3+size*.55*lift),209-lift*size,9]);
    }
  }
  // Keep a black separator where a white paw line meets the white blanket.
  const bedding=clip==='patBed'||clip==='pullBed'||clip==='hugBed';
  const paw=(points,inset)=>points.map(([x,y,tx,ty,r])=>bedding
    ?pawPath(x,y,tx,ty,r-inset):pawPath(x,y,tx,ty,r,inset)).join(' ');
  const headDip=white&&clip==='mealBite'?5*p:0;
  return {base:ordinaryBases[clip],stepping,headDip,arms:paw(arms,0),armLines:paw(arms,3),
    feet:paw(legs,0),footLines:paw(legs,3),prop:gestureProp(clip,p,arms,bedding)};
}
function gestureProp(clip,p,arms,bedding){
  if(!arms.length)return '';
  let prop='';
  if(clip==='scatter'){
    for(const x of [27,111,162]){
      prop+='<circle cx="'+x+'" cy="'+(217+x%7)+'" r="4" fill="#d9ac68" stroke="#86643f" stroke-width="2"/>';
    }
  }
  if(bedding){
    const pat=clip==='patBed';
    const y=pat?200:208-30*p;
    const left=arms.some(arm=>arm[2]<103),right=arms.some(arm=>arm[2]>103);
    const depth=pat?16*p:clip==='hugBed'?9*p:0;
    const a=left?depth:0,b=right?depth:0;
    prop='<path d="M24 224 Q26 '+y+' 46 '+y+' Q69 '+(y-12+2*a)+' 96 '+y+' Q110 '+(y-5)+' 116 '+y+' Q137 '+(y-12+2*b)+' 161 '+y+' Q182 '+y+' 184 224" stroke="#aaa99c" stroke-width="2.5" fill="#fffdf8"/>';
  }
  return prop;
}
