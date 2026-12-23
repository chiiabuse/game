import { kickTiming } from './kick-motion.js';

const denim={outline:'#344253',fill:'#526d8e',seam:'#8299b2'};
const sock={outline:'#858b90',fill:'#fffefd',shade:'#e9edf0'};

// A downward step in the foreground, independent of the kick's flight path.
export function drawDownStep(ctx,x,y,w,age,contact,launch){
  if(age>=launch+.3)return;
  const drop=Math.max(0,Math.min(1,(age-contact+.16)/.16));
  const lift=Math.max(0,(age-launch)/.3);
  const height=1-drop*drop+lift*lift;
  ctx.save();
  ctx.translate(x-w*(.22+.24*height),y-w*.42*height);
  ctx.scale(w/136,w/136);
  ctx.globalAlpha*=Math.min(1,age*10,(launch+.3-age)*10);
  ctx.rotate(.16*height);
  // Keep the heel under the ankle and the ball of the foot near the contact point.
  ctx.beginPath();
  ctx.moveTo(-17,-18);
  ctx.lineTo(8,-19);
  ctx.bezierCurveTo(9,-8,14,-4,22,-1);
  ctx.bezierCurveTo(32,3,41,2,49,5);
  ctx.bezierCurveTo(57,8,60,12,58,16);
  ctx.bezierCurveTo(55,21,42,20,33,19);
  ctx.bezierCurveTo(21,17,12,17,4,19);
  ctx.bezierCurveTo(-11,23,-21,18,-22,9);
  ctx.bezierCurveTo(-23,1,-19,-7,-17,-18);
  ctx.closePath();
  ctx.fillStyle=sock.fill;
  ctx.fill();
  ctx.strokeStyle=sock.outline;
  ctx.lineWidth=2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-14,13);
  ctx.bezierCurveTo(-2,19,9,13,22,14);
  ctx.quadraticCurveTo(39,18,52,15);
  ctx.strokeStyle=sock.shade;
  ctx.lineWidth=2;
  ctx.stroke();

  // Draw the trouser leg and cuff over the sock so the ankle reads as one joint.
  ctx.beginPath();
  ctx.moveTo(-114,-146);
  ctx.bezierCurveTo(-91,-137,-53,-119,-30,-103);
  ctx.bezierCurveTo(-13,-92,-10,-78,-7,-62);
  ctx.quadraticCurveTo(-2,-32,10,-16);
  ctx.quadraticCurveTo(-2,-10,-20,-12);
  ctx.bezierCurveTo(-28,-34,-33,-58,-42,-77);
  ctx.bezierCurveTo(-63,-91,-92,-104,-124,-115);
  ctx.closePath();
  const fabric=ctx.createLinearGradient(-118,-135,-51,-91);
  fabric.addColorStop(0,'#526d8e00');
  fabric.addColorStop(1,denim.fill);
  ctx.fillStyle=fabric;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-72,-124);
  ctx.bezierCurveTo(-24,-103,-12,-86,-7,-62);
  ctx.quadraticCurveTo(-2,-32,10,-16);
  ctx.quadraticCurveTo(-2,-10,-20,-12);
  ctx.bezierCurveTo(-28,-34,-33,-58,-42,-77);
  ctx.quadraticCurveTo(-59,-88,-83,-98);
  const edge=ctx.createLinearGradient(-75,-115,-34,-82);
  edge.addColorStop(0,'#34425300');
  edge.addColorStop(1,denim.outline);
  ctx.strokeStyle=edge;
  ctx.lineWidth=2.5;
  ctx.stroke();
  ctx.restore();
}

