import { mochiFallBody } from './events/new-year/mochi-fall.js';
import { lifeBody } from './life-body.js';
import { newbornBody, cradlePaws } from './newborn-art.js';
import { stampFeetSVG } from './stamp-motion.js';
import { isSideActivity } from './profile-activity.js';
import { profileActivityArt } from './profile-activity-art.js';
import { isProfileWalk, profileWalker } from './profile-walk.js';
import { profileWalkArt, babyWalkArt, bunaWalkArt } from './profile-walk-art.js';
import { gestureDrawing, gestureGroup } from './gesture-art.js';
import { gestureExpressions } from './expression-catalog.js';
import { vitalLimits } from './vital-state.js';
import { ordinaryArt } from './ordinary-motion.js';
import { rearSeatSVG } from './rear-seat.js';
import { ribbonSVG } from './ribbon-art.js';
import { babyHeroArmsSVG } from './hero-play.js';
import { sasumataThreatArmsSVG, sasumataThreatViewport, sasumataPlayArmsSVG, sasumataPlayViewport } from './sasumata.js';
import { injuryStage, injurySVG } from './injury-art.js';
import { tearsSVG, profileTearSVG } from './tear-art.js';
import { flailingArms, groomingArms, bodyLimbRootsSVG, collapsedLimbRootsSVG, earRootsSVG, supineLimbRootsSVG } from './limb-root-art.js';
import { allBodyParts, curlPart, supportsLimbLoss, limbs, hasUsableArm } from './limb-loss.js';
import { bunaPose } from './buna-species.js';
import { bunaSupineLayout, isBunaUpright } from './buna-appearance.js';
export const characterOutlineWidth=4.5;
export const silhouetteColor='#000000';
const whiteForelock='<path data-white-curl="true" stroke="#ffffff" d="M103 37 C86 36 84 55 96 59 C110 65 118 53 111 47 L105 48" fill="none" stroke-width="5"/>';
const armMirrorTransform='translate(206 0) scale(-1 1)';
const collapsedHeadTransform='translate(-8 104) rotate(-9 94 82) scale(.88 .74)';
const supineHeadTransform='translate(74 74) rotate(-27) scale(.77) translate(-103 -89)';

// Dilate the final alpha once so overlapping parts never acquire internal seams.
const silhouetteRim=radius=>'<defs><filter id="silhouette-rim" x="-15%" y="-15%" width="130%" height="130%">'
  +'<feMorphology in="SourceAlpha" operator="dilate" radius="'+radius+'" result="edge"/>'
  +'<feFlood flood-color="white"/><feComposite in2="edge" operator="in"/>'
  +'<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';

function wrapCharacterSVG(contents,bunaTransform){
  const species=bunaTransform===undefined?'':' data-species="buna"';
  const transform=bunaTransform?' transform="'+bunaTransform+'"':'';
  return '<svg data-edition="silhouette"'+species+' xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 224 240">'
    +'<g'+transform+' stroke="'+silhouetteColor+'" stroke-width="'+characterOutlineWidth+'" stroke-linecap="round" stroke-linejoin="round" fill="'+silhouetteColor+'">'
    +contents+'</g></svg>';
}

// Each pose supplies its own open interior strokes. Do not clip arms to the torso:
// a hand can project past it while still belonging to the black silhouette.
const silhouetteDetailColor='#ffffff';
const silhouetteDetailWidth=3.2;
// Black outer shapes are retained even when no white interior line is needed.
const poseArmShapes={
  stand:'M31 145 Q20 172 32 170 Q39 170 40 154 M175 143 Q180 159 168 160 Q155 160 157 148',
  fists:'M60 151 C42 143 43 167 57 167 Q70 166 69 155 M147 151 C164 142 168 165 153 166 Q141 165 140 155',
  open:'M31 144 Q7 131 5 147 Q6 157 30 160 M176 144 Q200 130 202 146 Q202 158 177 160',
  stomp:'M35 147 Q12 140 17 156 Q19 161 36 160 M171 146 Q195 138 192 154 Q190 160 173 159',
  crouch:'M52 176 C43 175 43 188 50 192 C55 195 64 192 68 187 M156 176 C165 175 165 188 158 192 C153 195 144 192 140 187',
  prone:'M51 189 Q31 180 28 196 Q29 209 49 207 M146 189 Q166 180 169 196 Q167 210 147 207',
  reach:'M32 144 Q12 121 20 112 Q32 104 42 134 M175 144 Q195 122 187 113 Q175 104 166 133'
};

