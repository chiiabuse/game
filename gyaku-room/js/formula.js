import { isBunaInfant } from './infant-kind.js';
import { infantAppearance } from './infant.js';
import { infantSize } from './family-layout.js';
import { babyImage, paintPlacedInfant } from './family-scene.js';

// Only the animation is transient. Never put it on a saved child or care task.
export const formulaReplyAt=3.86, formulaEnd=5.6;
export function startFormula(child,now,night,cue){
  const buna=isBunaInfant(child.kind);
  const {face,bare}=infantAppearance(child,now,night,cue);
  const pose=buna?'stand':'sit';
  for(const f of [face,'content','smile'])babyImage(child,{pose,bare,face:f});
  return {child,start:now,pose,bare,face,buna};
}
export function paintFormula(ctx,painter,scene,pos,now){
  const {child,pose,bare,buna}=scene;
  const t=now-scene.start;
  const drinking=t>=1.23&&t<3.45;
  const face=t<1.23?scene.face:drinking?'content':'smile';
  const bob=drinking?Math.sin(14*(t-1.23))*1.28:
    t<3.7?0:t<4.2?-4*Math.sin((t-3.7)*2*Math.PI):Math.sin((t-4.2)*4);
  const layer=pos.supported?'care':'floor';
  paintPlacedInfant(ctx,child,{pose,bare,face},pos,layer,bob);
  if(t>=.48&&t<4.15)drawBottle(ctx,painter,t,pos,bob,buna);
}

// Only the transform and milk level change. Build the fixed outlines on first use.
let bottlePaths;
function createBottlePaths(){
  return {
    glass:new Path2D('M21 -10 Q26 -10 30 -14 Q32 -16 38 -16 H82 Q90 -16 90 -8 V8 Q90 16 82 16 H38 Q32 16 30 14 Q26 10 21 10Z'),
    cap:new Path2D('M21 -13 H25 Q28 -13 28 -10 V10 Q28 13 25 13 H21 Q18 13 18 10 V-10 Q18 -13 21 -13Z'),
    reflection:new Path2D('M29 -10 Q32 -13 38 -13 H76'),
    shadow:new Path2D('M32 11 Q34 13 41 13 H82 Q86 13 87 9'),
    teat:new Path2D('M19 -10 Q15 -10 13 -6 Q12 -3 4 -3 Q-1 -3 -1 0 Q-1 3 4 3 Q12 3 13 6 Q15 10 19 10Z'),
    shine:new Path2D('M3 -1 H7 M15 -5 L16 -6'),
    marks:Array.from({length:8},(_,i)=>new Path2D('M'+(34+i*5.9)+' 7v-'+(i%2?4:8))),
    ridges:[-10,-5,0,5,10].map(y=>({path:new Path2D('M20 '+y+'h5'),color:y<0?'#e2faf1':'#709f9c'}))
  };
}
function drawBottle(ctx,painter,t,pos,bob,buna){
  const smooth=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)};
  const approach=smooth((t-.48)/.77),exit=smooth((t-3.37)/.78);
  const q=1-approach+exit;
  const tilt=smooth((t-1.2)/.78)-smooth((t-3.15)/.47);
  const sip=tilt*Math.sin(14*(t-1.23));
  const a=-.08-.11*tilt-.045*smooth((t-2.25)/.9)-.016*sip-.28*q;
  // Rotate around the same sprite centre as paintPlacedInfant. Approach
  // from the left near the right wall so the bottle stays in the room.
  const scale=pos.scale,half=infantSize.height/2;
  const side=pos.x>745?-1:1;
  ctx.save();
  ctx.globalAlpha*=1-smooth((q-.55)/.45);
  ctx.translate(pos.x,pos.y-half*scale+4+bob);
  ctx.rotate(pos.tilt||0);
  ctx.scale(scale,scale);
  ctx.translate(buna?-7:0,half-4-(buna?12.55:32.65));
  ctx.scale(side,1);
  ctx.translate(259*q,-134*q-25*Math.sin(Math.PI*q));
  ctx.rotate(a);ctx.scale(.93,.88);
  ctx.lineJoin=ctx.lineCap='round';
  const paths=bottlePaths??=createBottlePaths();
  const paint=(p,f,s='#73574d',w=1.8)=>{
    if(f){ctx.fillStyle=f;ctx.fill(p)}
    if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.stroke(p)}
  };
  const grip=layer=>painter.drawGrip(74,-4,1.04,1.09,layer);
  grip('back');
  paint(paths.glass,'#e3f1f0');
  ctx.save();ctx.clip(paths.glass);
  const level=-26+15*smooth((t-1.22)/2.12);
  ctx.rotate(-a);
  ctx.fillStyle='#fffae5';ctx.fillRect(-120,level,240,180);
  ctx.fillStyle='#e3d4b6';ctx.fillRect(-120,level,240,1.1);
  ctx.restore();
  paint(paths.glass,null);
  paint(paths.reflection,null,'white',2.6);
  paint(paths.shadow,null,'#bbbab080',2.9);
  for(const mark of paths.marks)paint(mark,null,'#779b9b',1.55);
  paint(paths.teat,'#ffda9c','#956645',1.6);
  paint(paths.shine,null,'#fff5d8',1.5);
  paint(paths.cap,'#99cac8','#4f7576',1.9);
  for(const {path,color} of paths.ridges)paint(path,null,color,1.45);
  grip('front');
  ctx.restore();
}
