import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { deathUtterance } from './death-sequence.js';
import { profileWalker } from './profile-walk.js';

export const crushHitAt=1.1;
export const crushDuration=8.2;

// Choose a complete exchange. Keep a mother's vocabulary and the child's call separate.
const crushReplies={
  gentle:[
    ['エッ……？','ベビ……チャン……？','イヤッ！ オキテッ……！'],
    ['！？！？','ベビ……チャン……？','ナンデ……？ ヒドイ……']
  ],
  white:[
    ['エワ゛ッ！？','キチヤンパァ！ ナニ、シテンッ！？','チャルノ、エリートベビ……！'],
    ['アギョッ！？','エリートベビ、カエセッ！','エリートベビ！ マンマ、ココッ……！']
  ],
  red:[
    ['ハァ……？','オマ、ナニ、シテンッ！？','ベビ……？'],
    ['ナン……？','オイ！ ベビ、ナケッ！','ベビ、ナンナラン……？']
  ],
  abandoned:[['ア……','シズカ、ナッタ……'],['ンン？','ザコベビ、シンダ！']],
  rejectedBuna:[['ブナ……？','チャルノ、ベビ、チガッ！'],['ヒッ……！','ザコブナ、シンダ！']],
  bunaGentle:[
    ['ブニャ！？','ブ、ブニャ……','ブニャァ……'],
    ['ブッ！？','ブニャ？ ブニャ……？','ブニャァァー！']
  ],
  bunaWhite:[
    ['ブッ！ ブニャ！？','ブブブッ！ ブニャーッ！','ブニャァァーッ！'],
    ['ブニャー！？','ブニャ！ ブニャニャッ！','ブ……ブニャァ……']
  ],
  bunaRed:[
    ['ブブ……？','ブニャッ！ ブブッ！','ブニャ……ニャ……'],
    ['ブニャッ？','ブブブブッ！','ブ、ブニャァ……']
  ],
  bunaChild:[
    ['ブブッ！？','ブニャーッ！','ブ……？ ブ……？'],
    ['ブニャ……！？','ブッ！ ブニャニャッ！','ブニャァ……ブ……']
  ],
  bunaAbandoned:[['ブ……？','ブブッ。'],['ブッ？','ブニャ……']],
  bunaRejected:[['ブ……','ブニャ。'],['ブブ？','ブッ……']]
};
function crushPool(buna,brazen,child){
  if(!brazen){
    if(buna)return crushReplies.bunaGentle;
    const common=crushReplies.gentle;
    if(isWhiteInfant(child.kind))return [...common,['エッ……？','ベビ……チャン……？','エヒッ……モイッカイ……']];
    if(isBunaInfant(child.kind))return [...common,['エッ……？','ベビチャン……ブ、ブ……？','オヘンジ……シテ……！']];
    return common;
  }
  const native=isBunaInfant(child.kind);
  if(child.abandoned){
    if(buna)return native?crushReplies.bunaRejected:crushReplies.bunaAbandoned;
    return native?crushReplies.rejectedBuna:crushReplies.abandoned;
  }
  if(isWhiteInfant(child.kind))return buna?crushReplies.bunaWhite:crushReplies.white;
  return buna?(native?crushReplies.bunaChild:crushReplies.bunaRed):crushReplies.red;
}

export function crushPlan(child,kind,brazen,x,y,scale,origin,random=Math.random){
  const buna=kind==='buna',ignored=brazen&&!!child.abandoned;
  const favored=brazen&&isWhiteInfant(child.kind);
  const pool=crushPool(buna,brazen,child);
  const words=pool[Math.floor(random()*pool.length)];
  const first=brazen?(favored?1.48:1.55):buna?1.56:1.48;
  const times=ignored?[[2.06,4],[4.7,7.3]]:[[first,2.8],[3,5.1],[5.4,7.65]];
  const lines=times.map(([from,to],i)=>({from,to,text:words[i]}));
  // Only a child being held needs to be lowered. A floor child keeps the selected spot,
  // including both edges of the room and a place next to a sibling.
  const floor={x:origin.x,y:origin.y};
  if(origin.cradle||origin.nurse||origin.held||origin.airborne){
    const side=origin.x===x?(x>450?-1:1):Math.sign(origin.x-x);
    const beside=x+side*115*scale;
    floor.x=beside<42||beside>858?x-side*115*scale:beside;
    floor.y=Math.min(584,Math.max(362,y+25));
  }
  // Keep the call to the side of the descending fist, away from the mother.
  const sideRoom=floor.x<140?1:floor.x>760?-1:floor.x>=x?1:-1;
  const cue={id:child.id,final:true,text:deathUtterance(child.kind),crushSide:sideRoom};
  return {child,origin,floor,buna,brazen,ignored,favored,lines,cue,scale,x,y,
    direction:floor.x>=x?1:-1};
}

function crushEase(age,a,b){
  const u=Math.max(0,Math.min(1,(age-a)/(b-a)));
  return u*u*(3-2*u);
}
export function crushPosition(scene,age){
  const {origin,floor}=scene;
  const u=crushEase(age,0,.6);
  return {x:origin.x+(floor.x-origin.x)*u,y:origin.y+(floor.y-origin.y)*u,scale:1};
}