const poseArmLines={
  stand:'M30 166 Q37 169 40 154 M173 152 Q173 159 166 159 Q155 159 157 148',
  fists:'M60 151 C43 143 44 166 57 166 Q69 165 69 155 M147 151 C163 142 167 164 153 165 Q142 164 140 155',
  crouch:'M52 177 C44 176 44 188 51 191 Q57 194 67 187 M156 177 C164 176 164 188 157 191 Q151 194 141 187',
  prone:'M51 189 Q32 181 29 196 Q30 207 49 206 M146 189 Q165 181 168 196 Q166 208 147 206',
  reach:'M32 142 Q15 121 21 113 Q31 106 41 134 M175 142 Q192 122 186 114 Q176 106 167 133'
};

function innerBoundarySVG(contents,width=silhouetteDetailWidth,detail='limb'){
  return '<g data-inner-boundary="'+detail+'"'+' fill="none" stroke="'+silhouetteDetailColor+'" stroke-width="'+width+'">'+contents+'</g>';
}
function limbSVG(path,innerPath='',transform='',attributes=''){
  if(!path)return '';
  const placement=transform?'transform="'+transform+'" ':'';
  return '<path '+placement+'d="'+path+'" '+attributes+' fill="'+silhouetteColor+'"/>'
    +(innerPath?innerBoundarySVG('<path '+placement+'d="'+innerPath+'"/>',silhouetteDetailWidth,'limb'):'');
}

