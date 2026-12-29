import { lifeSequence, lifeEase } from './life-motion.js';
import { lastBreathAt } from './lifespan.js';
import { createWindowVisitorPainter } from './window-visitor-art.js';
import { propTravel } from './command-gestures.js';
import { drawLooseCrumb } from './crumb-motion.js';
import { songSway } from './daily-motion.js';
import { heatMotion, drawHeatSweat } from './summer-heat.js';
import { characterSequence } from './sprite-motion.js';
import { createCharacterSprites, spriteReady, drawSprite, outfitViewport } from './character-sprites.js';
import { isProfileWalk, profileWalkFrames, profileWalkRate } from './profile-walk.js';
import { defaultOpeningDuration, attackTiming, clapTiming, commandInputDelays, recoilProgress } from './impact-timing.js';
import { lastMotionFrame } from './ordinary-motion.js';
import { drawDownStep, drawKickStrike } from './kick-art.js';
import { jikuCommandDuration, jikuContact, jikuLaunch, jikuBounce } from './jiku-action.js';
import { rearGear } from './rear-seat.js';
import { toyTalkFrame, pochetteIsWorn } from './item-attachment.js';
import { babyHeroFrame } from './hero-play.js';
import { drawCape } from './cape.js';
import { sasumataHand, drawSasumata, sasumataDrawScale, sasumataThreatViewport, sasumataPlayViewport, sasumataPlayFrame } from './sasumata.js';
import { drawToiletMark, waterDish } from './room-painter.js';
import { feedingFrame, snackFrame } from './feeding.js';
import { poisonStumbleFrame } from './poison-motion.js';
import { tearStyleKey } from './tear-art.js';
import { bunaPostureScale, bunaSupineLayout, isBunaUpright } from './buna-appearance.js';
import { limbs, curlPart, supportsLimbLoss, hasUsableArm } from './limb-loss.js';
import { posedSVG } from './silhouette-art.js';
import { ballHitTiming } from './ball-play.js';
import { kickFlightFrame, kickTiming, kickPivotY } from './kick-motion.js';
import { createFutonSleepPainter, futonCenter } from './futon-sleep-art.js';
import { bunaPose } from './buna-species.js';
import { washingGeometry, drawWashingBack, drawWashingFront } from './washing-art.js';

const CHARACTER_SCALE = 1.2;
export function infantSpriteSVG(kind,pose,face,bare,bodyColor=null,frame=0){
  if(kind==='whiteBuna')return posedSVG('buna',pose,face,frame,bodyColor,0,0,kind,undefined,bare?'newborn':'');
  return posedSVG(kind,pose,face,frame,bodyColor,0,0,kind,undefined,'newborn');
}
export const heldToyScale = .7 * CHARACTER_SCALE;
export const loosePochetteLayout={x:55*CHARACTER_SCALE,y:3,scale:.8*CHARACTER_SCALE};
export const drawWindowVisitor=createWindowVisitorPainter(posedSVG);
// Floor coordinates use the feet, drawKumacha takes the centre of the head.
export const bearFeet = 49*heldToyScale;
// Keep the whole horizontal prop to one side of the newborn and its resting place.
function deliverySasumataX(x,scale,{left,right}){
  const length=125*scale, gap=90;
  return right-x>=gap+length?x+gap:Math.max(left+6*scale,x-gap-length);
}

export function characterDimensions(baby,kind=null,pose=null,spriteScale=1) {
  // Horizontal Buna needs the same apparent volume as its upright silhouette.
  // Without a pose, reserve the larger size for hit testing and flight bounds.
  const postureScale=kind==='buna'?bunaPostureScale(pose):1;
  const width = (baby ? 91 : 166) * CHARACTER_SCALE * postureScale * spriteScale;
  return { width, height: width * 240 / 224 };
}
function spriteTopOffset(kind,height){
  return -height+(kind==='buna'?height*.10:0);
}
// Contact points in the collapsed sprite's shared viewBox coordinates.
const collapsedPluckPoints={
  [curlPart]:[74,141],
  [limbs.leftEar]:[49,86],
  [limbs.rightEar]:[153,89],
  [limbs.leftArm]:[12,199],
  [limbs.rightArm]:[112,215],
  // The left foot is tucked underneath the body in this pose.
  [limbs.leftLeg]:[60,207],
  [limbs.rightLeg]:[202,203],
  [limbs.tail]:[201,190]
};
function supineSpritePoint(point,width,height){
  const {offsetY,scale}=bunaSupineLayout;
  // Convert from the drawing's coordinates through the shared -8 -8 224 240 viewBox.
  return {x:((point.x*scale+8)/224-.5)*width,y:(point.y*scale+offsetY+8)/240*height};
}
export function bunaSupineRear(baby,spriteScale){
  const {width,height}=characterDimensions(baby,'buna','supine',spriteScale);
  const rear=supineSpritePoint(bunaSupineLayout.rear,width,height);
  return {x:rear.x,y:spriteTopOffset('buna',height)+rear.y};
}
export function bunaToiletPosition(mark,baby,spriteScale){
  const rear=bunaSupineRear(baby,spriteScale);
  return {x:mark.x-rear.x-12,y:mark.y-rear.y-12};
}
export function loweredHeadPosition(mark,baby,kind,spriteScale){
  const {width,height}=characterDimensions(baby,kind,'collapsed',spriteScale);
  // The lowered face sits to the left of center in the collapsed drawing.
  return {x:mark.x+width*.10,y:mark.y-spriteTopOffset(kind,height)-height*.79};
}
export function drinkingPosition(dish,baby,kind,spriteScale){
  const target=loweredHeadPosition(dish,baby,kind,spriteScale);
  // Keep the rim just below the eyes at the top of each sip.
  target.y-=baby?9:kind==='buna'?18:13;
  return target;
}
// Shared foreground food position for gameplay and observation thumbnails.
// Lower the food by 5% of body height; keep the existing .55 food / .8 body reference ratio.
export function toiletMealMarkFrame(x,y,baby,kind,spriteScale){
  const {width,height}=characterDimensions(baby,kind,'collapsed',spriteScale);
  return {point:{x:x-width*.10,y:y+spriteTopOffset(kind,height)+height*.84},scale:(baby?.65:spriteScale)*.6875};
}
function speechAnchor(kind,pose,missingLimbs,x,spriteY,width,height){
  if(kind==='buna'&&pose==='supine'){
    const head=supineSpritePoint(bunaSupineLayout.head,width,height);
    return {x:x+head.x,y:spriteY+head.y-12};
  }
  const ears=limbs.leftEar|limbs.rightEar;
  const noEars=kind==='buna'||(missingLimbs&ears)===ears;
  const collapsed=kind==='buna'?!isBunaUpright(pose):pose==='collapsed';
  // Fractional coordinates in the SVG view box, whose top is mostly empty in low poses.
  const headCenter=collapsed?.40:.50;
  const headTop=collapsed?(noEars?.39:.36):pose==='prone'?(noEars?.41:.37):pose==='crouch'?(noEars?.30:.26):(pose==='sit'||pose==='backSit')?16/240:0;
  return {x:x+(headCenter-.50)*width,y:spriteY+headTop*height-12};
}

