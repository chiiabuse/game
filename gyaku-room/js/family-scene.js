import { roomSpeechRect } from './speech-layout.js';
import { isBunaInfant } from './infant-kind.js';
import { crushHitAt, crushPosition, paintCrushFist } from './infant-crush.js';
import { needsNewbornSupport } from './newborn-carry.js';
import { vitalLimits } from './vital-state.js';
import { birthTiming } from './family.js';
import { infantAppearance, emergingAppearance } from './infant.js';
import { drawDeathHalo, infantSpriteSVG } from './character-painter.js';
import { outdoorDelivery, outdoorDeliveryY, outdoorWindow } from './outdoor-scene.js';
import { infantSize, infantProgress, indoorBirthOffset, childLocation } from './family-layout.js';

const infantImages=new Map();
export function babyImage(child,{pose,face,bare,frame=0},bodyOnly=false){
  const key=[child.kind,pose,face,bare,child.dead===true,!!child.stillborn,!!child.crushed,bodyOnly,frame].join('/');
  if(!infantImages.has(key)){
    const image=new Image();
    let svg=infantSpriteSVG(child.kind,pose,face,bare,child.dead?vitalLimits.deathColor:null,frame);
    if(child.crushed&&!bodyOnly){
      // The 224×240 viewBox ends at y=232. Flatten only the body, keeping the halo round.
      svg=svg.replace('>','><g transform="translate(0 116) scale(1 .5)">').replace('</svg>','</g></svg>');
    }
    if(child.dead&&!child.stillborn&&!bodyOnly){
      // Embed the ring in the shared sprite so it stays with the body and its menu icon.
      const ring=child.crushed?'<ellipse cx="98" cy="87" rx="34" ry="9" fill="none"':
        '<ellipse cx="88" cy="'+(isBunaInfant(child.kind)?64:52)+'" rx="33" ry="9" fill="none"';
      svg=svg.replace('</svg>',ring+' stroke="#e5ba20" stroke-width="8"/>'+ring+' stroke="#ffe66b" stroke-width="4"/></svg>');
    }
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    infantImages.set(key,image);
  }
  return infantImages.get(key);
}
// Use the floor anchor for the entire sequence. Prepare both color variants before impact.
function crushLook(child,now,face){
  return {pose:isBunaInfant(child.kind)?'stand':'sit',face,bare:infantAppearance(child,now,false).bare};
}
export function canStartle(child){
  return !child.dead&&!child.stillborn&&!child.away;
}
export function prepareCrushImages(child,now,children=[],night=false){
  for(const sibling of children){
    if(sibling===child||!canStartle(sibling))continue;
    const look=infantAppearance(sibling,now+crushHitAt,night);
    babyImage(sibling,{...look,face:'surprise'});
  }
  for(const face of ['neutral','surprise'])babyImage(child,crushLook(child,now,face));
  const dead={...child,dead:true,crushed:true,diedAt:now+crushHitAt};
  babyImage(dead,crushLook(dead,dead.diedAt,'despair'),true);
  babyImage(dead,crushLook(dead,dead.diedAt,'despair'));
}
export function paintCrush(ctx,painter,scene,now,age,redraw){
  const {child}=scene;
  const pos=crushPosition(scene,age);
  const face=child.dead?'despair':age>.7?'surprise':'neutral';
  const image=babyImage(child,crushLook(child,now,face),child.dead);
  if(redraw&&!image.naturalWidth)image.addEventListener('load',redraw,{once:true});
  const w=infantSize.width,h=infantSize.height;
  const squeeze=infantProgress((age-crushHitAt)*15);
  ctx.save();
  ctx.fillStyle='#68534322';
  ctx.beginPath();ctx.ellipse(pos.x,pos.y,w*.34,3,0,0,Math.PI*2);ctx.fill();
  const height=h*(1-.5*squeeze);
  if(image.naturalWidth)ctx.drawImage(image,pos.x-w/2,pos.y+4-height,w,height);
  if(age>1.48){
    ctx.globalAlpha=infantProgress((age-1.48)/.22);
    drawDeathHalo(ctx,{x:pos.x-2,y:pos.y-42+1.3*Math.cos(age*4),radiusX:11,radiusY:3,lineWidth:2.8});
  }
  ctx.restore();
  paintCrushFist(ctx,painter,scene,age);
  return pos;
}
export function childIcon(child,now){
  const appearance=infantAppearance(child,now,false);
  if(child.dead)return babyImage(child,appearance).src;
  return babyImage(child,{...appearance,pose:isBunaInfant(child.kind)?'rise':'sit'}).src;
}
// Game seconds from selection. The afterglow of the mother's reaction is interruptible.
export const removalGripAt=.65;
const liftAt=.93, readyAt=1.69, swingAt=2.03;
export const removalReleaseAt=2.42;
const throughAt=removalReleaseAt+.31;
export const removalVanishAt=removalReleaseAt+.83;
const glintAt=removalVanishAt-.14;
export const removalFinishAt=removalVanishAt+.12;
const paneX=outdoorWindow.x+outdoorWindow.width*.75;
const releasePoint={x:paneX+104,y:outdoorWindow.y+258};
export function removalPosition(origin,age){
  if(age<removalGripAt)return origin;
  if(age<removalReleaseAt){
    const u=infantProgress((age-liftAt)/(readyAt-liftAt));
    const v=infantProgress((age-swingAt)/(removalReleaseAt-swingAt));
    const lift=u*u*(3-2*u),swing=v*v;
    const readyX=Math.min(785,Math.max(518,origin.x+32));
    const readyY=Math.min(origin.y-65,336);
    const startX=origin.x+(readyX-origin.x)*lift;
    const startY=origin.y+(readyY-origin.y)*lift;
    return {x:startX+(releasePoint.x-startX)*swing+10*Math.sin(v*Math.PI),
      y:startY+(releasePoint.y-startY)*swing-30*Math.sin(v*Math.PI),
      scale:origin.scale+(1-origin.scale)*lift,tilt:lift*.14-.32*swing,held:true};
  }
  // Perspective slows the apparent motion beyond the glass.
  const u=infantProgress((age-removalReleaseAt)/(removalVanishAt-removalReleaseAt));
  const p=1-(1-u)**2;
  return {x:releasePoint.x-151*p,y:releasePoint.y-218*p+17*p*p,
    scale:(1-u)**1.45,tilt:-Math.PI*2.4*p,airborne:true};
}
export function paintRemoval(ctx,painter,r,now){
  const age=now-r.start;
  const {child,origin}=r;
  const pos=removalPosition(origin,age);
  const gripHeight=isBunaInfant(child.kind)?46:61;
  // Only the body is flattened. Keep the fingers at full length and halve
  // the distance from the floor to their contact point, ignoring the halo.
  const fingerReach=21;
  const drop=child.crushed?(gripHeight-fingerReach)/2:0;
  const appearance=placedAppearance(child,now,false,null,pos);
  if(!child.dead&&r.cue)appearance.face='cry';
  if(age<removalVanishAt){
    ctx.save();
    if(age>=throughAt){
      // Pass behind the crossbar without overpainting the window frame.
      const g=outdoorWindow;
      ctx.beginPath();
      ctx.rect(g.x,g.y,g.width,170-g.y);
      ctx.rect(g.x,178,g.width,g.y+g.height-178);
      ctx.clip();
    }
    const held=age>=removalGripAt&&age<removalReleaseAt;
    const grip=layer=>painter.drawGrip(pos.x+7*pos.scale,pos.y-(gripHeight-drop)*pos.scale,
      pos.tilt||0,.90*pos.scale,layer);
    if(held)grip('back');
    paintPlacedInfant(ctx,child,appearance,pos,'lift');
    if(held)grip('front');
    ctx.restore();
  }
  if(age<removalGripAt){
    const approach=infantProgress(age/removalGripAt);
    const handY=pos.y-(infantSize.height*.7-drop*approach)*pos.scale-130*(1-approach)**2;
    painter.drawPalm(pos.x,handY,-Math.PI/2,.84);
  }else if(age<removalReleaseAt){
    pos.gripped=true;
  }else if(age<throughAt){
    const t=(age-removalReleaseAt)/(throughAt-removalReleaseAt);
    painter.drawPalm(releasePoint.x-30*t,releasePoint.y-infantSize.height*.7+drop*(1-t)-45*t,
      .65-t*.4,.84*(1-t*t));
  }
  if(age>glintAt&&age<removalFinishAt){
    const glow=Math.sin(Math.PI*(age-glintAt)/(removalFinishAt-glintAt));
    ctx.save();
    const end=removalPosition(origin,removalVanishAt);
    ctx.translate(end.x,end.y);
    ctx.scale(glow,glow);
    ctx.beginPath();ctx.moveTo(0,-16);
    for(let i=0;i<4;i++){
      ctx.quadraticCurveTo(1,-1,16,0);
      ctx.rotate(Math.PI/2);
    }
    ctx.fillStyle='#fffde4';ctx.shadowColor='#df9b37';ctx.shadowBlur=4;ctx.fill();
    ctx.restore();
  }
  return pos;
}
// Both delivery paths end on the same side. Only a live newborn turns upright.
const sideAngle=Math.PI/2;
function emergenceAngle(stillborn,sideways,age){
  const start=sideways?sideAngle:Math.PI;
  const elapsed=age-birthTiming.upright;
  if(!stillborn)return start*(1-infantProgress(elapsed/(birthTiming.born-birthTiming.upright)));
  if(age>=birthTiming.upright+.6)return sideAngle;
  const progress=infantProgress(elapsed/.6);
  return start+(sideAngle-start)*progress*progress;
}
// Select by support, not by screen height. Speech and art use the same pose.
function placedAppearance(child,now,night,cue,pos){
  const look=infantAppearance(child,now,night,cue);
  if(pos.rebuffed&&!child.dead)look.face=pos.hit?'cry':'worried';
  if(pos.nurse){
    look.face='content';
    look.pose=isBunaInfant(child.kind)?'backRise':'backSit';
  }else if(pos.sleep){
    look.face='sleep';
    look.pose=isBunaInfant(child.kind)?'rise':'sit';
  }else if(needsNewbornSupport(child,now)&&(pos.held||pos.cradle||pos.airborne)){
    look.pose=pos.held||pos.cradle&&!pos.airborne?'newbornHeld':'newbornAir';
  }else if(pos.cradle&&!isBunaInfant(child.kind)&&!child.dead)look.pose='sit';
  return look;
}
// All placed infants share the same bottom anchor. Only floor positions use
// the outdoor scale for the baseline. Draw overlapping sprites only once.
export function paintPlacedInfant(ctx,child,appearance,pos,layer,bob=0,bodyOnly=false,redraw){
  const image=babyImage(child,appearance,bodyOnly);
  if(!image.naturalWidth){
    if(redraw)image.addEventListener('load',redraw,{once:true});
    return;
  }
  const {x,y,scale}=pos;
  const w=infantSize.width*scale,h=infantSize.height*scale;
  const floor=layer==='floor';
  ctx.save();
  if(floor){
    ctx.fillStyle='#68534322';
    ctx.beginPath();ctx.ellipse(x,y,w*.34,3*scale,0,0,Math.PI*2);ctx.fill();
  }
  // The curled sprite fills the upper part of the viewBox. Keep its centre
  // on the same trajectory as the low resting sprite without moving the save point.
  const raised=appearance.pose==='newbornHeld'||appearance.pose==='newbornAir';
  ctx.translate(x-(raised&&pos.cradle?scale:0),y-h/2+(floor?4*scale:4)+bob+(raised?9*scale:0));
  if(layer==='care'){
    ctx.rotate(pos.tilt||0);
    ctx.drawImage(image,-w/2,-h/2,w,h);
  }else{
    if(child.stillborn)ctx.rotate(sideAngle);
    else if(!floor)ctx.rotate(pos.tilt||0);
    if(layer==='lift'&&pos.held&&child.crushed){
      // The palm covers the halo (above y=108 in the 240-unit sprite).
      // Keep the flattened body in front of the fingers until release.
      ctx.beginPath();ctx.rect(-w/2,-h*.05,w,h*.55);ctx.clip();
    }
    ctx.drawImage(image,-w/2,-h/2,w,h);
  }
  ctx.restore();
}
export function paintFamily(ctx,layout,family,now,cue,bed=false,redraw){
  if(!layout?.size)return;
  for(const child of family.children){
    const pos=layout.get(child.id);
    if(!pos||pos.formula||!!pos.bed!==bed)continue;
    const appearance=placedAppearance(child,now,false,cue,pos);
    paintPlacedInfant(ctx,child,appearance,pos,pos.newborn?'cradle':'care',0,false,redraw);
  }
}
export function drawChildren(ctx,family,now,night,outdoors,birthOrigin,cue,layout,foreground=false,startled=false,motherY=-Infinity,redraw){
  if(!family?.children.length)return;
  family.children.forEach((child,index)=>{
    if(child.away!==outdoors||layout?.has(child.id))return;
    // Fixed destinations (e.g. bed) and older saves can still cross a resting
    // child. Respect floor depth there; held children use the layout above.
    const inFront=child.stillborn
      ?outdoors||!child.restPoint||motherY<=child.restPoint[1]
      :(!outdoors&&child.floor&&(!!child.lowerTo||motherY<=child.floor.y))||!!family.delivery?.releases?.some(r=>r.id===child.id);
    if(foreground!==inFront)return;
    const pos=childLocation(child,index,family,now,birthOrigin);
    const appearance=placedAppearance(child,now,night,cue,pos);
    let bob=child.dead?0:Math.sin(now*3+child.id)*1.4;
    if(child.trail&&!child.dead&&!night&&!outdoors){
      const {age,steppedAt}=child.trail;
      const moving=steppedAt===now;
      appearance.face=child.cryLevel?'cry':'worried';
      appearance.pose=isBunaInfant(child.kind)?'squirm':moving?'stand':'sit';
      appearance.frame=moving?Math.floor(age*5)%2:0;
      if(moving)bob=-5*Math.abs(Math.sin(age*8));
    }
    if(startled&&canStartle(child))appearance.face='surprise';
    paintPlacedInfant(ctx,child,appearance,pos,pos.airborne||pos.held?'care':'floor',bob,false,redraw);
  });
}