function remainingPaths(path,missing,first,second){
  if(!path||!missing)return path;
  const [left,right]=path.split(' M');
  return [missing&first?'':left,missing&second?'':'M'+right].filter(Boolean).join(' ');
}
function collapsedSVG(ribbon,k,expression,damage,missing,bunaTransform,markRoots,outfit){
  const wounds=injuryStage(damage);
  const white=k==='white';
  const leftEar=missing&limbs.leftEar?' C50 98 55 96 61 94':' C34 94 37 81 48 80 C59 78 64 87 61 94';
  const rightEar=missing&limbs.rightEar?' C144 98 150 102 155 105':' C137 83 149 78 158 85 C168 93 163 102 155 105';
  const outline='M30 192 C11 184 4 166 9 144 C12 126 24 110 45 101'+leftEar+' C85 84 116 88 138 96'
    +rightEar+' C174 118 182 135 184 151 C199 151 212 165 211 184 Q216 196 207 203 Q189 212 145 209 L45 211 Q25 212 21 202 Q14 198 30 192Z';
  const injuries=wounds?'<defs><clipPath id="injury-skin"><path d="'+outline+'"/></clipPath></defs><g clip-path="url(#injury-skin)">'+'<g transform="translate(25 43) scale(.98 .82)">'+injurySVG(wounds,'body')+'</g>'+'<g transform="'+collapsedHeadTransform+'">'+injurySVG(wounds,'head')+'</g></g>':'';
  const body='<path d="'+outline+'"/>';
  const tail=missing&limbs.tail?'':'<circle cx="201" cy="190" r="10" stroke-width="3.5"/>';
  const lyingLimbs=[
    [limbs.leftArm,'M29 193 Q9 187 2 198 Q-2 205 13 205 L37 204'],
    [limbs.rightArm,'M111 202 Q99 219 108 222 Q120 223 125 208'],
    [limbs.rightLeg,'M192 195 Q211 191 210 201 Q209 211 195 211']
  ].filter(([part])=>!(missing&part));
  const roots=markRoots?collapsedLimbRootsSVG(outline,missing):'';
  const tears=tearsSVG(expression,collapsedHeadTransform);
  return wrapCharacterSVG(tail+body+'<g transform="'+collapsedHeadTransform+'">'+(white&&!(missing&curlPart)?whiteForelock:'')+'</g>'+injuries+roots+tears+(outfit?.prone??'')+limbSVG(lyingLimbs.map(([,shape])=>shape).join(' '))+(ribbon?ribbonSVG(148,96):''),bunaTransform);
}
function fingerSuckingSVG(frame,missing){
  const left=!(missing&limbs.leftArm);
  const right=!(missing&limbs.rightArm);
  if(!left&&!right)return '';
  const transform='translate(0 '+(frame?2:0)+') '+(left?'':armMirrorTransform);
  const raised='M52 158 C46 144 51 131 63 123 C65 112 74 103 84 102 C95 101 102 107 101 116 C100 126 90 132 79 131 Q72 143 74 156';
  const restingPath='M139 158 Q125 145 122 157 Q119 169 136 174';
  const resting=left&&right?limbSVG(restingPath,restingPath,'',''):'';
  const saliva='<g transform="translate(0 '+(frame?2:0)+')" fill="'+silhouetteColor+'">'
    +'<path d="M105 132 Q101 141 105 144 Q110 145 108 138Z"/><path d="M118 143 Q114 152 119 154 Q124 153 121 148Z"/><path d="M96 150 Q92 157 96 160 Q101 160 99 155Z"/></g>';
  return '<g data-pose-detail="finger-sucking">'+resting+limbSVG(raised,raised,transform,'')+innerBoundarySVG(saliva,1.8,'saliva')+'</g>';
}
function threateningArmsSVG(frame,missing){
  // Front view: the creature's right arm is on the viewer's left.
  const support='M108 171 C96 174 87 174 77 168 C70 165 64 169 68 176 C75 185 91 188 103 181';
  const raised='M50 180 C40 169 43 154 53 146 C59 138 70 140 73 148 C77 155 71 161 64 160 L66 177';
  const shift=frame?'.9 -.7':'-.9 .7';
  const right=!(missing&limbs.leftArm),left=!(missing&limbs.rightArm);
  const transform='translate(0 -12) translate('+shift+') '+(right?'':armMirrorTransform);
  const tremble='<path transform="'+transform+'" d="M38 149 Q35 155 38 161 M81 142 Q86 149 84 154" opacity=".6"/>';
  return '<g data-pose-detail="threat">'
    +(right&&left?limbSVG(support,support,transform,'data-arm="support-left"'):'')
    +limbSVG(raised,raised,transform,'data-arm="raised-'+(right?'right':'left')+'"')
    +innerBoundarySVG(tremble,1.6,'tremble')+'</g>';
}
function nannareArmsSVG(frame,missing){
  const phase=frame*Math.PI/4;
  const arms=[
    {part:limbs.leftArm,name:'right',phase,path:'M77 153 C67 146 48 147 45 157 C42 168 61 172 76 165'},
    {part:limbs.rightArm,name:'left',phase:phase+Math.PI,path:'M86 166 C72 158 50 158 47 169 C44 181 66 186 84 178'}
  ].filter(arm=>!(missing&arm.part));
  // Paint each arm and its white boundary together; the front arm hides the back one.
  arms.sort((a,b)=>Math.sin(a.phase)-Math.sin(b.phase));
  return '<g data-pose-detail="nannare" fill="'+silhouetteColor+'">'+arms.map(arm=>
    limbSVG(arm.path,arm.path,'translate('+(Math.sin(arm.phase)*7).toFixed(2)+' '+(-Math.cos(arm.phase)*12).toFixed(2)+')','data-dance-arm="'+arm.name+'"')).join('')+'</g>';
}
function whiteMouseSVG(k,pose,expression,frame,damage,missing,bunaTransform,markRoots=true,ribbon=false,gear='',stamp=0,outfit=null){
  const lifted=pose==='newbornHeld'||pose==='newbornAir';
  const airborneInfant=pose==='newbornAir';
  if(lifted)pose='sit';
  const detail=gestureDrawing(pose,frame,k,missing);
  if(detail)pose=detail.base;
  else if(Object.hasOwn(gestureExpressions,pose))pose='stand';
  const stamping=pose==='stomp'||pose==='protest';
  const footIndex=pose==='stomp'?frame:stamp;
  const gestureArt=ordinaryArt(pose,frame,missing,k==='red'||k==='white',k);
  if(gestureArt)pose=gestureArt.base;
  const rubbing=pose==='bellyRub';
  if(rubbing)pose='sit';
  const rear=pose==='backSit';
  const backRise=pose==='backRise';
  if(backRise)pose='stand';
  if(rear)pose='sit';
  const babyHero=pose==='babyHero';
  if(babyHero)pose='stand';
  const ready=pose==='heroReady';
  const weaponPlay=ready||pose==='sasumataPlay';
  const weaponThreat=pose==='sasumataThreat';
  if(weaponThreat||weaponPlay)pose='threat';
  const wounds=injuryStage(damage);
  if(!supportsLimbLoss(k))missing=0;
  if((pose==='threat'||pose==='nannare')&&!hasUsableArm(k,missing))pose='stand';
  if(pose==='collapsed')return collapsedSVG(ribbon,k,expression,damage,missing,bunaTransform,markRoots,outfit);
  const white=k==='white';
  const seated=pose==='sit'||pose==='suckle';
  const footFrame=pose==='suckle'&&frame;
  // Animated feet replace the tips built into the standing outline.
  const leftLeg=!stamping&&!gestureArt?.stepping&&!(missing&limbs.leftLeg);
  const rightLeg=!stamping&&!gestureArt?.stepping&&!(missing&limbs.rightLeg);
  const armPose=pose==='sit'?'fists':pose;
  const arm=pose==='flail'?flailingArms(frame):babyHero?'':pose==='groom'?groomingArms(frame):poseArmShapes[armPose];
  const armLine=babyHero?'':pose==='groom'?arm:poseArmLines[armPose];
  const leftEar=!(missing&limbs.leftEar),rightEar=!(missing&limbs.rightEar);
  const head='M28 139 C8 123 4 101 10 76 C15 52 29 33 51 25'+(leftEar?' C40 15 47 2 56 2 C65 1 70 11 69 17':' C57 22 63 19 69 17')
      +' C88 11 113 10 132 16'+(rightEar?' C136 3 144 -2 151 4 C162 12 155 22 151 25':' C139 18 146 22 151 25')
      +' C180 38 194 60 198 83 C204 108 196 128 176 142 Q149 156 103 156 Q58 156 28 139Z';
  const headOffset=pose==='prone'?82:pose==='crouch'?32:pose==='sit'?16+(gestureArt?.headDip??0):0;
  const headScale=pose==='prone'?.75:1;
  const headTransform=headOffset?'translate(0 '+headOffset+')'+(headScale===1?'':' scale(1 '+headScale+')'):'';
  const headTop=head.slice(0,head.indexOf(' Q149 156'));
  let coordinate=0;
  const outlineTop=headTop.replace(/-?\d+(?:\.\d+)?/g,value=>{
    if(coordinate++%2)return String(Number(value)*headScale+headOffset);
    return value;
  });
  let underside=' Q177 172 150 199'+(rightLeg?' L149 208 Q147 220 138 213 L134 204':' Q142 203 134 204')
    +' Q104 208 78 204'+(leftLeg?' L75 211 Q68 221 62 210 L60 200':' Q69 203 60 200')+' Q31 178 28 139Z';
  if(pose==='crouch')underside=' C181 180 178 196 161 204 C140 214 69 214 47 204 C30 197 25 179 28 171 Z';
  if(pose==='prone')underside=' C188 194 180 209 157 209 H48 C25 209 16 198 16 185 C16 178 20 187 28 '+(139*headScale+headOffset)+' Z';
  if(pose==='sit')underside=' C184 166 188 183 178 196 Q160 218 102 218 Q46 218 29 196 C19 181 23 165 28 155Z';
  if(pose==='suckle')underside=' Q191 175 174 198 Q157 218 102 218 Q48 218 33 199 Q15 174 28 139Z';
  if(pose==='nannare')underside=' C174 178 164 196 145 204 Q104 220 65 210 C40 205 29 181 28 139Z';
  if(lifted){
    const marks=(white?whiteForelock:'')+tearsSVG(expression);
    return wrapCharacterSVG(newbornBody(outlineTop,false,airborneInfant,marks,limbSVG));
  }
  const outline=detail?detail.outline(outlineTop+underside,false):outlineTop+underside;
  if(rear)return wrapCharacterSVG(rearSeatSVG(outline,head,headTransform,missing,wounds,gear,silhouetteDetailColor,outfit?.rear)+(outfit?.rearHat??'')+(ribbon?ribbonSVG(65,16+headOffset,-12):''));
  const footPath=pose==='flail'?'M61 199 Q55 '+(frame?213:204)+' 65 '+(frame?217:207)+' Q77 '+(frame?219:209)+' 78 202 M134 201 Q132 '+(frame?205:216)+' 142 '+(frame?208:218)+' Q153 '+(frame?207:214)+' 150 199':'';
  const looseFeet=pose==='sit'?'<g>'
    +(leftLeg?limbSVG('M56 184 C60 177 72 177 75 184 C77 188 77 196 74 200 C70 206 61 205 57 200 C54 196 54 190 56 184 Z','M57 184 C61 178 71 178 74 184 C76 188 76 196 73 199 C69 204 62 204 58 199 C55 195 55 190 57 184 Z','translate(0 14)'):'')
    +(rightLeg?limbSVG('M132 184 C135 177 147 177 151 184 C153 190 153 196 150 200 C146 205 137 206 133 200 C130 196 130 188 132 184 Z','M133 184 C136 178 146 178 150 184 C152 190 152 195 149 199 C145 204 138 204 134 199 C131 195 131 189 133 184 Z','translate(0 14)'):'')
    +'</g>':seated?'<g stroke-width="3.5">'
    +(leftLeg?limbSVG('M57 176 Q65 168 73 173 Q81 180 70 192 Q64 197 60 192','M60 178 Q65 173 70 176 Q75 181 68 189 Q64 193 62 190','translate(0 6) rotate('+(footFrame?9:-5)+' 65 177)'):'')
    +(rightLeg?limbSVG('M124 183 Q130 176 137 181 Q145 186 142 197 Q140 202 135 199','M127 185 Q131 180 135 184 Q141 188 139 196 Q138 198 136 196','translate(0 6) rotate('+(footFrame?-6:10)+' 132 183)'):'')
    +'</g>':'';
  const footLine=pose==='flail'?(frame?'M63 203 Q59 213 66 214 Q73 216 75 205 M137 203 Q136 205 142 206 Q147 205 147 202':'M63 201 Q61 204 67 205 Q72 207 75 203 M137 204 Q136 214 142 215 Q149 213 147 202'):'';
  const feet=stamping?stampFeetSVG(footIndex,missing,silhouetteColor,silhouetteDetailColor):gestureArt?.stepping?limbSVG(gestureArt.feet,gestureArt.footLines):limbSVG(remainingPaths(footPath,missing,limbs.leftLeg,limbs.rightLeg),remainingPaths(footLine,missing,limbs.leftLeg,limbs.rightLeg));
  // Keep the fixed, asymmetrical feet of the reference; only the arms circle.
  const dancingFeet=pose==='nannare'?'<g data-pose-detail="nannare-feet" fill="'+silhouetteColor+'">'
    +(leftLeg?limbSVG('M78 199 C69 192 59 195 57 205 C54 214 55 226 61 225 C68 224 70 215 71 210','M74 200 Q67 196 62 201','','data-dance-foot="right"'):'')
    +(rightLeg?limbSVG('M145 198 C153 199 165 210 162 216 C158 224 146 219 139 211','M143 202 Q146 202 148 204','','data-dance-foot="left"'):'')
    +'</g>':'';
  const palmY=175+Math.round(7*Math.sin(frame*Math.PI/4));
  const palms='M43 147 Q47 '+palmY+' 76 '+palmY+' q22 -4 7 -17 L62 147 M163 147 Q159 '+palmY+' 130 '+palmY+' q-22 -4 -7 -17 L144 147';
  const arms=gestureArt?.arms??remainingPaths(rubbing?palms:arm,missing,limbs.leftArm,limbs.rightArm);
  const armDetails=gestureArt?.armLines??remainingPaths(rubbing?palms:armLine,missing,limbs.leftArm,limbs.rightArm);
  const sucking=pose==='suckle'?fingerSuckingSVG(frame,missing):'';
  const threatening=pose==='threat'?(weaponPlay?sasumataPlayArmsSVG(silhouetteColor,frame,missing,silhouetteDetailColor,ready):weaponThreat?sasumataThreatArmsSVG(silhouetteColor,frame,missing,silhouetteDetailColor):threateningArmsSVG(frame,missing)):'';
  const dancing=pose==='nannare'?nannareArmsSVG(frame,missing):'';
  const tailCenter=pose==='prone'?[185,194]:['sit','crouch'].includes(pose)?[176,192]:[164,188];
  const tail=missing&limbs.tail?'':'<circle cx="'+tailCenter[0]+'" cy="'+tailCenter[1]+'" r="11" fill="'+silhouetteColor+'" stroke-width="3.5"/>';
  const body='<path d="'+outline+'" fill="'+silhouetteColor+'"/>';
  const bodyInjuries=!wounds?'':'<g transform="'+(pose==='prone'?'translate(0 113) scale(1 .46)':'')+'">'+injurySVG(wounds,'body')+'</g>';
  const headLayer='<g transform="'+headTransform+'">'+(white&&!(missing&curlPart)?whiteForelock:'')+injurySVG(wounds,'head')+tearsSVG(expression)+'</g>';
  const roots=markRoots?bodyLimbRootsSVG(outline,pose,missing):'';
  const ears=markRoots?earRootsSVG(head,headTransform,false,missing):'';
  const layers=outfit?.frontLayers(k,pose,headOffset,ribbon);
  const outer=layers?.cape??'',hat=layers?.hat??'';
  if(backRise){
    const back=body+bodyInjuries+roots+'<g transform="'+headTransform+'">'+injurySVG(wounds,'head')+'</g>'+ears;
    const mirrored='<g data-pose="backRise" transform="translate(208 0) scale(-1 1)">'+back+'</g>';
    return wrapCharacterSVG(mirrored+(outfit?.rear??'')+(outfit?.rearHat??'')+(ribbon?ribbonSVG(65,16,-12):''));
  }
  const hero=babyHero?babyHeroArmsSVG(silhouetteColor,frame,missing,{white,interiorColor:silhouetteDetailColor}):'';
  const contents=detail?drawGesture():tail+body+feet+looseFeet+dancingFeet+bodyInjuries+roots+headLayer+ears+outer+hat+(gestureArt?.prop||'')+limbSVG(arms,armDetails,!gestureArt&&pose==='sit'?'translate(0 9)':'','')+sucking+threatening+dancing+hero
    +(ribbon?ribbonSVG(143,16+headOffset):'');

  function drawGesture(){
    const limb=([path,transform,line=path])=>limbSVG(path,line,transform);
    const curl=white&&!(missing&curlPart)?whiteForelock:'';
    const layer=gestureGroup(headTransform,gestureGroup(detail.accessory,curl)+injurySVG(wounds,'head')+gestureGroup(detail.features,tearsSVG(expression)));
    const inset='';
    const marks=detail.extra?innerBoundarySVG('<path d="'+detail.extra+'"/>',2.6):'';
    const hands=detail.defaultArms?limbSVG(arms,armDetails,'translate(0 9)'):detail.arms.map(limb).join('');

    const bow=ribbon?gestureGroup(detail.accessory,ribbonSVG(143,16+headOffset)):'';
    const shoes=detail.feet.length?detail.feet.map(path=>limb([path])).join(''):looseFeet;
    const behind=detail.back.map(([path,transform])=>limb([path,transform,''])).join('');
    return gestureGroup(detail.whole,behind+gestureGroup(detail.tail,tail)+body+shoes+bodyInjuries+roots
      +gestureGroup(detail.head,layer+inset+gestureGroup(detail.accessory,hat)+bow)+ears+outer+hands+marks);
  }
  const graphic=wrapCharacterSVG(pose==='nannare'?'<g transform="rotate(4 104 210)">'+contents+'</g>':contents,bunaTransform);
  return weaponThreat||weaponPlay?graphic.replace('viewBox="-8 -8 224 240"',`viewBox="${(weaponPlay?sasumataPlayViewport:sasumataThreatViewport).viewBox}"`):graphic;
}