function deathHaloGeometry(width,height,baby,kind,pose='collapsed'){
  if(kind==='buna'&&pose==='supine'){
    const head=supineSpritePoint(bunaSupineLayout.head,width,height);
    return {x:head.x,y:spriteTopOffset(kind,height)+head.y-height*.18,radiusX:width*.15,radiusY:height*.035,lineWidth:baby?3:4};
  }
  return {x:-width*.07,y:-height*(kind==='buna'?.60:.70),radiusX:width*.15,radiusY:height*.035,lineWidth:baby?3:4};
}

export function drawDeathHalo(ctx,halo){
  // The corpse lies horizontally; place the halo above its head, not above the SVG box.
  ctx.save();
  ctx.beginPath();
  if(halo.alpha!=null)ctx.globalAlpha=halo.alpha;
  ctx.ellipse(halo.x,halo.y,halo.radiusX,halo.radiusY,0,0,Math.PI*2);
  ctx.strokeStyle='#e5ba20';ctx.lineWidth=halo.lineWidth;ctx.stroke();
  ctx.strokeStyle='#ffe66b';ctx.lineWidth=halo.lineWidth/2;ctx.stroke();
  ctx.restore();
}
// Follow the visible belly in each pose without stretching the sprite.
function drawBellyContour(ctx,kind,pose,top,w,h,stage){
  if(pose==='backSit'||pose==='backRise')return;
  if(['collapsed','flat','prone','curl'].includes(pose))return;
  const supine=kind==='buna'&&pose==='supine';
  // A crawling Buna's belly faces the floor. Only its back is visible.
  if(kind==='buna'&&!supine&&!isBunaUpright(bunaPose(pose)))return;
  const radius=w*(stage===1?.104:.155);
  ctx.save();
  ctx.strokeStyle='#a58b83';
  ctx.globalAlpha*=stage===1?.68:.9;
  ctx.lineWidth=w*.012;
  ctx.lineCap='round';
  ctx.beginPath();
  if(supine){
    // Work in the same 224 × 240 viewport as the body outline.
    ctx.translate(-w/2,top);
    ctx.scale(w/224,h/240);
    ctx.lineWidth=2.4;
    const belly=bunaSupineLayout.belly;
    const {scale,offsetY}=bunaSupineLayout;
    ctx.translate(8+belly.x*scale,8+offsetY+belly.y*scale);
    ctx.rotate(-.23);
    const span=stage===1?19:28;
    ctx.moveTo(-span,0);
    ctx.quadraticCurveTo(0,stage===1?-22:-37,span,0);
    ctx.moveTo(-span*.72,6);
    ctx.quadraticCurveTo(0,stage===1?17:22,span*.72,6);
  }else{
    const y=top+h*((pose==='sit'||pose==='bellyRub'||pose==='crouch')?.855:.81);
    const upper=y-h*(stage===1?.078:.104);
    ctx.moveTo(-radius*.74,upper);
    ctx.quadraticCurveTo(0,upper-h*(stage===1?.045:.064),radius*.74,upper);
    ctx.moveTo(-radius,y-h*.022);
    ctx.quadraticCurveTo(0,y+h*(stage===1?.062:.09),radius,y-h*.022);
  }
  ctx.stroke();
  ctx.restore();
}
// Draw from a frame snapshot without reading DOM elements or changing simulation state.
export function createCharacterPainter(ctx,painter,onSpriteLoad=null,staticFrame=false,getOutfit=null){
  const {ellipse,line,round,drawPettingHand,drawPalm,drawHammer,drawSidePalm,drawPokeFist,drawSlapPalm,drawTapasta,drawCreamPuff,drawKumacha,drawPochette}=painter;
  const sprites=createCharacterSprites({render:posedSVG,expressionKey:tearStyleKey,onSpriteLoad,staticFrame});
  const drawFutonSleeper=createFutonSleepPainter(ctx);
  function drawWashingItems({bear,pouch,cape,fork},weaponScale){
    if(fork)drawSasumata(ctx,fork.x,fork.y,weaponScale,{floor:true});
    if(bear)drawKumacha(bear.x,bear.y-bearFeet,heldToyScale);
    if(pouch)drawPochette(pouch.x,pouch.y-30,loosePochetteLayout.scale);
    if(cape){
      ctx.save();
      ctx.translate(cape.x,cape.y+12);
      drawCape(ctx,66,110,'stand');
      ctx.restore();
    }
  }
  // The front layer follows the holder, including walking bob and bag shaking.
  const handLayers=new Map();
  function supportingHands(missing,kind){
    const mask=missing&(limbs.leftArm|limbs.rightArm);
    const key=kind+':'+mask;
    if(!handLayers.has(key)){
      const image=new Image();
      if(onSpriteLoad)image.onload=onSpriteLoad;
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(posedSVG(kind,'cradleHands','neutral',0,null,0,mask));
      handLayers.set(key,image);
    }
    return handLayers.get(key);
  }
  function drawCharacter({life,stride,floorCrumb,heat,dish=waterDish,dishApproach=false,gestureAge,stampAge,ordinary,washingItems,deliveryBounds,restingBear,siblings,belly=0,kind,originalKind=kind,sex,baby,spriteScale,key,x,y,t,target,face,pose,reaction,afterglow,despairActive,eatingToiletMark=false,toiletPress=null,roughPress=null,toiletDistress=false,futonX=null,wakeAge=null,sleepMotion=null,toyInFuton=false,toyPresent,pochettePresent,capePresent=false,sasumataPresent=false,dead=false,damage=0,missingLimbs=0,poisonedWobble=false}){
    const rest=life?.motion;
    const sideRest=rest&&kind!=='buna'&&!life.sleep;
    if(life?.sleep)sleepMotion={turn:0,nod:0,twitch:0,breath:rest.breath};
    const adult=pochetteIsWorn(kind,baby);
    const outfit=!washingItems&&getOutfit?getOutfit():null;
    if(outfit)capePresent=false;
    sprites.beginFrame(dead,futonX!==null);
    const forkOut=propTravel(reaction,'takeSasumata',.52);
    const forkIn=propTravel(reaction,'sasumata',.61);
    const bagOut=propTravel(reaction,'takePochette',.56);
    const bagIn=propTravel(reaction,'pochette',.59);
    const capeOut=propTravel(reaction,'takeCape',.59);
    const capeIn=propTravel(reaction,'cape',.74);
    if(ordinary?.shiftY)y+=ordinary.shiftY;
    const kickItemsOnFloor=reaction?.action==='kick'&&reaction.age>=kickTiming.hit&&reaction.age<kickTiming.duration;
    const itemX=kickItemsOnFloor?reaction.originX:x;
    const itemY=kickItemsOnFloor?reaction.originY:y;
    const weaponHand=sasumataHand(missingLimbs);
    // Keep the prop's dimensions independent of its rotation, pose or loss of limbs.
    const weaponScale=sasumataPresent||forkOut!=null?sasumataDrawScale(characterDimensions(baby,originalKind,'stand',spriteScale).height):0;
    if(washingItems){
      drawWashingItems(washingItems,weaponScale);
      // Only the local drawing flags change. Ownership survives interruptions.
      toyPresent=pochettePresent=capePresent=sasumataPresent=false;
    }
    const playFrame=sasumataPlayFrame(afterglow);
    const weaponHeld=forkOut!=null&&reaction.wasHeld||playFrame!==null||(pose==='threat'&&sex!=='female')||afterglow?.step.type==='sasumataPride'||reaction?.action==='sasumata'&&!reaction.poisonImmobile;
    const weaponFloor=!weaponHeld||kickItemsOnFloor||!weaponHand||dead||kind==='buna'||futonX!==null||['collapsed','prone','supine','nannare'].includes(pose)||reaction?.action==='washBody';
    if(futonX!==null){
      const sleepSequence={pose:kind==='buna'?'supine':'stand',frame:0,frames:1};
      const sleeper={kind,originalKind,sex,face,dead,damage,missing:missingLimbs,inFuton:true,outfit};
      const image=sprites.get(sleeper,sleepSequence);
      const readyImage=spriteReady(image)?image:null;
      const dimensions=characterDimensions(baby,kind,sleepSequence.pose,spriteScale);
      const anchor=drawFutonSleeper(readyImage,{outfit,dead,siblings,bedX:futonX,kind,baby,spriteScale,...dimensions,missingLimbs,sleepMotion,wakeAge});
      if(toyPresent){
        if(toyInFuton){
          const offset=kind==='buna'?68:baby?28:46;
          drawKumacha(futonX-offset,futonCenter.y-(kind==='buna'?22:38),heldToyScale);
        }else drawKumacha(restingBear?.x??futonX+204,restingBear?.y??486-bearFeet,heldToyScale);
      }
      // Clear the quilt, the pet sheet and the dishes, including shifted beds.
      if(sasumataPresent)drawSasumata(ctx,futonX-325,369,weaponScale,{floor:true});
      if(pochettePresent)drawPochette(futonX+(toyPresent&&!toyInFuton?272:204),455,loosePochetteLayout.scale);
      if(dead)drawDeathHalo(ctx,{x:anchor.x,y:anchor.y-5,radiusX:29,radiusY:7,lineWidth:4});
      return {...anchor,inFuton:Boolean(readyImage)};
    }
    if((sasumataPresent||forkOut!=null)&&weaponFloor){
      const floorX=deliveryBounds?deliverySasumataX(itemX,weaponScale,deliveryBounds):itemX-30;
      // Older children occupy both flanks. Leave their row clear as well.
      const floorY=deliveryBounds?.siblings?Math.min(itemY+106,615-40*weaponScale):itemY+9;
      ctx.save();
      if(forkOut!=null)ctx.globalAlpha=1-forkOut;
      drawSasumata(ctx,floorX,floorY-(forkOut??0)*85-(forkIn==null?0:1-forkIn)*25,weaponScale,{floor:true});
      ctx.restore();
    }
    // Align the visible contact point without changing the simulation or held props.
    const { width: w, height: h } = characterDimensions(baby,kind,pose,spriteScale);
    const unit=w/224;
    // Ease into the new anchor along the original route. The last step and
    // the first sip/bite have identical coordinates at every body size.
    if(pose==='sideSip'||dishApproach&&afterglow?.step.type==='waterApproach'){
      const end=afterglow?.approachRoute?.target??drinkingPosition(dish,baby,kind,spriteScale);
      const p=pose==='sideSip'?1:Math.min(1,afterglow.age/afterglow.step.duration);
      x+=p*(dish.x+(kind==='buna'?84:baby?48:44)*unit-end.x);
      y+=p*(dish.y+(kind==='buna'?17:baby?63:66)*unit-end.y);
    }else if(pose==='sideMeal'||dishApproach&&reaction?.feeding){
      const p=pose==='sideMeal'?1:feedingFrame(reaction).progress;
      x+=p*((kind==='buna'?84*unit:80*unit+13)-85);
      y+=p*((kind==='buna'?15:28)*unit-20);
    }
    const moving=pose!=='nannare'&&!dead&&!despairActive&&Math.hypot(target.x-x,target.y-y)>5,
    stepping=pose!=='nannare'&&!dead&&(stride?stride.weight>0:moving||key==='walk');
    const bob=life||ordinary?.paws||ordinary?.fall!=null?0:dead||kind==='buna'||ordinary?.crumb?0:stride?stride.bob:isProfileWalk(pose)?
      -(kind==='evil'?4:2)*Math.abs(Math.cos(t*Math.PI*2*profileWalkRate(kind)/profileWalkFrames)):stepping?Math.sin(t*13)*2:Math.sin(t*2)*.7;
    const spriteTop=spriteTopOffset(kind,h);
    const halo=dead?deathHaloGeometry(w,h,baby,kind,pose):null;
    if(halo&&life)halo.alpha=lifeEase(life.age,lastBreathAt,lastBreathAt+.26);
    // The head stays higher during floor sleep than in a collapsed pose.
    if(halo&&life?.sleep==='floor'&&pose==='crouch')halo.y=-h*.91;
    if(halo&&sideRest){
      halo.x=-29*unit;
      halo.y=-(186+10*lifeEase(life.age,lastBreathAt,lastBreathAt+.45))*unit;
    }
    const floorY=reaction?.action==='ballHit'?reaction.originY:y;
    const shadowOffset=kind==='buna'?4:ordinary?.crumb?-7*unit:stride||ordinary?.face?-14*unit:4;
    ellipse(x+(ordinary?.shiftX||0), floorY+shadowOffset+(ordinary?.mochi?(kind==='buna'?-6:-11):0), w*.34, 7, '#68534322');
    if(reaction?.action==='kick'&&!reaction.noStrike)drawKickStrike(ctx,line,reaction,w);
    const clapProgress=reaction?.action==='clap'&&!reaction.poisonImmobile&&!reaction.floorRest
      ? (reaction.age-clapTiming.contact)/clapTiming.startle : 0;
    const jumpHeight=kind==='buna'?(reaction?.bracesForClap?8:15):(reaction?.bracesForClap?19:34);
    const jump=clapProgress>0&&clapProgress<1?4*clapProgress*(1-clapProgress)*jumpHeight:0;
    const impact=afterglow?.action==='roughJiku'&&!dead;
    const still=impact||afterglow?.replyAt!=null||afterglow?.step.type==='jikuResult'&&afterglow.step.face==='hurt';
    const baseline=y+(still?0:bob)-jump;
    let characterY=baseline;
    const bounce=impact?jikuBounce(afterglow.age):0;
    const clearance=Math.max(0,baseline+spriteTop-28);
    characterY-=clearance*bounce;
    const pluckAge=reaction?.action==='pluck'?reaction.age:-1;
    const {grip,contact,releaseEnd,travelEnd}=attackTiming.pluck;
    const pluckRecoil=pluckAge-contact;
    const pluckHop=pose!=='collapsed'&&pluckRecoil>=0&&pluckRecoil<.76
      ? Math.sin(Math.PI*(pluckRecoil%.38)/.38)*(pluckRecoil<.38?28:13):0;
    const pluckShake=pluckAge>=grip&&pluckAge<travelEnd
      ? Math.sin(pluckAge*92)*(pluckAge<contact?.055:.085*(travelEnd-pluckAge)/(travelEnd-contact)):0;
    characterY-=pluckHop*(baby?.7:1);
    if(baby&&afterglow?.step.type==='toiletSuccess'&&!(missingLimbs&(limbs.leftLeg|limbs.rightLeg))){
      // Two short hops, with a moment on the ground between them.
      const age=afterglow.age;
      const progress=(age<.5?age:age-.5)/.4;
      if(progress<1)characterY-=4*progress*(1-progress)*(age<.5?18:12);
    }
    // The bath, snack and petting hand all track the same untransformed head.
    const anchor=speechAnchor(kind,pose,missingLimbs,x,characterY+spriteTop,w,h);
    if(outfit)anchor.y-=h*.23;
    if(sideRest){
      const drop=(40+20*(rest.chin||0))*(rest.fold||0)*(1-rest.curl);
      anchor.y=y-(237-35*rest.curl-drop)*unit;
    }
    const bath=reaction?.action==='washBody'&&!dead?washingGeometry({x,y:characterY,width:w,height:h,kind,pose,head:anchor}):null;
    if(bath&&bath.y>608){
      // Keep the whole washing scene on the floor, without moving the individual in simulation.
      const offset=608-bath.y;
      characterY+=offset;anchor.y+=offset;bath.y+=offset;bath.lipY+=offset;bath.faceY+=offset;
    }
    const snack=dead?null:snackFrame(reaction);
    const snackScale=(baby?.85:1.05)*spriteScale;
    const snackLow=snack&&(pose==='prone'||pose==='collapsed'||pose==='supine'||kind==='buna'&&!isBunaUpright(pose));
    const snackAtFeet=snack?.offering&&pose!=='sit'&&!snackLow;
    const snackPosition=snack?{x:anchor.x,y:snackAtFeet?characterY-23*snackScale:Math.min(characterY-23*snackScale,anchor.y+12+h*.40+26*snackScale)}:null;
    if(snack?.food===0&&pose==='sit')snackPosition.y=characterY-h*.20;
    if(ordinary?.clip==='snackBite'){
      // Keep the cream puff below the eyes even on the smallest baby.
      snackPosition.y=characterY-h*(.20+.14*ordinary.frame/lastMotionFrame);
    }
    if(bath)drawWashingBack(ctx,bath);
    ctx.save();
    ctx.translate(x,characterY);
    const cooling=afterglow?.step.type==='thaw'&&afterglow.step.heat!=null;
    const breathing=dead||reaction?null:cooling
      ?heatMotion(afterglow.step.heat,afterglow.age,afterglow.step.duration)
      :heat!=null?heatMotion(heat,t):null;
    if(breathing){
      ctx.rotate(breathing.angle);
      ctx.scale(1-breathing.lift*.28,1+breathing.lift);
    }
    if(pluckShake)ctx.rotate(pluckShake);
    if(bounce){
      const rock=Math.sin((afterglow.age-jikuLaunch)*Math.PI*(kind==='buna'?9:4));
      ctx.translate(0,-h*.5);
      ctx.rotate((kind==='buna'?.20:.10)*bounce*rock);
      ctx.translate(0,h*.5);
    }
    const talk=dead||reaction?null:toyTalkFrame(afterglow,kind,missingLimbs);
    if(talk)ctx.rotate(talk.tilt);
    const moment=!dead&&!reaction&&afterglow?.step.femaleMoment?afterglow.step.type:null;
    const age=moment?afterglow.age:0;
    const sway=Math.sin(age*Math.PI);
    const approach=moment?Math.min(1,age/.7,Math.max(0,afterglow.step.duration-age)/.7):0;
    if(moment==='toyRock')ctx.rotate(.09*sway);
    if(moment==='dressUp')ctx.rotate(.15*Math.sin(age*2*Math.PI/3.5));
    if(moment==='groom')ctx.rotate(.045*sway);
    const nuzzling=moment==='toyNuzzle'&&toyPresent;
    const nuzzleSide=missingLimbs&limbs.leftArm?1:-1;
    const holdingNuzzleToy=nuzzling&&pose==='reach';
    if(nuzzling)ctx.rotate((holdingNuzzleToy?nuzzleSide:-1)*approach*
      ((holdingNuzzleToy?.10:.17)+.045*sway));
    if(sleepMotion){
      const {turn,twitch,nod,breath=0}=sleepMotion;
      ctx.scale(1,1+.019*breath);
      ctx.translate(w*(.07*turn+.018*twitch),-h*.28);
      ctx.rotate(.22*turn+.035*twitch+.025*nod);
      ctx.scale(1-.1*Math.abs(turn),1+.045*Math.abs(turn));
      ctx.translate(0,h*.28);
    }
    if(poisonedWobble){
      const {lean,tremble,sink}=poisonStumbleFrame(t);
      const low=kind==='buna';
      const pivot=low?-h*.18:0;
      ctx.translate(w*(low?.04:.018)*(lean+tremble),pivot+h*(low?.012:.025)*sink);
      ctx.rotate((low?.13:.11)*lean+tremble);
      ctx.translate(0,-pivot);
    }
    if(eatingToiletMark)ctx.translate(0,Math.sin(t*10)*.9);
    if(toiletDistress){
      const rock=Math.sin(t*13);
      ctx.translate(w*.035*rock,-h*.035*Math.abs(rock));
      ctx.rotate(.13*rock);
    }else if(kind==='buna'&&!isProfileWalk(pose)&&!dead&&!reaction&&!poisonedWobble){
      const pulse=stride?0:stepping?Math.sin(t*8)*.035:pose==='squirm'?Math.sin(t*22)*.025:0;
      ctx.translate(0,-h*.32);ctx.scale(1+pulse,1-pulse);ctx.translate(0,h*.32);
    }
    // Keep the seat grounded while the upper body gently rises and settles.
    const soloSeatedMotion=pose==='backSit'&&!afterglow;
    const assistedSeatedMotion=pose==='sit'&&afterglow?.step.type==='jikuCommand'&&!afterglow.rough;
    if(!dead&&(soloSeatedMotion||assistedSeatedMotion)){
      const motionTime=assistedSeatedMotion?afterglow.age:t;
      ctx.scale(1,1+.014*Math.sin(motionTime*5));
    }
    if(afterglow?.step.type==='sniff')ctx.translate(0,-Math.max(0,Math.sin(afterglow.age*5))*1.5);
    if(afterglow?.step.type==='watch')ctx.rotate(Math.sin(afterglow.age*2)*.012);
    if(afterglow?.step.type==='drinkWater'){
      const dip=-Math.cos(afterglow.age*Math.PI*2);
      ctx.translate(0,(pose==='sideSip'?3*unit:baby?7:4)*dip);
    }
    if(ordinary){
      ctx.translate(ordinary.shiftX||0,h*ordinary.dip);
      ctx.rotate(ordinary.tilt);
      ctx.scale(ordinary.width,ordinary.height);
    }else if(afterglow?.step.type==='sing')ctx.rotate(songSway(afterglow.age));
    const recoilDirection=Math.sign(reaction?.displacement?.x??1)||1;
    if(reaction?.action==='slap'&&reaction.age<.9){
      const p=recoilProgress(reaction.action,reaction.age,.9);
      ctx.rotate(recoilDirection*Math.sin(p*Math.PI)*(p>.5?.32*(1-.5*(p-.5)):.32));
    }
    if(reaction?.action==='poke'&&reaction.age<1)ctx.rotate(recoilDirection*Math.sin(recoilProgress(reaction.action,reaction.age,1)*Math.PI)*.2);
    if(reaction?.action==='kick'&&reaction.age<kickTiming.duration){
      const centerY=kickPivotY(kind,pose,h);
      ctx.translate(0,centerY);
      ctx.rotate(kickFlightFrame(reaction.kickFlight,reaction.age).angle);
      ctx.translate(0,-centerY);
    }
    if(reaction?.action==='ballHit'&&reaction.age>=ballHitTiming.contact&&reaction.age<ballHitTiming.landing){
      const direction=Math.sign(reaction.ballMotion.hitX-reaction.ballMotion.start);
      const progress=(reaction.age-ballHitTiming.contact)/(ballHitTiming.landing-ballHitTiming.contact);
      ctx.rotate(direction*Math.sin(progress*Math.PI)*.35);
    }
    if(key==='sleep')ctx.rotate(.02);
    if(stride&&!ordinary&&!isProfileWalk(pose)&&pose!=='stomp')ctx.rotate(stride.swing*.026);
    else if(!stride&&!ordinary&&pose!=='stomp'&&!isProfileWalk(pose)&&key==='walk'&&kind!=='buna'&&pose!=='nannare')ctx.rotate(Math.sin(t*10)*.025);
    if(reaction?.lossScale>=1.1&&reaction.phase>0)ctx.translate(Math.sin(t*26)*(reaction.lossScale-1)*2,0);
    if(['cry', 'scared', 'clenched'].includes(face))ctx.translate(Math.sin(t*24)*.8, 0);
    const weaponThreat=sasumataPresent&&!weaponFloor&&pose==='threat';
    const weaponPlay=playFrame!==null&&sasumataPresent&&!weaponFloor;
    const weaponPosed=weaponThreat||weaponPlay;
    const weaponViewport=weaponPlay?sasumataPlayViewport:sasumataThreatViewport;
    const heroFrame=babyHeroFrame(afterglow);
    const caring=afterglow?.step.type==='pregnancy'&&!reaction&&!dead;
    if(belly&&caring&&!afterglow.step.rub)ctx.translate(2*Math.sin(t*5),0);
    if(rest){
      ctx.translate(rest.dx*unit,rest.dy*unit);
      const height=rest.scale;
      ctx.scale(1+(1-height)*.36,height);
      ctx.rotate(rest.angle);
      if(sideRest)ctx.translate(0,(232-rest.ground)*unit);
    }
    const sequence=sideRest?lifeSequence(life):characterSequence({
      pose,kind,t,stride,gestureAge,stampAge,ordinary,caring,afterglow,moment,heroFrame,bounce,
      weaponPlay,weaponThreat,playFrame,reaction,missingLimbs
    });
    const heatFace=breathing&&['heat','heat','heat-low','heat-cry'][breathing.stage]+'-'+breathing.phase;
    const subject={
      kind,originalKind,sex,face:heatFace||face,dead,damage,
      missing:supportsLimbLoss(kind)?missingLimbs:missingLimbs&curlPart,
      outfit,gear:rearGear(sequence.pose,capePresent,pochettePresent)
    };
    // Decode the terminal sprite before the last living pose leaves the canvas.
    if(ordinary?.fall!=null){
      sprites.get({...subject,dead:true,face:'despair'},{pose:'collapsed',frame:0,frames:1},true);
    }
    const im=sprites.get(subject,sequence);
    if(roughPress?.flinch)ctx.translate(-w*.022*roughPress.flinch,h*.014*roughPress.flinch);
    if((capePresent||capeOut!=null)&&pose!=='backSit'){
      ctx.save();
      if(capeOut!=null){
        ctx.translate(-w*.36*capeOut,-h*.28*capeOut);
        ctx.rotate(-capeOut*.24);
        ctx.globalAlpha=1-capeOut;
      }
      drawCape(ctx,w,h,pose,t,dead,capeIn??1,kind);
      ctx.restore();
    }
    if(spriteReady(im)){
      const viewport=staticFrame
        ?outfit?outfitViewport(sequence.pose):weaponPosed?weaponViewport:null
        :sprites.viewport;
      drawSprite(ctx,im,-w/2,spriteTop,w,h,viewport);
      if(ordinary?.mochi&&ctx.getTransform?.()?.transformPoint){
        // Follow the actual side-profile mouth, including the second bite and the white baby's lean.
        const p=ordinary.frame/lastMotionFrame,buna=kind==='buna';
        const angle=(buna?-18+p*6:-37+13*p)*Math.PI/180;
        const a=buna?83:104,b=buna?97:90,lip=baby?24:28;
        const u=a+(lip-a)*Math.cos(angle)-(112-b)*Math.sin(angle);
        const v=b+(lip-a)*Math.sin(angle)+(112-b)*Math.cos(angle);
        const mx=buna?-5+.915*u:kind==='white'?u-10*(1-p):u,my=buna?73+.96*v:v;
        const point=ordinary.frontBite?{x:0,y:spriteTop+136*unit}:{x:(mx-104)*unit,y:spriteTop+(my+8)*unit};
        ordinary.mouth=ctx.getTransform().transformPoint(point);
      }
      if(breathing)drawHeatSweat(ctx,breathing,pose,unit,spriteTop);
      if(belly&&!dead&&!weaponPosed&&!(pochettePresent&&adult))drawBellyContour(ctx,kind,ordinary?.clip?pose:sequence.pose,spriteTop,w,h,belly);
    }
    if(sequence.pose==='cradleMother'){
      const hands=supportingHands(missingLimbs,kind);
      const transform=ctx.getTransform?.();
      if(spriteReady(hands)&&transform)anchor.drawHands=()=>{
        ctx.save();
        ctx.setTransform(transform);
        if(ordinary?.guardHands)ordinary.guardHands(ctx,mask=>supportingHands(mask,kind),missingLimbs,w,spriteTop);
        else ctx.drawImage(hands,-w/2,spriteTop,w,h);
        ctx.restore();
      };
    }
    if(ordinary?.bed){
      // A low cheek presses the near edge. No paw layer for a limbless subject.
      ctx.save();
      ctx.scale(unit,unit);
      ctx.beginPath();ctx.moveTo(-88,15);ctx.quadraticCurveTo(-80,-18,-55,-10);
      ctx.quadraticCurveTo(-25,-21+24*ordinary.bed,1,-9);ctx.quadraticCurveTo(39,-18,58,15);
      ctx.fillStyle='#fffdf8';ctx.strokeStyle='#aaa99c';ctx.lineWidth=2.5;
      ctx.fill();ctx.stroke();ctx.restore();
    }
    if(ordinary?.morsel){
      const point=ordinary.morsel;
      painter.drawMorsel((point.x-104)*w/224,spriteTop+(point.y+8)*h/240,w*.034,reaction.foodType);
    }
    if(ordinary?.bear&&toyPresent){
      const grip=ordinary.bear;
      const size=Math.min(heldToyScale,w/190);
      ctx.save();
      ctx.translate((grip.x-104)*w/224,spriteTop+(grip.y+8)*h/240);
      ctx.rotate(grip.tilt);
      drawKumacha(0,-19*size,size);
      ctx.restore();
    }
    if(holdingNuzzleToy){
      // Place the bear's near paw over the raised hand in the same coordinate space.
      drawKumacha(nuzzleSide*(w*.34+17*heldToyScale),spriteTop+h*.52-19*heldToyScale,heldToyScale);
    }
    if(roughPress?.flinch)ctx.translate(w*.022*roughPress.flinch,-h*.014*roughPress.flinch);
    if(!dead&&(toiletPress!==null||roughPress)){
      const belly=supineSpritePoint(bunaSupineLayout.belly,w,h);
      const depth=roughPress?.depth??(1-Math.cos(toiletPress*4*Math.PI))/2;
      const offset=roughPress ? .04-(1-depth)*.38 : -(1-depth)*.12;
      const angle=-.28+depth*(roughPress ? .15 : .1);
      const drawHand=roughPress?drawHammer:drawPalm;
      drawHand(belly.x,spriteTop+belly.y+offset*w,angle,w/320);
    }
    if((sasumataPresent||forkOut!=null)&&!weaponFloor&&!weaponPosed){
      const weaponX=(weaponHand==='right'?-1:1)*w*.33;
      const weaponY=afterglow?.step.type==='sasumataPride'?-h*.06*Math.min(afterglow.age/1.2,1):0;
      ctx.save();
      const side=weaponHand==='right'?-1:1;
      if(forkOut!=null){
        ctx.translate(side*w*.34*forkOut,-h*.33*forkOut);
        ctx.globalAlpha=1-forkOut;
      }else if(forkIn!=null){
        // Align the grip before rotating the tip upright.
        const gripY=weaponY-h*.27;
        ctx.translate(weaponX+side*w*.08*Math.max(0,1-3*forkIn),gripY);
        ctx.rotate(side*.49*(1-forkIn));
        ctx.translate(-weaponX,-gripY);
      }
      drawSasumata(ctx,weaponX,weaponY,weaponScale);
      ctx.restore();
    }
    if(halo)drawDeathHalo(ctx,halo);
    if((pochettePresent||bagOut!=null)&&adult&&pose!=='backSit'){
      if(bagOut!=null||bagIn!=null)ctx.save();
      if(bagOut!=null){
        ctx.translate(w*.34*bagOut,-h*.52*bagOut);
        ctx.globalAlpha=1-bagOut;
      }else if(bagIn!=null){
        ctx.translate(w*.08*(1-bagIn),-h*.20*(1-bagIn));
        ctx.rotate(-.17*Math.sin(Math.PI*bagIn));
      }
      const seated=pose==='sit'||pose==='crouch';
      const lyingDown=pose==='prone'||pose==='collapsed';
      const shoulderY=-h*(lyingDown?.27:seated?.43:.45);
      const lift=afterglow?.step.type==='pochettePride'?Math.min(afterglow.age/1.2,1)*h*.06:0;
      const bagScale=.7*CHARACTER_SCALE;
      // Follow the belly while leaving the feet visible in each pose.
      const bagX=w*(lyingDown?.19:.16);
      const bellyY=-h*(lyingDown?.17:seated?.34:.28);
      const footTopY=-h*(pose==='sit'?51:seated?44:33)/240;
      const bagY=(lyingDown?bellyY:Math.min(bellyY,footTopY-31*bagScale-1.5))-lift;
      const strapEndX=bagX-17*bagScale;
      const strapEndY=bagY-14*bagScale;
      line(-w*.20, shoulderY, strapEndX, strapEndY, '#adada5', 5);
      line(-w*.20, shoulderY, strapEndX, strapEndY, '#fffdf5', 3);
      drawPochette(bagX, bagY, bagScale);
      if(bagOut!=null||bagIn!=null)ctx.restore();
    }
    if(reaction?.action==='treat'&&reaction.age<5){
      const approach=Math.min(reaction.age/.8,1);
      const lowBuna=kind==='buna'&&!isBunaUpright(pose);
      const centerX=w*(lowBuna?.16:.08);
      const centerY=-h*(lowBuna?.14:['collapsed','prone'].includes(pose)?.22:.29);
      ctx.save();
      ctx.translate(centerX+w*.12*(1-approach),centerY);
      ctx.rotate(-.38);
      if(baby)ctx.scale(.75,.75);
      round(-19,-7,38,14,6,'#ebc8aa','#a47e67');
      round(-6,-5,12,10,3,'#fff1de','#d5ab8a');
      ctx.restore();
    }
    ctx.restore();
    if(bath)drawWashingFront(ctx,painter,bath,reaction.age);
    const part=pluckAge>=0 ? reaction.pendingHit?.targetPart??reaction.newlyMissing : 0;
    if(part&&pluckAge<releaseEnd){
      const side=part&(limbs.leftEar|limbs.leftArm|limbs.leftLeg)?-1:1;
      const ear=part&(limbs.leftEar|limbs.rightEar);
      const leg=part&(limbs.leftLeg|limbs.rightLeg);
      const tail=part===limbs.tail;
      const arm=part&(limbs.leftArm|limbs.rightArm);
      const offsetX=leg?.13:tail?.31:.27;
      const offsetY=leg?.89:tail?.79:.66;
      const approach=Math.min(1,pluckAge/grip);
      const withdrawal=Math.max(0,pluckRecoil/(releaseEnd-contact));
      const tremor=pluckAge>=grip&&pluckAge<contact?Math.sin(pluckAge*104)*3:0;
      const scale=baby?.57:.78;
      const gripping=pluckAge>=grip;
      const collapsedContact=reaction.pendingHit?pose==='collapsed':Boolean(reaction.collapsedPluckWidth);
      // Keep the old sprite's size and baseline if this hit just changed the form to Buna.
      const contactWidth=reaction.collapsedPluckWidth??w;
      const contactHeight=contactWidth*240/224;
      let localX=side*w*offsetX;
      let localY=spriteTop+h*offsetY;
      if(collapsedContact){
        const [partX,partY]=collapsedPluckPoints[part];
        localX=(partX-104)*contactWidth/224;
        localY=-contactHeight+(partY+8)*contactHeight/240;
      }else if(arm){
        // Follow the inward shift at grip and withdraw from the same point.
        localX=side*(gripping?49:72)*w/224;
        localY=spriteTop+(gripping?193:168)*h/240;
      }else if(part===curlPart){
        localX=(101-104)*w/224;
        localY=spriteTop+(49+8+(gripping?32:0))*h/240;
      }else if(ear){
        // Hold the crouched contact point during withdrawal.
        const earX=side<0?56:145;
        const earY=11+(gripping?32:0);
        localX=(earX-104)*w/224;
        localY=spriteTop+(earY+8)*h/240;
      }
      const movesToContact=ear||collapsedContact||arm||part===curlPart;
      const lean=withdrawal===0&&movesToContact?pluckShake:0;
      const anchorX=localX*Math.cos(lean)-localY*Math.sin(lean);
      const anchorY=localX*Math.sin(lean)+localY*Math.cos(lean);
      const handOffset=(movesToContact?(gripping?10:32):28)*scale;
      const handX=x+anchorX+side*(handOffset+80*(1-approach)**2+180*withdrawal**1.4+tremor);
      ctx.save();
      ctx.translate(handX,baseline+anchorY-35*withdrawal+tremor*.5);
      ctx.scale(side,1);
      ctx.globalAlpha*=Math.min(1,approach*4)*(1-withdrawal**3);
      const drawGrip=gripping?painter.drawGrip:drawPalm;
      drawGrip(0,0,movesToContact&&gripping?Math.PI/2:0,scale);
      ctx.restore();
    }
    if(reaction?.action==='slap'&&reaction.age<attackTiming.slap.travelEnd){
      const {age,originX}=reaction;
      const direction=recoilDirection;
      const {contact}=attackTiming.slap;
      const approach=Math.min(age/contact,1);
      const followThrough=Math.max(0,Math.min((age-contact)/.18,1));
      const handScale=baby?.65:.82;
      const windup=baby?150:185;
      const cheekX=originX-direction*w*.32;
      // Accelerate into contact, then continue across the face before slowing down.
      const handX=age<contact?cheekX-direction*windup*(1-approach**3):
        cheekX+direction*(w*1.15+35)*(1-(1-followThrough)**2);
      const handY=y-h*.56-18*followThrough;
      const fade=Math.max(0,(age-contact-.18)/.16);
      if(age>.17&&age<contact+.15){
        line(handX-direction*78,handY-24,handX-direction*28,handY-24,'#aa806870',2);
        line(handX-direction*90,handY-8,handX-direction*35,handY-8,'#aa806850',2);
      }
      if(age>=contact&&age<.45){
        for(let ray=0;ray<3;ray++)line(originX-direction*w*.32,y-h*.6+ray*9,originX-direction*w*.32-direction*15,y-h*.6+ray*13-6,'#a47e67',2);
      }
      ctx.save();
      ctx.translate(handX,handY);
      ctx.rotate(direction*(-.25*(1-approach)+.45*followThrough));
      ctx.scale(direction*handScale,handScale);
      ctx.globalAlpha=Math.max(0,1-fade);
      drawSlapPalm(approach,followThrough);
      ctx.restore();
    }
    if(reaction?.action==='poke'&&reaction.age<.48){
      const {age,originX}=reaction;
      const direction=recoilDirection;
      const {contact}=attackTiming.poke;
      const approach=Math.min(age/contact,1);
      const retreat=Math.max(0,(age-contact)/(.48-contact));
      const handScale=baby?.65:.82;
      // Mirror the entire fist and cuff for a strike from the right.
      const handX=direction>0?originX-w*.32-20*handScale-24*(1-approach)-24*retreat:
        originX+w*.32+20*handScale+24*(1-approach)+24*retreat;
      ctx.save();
      ctx.globalAlpha=1-retreat;
      if(direction>0)drawPokeFist(handX,y-h*.46,-Math.PI/2,handScale);
      else{
        ctx.translate(handX,y-h*.46);ctx.scale(-1,1);
        drawPokeFist(0,0,-Math.PI/2,handScale);
      }
      ctx.restore();
    }
    if(reaction?.action==='tease'&&reaction.age<defaultOpeningDuration){
      if(ordinary)drawTapasta(x+w*.39,y-h*.27,baby?.8:1);
      else drawTapasta(x+80,y-45);
    }
    if(snack){
      if(reaction.meal){
        // The strawberry sits higher than the normal snack. Leave the eyes clear.
        const low=snackLow||reaction.ageStage;
        const scale=snackScale*(baby?.69:low?.76:1);
        const dishY=low?characterY-4*scale:Math.max(snackPosition.y,characterY-h*.25);
        reaction.meal.draw(ctx,snackPosition.x,dishY,scale,snack.food);
      }else drawCreamPuff(snackPosition.x,snackPosition.y,snackScale,snack.food);
    }
    const pouchVisit=kind==='buna'&&pochettePresent&&pose==='rise'&&reaction?.action==='pochette'&&!reaction.poisonImmobile;
    if((pochettePresent||bagOut!=null)&&!adult){
      const playing=reaction?.action==='pochette'&&!reaction.poisonImmobile&&!reaction.floorRest;
      const pride=kind!=='buna'&&afterglow?.step.type==='pochettePride'?Math.min(afterglow.age/1.2,1):0;
      ctx.save();
      if(bagOut!=null){
        ctx.translate(45*bagOut,-78*bagOut);
        ctx.globalAlpha=1-bagOut;
      }else if(bagIn!=null&&!pouchVisit){
        ctx.translate(18*(1-bagIn)-15*Math.sin(Math.PI*bagIn),-22*(1-bagIn));
      }
      if(pouchVisit)ctx.translate(x-w*.23,y-22);
      else ctx.translate(itemX+loosePochetteLayout.x-30*pride*CHARACTER_SCALE,itemY+loosePochetteLayout.y-25*pride*CHARACTER_SCALE);
      ctx.rotate(playing?Math.sin(t*5)*.16:0);
      drawPochette(0, 0, loosePochetteLayout.scale);
      ctx.restore();
    }
    if(toyPresent&&!ordinary?.bear){
      const showingToy=afterglow?.step.type==='toyPride';
      const talksWhileHolding=adult&&talk?.holding;
      const hug=talksWhileHolding?talk.approach:showingToy||afterglow?.step.type==='cuddle'?Math.min(afterglow.age/1.4,1):0;
      if(kickItemsOnFloor)drawKumacha(itemX-w*.28,itemY-bearFeet,heldToyScale);
      else if(showingToy&&!hasUsableArm(kind,missingLimbs))drawKumacha(x-w*.28,y-bearFeet,heldToyScale);
      else if(nuzzling){
        if(!holdingNuzzleToy)drawKumacha(x-w*.35,y-bearFeet,heldToyScale);
      }
      else if(moment==='toyRock'){
        ctx.save();
        ctx.translate(x-w*.28*(1-approach)+w*.09*sway*approach,y-bearFeet-(h*.34-bearFeet)*approach);
        ctx.rotate(approach*.24*sway);
        drawKumacha(0,0,heldToyScale);
        ctx.restore();
      }
      else if(talk&&!talksWhileHolding){
        const {side}=talk;
        const offset=Math.max(40,w*.37);
        const lift=talk.holding?Math.max(0,h*.43-bearFeet)*talk.approach:0;
        ctx.save();
        ctx.translate(x+side*offset,y-bearFeet-lift);
        ctx.rotate(-side*.32*talk.approach);
        drawKumacha(0,0,heldToyScale);
        ctx.restore();
      }
      else if(restingBear&&!showingToy&&afterglow?.step.type!=='cuddle'&&(reaction?.action!=='gift'||reaction.floorRest)){
        drawKumacha(restingBear.x,restingBear.y,heldToyScale);
      }
      else if(pouchVisit)drawKumacha(x+w*.4,y-bearFeet,heldToyScale);
      else if(key==='sleep'&&toyInFuton){
        drawKumacha(x-w*(kind==='buna'?.16:.23),y-(kind==='buna'?17:32),heldToyScale);
      }
      else if(key==='sleep')drawKumacha(x-w*.48-30,y-30,heldToyScale);
      else if(kind==='buna')drawKumacha(x-w*.22*(1+hug*.1),y-8,heldToyScale);
      else{
        const leftOffset=adult?w*(.28-.15*hug):w*(.33-.09*hug);
        const side=talksWhileHolding?talk.side:-1;
        drawKumacha(x+side*leftOffset,y-(21+37*hug)*CHARACTER_SCALE+Math.sin(t*3)*hug*1.5,heldToyScale);
      }
    }else if(ordinary?.toy){
      const toy=ordinary.toy;
      ctx.save();
      ctx.translate(toy.x,toy.y);
      ctx.rotate(toy.angle);
      drawKumacha(0,0,toy.size);
      ctx.restore();
    }else if(reaction?.action==='toy'&&reaction.age<defaultOpeningDuration){
      drawKumacha(x-80,y-70,CHARACTER_SCALE);
    }
    if(!dead&&afterglow?.step.type==='jikuCommand'){
      const progress=Math.min(1,afterglow.age/jikuCommandDuration);
      // Keep the contact point fixed as Buna changes posture during lift-off.
      const {width,height}=characterDimensions(baby,kind,'supine',spriteScale);
      const point=kind==='buna'?supineSpritePoint(bunaSupineLayout.rear,width,height):{x:0,y:height*.84};
      const contactX=x+point.x,contactY=baseline+spriteTopOffset(kind,height)+point.y;
      if(afterglow.rough)drawDownStep(ctx,contactX,contactY,width,afterglow.age,jikuContact,jikuLaunch);
      else drawFoxtail(ctx,painter,contactX,contactY,width,progress);
    }
    if(reaction?.action==='pet'&&reaction.age<6){
      const guarding=reaction.memory?.key==='hand'&&reaction.phase===0;
      // Follow the visible head in low poses instead of the empty top of its SVG box.
      drawPettingHand(anchor.x+(guarding?65:-37),anchor.y+12+h*.07+(guarding?-8:0),reaction.age,.9);
    }
    if(reaction?.action==='shoo'&&reaction.age<commandInputDelays.shoo){
      const side=-(Math.sign(reaction.displacement?.x??-1)||-1);
      ctx.save();
      ctx.translate(reaction.originX+side*65+side*Math.sin(reaction.age*9)*8, y-70);
      ctx.scale(-.82*side,.82);
      drawSidePalm();
      ctx.restore();
    }
    if(eatingToiletMark&&!dead){
      const meal=toiletMealMarkFrame(x,characterY+Math.sin(t*10)*.9,baby,kind,spriteScale);
      drawToiletMark(ctx,painter,meal.point,meal.scale);
    }
    if(halo)return {x:x+halo.x,y:y+halo.y-halo.radiusY-halo.lineWidth/2};
    let contactPoint=floorCrumb||target;
    if(ordinary){
      // Props and the speech anchor must follow the same rotation and scale.
      const cos=Math.cos(ordinary.tilt),sin=Math.sin(ordinary.tilt);
      const point=(px,py)=>{
        const dx=px*ordinary.width,dy=py*ordinary.height;
        return {x:x+(ordinary.shiftX||0)+dx*cos-dy*sin,y:characterY+h*ordinary.dip+dx*sin+dy*cos};
      };
      const head=point(anchor.x-x,anchor.y+12-characterY);
      anchor.x=head.x;anchor.y=head.y-12;
      const crumb=ordinary.crumb;
      if(crumb)contactPoint=point((crumb.x-104)*unit,spriteTop+(crumb.y+8)*unit);
    }
    if(floorCrumb||ordinary?.crumb)drawLooseCrumb(ctx,floorCrumb||target,unit,kind==='buna',ordinary?.crumb,contactPoint);
    if(bounce>.55)anchor.belowY=characterY+8;
    return anchor;
  }
  drawCharacter.resetFallback=sprites.resetFallback;
  return drawCharacter;
}

