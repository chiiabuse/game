import { ballContact, bagEase } from './bag-trick.js';

// All positions are in bag-local units. Keep the glow in front until the
// flash has passed, then paint the settling pieces behind the flying sprite.
const burstBackAt=.46;
const burstClamp=x=>Math.max(0,Math.min(1,x));
const burstPulse=x=>Math.sin(Math.PI*burstClamp(x));

export function drawBagSmoke(ctx,r){
  const p=r.parcel;
  if(!p?.burst)return;
  const h=r.age-p.hitAt;
  if(h<burstBackAt||h>1.6)return;
  const star=(x,y,size)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(size,size);ctx.fillStyle='#ffdf54';
    ctx.fill(new Path2D('M0 -12 Q2 -2 9 0 Q2 2 0 12 Q-2 2 -9 0 Q-2 -2 0 -12Z'));
    ctx.restore();
  };
  ctx.save();ctx.translate(p.burst.x,p.burst.y);ctx.scale(p.unit,p.unit);
  drawBallBlast(ctx,0,0,h,star);
  ctx.restore();
}

export function drawLuckyBall(ctx,p,mid,t,spark){
  if(t<.21)return;
  const h=t-ballContact;
  const hitX=(p.burst.x-mid)/p.unit,hitY=(p.burst.y-p.base)/p.unit;
  if(h>=0){
    if(h<burstBackAt)drawBallBlast(ctx,hitX,hitY,h,spark,p.burst.still);
    return;
  }
  const X=0,Y=-94;
  const u=bagEase((t-.21)/1.08),v=burstClamp((h+.18)/.18)**2;
  let x=X+(hitX-X)*v,y=Y+44-126*u-5*Math.sin(4.7*t)*u;
  y+=(hitY-y)*v;
  let rot=-.29*(1-u)+.036*Math.sin(t*5);
  const wind=burstClamp((h+.71)/.55),vib=bagEase(wind/.25)*(1-bagEase((h+.23)/.092)),phase=Math.PI*2*(3.2*wind+1.55*wind*wind);
  const tremor=vib*Math.sin(phase);
  x+=(4.2+3.5*wind)*tremor;
  y+=2.2*vib*Math.sin(phase*1.22);
  rot+=.071*tremor;
  if(vib>.05){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=.78*vib;ctx.strokeStyle='#883b28';ctx.lineWidth=3.3;ctx.lineCap='round';
    for(const s of [-1,1]){
      ctx.save();ctx.scale(s,1);ctx.beginPath();
      ctx.moveTo(64,-21);ctx.quadraticCurveTo(69+3*tremor,-6,66,10);
      ctx.moveTo(72,-17);ctx.quadraticCurveTo(76+2*tremor,-5,74,3);ctx.stroke();ctx.restore();
    }
    ctx.restore()
  }
  ctx.save();
  if(t<1.31){ctx.beginPath();ctx.rect(-1000,-1000,2000,1000+Y+6);ctx.clip()}
  ctx.translate(x,y);ctx.rotate(rot);
  const size=(.67+.33*u)*(1-.06*burstPulse((h+.28)/.13)+.2*bagEase((h+.16)/.14)), squash=.21*burstPulse((h+.03)/.14),bounce=.14*burstPulse((h-.54)/.11);
  ctx.scale(size*(1-squash+bounce),size*(1+squash-bounce));
  const g=ctx.createRadialGradient(-21,-29,3,-8,-13,66);
  g.addColorStop(0,'#ff8e6c');g.addColorStop(.45,'#ef4533');g.addColorStop(.85,'#c42420');g.addColorStop(1,'#991f22');
  ctx.fillStyle=g;ctx.strokeStyle='#76241e';ctx.lineWidth=3.25;
  ctx.beginPath();ctx.arc(0,0,56,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,0,48.8,0,Math.PI*2);ctx.strokeStyle='#ffce65';ctx.lineWidth=2;ctx.stroke();
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='900 69px "Noto Serif CJK JP",serif';
  ctx.lineWidth=3;ctx.strokeStyle='#9d331d';ctx.strokeText('寿',0,2);
  const gold=ctx.createLinearGradient(0,-32,0,32);gold.addColorStop(0,'#fff3a4');gold.addColorStop(.7,'#ffdc68');gold.addColorStop(1,'#ffb940');
  ctx.fillStyle=gold;ctx.fillText('寿',0,2);ctx.strokeStyle='#fff8cfb0';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,0,44.5,3.7,4.24);ctx.stroke();ctx.restore();
  if(t<2.8){const j=burstPulse((t-1.02)/1.8);spark(x-56,y-39,j*1.3);spark(x+41,y-56,j);spark(x-64,y+32,j*.8)}
  if(h>-.43){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=.22*burstPulse((h+.43)/.43)**2;
    ctx.fillStyle='#fff6ba';ctx.beginPath();ctx.arc(0,0,55,0,7);ctx.fill();ctx.restore();
    spark(x+40,y-39,burstPulse((h+.43)/.43)*1.7)
  }
}