function supineBunaSVG(ribbon,appearance,expression,damage,markRoots,missing,outfit){
  const outline='M116 130 C95 142 59 141 36 128 C15 116 7 94 12 71 C17 47 33 28 54 19 C77 8 104 13 124 31 C133 39 137 48 141 53 C157 45 173 42 189 44 C214 47 233 69 237 93 C242 116 229 132 203 135 C172 138 140 139 116 130 Z';
  const white=appearance==='white';
  const wounds=injuryStage(damage);
  const bodyInjuries=wounds?'<g transform="translate(112 -26) scale(.62 .7)">'+injurySVG(wounds,'body')+'</g>':'';
  const torso=bodyInjuries?'<defs><clipPath id="supine-skin"><path d="'+outline+'"/></clipPath></defs>'
    +'<g clip-path="url(#supine-skin)"><g transform="translate(32 7) scale(.86 .95)">'+bodyInjuries+'</g></g>':'';
  const headInjuries='<g transform="'+supineHeadTransform+'">'+(white&&!(missing&curlPart)?whiteForelock:'')+injurySVG(wounds,'head')+'</g>';
  const roots=markRoots?supineLimbRootsSVG(outline,allBodyParts):'';
  const {offsetY,scale}=bunaSupineLayout;
  return wrapCharacterSVG('<path d="'+outline+'" stroke="none"/>'+torso
    +'<path d="'+outline+'" fill="none"/>'
    +roots+headInjuries+tearsSVG(expression,supineHeadTransform)+(outfit?.supine??'')+(ribbon?ribbonSVG(78,14,-15):''),'translate(0 '+offsetY+') scale('+scale+')');
}