// The flexible tip moves faster than the stem. Both follow the command clock.
function drawFoxtail(ctx,{line,ellipse},x,y,width,progress){
  const reach=Math.min(1,progress*7,(1-progress)*7);
  const phase=progress*24*Math.PI;
  const sway=Math.sin(phase)*reach;
  const scale=width/160;
  ctx.save();
  ctx.globalAlpha*=reach;
  ctx.translate(x+width*(.42*(1-reach)+.042*sway),y+width*(.06*(1-reach)+.021*Math.sin(phase*2)));
  ctx.scale(scale,scale);
  ctx.rotate(-.32+.06*sway);
  ctx.lineCap='round';
  line(12,0,111,0,'#456438',6);
  line(12,0,111,0,'#a4ca66',3);
  line(88,0,111,0,'#456438',10);
  line(88,0,111,0,'#719c4f',6);
  ctx.rotate(.22*Math.sin(phase-.65));
  ellipse(0,0,21,10,'#b6d765','#526b35',2);
  for(let i=-16;i<=16;i+=4){
    const length=12-i*i/64;
    line(i,-4,i-4,-length,'#7d9e40',2);
    line(i,4,i-4,length,'#7d9e40',2);
  }
  ellipse(-3,-3,13,3,'#e5f3a1');
  ctx.restore();
}
