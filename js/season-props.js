const acornBody=new Path2D('M-14 -5 Q-13 11 -5 14 L0 17 Q16 12 14 -6Z');
const acornCap=new Path2D('M-16 -5 C-16 -18 15 -19 16 -5 Q16 -2 11 -2 Q0 -5 -10 -2 Q-16 0 -16 -5Z');
const bitten=new Path2D('M-13 -5 Q-9 -3 -5 -8 Q0 -4 5 -9 Q9 -6 14 -9 Q16 11 0 17 Q-14 10 -13 -5Z');
const leafShape=new Path2D('M-29 2 Q-15 -9 -14 -13 L-8 -11 L-5 -14 Q15 -17 31 -3 Q22 2 14 10 L8 9 L4 13 Q-18 14 -29 2Z');
const petalShape=new Path2D('M0 12 Q-13 2 -7 -9 Q-5 -13 0 -6 Q7 -15 8 -7 C12 2 4 8 0 12Z');
const leafVeins=new Path2D('M-36 5 Q-17 -1 21 -3 M-7 0 L0 -8 M2 -1 L10 5');
const acornStem=new Path2D('M0 -12 Q2 -19 6 -20');
const capMarks=new Path2D('M-9 -8 L-6 -6 M-2 -10 L1 -8 M5 -10 L8 -8');
const acornFlesh=new Path2D('M-10 -4 Q-6 -5 -5 -6 Q0 -3 6 -7 L12 -6 Q0 2 -10 -4');
const acornHighlight=new Path2D('M-8 2 Q-7 7 -4 8');
const petalVein=new Path2D('M0 10 Q1 6 -2 1');
function seasonPath(c,shape,fill,stroke,width=2.6){
 c.lineWidth=width;c.lineJoin='round';c.lineCap='round';
 if(fill){c.fillStyle=fill;c.fill(shape)}
 if(stroke){c.strokeStyle=stroke;c.stroke(shape)}
}
function drawAutumnLeaf(c,[x,y,r]){
 c.save();c.translate(x,y);c.rotate(r);c.scale(1.06,1.24);
 seasonPath(c,leafShape,'#df7333','#914527',2);
 seasonPath(c,leafVeins,null,'#a54927',2);
 c.restore()
}
export function drawAcorn(c,[x,y,size,eaten],t){
 if(size<.02)return;
 c.save();c.translate(x,y);c.rotate((t<1.4?.42:.1)+.06*Math.sin(6*t));c.scale(size,size);
 seasonPath(c,eaten?bitten:acornBody,'#e2984e','#62351d');
 if(!eaten){
  seasonPath(c,acornStem,null,'#593721',3.6);
  seasonPath(c,acornCap,'#95532d','#57351d');
  seasonPath(c,capMarks,null,'#ce8b4c',2)
 }else seasonPath(c,acornFlesh,'#ffdc8b');
 seasonPath(c,acornHighlight,null,'#ffd99a',2.6);c.restore()
}
function drawSpringPetal(c,[x,y,r,alpha]){
 c.save();c.translate(x,y);c.rotate(r);c.globalAlpha=alpha;c.scale(1.23+Math.sin(3*r)*.17,1.28);
 seasonPath(c,petalShape,'#ffabc9','#ba4269',2.1);
 seasonPath(c,petalVein,null,'#e67498',1.6);c.restore()
}

// Use the sprite's 224-unit coordinates for both the hand and the acorn.
// The petal, the leaf and an unheld nut stay in world space.
export function drawSeasonFigure(c,frame,unit,draw){
  const f=frame.seasonal;
  const origin=frame.kind==='buna'?230:frame.baby?237:234;
  const spriteBottom=frame.kind==='buna'?208:232;
  c.save();
  c.translate(f.dx*unit,(210-origin+f.dy)*unit);
  c.rotate(f.tilt);
  c.scale(f.sx,f.sy);
  c.translate(0,(spriteBottom-210)*unit);
  const anchor=draw();
  if(f.nut){
    c.scale(unit,unit);
    c.translate(-104,-spriteBottom);
    drawAcorn(c,f.nut,f.age);
  }
  c.restore();
  c.save();
  c.scale(unit,unit);
  c.translate(-104,-origin);
  if(f.groundNut)drawAcorn(c,f.groundNut,f.age);
  if(f.leaf)drawAutumnLeaf(c,f.leaf);
  if(f.petal)drawSpringPetal(c,f.petal);
  c.restore();
  return anchor;
}