// Draw behind the mother. The lower edge clips the newborn during emergence.
export function drawEmerging(ctx,event,age,x,y,spriteScale,bunaLayout=null,outdoors=false){
  if(age<birthTiming.emerge||age>=birthTiming.born)return;
  const child=event.child;
  const image=babyImage(child,emergingAppearance(child));
  if(!image.naturalWidth)return;
  // The infant is drawn inside the mother's transform until registration.
  // Match its independent floor scale as it turns upright.
  const turn=infantProgress((age-birthTiming.upright)/1.5);
  const ratio=outdoors&&!bunaLayout?1+(outdoorDelivery.newbornScale/outdoorDelivery.seated.scale-1)*turn:1;
  const w=infantSize.width*ratio,h=infantSize.height*ratio;
  const reveal=infantProgress((age-birthTiming.emerge)/(birthTiming.upright-birthTiming.emerge));
  const angle=emergenceAngle(child.stillborn,!!bunaLayout,age);
  ctx.save();
  if(bunaLayout){
    // Emerge at mid-body height, then settle onto the original floor point during the turn.
    const lift=28*spriteScale*(1-turn*turn*(3-2*turn));
    const rearX=x+bunaLayout.rear.x,rearY=y+bunaLayout.rear.y-lift;
    ctx.beginPath();ctx.rect(rearX-2,rearY-h,2*w,2*h);ctx.clip();
    ctx.translate(rearX+(w+h)*reveal/2-h/2,rearY+h*.05+(child.stillborn?4*reveal:0));
  }else{
    const base=y-12*spriteScale;
    ctx.beginPath();ctx.rect(x-w,base-2,2*w,h+30);ctx.clip();
    const startY=base-h/2;
    // Meet the saved floor position exactly, including the window scale.
    const floor=outdoors?(outdoorDelivery.newbornY-outdoorDeliveryY)/outdoorDelivery.seated.scale:indoorBirthOffset;
    const travel=outdoors||child.stillborn?floor+4*ratio+12*spriteScale:h+6;
    ctx.translate(x,startY+travel*reveal);
  }
  ctx.rotate(angle);
  ctx.drawImage(image,-w/2,-h/2,w,h);
  ctx.restore();
}