const bunaPoseTransforms={
  collapsed:'rotate(-3 106 212)',
  flat:'rotate(2 106 212)',
  curl:'translate(4 4) scale(.96 .98)'
};

// Only the silhouette ink changes on death. Keep the white rim and details intact.
export function posedSVG(kind,pose,expression,frame=0,bodyColor=null,damage=0,missing=0,originalKind=kind,sex,gear='',stamp=0,outfit=null){
  if(pose==='cradleHands'){
    const paws=cradlePaws(missing);
    return wrapCharacterSVG(limbSVG(paws,paws));
  }
  const body=bodySVG(kind,pose,expression,frame,damage,missing,originalKind,sex,gear,stamp,outfit);
  const svg=bodyColor===vitalLimits.deathColor?body.replaceAll(silhouetteColor,bodyColor):body;
  // Room infants are about one third the adult width, including during shared sleep.
  const rim=silhouetteRim(gear==='newborn'||originalKind==='whiteBuna'?6:2);
  return svg.replace('>', '>'+rim+'<g filter="url(#silhouette-rim)">').replace('</svg>','</g></svg>');
}
function bodySVG(kind,pose,expression,frame,damage,missing,originalKind,sex,gear,stamp,outfit){
  const ribbon=sex==='female'&&originalKind!=='red'&&originalKind!=='white';
  if(pose==='mochiFall'){
    const details=(kind==='white'&&!(missing&curlPart)?whiteForelock:'')+tearsSVG(expression);
    const limb=path=>limbSVG(path,frame<.55?path:'');
    return wrapCharacterSVG(mochiFallBody(frame,missing,ribbon,damage,details,limb,null,outfit));
  }
  if(pose==='lifeRest'){
    const tears=tearsSVG(frame.face,'translate(0 16)');
    return wrapCharacterSVG(lifeBody(frame,missing,ribbon,damage,tears,d=>limbSVG(d,d),outfit));
  }
  if((isProfileWalk(pose)||isSideActivity(pose))&&profileWalker(kind,missing)){
    const tears=profileTearSVG(expression);
    const layers=outfit?.profileLayers(kind);
    if(isSideActivity(pose)){
      const art=profileActivityArt({kind,pose,frame,damage,missing,original:originalKind,ribbon,layers,
        features:tears,detail:silhouetteDetailColor});
      return wrapCharacterSVG(art,kind==='buna'?'':undefined);
    }
    if(kind==='buna')return wrapCharacterSVG(bunaWalkArt(pose,frame,damage,missing,originalKind,ribbon,tears,silhouetteDetailColor,undefined,layers),'');
    if(kind==='red'||kind==='white')return wrapCharacterSVG(babyWalkArt(kind,pose,frame,damage,missing,tears,silhouetteDetailColor,undefined,layers));
    return wrapCharacterSVG(profileWalkArt(kind,pose,frame,damage,ribbon,tears,silhouetteDetailColor,layers));
  }
  if(kind!=='buna')return whiteMouseSVG(kind,pose,expression,frame,damage,missing,undefined,true,ribbon,gear,stamp,outfit);
  const posture=bunaPose(pose);
  const appearance=originalKind==='whiteBuna'?'white':originalKind==='red'||originalKind==='white'?originalKind:'normal';
  if(posture==='supine')return supineBunaSVG(ribbon,appearance,expression,damage,supportsLimbLoss(originalKind),missing,outfit);
  const basePose=posture==='backRise'?'backRise':isBunaUpright(posture)?'stand':'collapsed';
  return whiteMouseSVG(appearance,basePose,expression,frame,damage,allBodyParts|(missing&curlPart),bunaPoseTransforms[posture]||'',supportsLimbLoss(originalKind),ribbon,gear,stamp,outfit);
}
