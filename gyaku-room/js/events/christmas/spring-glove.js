// Coordinates relative to the rim. Aim at the visible face even on a low pose.
export function drawSpringGlove(c,age,parcel,unit){
  if(age<-.20||age>1.44)return;
  const f=Math.min(1,Math.max(0,(age+.20)/.20)),q=Math.max(0,age);
  const z=age<0?f*f:Math.max(0,1+.38*Math.sin(16*q)*Math.exp(-q*3.2)-(.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(q-.92)/.48)))));
  if(z<.01)return;
  const dx=parcel.contactX/unit,dy=parcel.contactY/unit;
  const length=Math.max(20,Math.hypot(dx,dy)-34)*z,scale=Math.min(1,z*2.4),sway=6*Math.sin(q*19)*Math.exp(-q*2.1);
  c.save();c.translate(76,54);c.rotate(Math.atan2(dy,dx)+.12*Math.sin(12*q)*Math.exp(-q*3));
  c.lineJoin=c.lineCap='round';
  function fill(d,color,stroke='#63292a',width=3){
    const p=new Path2D(d);c.fillStyle=color;c.fill(p);if(width){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
  }
  c.beginPath();c.moveTo(0,0);
  for(let n=0;n<=150;n++){
    const v=n/150;
    c.lineTo((length-24*scale)*v+4*scale*Math.sin(v*10*Math.PI),Math.sin(v*10*Math.PI+.7)*11*scale+sway*v);
  }
  c.lineWidth=6.5;c.strokeStyle='#3d343b';c.stroke();c.lineWidth=3.1;c.strokeStyle='#b8c7cc';c.stroke();
  c.translate(length,sway);c.scale(scale,scale);
  fill('M-35 -19 L-14 -18 L-14 20 L-35 19 Q-40 0 -35 -19Z','#b72732');
  fill('M-29 -19 L-19 -19 V19 L-29 19Z','#fff0d3','#722328',1.6);
  fill('M-15 -18 C-5 -28 3 -32 15 -32 C31 -32 39 -21 39 -5 Q40 17 26 23 Q16 27 3 23 L-15 18 Z','#e0393c');
  fill('M36 6 Q34 20 20 22 L1 20 L-6 10 Q23 17 36 6','#b82732',null,0);
  fill('M-13 18 C-7 24 4 30 14 25 C23 20 19 11 13 9 L6 6 Q1 -4 -7 1 L-14 6','#ee4847');
  fill('M4 -23 Q17 -32 27 -20 Q18 -22 10 -18 Q1 -15 4 -23','#ff9381',null,0);
  c.restore();
  if(age>=0&&age<.26){
    c.save();c.translate(76+dx,54+dy);const a=age/.26;c.globalAlpha=1-a;c.scale(.86+a,.86+a);
    c.fillStyle='#fff2ab';c.strokeStyle='#dc8325';c.lineWidth=2.6;
    for(let i=0;i<8;i++){c.rotate(Math.PI/4);if(i===2)continue;const p=new Path2D('M-4 -14 L0 -42 L5 -16Z');c.fill(p);c.stroke(p)}
    c.restore();
  }
}
