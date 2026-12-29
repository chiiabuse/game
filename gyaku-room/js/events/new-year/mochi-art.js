import { profileWalker } from '../../profile-walk.js';
import { hasUsableArm } from '../../limb-loss.js';
import { mochiStruggle, mochiPosition } from './mochi-motion.js';
import { feedingEatSeconds } from '../../feeding.js';
import { lifeEase } from '../../life-motion.js';
export function drawMochiDish(c,bx,by,scale,food){
  const s=(1-food)*feedingEatSeconds;
  const puff=1+Math.sin(8*s)*.031;
  const bite=lifeEase(s,.48,.91);
  const eat=lifeEase(s,2.51,2.71);
  c.save();c.translate(bx,by);c.lineJoin='round';c.lineCap='round';
  function ellipse(x,y,w,h,color,border,line=2){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill();
    if(border){c.lineWidth=line;c.strokeStyle=border;c.stroke()}
  }
  function shape(p,color,stroke,line=2){
    const path=new Path2D(p);c.fillStyle=color;c.fill(path);
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke(path)}
  }
  ellipse(1,7,60,12,'#6d482629');
  ellipse(0,0,57,14,'#b27b4c','#7f563b');
  ellipse(0,-4,58,14,'#9b3831','#782f29');
  ellipse(0,-4,53,11,'#f5cd77');
  ellipse(0,-4,50,10,'#73332a');
  if(eat<1){
    c.translate(4*eat,-5);c.scale(1-.18*bite-.66*eat,(1-.18*bite)*(1-eat)*puff);
    ellipse(0,0,36,5,'#3819114d');
    shape('M-33 -4 L-33 -16 Q-33 -22 -22 -22 C-17 -23 -17 -41 0 -41 C17 -42 15 -23 26 -22 Q34 -21 34 -14 L34 -4 Q33 3 18 3 L-20 3 Q-33 3 -33 -4Z','#fff7dd','#925931',2.3);
    shape('M-31 -9 Q-22 -5 2 -7 Q23 -7 33 -11 L33 -4 Q33 1 18 2 L-20 2 Q-32 2 -32 -4Z','#f3cd91');
    shape('M-26 -17 C-8 -17 -17 -35 -2 -36 Q8 -38 13 -26 Q15 -20 24 -20 Q28 -13 13 -14 Q-7 -11 -24 -12Z','#edb161');
    shape('M-10 -23 Q-9 -33 -1 -32 Q9 -33 7 -27 Q4 -23 1 -24 Q-3 -21 -10 -23 M-21 -15 Q-14 -20 -12 -15 Q-15 -11 -21 -15 M10 -18 Q16 -21 18 -17 Q13 -14 10 -18','#b5682e');
    ellipse(-6,-34,4,1.8,'#fff3bd');
  }
  c.restore()
}
function mochiThread(c,m,s,bx,by){
 if(s<.005||s>.78&&s<1.07||s>3.04)return;
 const end=c.getTransform().inverse().transformPoint(m);
 const cut=s<1?lifeEase(s,.61,.78):0, finish=lifeEase(s,2.61,3.03);
 end.x+=(bx-end.x)*cut;end.y+=(by-end.y)*cut;
 const sx=bx+finish*(end.x-bx),sy=by+finish*(end.y-by)+finish*(1-finish)*80;
 const dx=end.x-sx,dy=end.y-sy,len=Math.hypot(dx,dy);
 if(len<1)return;
 const u=Math.min(len/94,1),slim=1-.50*finish,neck=3+4*(1-u);
 c.save();c.translate(sx,sy);c.rotate(Math.atan2(dy,dx));
 const sag=9*u, base=12*slim, tip=4.6*(1-cut)*slim, k=len*.43;
 c.lineCap='round';c.lineJoin='round';
 function side(q,edge){
  c.beginPath();c.moveTo(0,base*q);
  c.bezierCurveTo(k*.37,(neck+2)*q*slim+sag*.8,k*.9,neck*q*slim+sag,len,tip*q);
  c.strokeStyle=edge;c.lineWidth=1.9*slim;c.stroke();
 }
 c.beginPath();c.moveTo(0,-base);
 c.bezierCurveTo(k*.37,-(neck+2)*slim+sag*.8,k*.9,-neck*slim+sag,len,-tip);
 c.lineTo(len,tip);c.bezierCurveTo(k*.9,neck*slim+sag,k*.37,(neck+2)*slim+sag*.8,0,base);
 c.fillStyle='#fffbee';c.fill();
 if(finish>.02){c.beginPath();c.ellipse(0,0,12*slim,base,0,Math.PI/2,Math.PI*1.5);c.fill();c.strokeStyle='#bc8348';c.lineWidth=1.8;c.stroke()}
 side(1,'#bd8855');side(-1,'#a57346');c.restore();
}
function mochiStruggleFace(z){
  if(z<.57)return 'surprise';
  if(z>4.49)return 'hurt';
  if(z<.94||(z>2.83&&z<3.20))return 'scared';
  if((z>2.30&&z<2.68)||z>4.04)return 'clenched';
  return 'cry';
}