// Deterministic particle positions do not consume game randomness.
const burstTau=Math.PI*2;
const burstSeed=i=>{const s=Math.sin(i*83.723+13)*3848.71;return s-Math.floor(s)};
const burstEaseOut=t=>1-(1-burstClamp(t))**3;
// Draw lobed volumes in three tones with a broken rim, varying their shapes through time.
function burstPlume(c,x,y,r,a,phase,heat){
 c.save();c.translate(x,y);c.rotate(a);c.scale(r/50,r/50);
 const path=new Path2D();
 const point=(i,k)=>{const b=i*burstTau/7,rr=k*(1+.08*Math.sin(i*2*burstTau/7+phase));return [rr*Math.cos(b),rr*Math.sin(b)]};
 path.moveTo(...point(0,40));
 for(let i=0;i<7;i++)path.quadraticCurveTo(...point(i+.5,70+6*Math.sin(phase+i)),...point(i+1,40));
 const shade=heat?'#dc3920':'#51414a',mid=heat?'#ff8520':'#78606a',light=heat?'#ffcf43':'#a68a82';
 c.lineWidth=3.4;c.strokeStyle=heat?'#ad3223':'#3c303a';c.fillStyle=shade;c.fill(path);c.stroke(path);
 c.clip(path);
 c.translate(-7,-12);c.fillStyle=mid;c.fill(path);c.translate(-6,-10);
 c.fillStyle=light;c.fill(path);
 c.fillStyle=heat?'#fff9ab':'#d3b296';
 c.fill(new Path2D('M-31 -14 Q-23 -42 2 -28 Q-19 -25 -31 -14 M8 -27 Q31 -33 43 -8 Q31 -20 8 -27'));
 c.restore();
}
function burstGlow(c,r,color){
 const g=c.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,color);g.addColorStop(1,'#ffb22a00');c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);
}
function burstFlame(c,h){
 const f=burstEaseOut(h/.18),k=1-bagEase((h-.15)/.26);
 c.save();c.scale(k,k);c.rotate(.08*Math.sin(32*h));
 for(let i=0;i<9;i++){
  let a=i*burstTau/9+.3+.16*Math.sin(15*h+i), d=(22+47*f)*(.82+.25*burstSeed(i));
  burstPlume(c,d*Math.cos(a),d*Math.sin(a)-h*43,27+f*(23+burstSeed(i+80)*26),a+1.1,h*13+i,true);
 }
 c.beginPath();c.arc(0,0,43+f*45,0,burstTau);c.fillStyle='#ffce36';c.fill();
 // Hand-shaped tongues and luminous edges around the core.
 c.scale(.94+.18*Math.sin(17*h),.99-.18*Math.cos(h*23));c.fillStyle='#fff88d';
 c.fill(new Path2D('M-85 18 Q-62 16 -65 -42 Q-59 -25 -49 -31 Q-21 -39 -37 -94 Q-12 -84 -6 -49 Q19 -63 18 -115 Q57 -67 37 -31 Q60 -31 78 -65 Q87 -44 69 -17 Q60 -2 102 -7 Q102 15 59 31 Q73 45 70 66 Q42 49 20 68 Q3 93 -34 77 Q-64 62 -61 45 Q-94 40 -85 18'));
 c.fillStyle='#ffffe2';c.fill(new Path2D('M-61 -22 Q-32 -14 -34 -61 Q-10 -56 -14 -29 Q18 -41 23 -81 Q45 -57 25 -17 Q56 -22 64 -34 Q61 2 40 13 Q67 20 52 40 Q28 31 14 53 Q-10 69 -36 46 Q-56 24 -41 16 Q-65 15 -61 -22'));
 c.restore();
}
function drawBallBlast(c,x,y,h,spark,still=false){
 c.save();c.translate(x,y);c.lineCap='round';c.lineJoin='round';
 if(!still&&h<.36){
   const u=burstEaseOut(h/.36);
   c.save();c.globalAlpha=(1-u)*.67;burstGlow(c,510,'#fffada');c.restore();
   c.save();c.translate(0,144);c.scale(1,.17);c.beginPath();c.ellipse(0,0,60+245*u,60+245*u,0,0,burstTau);
   c.strokeStyle='#ffffe1';c.globalAlpha=.9*(1-u);c.lineWidth=20;c.stroke();c.restore()
 }
 if(!still&&h<.34){
   const u=burstEaseOut(h/.34),fade=1-bagEase((h-.1)/.24);
   for(let i=0;i<21;i++){
     c.save();c.rotate(i*burstTau/21+.18*burstSeed(i));c.globalAlpha=fade;
     let r=(73+u*(82+119*burstSeed(i+50)))*(i%3===0?.79:1);
     c.beginPath();c.moveTo(r,0);c.lineTo(43,-(i%2?13:21)*fade);c.lineTo(30,18*fade);c.closePath();
     c.fillStyle=i%3?'#f86a1b':'#b64226';c.fill();
     c.beginPath();c.moveTo(r-7,0);c.lineTo(56,-8*fade);c.lineTo(42,12*fade);c.fillStyle='#fff691';c.fill();
     c.restore()
   }
   c.save();c.globalAlpha=.94*fade;c.lineWidth=3+6*(1-u);c.strokeStyle='#fffbe3';
   for(let i=0;i<6;i++){c.beginPath();c.arc(0,0,65+149*u,i*1.05+.1,i*1.05+.92);c.stroke()}
   c.restore()
 }
 if(h>.045&&h<1.21){
   for(let i=0;i<16;i++){
    const u=burstClamp((h-.046-.065*burstSeed(i+23))/(.56+.54*burstSeed(i+19)));
    if(!u||u>=1)continue;
    let a=i*burstTau/12+.24*burstSeed(i),d=burstEaseOut(u*2.1)*(i<12?76+57*burstSeed(i+38):16+25*burstSeed(i+38));
    const dx=d*Math.cos(a)-31*u,dy=d*Math.sin(a)*.79-122*u*u-24*u*burstSeed(i);
    c.save();c.globalAlpha=(1-bagEase((u-.35)/.65))*.97;
    burstPlume(c,dx,dy,(38+burstSeed(i+16)*34)*burstEaseOut(4*u)*(1-.76*u*u),a+.56*u+1.1,i+u*5,false);
    c.restore()
   }
 }
 if(h<.41){
    c.save();c.globalAlpha=1-bagEase((h-.18)/.23);burstGlow(c,202,'#ffbb55');c.globalAlpha=1;burstFlame(c,h);c.restore();
 }
 if(h<.143){
    c.save();c.globalAlpha=1-bagEase(h/.143);
    c.beginPath();c.arc(0,0,61+burstEaseOut(h/.143)*57,0,burstTau);c.fillStyle='#ffffe7';c.fill();
    c.restore()
 }
 // Keep the flame and smoke legible without streaks or fragments on a small card.
 if(!still)drawBurstFragments(c,h,spark);
 c.restore();
}
function drawBurstFragments(c,h,spark){
 for(let i=0;i<39;i++){
   let a=i*2.399+.23*burstSeed(i),life=.46+.89*burstSeed(i+13),u=burstClamp(h/life);
   if(u===1||h<.04)continue;
   const d=(100+172*burstSeed(i+70))*(1-Math.exp(-5*u)),g=214*u*u;
   let dx=d*Math.cos(a),dy=d*Math.sin(a)-56*u+g;
   c.save();c.globalAlpha=bagEase((h-.04)/.08)*(1-bagEase((u-.52)/.48));
   c.translate(dx,dy);
   if(i%3===0){
     c.rotate(a);c.fillStyle='#fff3a3';c.beginPath();c.ellipse(0,0,4+32*(1-u)**5,2.8,0,0,burstTau);c.fill();
     if(u>.18)spark(0,0,1.35*burstPulse((u-.18)/.72));
   }else{
     c.rotate(a+u*(i%2?-8:10));c.scale(Math.cos(i+u*13),1);
     const shell=i%4===1;
     const tile=new Path2D(shell?'M-13 -8 Q-4 -11 13 -5 L5 11 L-6 8Z':'M-5 -8 L6 -6 L5 8 L-6 5Z');
     c.fillStyle=shell?'#ed3927':'#ffd34e';c.strokeStyle=shell?'#982e20':'#ca8221';c.lineWidth=1.7;c.fill(tile);c.stroke(tile);
     if(shell){c.strokeStyle='#ffda63';c.lineWidth=2;c.beginPath();c.moveTo(-10,-5);c.quadraticCurveTo(-4,-7,11,-2);c.stroke()}
   }
   c.restore()
 }
}
