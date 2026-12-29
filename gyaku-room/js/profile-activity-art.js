import { profileCurl, adultProfileHead, babyProfileHead, bunaWalkArt } from './profile-walk-art.js';
import { injuryStage, injurySVG } from './injury-art.js';
import { ribbonSVG } from './ribbon-art.js';
import { lastMotionFrame } from './ordinary-motion.js';
import { mealGrip } from './profile-activity.js';

function rotateProfilePoint(x,y,angle){
  const t=angle*Math.PI/180;
  return [104+(x-104)*Math.cos(t)-(y-90)*Math.sin(t),90+(x-104)*Math.sin(t)+(y-90)*Math.cos(t)];
}

// Anchor the open shoulder to the moving front edge of the outfit.
function whiteSideMealArm(u,v,progress,stroke){
  const grip=mealGrip(progress,'white');
  const rootX=u+6,rootY=v+1;
  // The morsel touches the inside of the rounded paw, not its centre.
  const dx=grip.x+7-rootX,dy=grip.y+2+4*progress-rootY;
  const length=Math.hypot(dx,dy);
  const angle=Math.atan2(dy,dx)*180/Math.PI;
  const path=`M0 -9 Q${length/2} -11 ${length} -9 a9 9 0 0 1 0 18 Q${length/2} 11 0 9`;
  return `<path transform="translate(${rootX} ${rootY}) rotate(${angle})" d="${path}"${stroke}/>`;
}

function activityArm(sip,watch,progress,kind){
  if(sip)return 'M151 158 Q124 179 133 187 Q140 195 162 176';
  if(watch)return 'M127 154 Q104 171 112 179 C118 185 130 176 139 166';
  const {x,y}=mealGrip(progress,kind);
  const reach=1-progress;
  return `M${81-20*reach} ${163+6*reach} Q${x+16} ${y-3-10*reach} ${x+4} ${y}
    C${x-8} ${y+5} ${x+5} ${y+20} ${73-6*reach} ${177+7*reach}`;
}

// Keep the profile head rigid while the seated body leans into each bite.
// Accessories are placed outside the mirror on the near or far side.
export function profileActivityArt({kind,pose,frame,damage,missing,original,ribbon,features,detail,clothes,crawlClothes,layers}){
  const sip=pose==='sideSip',watch=pose==='watchLeft'||pose==='watchRight';
  const right=pose==='watchRight';
  const tucked=pose==='sideMeal'&&frame>lastMotionFrame;
  const progress=pose==='sideMeal'?(tucked?frame-lastMotionFrame-1:frame)/lastMotionFrame:0;
  if(kind==='buna'){
    const face=`<g transform="rotate(${-18+progress*6} 83 97)">${features}</g>`;
    return bunaWalkArt(pose,0,damage,missing,original,ribbon,face,detail,crawlClothes,layers);
  }
  const white=kind==='white',baby=kind==='red'||white;
  const angle=watch?-34:sip?-56:-24-(1-progress)*13;
  const head=baby?babyProfileHead:adultProfileHead;
  // Lean into the pickup without moving the seated feet.
  const whiteMeal=white&&pose==='sideMeal';
  const lean=whiteMeal?-10*(1-progress):0;
  const [back,y]=rotateProfilePoint(178,baby?137:128,angle);
  const [front,v]=rotateProfilePoint(baby?39:47,baby?145:147,angle);
  const x=back+lean,u=front+lean;
  const tail=`<circle cx="${sip?221:195}" cy="${sip?147:163}" r="9" stroke-width="3.5"/>`;
  const belly=sip?`C209 66 236 114 216 155 Q206 177 182 182 Q171 196 159 186 Q132 184 ${u+5} ${v+2}`:
    `C204 121 213 176 173 194 Q149 205 98 200 C78 201 76 186 86 183 Q${u+8} ${v+17} ${u+3} ${v+5}`;
  const body=`M${x} ${y} ${belly}`;
  const feet=sip?'M202 164 Q185 169 182 182 Q187 192 205 182 Q215 176 216 157':
    'M147 187 C133 179 120 191 121 201 C123 210 143 206 153 200';
  const stage=injuryStage(damage);
  const wounds=stage?'<g transform="translate(16 6) scale(.86 .94)">'+injurySVG(stage,'head')+'</g>':'';
  const marks=stage&&!white?'<g transform="translate(74 9) scale(.6 .93)">'+injurySVG(stage,'body')+'</g>':'';
  const dressed=white&&clothes;
  const torso=dressed?clothes(body,u,v,sip,feet):
    `<path d="${body} L${u} ${v} L104 90Z" stroke="none"/><path d="${body}"/><path d="${feet}"/>`;
  const face=`<g transform="translate(${baby?-4:0} 0)">${features}</g>`;
  const crown=profileCurl(white,missing,detail);
  const offset=lean?`translate(${lean} 0) `:'';
  const skull=`<g transform="${offset}rotate(${angle} 104 90)"><path d="${head}"/>${wounds}${crown}${face}${layers?.hat??''}</g>`;
  const stroke=detail?' data-inner-boundary="limb" stroke="'+detail+'" stroke-width="3.2"':'';
  const arm=tucked?'<path d="M83 161 Q63 151 55 156 C43 162 50 173 73 177"'+stroke+'/>'
    :whiteMeal?whiteSideMealArm(u,v,progress,stroke)
    :`<path d="${activityArm(sip,watch,progress,kind)}"${stroke}/>`;
  const [bx,by]=rotateProfilePoint(right?110:97,right?10:18,angle);
  const bow=ribbon?ribbonSVG(right?208-bx:bx,by,angle+(right?-6:6)):'';
  const transform=right?'translate(208 0) scale(-1 1)':sip?'translate(-18 0)':'';
  const outline=`<g transform="${transform}">${tail}${torso}${marks}${layers?.cape??''}${skull}${arm}</g>`;
  return `<g data-side-activity="${pose}">${right?bow:''}${outline}${right?'':sip?'<g transform="translate(-18 0)">'+bow+'</g>':bow}</g>`;
}