// Mirror the travel and the profile pose, never the mother's equipment or missing limbs.
export function crushMother(scene,age,kind,missing,allowProfile){
  const {x,y,floor,direction:d,ignored,buna,brazen,favored,scale}=scene;
  const ease=(a,b)=>crushEase(age,a,b);
  const recoil=ease(crushHitAt,1.33);
  const jump=Math.sin(Math.PI*ease(crushHitAt,1.46));
  const back=(ignored?12:brazen&&!favored?49:22)*recoil;
  let mx=x-d*back,my=y,dx=0,dy=-(ignored?7:24)*jump;
  let pose=age<crushHitAt?'stand':'fists';
  let face=age<.69?'neutral':age<crushHitAt||ignored?'alert':'surprise';
  const walk=sign=>allowProfile&&profileWalker(kind,missing)?(sign>0?'walkRight':'walkLeft'):buna?'crawl':'stand';
  if(age>=1.49&&ignored){
    const approach=Math.min(39,Math.max(0,Math.abs(floor.x-x)-110));
    const retreat=Math.min(130,Math.max(0,d>0?x-110:790-x));
    mx+=d*(approach*ease(2.1,3.72)-retreat*ease(4.84,7.05));
    face='neutral';
    pose=age<1.84?'fists':age>=7.05?'sit':'stand';
    if(age>2.1&&age<3.72&&approach>5)pose=walk(d);
    if(age>4.84&&age<7.05&&retreat>5)pose=walk(-d);
  }else if(age>=1.49){
    const hesitant=brazen&&!favored;
    const start=hesitant?3.92:buna?1.85:1.54,end=hesitant?5.45:2.99;
    const arrival=ease(start,end);
    const tx=floor.x-d*(buna?132:113)*scale;
    const ty=Math.max(350,Math.min(535,floor.y-23));
    mx+=(tx-mx)*arrival;
    my+=(ty-my)*arrival;
    if(age<start){
      face=hesitant?(age<3?'worried':'angry'):'surprise';
      pose=hesitant?(age<3?'stand':'reach'):'rise';
    }else if(age<end){
      pose=Math.abs(tx-x)>12?walk(Math.sign(tx-x)):'stand';
      face=brazen?'scared':'worried';
    }else if(favored&&age<5.22){
      face='angry';pose=buna?'squirm':'stomp';
      dx=(buna?7:3)*Math.sin(age*35);
      if(!buna)dy=-7*Math.abs(Math.sin((age-end)*Math.PI*4));
    }else{
      const fall=favored?5.22:end;
      face=age<fall+.35&&!brazen?'scared':'cry';
      pose=hesitant?'sit':age<fall+.82?(buna?'rise':'reach'):'crouch';
      dx=2.5*Math.sin(age*30)*ease(fall,fall+.5);
    }
  }
  return {x:Math.max(105,Math.min(795,mx)),y:my,dx,dy,pose,face};
}

export function paintCrushFist(ctx,painter,scene,age){
  if(age<.15||age>1.96)return;
  const {x,y}=scene.floor;
  const enter=crushEase(age,.15,.66),release=crushEase(age,1.36,1.96);
  const swing=Math.max(0,Math.min(1,(age-.87)/.23));
  const rise=Math.sin(Math.PI*crushEase(age,.6,.95));
  const squeeze=crushEase(age,crushHitAt,crushHitAt+2/30);
  const lift=age<crushHitAt?-(y+99)*(1-enter)+(-319-26*rise+255*swing**3)*enter:
    -64+33*squeeze-600*release;
  const scale=1.54+.09*rise;
  const fx=x+(x>690?-1:1)*(127*(1-enter)+18*rise+168*release*release);
  // The prone Buna silhouette sits lower, including during compression.
  const correction=isBunaInfant(scene.child.kind)?25*crushEase(age,.87,crushHitAt)*(1-.5*squeeze)*(1-release):0;
  const fy=y+lift-20*scale+correction;
  ctx.save();
  ctx.lineCap='round';ctx.lineWidth=3;
  if(age>.95&&age<1.14){
    ctx.strokeStyle='#fffef5c9';
    for(const side of [-1,1])for(const j of [0,1]){
      const xx=fx+side*(56+j*12),yy=fy-5-j*19;
      ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+4,yy-(j?40:84));ctx.stroke();
    }
  }
  painter.drawHammer(fx,fy,.32*(1-enter)+.13*rise+.39*release,scale);
  if(age>=crushHitAt&&age<1.37){
    const u=(age-crushHitAt)/.27;
    ctx.globalAlpha=(1-u)**.8;
    for(const side of [-1,1])for(let j=0;j<3;j++){
      const angle=side*(1.01+j*.34),a=48+u*24,b=a+(j===1?28:18)*(1-u);
      ctx.beginPath();
      ctx.moveTo(x+a*Math.sin(angle),y-27-a*Math.cos(angle));
      ctx.lineTo(x+b*Math.sin(angle),y-27-b*Math.cos(angle));
      ctx.strokeStyle=j===1?'#fff8da':'#78594a';ctx.lineWidth=j===1?5:3;ctx.stroke();
    }
  }
  ctx.restore();
}
