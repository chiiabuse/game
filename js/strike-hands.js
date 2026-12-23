import { clapTiming } from './impact-timing.js';

// Fixed paths only. Each pose has its own contact surface.
const handPaths=new Map();
export function createStrikeHands(ctx){
  const ink='#80554b',skin='#ffdfc4',shade='#efb595',light='#fff3dd',crease='#b77960';
  function mark(d,paint,edge,width=2.3){
    if(!handPaths.has(d))handPaths.set(d,new Path2D(d));
    const p=handPaths.get(d);
    if(paint){ctx.fillStyle=paint;ctx.fill(p)}
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke(p)}
  }
  function sleeve(){
    const shade=ctx.createLinearGradient(0,-110,0,-47);
    shade.addColorStop(0,'#93aabb00');shade.addColorStop(1,'#93aabb');
    mark('M-9 -106L-5 -49 Q9 -43 30 -48 L36 -110Z',shade);
    mark('M-6 -51 Q12 -47 31 -53 L32 -37 Q16 -32 -6 -36Z','#b8cbce','#506974');
    mark('M-4 -42 Q12 -39 29 -45 L30 -38 Q14 -34 -4 -37Z','#91aaae');
    mark('M-1 -47 Q7 -46 16 -47',null,'#edf6ee',2);
    mark('M22 -47 L23 -39',null,'#748d96',1.5);
  }
  function drawPokeFist(x,y,angle,scale){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.lineJoin=ctx.lineCap='round';
    mark('M-1 -43 L26 -45 Q25 -32 30 -20 C35 -7 33 14 25 16 Q20 19 15 16 Q8 23 -1 18 Q-10 23 -17 16 C-24 17 -30 13 -30 4 L-30 -8 Q-28 -20 -12 -23 Q-3 -25 -1 -31Z',skin,ink,2.7);
    mark('M-28 -2 Q-28 13 -18 10 Q-11 17 -2 12 Q8 17 16 11 Q25 15 31 2 Q30 19 15 15 Q8 22 -1 17 Q-12 22 -17 15 Q-30 16 -28 -2Z',shade);
    mark('M-17 16 Q-20 11 -18 5 M-1 18 Q-4 13 -2 4 M15 16 Q12 9 14 3',null,ink,2);
    mark('M-27 -7 Q-10 -14 7 -4 L20 -4 M21 -9 Q16 -10 12 -13',null,crease,1.6);
    mark('M-29 -9 C-18 -22 5 -19 12 -6 C15 2 8 6 -3 4 L-16 1 L-26 5Z',shade);
    mark('M-27 1 C-37 -3 -33 -16 -21 -21 Q-11 -26 5 -14 C16 -7 11 3 2 1 Q-6 0 -12 -5 L-20 0',skin,ink,2.4);
    mark('M-31 -9 C-28 -19 -20 -22 -14 -20 M-12 5 L-8 6 M4 6 L8 6 M20 4 L23 3',null,light,2.7);
    mark('M1 -6 L-1 -10 Q5 -10 6 -6 Q7 -2 1 -3Z','#ffece0',crease,1);
    mark('M-5 -27 Q7 -29 12 -25',null,crease,1.4);
    sleeve();ctx.restore();
  }
  function drawSlapPalm(approach=1,follow=0){
    ctx.save();ctx.lineJoin=ctx.lineCap='round';
    // The radial edge and open thumb lead into the palm crease, fingers remain together.
    const turn=.99-.34*approach**3+.16*follow;
    ctx.translate(-20,0);ctx.scale(turn,1);ctx.translate(20,0);
    mark('M-34 37 L-32 21 Q-44 14 -48 1 L-58 -14 C-62 -22 -56 -26 -50 -21 L-39 -10 Q-36 -8 -36 -15 L-38 -45 C-39 -54 -30 -55 -28 -48 L-27 -35 L-27 -53 C-27 -61 -17 -61 -17 -53 L-16 -35 L-16 -49 C-15 -57 -6 -55 -6 -47 L-6 -29 L-5 -37 C-4 -44 4 -43 4 -36 L4 -12 Q5 10 -8 23 L-10 38Z',skin,ink,2.6);
    mark('M-58 -17 L-47 0 Q-43 13 -30 20 L-32 32 L-11 33 L-10 24 Q-31 19 -35 7 Q-39 -4 -49 -11Z',shade);
    mark('M2 -29 L2 -6 Q2 12 -11 21 Q-4 8 -5 -7Z','#f5c5a4');
    mark('M-27 -36 L-26 -19 M-16 -36 L-15 -20 M-6 -30 L-6 -16',null,ink,1.95);
    mark('M-36 -10 Q-22 -4 -22 12 M-28 -10 Q-17 -14 -3 -9 M-16 2 Q-12 -1 -6 -1',null,crease,1.9);
    mark('M-34 -46 L-33 -34 M-23 -53 L-23 -38 M-12 -48 L-12 -35 M-54 -18 L-49 -13',null,light,2.7);
    mark('M-11 17 Q-16 23 -23 23',null,crease,1.4);
    ctx.restore();
    ctx.save();ctx.translate(4,-9);ctx.rotate(-2.82);sleeve();ctx.restore();
  }

  function drawHammer(x,y,angle,scale){
    ctx.save();
    ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    ctx.lineJoin=ctx.lineCap='round';
    // Bent wrist, palm facing the viewer. Keep the middle knuckle at +20.
    const contour='M-12 -46 L23 -46 Q21 -33 27 -24 C34 -15 36 -8 34 4 C34 12 28 17 20 14 C17 20 9 21 3 17 C-1 22 -11 21 -15 16 C-24 19 -31 14 -32 6 Q-34 0 -31 -8 Q-38 -16 -27 -23 Q-13 -30 -12 -36 Z';
    mark(contour,skin);
    mark('M-12 -42 L23 -43 L23 -32 Q11 -27 -14 -33Z','#f0bb9b');
    mark('M19 -34 Q21 -19 25 -16 Q32 -9 28 3 Q26 10 20 7 Q13 16 3 11 Q-6 16 -14 10 Q-25 13 -32 5 Q-29 19 -15 16 Q-6 24 3 17 Q15 22 20 14 Q35 17 34 0 Q34 -13 27 -24 L22 -36Z',shade);
    mark('M-30 -5 Q-18 -2 -10 3 Q6 11 14 3 Q17 -3 12 -9 Q4 -15 -11 -18Z','#e9a989');
    mark(contour,null,ink,2.65);
    // Overlapping knuckles and the smaller curled little finger.
    mark('M20 14 Q23 9 21 0 M3 17 Q6 13 5 7 M-15 16 Q-13 11 -14 4',null,ink,2.15);
    mark('M15 -10 Q19 -13 25 -11 M22 -1 Q26 -4 29 -3 M-9 -26 Q-2 -29 6 -26',null,crease,1.5);
    mark('M-26 4 Q-24 2 -21 3 M-9 8 Q-7 7 -5 8 M10 6 L13 5 M25 2 L27 1',null,light,2.5);
    // Thumb crosses the first two fingers.
    mark('M-31 -5 C-39 -11 -35 -21 -25 -24 C-18 -27 -11 -22 -5 -19 L8 -12 C19 -5 13 6 4 5 Q-3 5 -15 -3 Q-22 -2 -25 -7',skin,ink,2.5);
    mark('M-24 -9 Q-17 -6 -13 -8 Q7 6 12 -3 Q12 5 4 4 Q-3 3 -15 -5 Q-21 -3 -24 -9Z',shade);
    mark('M-3 -7 Q-2 -11 1 -12 L8 -8 Q12 -5 9 -2 Q7 1 3 -1 L-3 -5Z','#ffede1',crease,1.12);
    mark('M-7 -14 Q-10 -13 -10 -10',null,crease,1.4);
    mark('M-31 -15 Q-28 -21 -21 -21',null,light,3);
    ctx.translate(-6,-1);ctx.scale(1.26,1);sleeve();
    ctx.restore();
  }

  function cuff(x,y,a,w=1){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(w,1);ctx.translate(-12,43);sleeve();ctx.restore();
  }
  function beginHand(x,y,a,s){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);ctx.lineJoin=ctx.lineCap='round';
  }
  function drawPalm(x,y,a,s){
    beginHand(x,y,a,s);
    const edge='M46 -12 Q33 -10 19 -17 L-16 -26 C-27 -29 -29 -20 -22 -17 L-9 -12 L-33 -19 C-43 -21 -45 -11 -37 -8 L-19 -3 L-39 -7 C-49 -8 -49 3 -41 5 L-22 9 L-34 8 C-42 8 -42 18 -34 19 L-5 23 Q3 24 9 21 L5 29 C0 39 10 42 16 34 L28 20 Q33 13 46 14 Z';
    mark(edge,skin);
    mark('M-45 0 Q-44 3 -37 3 L-14 8 L-20 10 L-40 5Z M-38 13 Q-36 16 -27 15 Q-6 17 7 14 Q15 14 14 18 L6 34 Q10 39 16 28 Q23 15 29 12 L42 5 L41 14 L27 19 L13 37 L6 38 L4 33 L9 21 L0 23 L-35 19Z',shade);
    mark('M36 -11 L37 14 L45 15 L44 -12Z',shade);mark(edge,null,ink,2.55);
    mark('M-10 -12 L-3 -10 M-21 -4 L-8 -1 M-22 9 L-9 11 M8 22 Q13 14 20 12',null,ink,2);
    mark('M-19 -22 L-7 -18 M-36 -15 L-24 -12 M-40 -3 L-31 -1 M-32 12 L-28 12 M4 -13 L13 -11',null,light,2.8);
    mark('M25 -7 Q29 -2 27 1 M-10 3 L-11 6',null,crease,1.3);
    cuff(46,0,Math.PI/2,.99);
    ctx.restore();
  }
  function drawSidePalm(){
    beginHand(-40,0,0,1);ctx.scale(-1,1);
    const p='M0 -45 C0 -56 -10 -58 -12 -48 Q-20 -53 -23 -40 Q-31 -42 -32 -31 L-33 -27 Q-40 -28 -40 -18 L-39 1 Q-39 10 -33 17 Q-32 25 -26 44 L4 34 L-4 19 Q0 14 0 6Z';
    mark(p,skin);
    mark('M-37 -16 L-34 0 Q-29 13 -20 15 L-17 38 L-28 42 L-33 17 Q-44 6 -37 -16Z M-1 -40 L0 7 L-7 25 L-18 19 L-20 12 L-6 -14Z',shade);
    mark(p,null,ink,2.6);
    mark('M-12 -48 L-12 -22 M-23 -40 L-23 -16 M-33 -27 L-32 -8',null,ink,2);
    mark('M-8 -48 L-8 -36 M-18 -42 L-19 -34 M-29 -34 L-29 -27 M-35 -19 L-35 -13',null,light,2.8);
    mark('M-29 7 Q-31 -4 -19 -13 Q-14 -17 -5 -18 L-5 7 Q-6 18 -15 23Z',shade);
    mark('M-27 5 Q-27 -3 -20 -10 L-13 -19 C-8 -27 1 -22 -1 -13 L-5 2 Q-6 15 -15 18',skin,ink,2.45);
    mark('M-5 -9 Q-4 12 -15 17 L-18 16 Q-10 9 -10 1Z',shade);
    mark('M-14 -15 Q-10 -23 -5 -18 L-6 -12 Q-8 -8 -15 -11Z','#ffefe1',crease,1.1);
    mark('M-17 -4 L-13 -2 M-22 19 L-18 21',null,crease,1.5);
    mark('M-23 3 Q-22 -2 -19 -5',null,light,2.6);
    cuff(-13,35,2.74,1.04);ctx.restore();
  }
  function drawGrip(x,y,a,s,layer){
    beginHand(x,y,a,s);
    if(layer!=='front'){
      const edge='M-11 -45 L22 -45 Q20 -32 29 -20 Q37 -11 31 7 L26 16 Q23 21 17 18 Q9 23 5 17 Q-4 17 -4 11 L-5 3 Q-19 6 -26 -6 Q-31 -16 -16 -25 Q-10 -30 -11 -45Z';
      mark(edge,skin);mark('M-12 -42 L21 -42 L22 -33 Q8 -29 -12 -34Z M20 -28 Q31 -8 24 6 Q19 13 12 4 L-8 -3 L-8 9 L7 19 L26 18 Q39 0 30 -20Z',shade);
      mark(edge,null,ink,2.65);
      mark('M18 18 Q22 11 21 6 M6 17 Q10 12 10 5',null,ink,2);
      mark('M10 -25 Q16 -25 19 -21 M20 -6 L23 -4',null,crease,1.5);
      mark('M-7 -28 Q-6 -32 -6 -34 M26 -16 L28 -11',null,light,3);
      cuff(6,-40,.06,1.14);
    }
    if(layer!=='back'){
      mark('M-14 -26 Q-29 -22 -31 -7 Q-34 6 -23 14 L-14 20 C-2 26 6 14 -3 7 L-12 -1 Q-9 -9 0 -8',skin,ink,2.7);
      mark('M-29 -8 Q-30 6 -17 11 Q-6 20 -1 12 Q1 22 -11 20 L-23 12 Q-32 6 -29 -8Z',shade);
      mark('M-14 9 Q-9 4 -5 9 Q1 14 -5 17 Q-8 19 -16 12Z','#ffeedf',crease,1.1);
      mark('M-16 0 Q-20 0 -20 4',null,crease,1.6);
      mark('M-25 -9 Q-24 -17 -17 -20',null,light,3);
    }
    ctx.restore();
  }
  function drawPettingHand(x,y,age,scale=1){
    const stroke=Math.sin(age*4);
    ctx.save();
    ctx.translate(x+stroke*6,y+4);
    ctx.scale(-1,1);
    drawPalm(0,0,-.23+stroke*.04,scale);
    ctx.restore();
  }
  // Draw from above the player's right wrist. Finger pads face the far palm.
  function drawClap(x,y,age) {
    const {contact,release,end}=clapTiming;
    if(age>=end)return;
    const sat=t=>Math.min(1,Math.max(0,t));
    const smooth=t=>sat(t)**2*(3-2*sat(t));
    const t=sat((age-.145)/(contact-.145));
    const rebound=sat((age-release)/.145);
    const back=1-(1-rebound)**3;
    const strike=t*t;
    const meet=strike*(1-back);
    const pull=smooth(age/.135)*(1-strike);
    const recoil=age<contact?0:Math.sin(Math.PI*sat((age-contact)/.093));
    const returnArc=Math.sin(Math.PI*rebound);
    const settle=smooth((age-.40)/.18);
    const exit=smooth((age-.56)/(end-.56));
    ctx.save();ctx.lineCap=ctx.lineJoin='round';
    ctx.translate(x,y+2+exit*22);ctx.scale(.94,.94);
    ctx.globalAlpha*=1-exit;
    if(age>.18&&age<contact){
      mark('M-163 -24 l36 7 M-151 7 l27 0 M132 -16 l-28 6 M124 16 l-31 -4',null,'#a46548',3.2);
    }
    const burst=(age-contact)/.14;
    if(burst>=0&&burst<1){
      ctx.save();
      ctx.globalAlpha*=1-burst;
      ctx.scale(1+.42*burst,1+.42*burst);
      mark('M-67 -24 L-105 -34 L-72 -12 Z M-49 -63 L-68 -97 L-38 -70 Z M-6 -75 L5 -107 L6 -73 Z M36 -47 L69 -69 L44 -35 Z M46 -7 L83 -11 L47 3 Z','#fffbdd','#b86c42',2);
      ctx.restore();
    }
    drawReceivingPalm(meet,pull,back,recoil,returnArc,settle,exit);
    drawClappingBack(t,meet,pull,recoil,returnArc,settle,exit);
    ctx.restore();
  }
  function drawReceivingPalm(meet,pull,back,recoil,returnArc,settle,exit){
    const ink='#774e44',line='#b77357';
    ctx.save();
    ctx.translate(-10-37*(1-meet)-27*pull-20*back-6*recoil+15*settle,4+8*pull-9*returnArc+7*exit-5*recoil);
    ctx.rotate(.18*(1-meet)-.22*pull-.08*recoil-.15*returnArc);
    const far=ctx.createLinearGradient(-22,37,-39,103);
    far.addColorStop(0,'#8aa3af');far.addColorStop(1,'#8aa3af00');
    mark('M-5 44 L-21 114 L-73 100 L-44 31Z',far);
    const left='M-40 35 L-36 23 Q-35 18 -43 9 Q-49 2 -53 -14 L-59 -32 C-62 -40 -54 -44 -50 -36 L-45 -26 L-53 -47 C-56 -56 -46 -59 -42 -51 L-32 -29 L-40 -57 C-43 -66 -32 -69 -29 -60 L-20 -32 L-25 -54 C-27 -63 -16 -65 -13 -55 L-4 -23 Q-1 -12 2 -16 L8 -25 C14 -32 21 -27 17 -18 L9 3 Q3 16 -8 23 L-13 44Z';
    mark(left,'#fbd3b4');
    mark('M-57 -32 Q-50 -26 -45 -6 Q-43 3 -34 11 Q-23 21 -8 12 L-12 42 L-39 36 L-36 20 Q-48 8 -51 -13Z','#e7a685');
    mark('M-37 -4 Q-22 -14 -6 -8 Q-20 6 -16 13 Q-30 11 -37 -4Z','#ffe4c8');
    mark('M-46 -28 L-40 -16 M-32 -29 L-29 -19 M-20 -32 L-17 -20',null,ink,2);
    mark('M-38 -9 Q-27 -16 -13 -13 M-33 1 Q-27 -6 -19 -5 M-1 -11 Q-14 -4 -12 9',null,line,1.8);
    mark('M-47 -49 L-43 -40 M-35 -58 L-31 -46 M-19 -54 L-16 -44 M8 -20 L11 -23',null,light,2.5);
    mark(left,null,ink);
    mark('M-44 26 Q-27 32 -7 34 L-11 51 Q-32 49 -49 41Z','#b2c6cc','#516e79');
    mark('M-46 37 L-11 45 L-12 49 Q-33 46 -47 40Z','#8ea9b3');
    mark('M-41 31 L-29 34',null,'#ecf6f1',2.1);
    ctx.restore();

  }
  function drawClappingBack(t,meet,pull,recoil,returnArc,settle,exit){
    const ink='#774e44',line='#b77357';
    ctx.save();
    ctx.translate(3+51*(1-meet)+26*pull-6*recoil+15*returnArc-6*settle,-4+12*(1-meet)-14*Math.sin(t*Math.PI)+-5*recoil-16*returnArc+9*exit);
    ctx.rotate(.47*(1-meet)+.06*pull-.055*recoil+.13*returnArc);
    const near=ctx.createLinearGradient(25,36,72,99);
    near.addColorStop(0,'#92adbd');near.addColorStop(1,'#92adbd00');
    mark('M7 43 L54 120 L99 87 L41 18Z',near);
    const right='M11 45 L4 32 Q0 26 -11 24 Q-20 22 -26 14 L-42 -1 C-51 -9 -43 -18 -34 -13 L-21 -6 Q-16 -5 -20 -11 L-49 -39 C-56 -46 -48 -55 -40 -49 L-20 -31 L-39 -54 C-46 -63 -36 -70 -29 -62 L-10 -40 L-23 -57 C-29 -65 -20 -71 -13 -63 L5 -41 L-3 -54 C-8 -62 1 -68 7 -59 L26 -33 Q32 -23 32 -9 Q31 4 40 14 L45 21Z';
    mark(right,skin);
    mark('M-44 -8 Q-40 0 -31 3 Q-20 7 -10 15 Q0 21 9 20 Q17 32 26 32 L13 41 L3 30 Q-1 27 -13 23 L-25 14Z',shade);
    mark('M28 -23 Q28 1 18 11 Q29 10 35 18 L42 14 Q31 3 31 -9Z','#f5c09f');
    mark('M-20 -31 L-9 -20 M-10 -40 L2 -26 M5 -41 L14 -29',null,ink,2.05);
    mark('M-21 -6 Q-13 -3 -12 4 M-7 -14 L-3 -16 M3 -21 L7 -22 M15 -23 L19 -23 M16 15 Q21 14 25 10',null,line,1.65);
    mark('M-46 -43 Q-49 -46 -45 -47 L-39 -43 Q-37 -40 -41 -38Z M-36 -57 Q-39 -61 -34 -62 L-29 -56 Q-28 -53 -32 -52Z M-20 -59 Q-23 -63 -18 -64 L-13 -58 Q-12 -55 -16 -55Z M0 -56 Q-2 -59 2 -59 L6 -54 Q7 -51 4 -51Z','#fff0df','#c5886f',1);
    mark('M-6 -6 Q-2 -9 2 -9 M11 -14 L15 -14',null,light,2.8);
    mark('M-43 -7 Q-45 -11 -40 -12 Q-36 -13 -30 -7 L-35 0 Q-40 -2 -43 -7Z','#fff1df','#ae6e56',1.45);
    mark('M-40 -9 L-37 -8',null,'#fffdf4',1.8);
    mark('M-28 -2 L-30 2',null,line,1.3);
    mark(right,null,ink);
    mark('M4 36 Q23 28 39 10 L51 23 Q37 40 14 51Z','#c0d4d6','#4f6975');
    mark('M11 44 Q27 39 47 21 L49 23 Q36 39 15 49Z','#94aeb4');
    mark('M10 38 Q17 35 26 29',null,'#f4faf0',2.25);
    mark('M36 20 L42 27',null,'#75929c',1.7);
    ctx.restore();
  }
  return {drawPokeFist,drawSlapPalm,drawHammer,drawPalm,drawPettingHand,drawSidePalm,drawGrip,drawClap};
}
