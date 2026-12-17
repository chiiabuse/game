import { kickTiming } from './kick-motion.js';

const windup={x:-168,y:42,kneeX:-54,kneeY:-51,rotation:.38};
const contact={x:-56,y:8,kneeX:-90,kneeY:16,rotation:-.2};
const followThrough={x:-27,y:-77,kneeX:-91,kneeY:54,rotation:-.72};
const withdraw={x:-120,y:-64,kneeX:-77,kneeY:56,rotation:-.48};
const peakTime=.32;
const endTime=.52;
const denim={outline:'#344253',fill:'#526d8e',seam:'#8299b2'};
const sock={outline:'#858b90',fill:'#fffefd',shade:'#e9edf0'};

export function kickStrikeFrame(age){
  if(age<0||age>=endTime)return null;
  const progressIn=(from,to)=>Math.max(0,Math.min(1,(age-from)/(to-from)));
  const [start,end,progress]=age<kickTiming.hit
    ?[windup,contact,progressIn(0,kickTiming.hit)**2]
    :age<peakTime
      ?[contact,followThrough,1-(1-progressIn(kickTiming.hit,peakTime))**2]
      :[followThrough,withdraw,progressIn(peakTime,endTime)];
  const interpolate=key=>start[key]+(end[key]-start[key])*progress;
  return {
    x:interpolate('x'),y:interpolate('y'),kneeX:interpolate('kneeX'),kneeY:interpolate('kneeY'),
    rotation:interpolate('rotation'),opacity:1-progressIn(peakTime,endTime)
  };
}

function strokeLeg(line,kneeX,kneeY,x,y){
  line(-232,49,kneeX,kneeY,denim.outline,43);
  line(kneeX,kneeY,x,y,denim.outline,30);
  line(-232,49,kneeX,kneeY,denim.fill,37);
  line(kneeX,kneeY,x,y,denim.fill,24);
  line(-227,42,kneeX-9,kneeY-6,denim.seam,2.5);
  line(kneeX-9,kneeY-6,x-12,y-7,denim.seam,2.5);
}

function drawSockedFoot(ctx,x,y,rotation){
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(-16,-14);
  ctx.quadraticCurveTo(-5,-17,7,-8);
  ctx.quadraticCurveTo(23,2,48,2);
  ctx.quadraticCurveTo(60,2,60,11);
  ctx.quadraticCurveTo(60,18,51,18);
  ctx.quadraticCurveTo(43,20,31,18);
  ctx.quadraticCurveTo(14,15,1,17);
  ctx.quadraticCurveTo(-10,19,-16,17);
  ctx.closePath();
  ctx.fillStyle=sock.fill;ctx.fill();
  ctx.strokeStyle=sock.outline;ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18,13);ctx.quadraticCurveTo(38,14,50,15);
  ctx.strokeStyle=sock.shade;ctx.lineWidth=3;ctx.stroke();
  // A denim hem covers the sock opening as the ankle rotates.
  ctx.beginPath();
  ctx.moveTo(-19,-15);ctx.lineTo(-8,-15);
  ctx.quadraticCurveTo(-5,0,-8,16);ctx.lineTo(-20,17);
  ctx.closePath();
  ctx.fillStyle=denim.fill;ctx.fill();
  ctx.strokeStyle=denim.outline;ctx.lineWidth=2;ctx.stroke();
  ctx.restore();
}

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

export function drawKickStrike(ctx,line,reaction,w,h){
  const frame=kickStrikeFrame(reaction.age);
  if(!frame)return;
  const {x,y,kneeX,kneeY,rotation,opacity}=frame;
  const age=reaction.age;
  ctx.save();
  ctx.translate(reaction.originX-w*.42,reaction.originY-h*.43);
  ctx.lineCap='round';
  ctx.globalAlpha=opacity;
  if(age>.06){
    // Curved strokes trace the rising motion behind the foot.
    for(let i=0;i<3;i++){
      ctx.beginPath();
      ctx.moveTo(x-156+i*10,y+52+i*10);
      ctx.quadraticCurveTo(x-77,y+59+i*8,x+41+i*4,y+31+i*7);
      ctx.strokeStyle=i===0?'#f2f8ff':'#7eafd3';
      ctx.lineWidth=i===0?5:3;
      ctx.stroke();
    }
  }
  strokeLeg(line,x+kneeX,y+kneeY,x,y);
  drawSockedFoot(ctx,x,y,rotation);
  if(age>=kickTiming.hit&&age<kickTiming.hit+.15){
    const burst=(age-kickTiming.hit)/.15;
    ctx.globalAlpha=opacity*(1-burst);
    for(const angle of [-1.35,-.72,-.15,.41,1.15]){
      const dx=Math.cos(angle),dy=Math.sin(angle);
      const start=16+burst*15,end=40+burst*29;
      line(dx*start,dy*start,dx*end,dy*end,'#fefdf3',5);
      line(dx*(start+6),dy*(start+6),dx*end,dy*end,'#d08b46',2);
    }
  }
  ctx.restore();
}