// The sprite painter supplies the mouth in canvas coordinates after posing the head.
export function drawMochiScene(ctx,drawCharacter,state,meal,s){
 const {kind,x,y,baby,missingLimbs}=state;
 const buna=kind==='buna',evil=meal.stretch===8||meal.stretch===9;
 const z=s-feedingEatSeconds,bad=z>=0&&meal.choked;
 const quiet=meal.stretch===0;
 const size=baby?.58:1;
 const bowlX=meal.rest?Math.max(64,x-(buna?128:85)):197,bowlY=meal.rest?y-20:546;
 if(meal.rest)drawMochiDish(ctx,bowlX,bowlY,1,Math.max(0,1-s/feedingEatSeconds));
 let pose,face,ordinary,tug=0,ox=x,oy=y;
 if(z<0){
   const e=(a,b)=>lifeEase(s,a,b);
   const first=e(.075,.52)*(1-e(.67,1.07)),second=e(1.18,2.44)*(1-e(2.51,3.11));
   tug=(.39*first+second)*(quiet?.38:1);
   const dip=(1-e(0,.35))+e(.77,1.06)*(1-e(1.18,1.61));
   const chew=Math.sin(s*17)*e(2.98,3.08)*(1-e(3.68,3.8));
   pose='sideMeal';
   face=s<.28?'content':s<1.14?'surprise':s<2.8?(evil?'smug':'smile'):'content';
   const frame=Math.round(8*Math.max(first,second,e(2.6,3.02)*(.6+.34*chew)));
   ordinary={clip:'sideMeal',mochi:true,frame,width:1+.016*chew,height:1-.018*chew,tilt:(buna?.065:.29)*tug+.029*chew-(buna?0:.16)*dip,shiftX:(buna?106:64)*tug-(buna?35:21)*dip+e(2.61,3.13)*(buna?38:18),dip:buna?-.042*tug-.028*dip:.081-.044*tug+.024*dip+.01*chew};
   if(!profileWalker(kind,missingLimbs)){
     // Keep missing ears and limbs on the ordinary front-facing sprite.
     pose='sit';
     ordinary.clip=null;
     ordinary.frontBite=true;
     ordinary.shiftX-=21;
   }
 }else{
   pose=buna?'crawl':'sit';
   face=bad?mochiStruggleFace(z):z<.25?'content':evil?'smug':z>1.3?'content':'smile';
   ordinary=bad?mochiStruggle(z,kind,missingLimbs):{width:1,height:1,tilt:0,dip:0};
   ({x:ox,y:oy}=mochiPosition(state,ordinary.fall??0));
   if(ordinary.fall===1)pose='collapsed';
   if(!bad&&!quiet){
     const lift=Math.sin(Math.PI*lifeEase(z,.16,.55))+Math.sin(Math.PI*lifeEase(z,.55,.89));
     const happy=lifeEase(z,0,.5);
     ordinary.tilt=-.04*Math.sin(z*6)*Math.exp(-z*.7);
     ordinary.height=1+.04*lift-.025*Math.sin(6*z)*Math.exp(-z*.5);ordinary.dip=-lift*(buna?.05:.019);
     if(hasUsableArm(kind,missingLimbs))ordinary.paws={base:'sit',l:[50,158,63-32*lift,175-40*lift],r:[156,158,143+(evil?-51:28)*lift,175+(evil?18:-36)*lift],head:-5*happy};
   }
 }
 if(quiet&&!bad)face='despair';
 if(ordinary.shiftX)ordinary.shiftX*=size;
 const anchor=drawCharacter({...state,key:'guard',x:ox,y:oy,target:{x:ox,y:oy},pose,face,ordinary});
 if(ordinary.mouth)mochiThread(ctx,ordinary.mouth,s,bowlX+8,bowlY-26);
 anchor.x=ox+(ordinary.shiftX||0)+(tug*28-(buna?25:0))*size;
 anchor.y=oy-((buna?211:bad?223:z>=0?253:226)-65*(ordinary.fall??0)+tug*8)*size;
 return anchor;
}

// The death card shows the struggle, distinct from the seasonal stretching pose.
export function drawChokingObservation(ctx,character){
  const t=5.28;
  drawMochiScene(ctx,character,{kind:'normal',sex:'male',baby:false,spriteScale:.89,
    x:151,y:200,t,missingLimbs:0},{choked:true,stretch:6},t);
  drawMochiDish(ctx,68,192,1.57,1);
}

export function drawMochiObservation(ctx,{event,kind,spriteScale},room,character){
  const t=2.34;
  ctx.save();
  ctx.scale(.8,.8);
  ctx.translate(-77,-304);
  room.drawRoom({season:event.season,night:false,roomEvent:event,weatherTime:100+t,boxPresent:false,
    blanketPresent:false,bedOffset:0,meal:event.meals[0],foodServed:1-t/feedingEatSeconds});
  drawMochiScene(ctx,character,{kind,originalKind:kind,sex:'female',baby:false,
    spriteScale,x:282,y:566,t,damage:0,missingLimbs:0},{stretch:6},t);
  ctx.restore();
}