// Side-on instep drive. Joint angles in degrees from the hanging position.
const kickShinLength=209;
const kickKeys=[
  // time  hipX    hipY  thigh shin  toe
  [0,       -78, -16,   10,    -8,   12],
  [.117,    -41,  -5,   -4,   -39,   42],
  [.245,    -15,   7,   -7,   -88,   93],
  [.313,    -10,   3,    1,  -103,  112],
  [.385,     -6,  -4,   15,   -76,  104],
  [.435,     -3,  -2,   28,   -35,   84],
  [kickTiming.hit, 0,   0,   36,    13,   48],
  [.518,      4,  -2,   41,    32,   24],
  [.572,     18,   0,   56,    55,   -5],
  [.654,     31,  10,   73,    70,  -26],
  [.705,     39,  11,   74,    67,  -29],
  [.79,      42,   6,   65,    47,  -20],
  [.975,     40,   4,   29,     0,   14],
  [1.08,     31,   3,   20,    -7,   17]
];
const kickClamp=t=>Math.min(1,Math.max(0,t));
function kickSmooth(t){
  t=kickClamp(t);
  return t*t*(3-2*t);
}
function kickPose(t){
  const j=Math.max(1,kickKeys.findIndex(p=>p[0]>=t)),a=kickKeys[j-1],b=kickKeys[j];
  const prev=kickKeys[Math.max(0,j-2)],next=kickKeys[Math.min(kickKeys.length-1,j+1)];
  const d=b[0]-a[0],p=kickClamp((t-a[0])/d);
  // Interpolate joint angles with the slopes of the adjoining poses.
  const values=a.map((v,i)=>{
    const m=(b[i]-prev[i])/(b[0]-prev[0]),n=(next[i]-v)/(next[0]-a[0]);
    return v+(b[i]-v)*kickSmooth(p)+p*(1-p)*d*(m*(1-p)-n*p);
  });
  const [,hx,hy,upper,lower,toe]=values,rad=Math.PI/180;
  const kx=hx+220*Math.sin(upper*rad),ky=hy+220*Math.cos(upper*rad);
  // Foreshorten the follow-through as the leg swings away from the viewer.
  const cross=1-.425*kickSmooth((t-kickTiming.hit+.004)/.090),rot=toe*rad;
  const floor=469-93*Math.sin(rot)-20*Math.abs(Math.cos(rot));
  const ay=Math.min(floor,ky+kickShinLength*Math.cos(lower*rad));
  return {kx:hx+(kx-hx)*(.23+.77*cross),ky,x:hx+(kx-hx)*cross+kickShinLength*Math.sin(lower*rad)*cross,y:ay,rotation:rot};
}
function kickPaint(ctx,d,fill,stroke,width=3.4){
  const p=new Path2D(d);
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
}
const kickPalette={ink:'#34435a',cloth:'#6081a3',shade:'#405978',rim:'#8caac1',fold:'#3d5270',sock:'#fffdf4',grey:'#cad9de',stitch:'#8b9faa'};
function kickFoot(ctx,c){
  const path='M-24 -30 Q-7 -31 17 -28 C20 -21 23 -16 37 -11 C53 -4 71 -6 84 -2 C96 2 98 17 86 22 Q78 26 60 25 C35 23 28 19 9 24 Q-5 28 -18 25 C-28 22 -31 12 -29 2 Z';
  kickPaint(ctx,path,c.sock);
  kickPaint(ctx,'M-28 3 C-20 19 -5 17 10 15 C34 11 47 21 79 16 Q90 14 93 7 C98 20 83 26 64 25 C35 23 28 19 9 24 Q-5 28 -18 25 C-28 22 -31 12 -28 3Z',c.grey);
  kickPaint(ctx,'M69 -3 Q75 7 70 18 M-16 20 Q-17 5 -26 2 M22 -10 Q31 -8 31 -4 M17 -3 L22 -2',null,c.stitch,2.2);
  kickPaint(ctx,'M-29 2 Q-31 12 -18 25 Q-5 28 9 24 C28 19 35 23 60 25 Q78 26 86 22 C98 17 96 2 84 -2 C71 -6 53 -4 37 -11 Q25 -15 21 -22',null,c.ink,3.5);
}
function kickAnkle(ctx,f,angle,c){
  ctx.save();ctx.translate(f.x,f.y);ctx.rotate(angle);
  kickPaint(ctx,'M-24 -49 L-24 2 Q-20 16 7 16 L22 -2 L22 -49Z',c.sock,c.ink,3.5);
  ctx.restore();
}
function kickPants(ctx,c,{x,y,width,height}){
  const lower='M-39 -5 Q-57 47 -44 111 L-35 167 L-40 176 Q-5 193 33 178 L29 166 Q38 114 42 55 L44 8 Q37 -41 0 -41 Q-32 -40 -39 -5Z';
  kickPaint(ctx,lower,c.cloth,c.ink,3.8);
  kickPaint(ctx,'M-39 1 Q-55 53 -43 110 L-34 163 L-13 164 Q-28 82 -25 37 L-10 16 L-27 20 L-13 -3Z',c.shade);
  kickPaint(ctx,'M34 -8 Q45 31 25 135 L19 153 Q24 66 22 31Z',c.rim);
  kickPaint(ctx,'M-28 31 Q-30 82 -20 146 M-39 -7 L-12 4 M-40 12 L-23 10 M-31 140 L-14 155 M29 139 L13 149',null,c.fold,2.7);
  kickPaint(ctx,'M-21 42 Q-24 83 -15 137 M16 -3 Q24 1 26 10',null,c.rim,2.1);
  kickPaint(ctx,'M-37 159 Q0 165 33 157 L37 182 Q6 192 -39 184Z',c.rim,c.ink,3.3);
  kickPaint(ctx,'M-34 162 L-18 164 L-16 185 L-35 182Z',c.cloth);
  kickPaint(ctx,'M-11 170 Q7 171 26 167',null,'#c8d8df',2.4);

  // Bake the knee fade into the shin once, in its own coordinates.
  const fade=ctx.createLinearGradient(0,11,0,130);
  fade.addColorStop(0,'rgba(0,0,0,0)');
  fade.addColorStop(.28,'rgba(0,0,0,.15)');
  fade.addColorStop(.76,'rgba(0,0,0,.87)');
  fade.addColorStop(1,'black');
  ctx.globalCompositeOperation='destination-in';
  ctx.fillStyle=fade;ctx.fillRect(x,y,width,height);
}
function kickShadow(ctx,f){
  const v=kickClamp((f.y-260)/166);
  ctx.save();ctx.globalAlpha*=.14*v;
  ctx.beginPath();ctx.ellipse(f.x+24,450,44+36*v,8*v,0,0,Math.PI*2);
  ctx.fillStyle='#604a36';ctx.fill();ctx.restore();
}
function kickTrail(ctx,t){
  const power=kickSmooth((t-.39)/.09)*(1-kickSmooth((t-.525)/.16));
  if(!power)return;
  ctx.save();ctx.globalAlpha*=power;
  for(const [u,v,lag,col,width] of [[82,16,.006,'#fffcec',5],[95,19,.009,'#a2c9dd',3],[108,24,.024,'#fffdf9',2.7]]){
    ctx.beginPath();
    for(let i=0;i<=21;i++){
      const f=kickPose(t-lag-.095*(1-i/21));
      ctx.lineTo(f.x+u*Math.cos(f.rotation)-v*Math.sin(f.rotation),f.y+u*Math.sin(f.rotation)+v*Math.cos(f.rotation));
    }
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke();
  }
  ctx.restore();
}
// Store just the two moving parts at 2x, with their pivots at local (0, 0).
function makeKickPart(paint,x,y,width,height){
  const canvas=document.createElement('canvas');
  canvas.width=width*2;
  canvas.height=height*2;
  const ctx=canvas.getContext('2d');
  const part={canvas,x,y,width,height};
  ctx.save();
  ctx.lineJoin=ctx.lineCap='round';
  ctx.scale(2,2);
  ctx.translate(-x,-y);
  paint(ctx,kickPalette,part);
  ctx.restore();
  return part;
}
function drawKickPart(ctx,part,x,y,angle,stretch=1){
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(1,stretch);
  ctx.drawImage(part.canvas,part.x,part.y,part.width,part.height);
  ctx.restore();
}
let kickParts;
function drawKickLeg(ctx,f){
  kickParts??={
    shin:makeKickPart(kickPants,-64,-48,128,248),
    foot:makeKickPart(kickFoot,-36,-36,140,72)
  };
  const dx=f.x-f.kx,dy=f.y-f.ky;
  const angle=Math.atan2(-dx,dy);
  // The ankle bridges the rotating sock and the cuff, which overlaps both.
  kickAnkle(ctx,f,angle,kickPalette);
  drawKickPart(ctx,kickParts.foot,f.x,f.y,f.rotation);
  drawKickPart(ctx,kickParts.shin,f.kx,f.ky,angle,Math.hypot(dx,dy)/kickShinLength);
}
export function kickStrikeFrame(age){
  if(age<0||age>=.936)return null;
  return {...kickPose(age),opacity:kickSmooth(age/.095)*(1-kickSmooth((age-.72)/.216))};
}
export function drawKickStrike(dest,line,reaction,w){
  const t=reaction.age,f=kickStrikeFrame(t);
  if(!f||!f.opacity)return;
  dest.save();
  dest.globalAlpha*=f.opacity;
  dest.translate(reaction.originX-w*.34-217,reaction.originY-477);
  dest.lineJoin=dest.lineCap='round';
  kickShadow(dest,f);
  kickTrail(dest,t);
  drawKickLeg(dest,f);
  const burst=(t-kickTiming.hit)/.125;
  if(burst>=0&&burst<1){
    dest.globalAlpha*=1-burst;
    for(const a of [-1.95,-1.4,-.81,-.22,.4,1.09,1.62]){
      const u=Math.cos(a),v=Math.sin(a),r=19+burst*45,R=r+20+burst*16;
      line(222+u*r,425+v*r,222+u*R,425+v*R,'#fef9d4',7-4*burst);
      line(222+u*r,425+v*r,222+u*R,425+v*R,'#e1a149',2.3);
    }
  }
  dest.restore();
}