export function speechOverlap(a,b){
  return a.left<b.right+5&&a.right+5>b.left&&a.top<b.bottom+5&&a.bottom+5>b.top;
}
// Work in viewport pixels. Keep the tail over the speaker, even near the room edges.
export function infantBubblePlacement(room,head,other,cx,above,below,w,h,previous=null){
  const min=room.left+4,max=room.right-w-4;
  if(max<min)return null;
  const left=Math.max(min,Math.min(max,cx-w/2));
  const candidates=[left],obstacles=[head,other];
  for(const obstacle of obstacles){
    if(obstacle)candidates.push(obstacle.left-w-6,obstacle.right+6);
  }
  // The bottom edge of the head envelope includes the upper body. Only that
  // edge can yield. Never let the text cover the face or the mother's speech.
  const side=previous?.under??false;
  const faceBottom=head&&head.bottom-Math.min(11,(head.bottom-head.top)*.16);
  let soft=null;
  for(const under of [side,!side]){
    const top=under?below:above-h;
    if(top<room.top+3||top+h>room.bottom-3)continue;
    const prior=previous&&under===side?cx+previous.shift-w/2:null;
    for(const x of prior==null?candidates:[prior,...candidates]){
      if(x<min||x>max||x!==left&&(cx<x-3||cx>x+w+3))continue;
      const box={left:x,right:x+w,top,bottom:top+h};
      if(other&&speechOverlap(box,other))continue;
      const place={shift:x+w/2-cx,under};
      if(!head||!speechOverlap(box,head))return place;
      if(top<faceBottom)continue;
      if(previous&&under===side)return place;
      soft??=place;
    }
  }
  if(soft||!previous)return soft;

  // Keep a displayed call in the room even when its normal anchors are blocked.
  // Try the nearest edges, avoiding speech, then faces, then unnecessary motion.
  const radius=(below-above)*.45;
  const priorLeft=cx+previous.shift-w/2;
  const columns=[priorLeft,...candidates,cx-radius-w,cx+radius];
  let best=null,rank=Infinity,distance=Infinity;
  for(const under of [side,!side]){
    const target=under?below:above-h;
    const rows=[target];
    if(head)rows.push(head.top-h-6,faceBottom);
    if(other)rows.push(other.top-h-6,other.bottom+6);
    for(const row of rows){
      const top=Math.max(room.top+3,Math.min(room.bottom-h-3,row));
      for(const column of columns){
        const x=Math.max(min,Math.min(max,column));
        const box={left:x,right:x+w,top,bottom:top+h};
        const coversChild=x<cx+radius&&x+w>cx-radius&&top<below&&top+h>above;
        const overlaps=other&&speechOverlap(box,other)?3:
          head&&top<faceBottom&&speechOverlap(box,head)?2:coversChild?1:0;
        const shift=x+w/2-cx,dy=top-target;
        const travel=Math.abs(x-priorLeft)+Math.abs(shift)+2*Math.abs(dy)+(under===side?0:h);
        if(overlaps<rank||overlaps===rank&&travel<distance){
          best={shift,under,dy};
          rank=overlaps;
          distance=travel;
        }
      }
    }
  }
  return best;
}
// Anchor the near edge, not the centre: ピギュ is wider than ブ.
// Keep the same placement contract as infantBubblePlacement (CSS pixel offsets).
export function crushBubblePlacement(room,head,other,cx,cy,unit,w,h,preferred){
  const clearance=57*unit+3;
  let best=null,rank=Infinity;
  for(const side of [preferred,-preferred]){
    const shift=side*(clearance+w/2);
    const left=cx+shift-w/2;
    if(left<room.left+3||left+w>room.right-3)continue;
    for(const dy of [0,10,20,30,40,-10,-20]){
      const top=cy+dy-h;
      if(top<room.top+3||top+h>room.bottom-11)continue;
      const box={left,right:left+w,top,bottom:top+h};
      if(other&&speechOverlap(box,other))continue;
      const score=(head&&speechOverlap(box,head)?120:0)+Math.abs(dy)+(side===preferred?0:8);
      if(score<rank){
        best={shift,dy,under:false,side};
        if(!score)return best;
        rank=score;
      }
    }
  }
  return best;
}
function setBubbleProperty(style,key,value){
  if(style.getPropertyValue?.(key)!==value)style.setProperty(key,value);
}
// Keep visual hysteresis outside the voice queue and save data.
const infantPlacements=new WeakMap();
const zoomPlacements=new WeakMap();
function projectCall(view,canvas,rect,pos,headHeight,anchor,other,cue,bounds,previous){
  const px=x=>(x*view.scale+view.offsetX)/canvas.width;
  const py=y=>(y*view.scale+view.offsetY)/canvas.height;
  const above=py(pos.y-headHeight*pos.scale),below=py(pos.y+12);
  const center=px(pos.x+(cue.offsetX??0));
  const sx=x=>rect.left+px(x)*rect.width,sy=y=>rect.top+py(y)*rect.height;
  const head=anchor&&{left:sx(anchor.x-anchor.width*.41),right:sx(anchor.x+anchor.width*.41),
    top:sy(anchor.y),bottom:sy(anchor.y+anchor.height*.67)};
  const beside=cue.crushSide&&crushBubblePlacement(rect,head,other,sx(pos.x),sy(pos.y-43),
    rect.width*view.scale/canvas.width,bounds.width,bounds.height,cue.crushSide);
  const place=beside||infantBubblePlacement(rect,head,other,
    rect.left+center*rect.width,rect.top+above*rect.height,rect.top+below*rect.height,bounds.width,bounds.height,
    previous);
  if(!place)return null;
  const origin=beside?py(pos.y-43):place.under?below:above;
  return {place,beside,center,origin};
}
export function positionInfantBubble(bubble,mother,canvas,view,family,cue,now,talking,birthOrigin,layout,anchor){
  const index=cue?family?.children.findIndex(c=>c.id===cue.id&&(!c.dead||cue.final)):-1;
  if(!(index>=0)){
    if(!bubble.hidden)bubble.hidden=true;
    return;
  }
  // A reply must wait for the mother. Skip layout reads until it can appear.
  const previous=infantPlacements.get(cue);
  if(talking&&cue.reply&&!previous){
    cue.blocked=true;
    if(!bubble.hidden)bubble.hidden=true;
    return;
  }
  const pos=layout?.get(cue.id)??childLocation(family.children[index],index,family,now,birthOrigin);
  if(bubble.textContent!==cue.text)bubble.textContent=cue.text;
  if(bubble.hidden)bubble.hidden=false;
  let headHeight=infantSize.height;
  if(pos.gripped)headHeight=112;
  else if(cue.final)headHeight*=.90;
  else if(!pos.formula&&placedAppearance(family.children[index],now,false,cue,pos).pose==='collapsed')headHeight*=.68;
  const rect=canvas.getBoundingClientRect();
  const bounds=bubble.getBoundingClientRect();
  // The full-room decision drives the voice queue, replies and history. A drag
  // changes only the second projection, never the underlying conversation.
  const other=talking&&mother.getBoundingClientRect();
  const regularOther=view.room&&other&&anchor?roomSpeechRect(anchor,view.room,canvas,rect,other):other;
  // A child can be drinking in the mother's arms. Allow the same fallback
  // positions as an already visible call instead of suppressing its first frame.
  const preferred=previous??(pos.formula?{shift:0,under:false}:null);
  const regular=projectCall(view.room??view,canvas,rect,pos,headHeight,anchor,regularOther,cue,bounds,preferred);
  if(regular)infantPlacements.set(cue,regular.place);
  cue.blocked=!regular;
  let projected=regular;
  if(view.room&&regular){
    const x=pos.x*view.scale+view.offsetX,y=(pos.y-headHeight*pos.scale/2)*view.scale+view.offsetY;
    const onScreen=x>=0&&x<=canvas.width&&y>=0&&y<=canvas.height;
    projected=onScreen&&projectCall(view,canvas,rect,pos,headHeight,anchor,
      mother.style.visibility==='hidden'?null:other,cue,bounds,zoomPlacements.get(cue)??regular.place);
    if(projected)zoomPlacements.set(cue,projected.place);
  }
  const style=bubble.style;
  const visibility=projected?'visible':'hidden';
  if(style.visibility!==visibility)style.visibility=visibility;
  if(!projected)return;
  const {place,beside,center,origin}=projected;
  const left=center*100+'%',top=(origin+(place.dy?place.dy/rect.height:0))*100+'%';
  if(style.left!==left)style.left=left;
  if(style.top!==top)style.top=top;
  setBubbleProperty(style,'--bubble-shift',place.shift+'px');
  if(beside){
    bubble.classList.add('beside-fist');
    setBubbleProperty(style,'--call-point',beside.side>0?'11px':'calc(100% - 11px)');
    setBubbleProperty(style,'--call-lean',(-beside.side*52)+'deg');
  }else bubble.classList.remove('beside-fist');
  if(place.under)bubble.classList.add('below');
  else bubble.classList.remove('below');
}
