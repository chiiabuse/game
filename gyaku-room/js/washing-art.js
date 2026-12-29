import { isBunaUpright } from './buna-appearance.js';

const trayWidth=width=>width*1.46;
const trayDepth=14;

// The floor grid and furniture stay fixed during the bath.
const bathFloor=[];
for(const y of [411,492,573]){
  for(let x=50;x<=850;x+=80){
    const dishes=Math.abs(x-197)<80&&y>411;
    const sheet=x>640&&y>492;
    bathFloor.push({x,y,rowCost:Math.abs(y-492)*.6,penalty:(dishes?600:0)+(sheet?400:0)});
  }
}
function overlapsBathFork(x,y,forkX,wide){
  if(x>=forkX+255)return false;
  if(y===411)return x>forkX-42;
  return y===492&&!wide&&x>forkX+60;
}

// Only the most recent floor geometry is useful. Never cache child IDs or
// return the ranked records themselves: callers can move the placed props.
let lastBathFloor;
function rankBathSlots(x,radius,forkX,ballX){
  const prior=lastBathFloor;
  if(prior&&prior.x===x&&prior.radius===radius&&prior.forkX===forkX&&prior.ballX===ballX)return prior.slots;
  const slots=[];
  for(const spot of bathFloor){
    const dx=Math.abs(spot.x-x);
    if(dx<radius+42)continue;
    if(forkX!=null&&overlapsBathFork(spot.x,spot.y,forkX,radius>210))continue;
    const nearBall=ballX!=null&&Math.abs(ballX-spot.x)<85&&spot.y>480;
    slots.push({x:spot.x,y:spot.y,score:dx+spot.rowCost+spot.penalty+(nearBall?800:0)});
  }
  slots.sort((a,b)=>a.score-b.score);
  lastBathFloor={x,radius,forkX,ballX,slots};
  return slots;
}

// Reserve the full tray width, including the rim. Choose neighbouring floor
// spaces for the children first, then set down the items in the remaining row.
export function washingLayout(x,width,children,{toyPresent,pochettePresent,capePresent,sasumataPresent,ballX}){
  const radius=trayWidth(width)/2;
  const positions=new Map(),items={};
  const forkX=x>=450?Math.min(32,x-radius-212):Math.max(650,x+radius+6);
  // The widest trays need both rows below the fork.
  const wide=radius>210;
  if(sasumataPresent)items.fork={x:forkX,y:wide?349:379};
  if(!children.length&&!toyPresent&&!pochettePresent&&!capePresent)return {children:positions,items};
  const slots=rankBathSlots(x,radius,sasumataPresent?forkX:null,ballX).slice();
  // Select nearby free spaces without sending siblings through one another.
  const ordered=[...children].sort((a,b)=>(a.floor?.x??x)-(b.floor?.x??x));
  const spots=ordered.map(child=>{
    const from=child.floor;
    if(!from)return slots.shift();
    let best=0,score=Infinity;
    for(const [i,p] of slots.entries()){
      const cost=p.score+2*Math.hypot(from.x-p.x,from.y-p.y);
      if(cost<score){best=i;score=cost;}
    }
    return slots.splice(best,1)[0];
  }).sort((a,b)=>a.x-b.x||a.y-b.y);
  ordered.forEach((child,i)=>positions.set(child.id,{x:spots[i].x,y:spots[i].y,scale:1}));
  let next=0;
  if(toyPresent)items.bear={...slots[next++]};
  if(pochettePresent)items.pouch={...slots[next++]};
  if(capePresent)items.cape={...slots[next]};
  return {children:positions,items};
}

export function washingGeometry({x,y,width,height,kind,pose,head}){
  const low=pose==='collapsed'||pose==='prone'||kind==='buna'&&!isBunaUpright(pose);
  const diameter=trayWidth(width);
  const bowlScale=diameter/58;
  const depth=trayDepth*bowlScale;
  // The creature sits inside the dish. Lower the rim for a face close to the floor.
  const baseY=y+depth*(low?.98:.45);
  return {x,y:baseY,width,height,depth,diameter,bowlScale,lipY:baseY-depth,
    foamHeight:height*(low?.75:1),
    faceX:head.x,faceY:head.y+12+height*(pose==='supine'?.10:pose==='prone'?.26:.34),
    faceRX:width*.30,faceRY:height*(low?.22:.235)};
}

const trayEdge='#667f7b',trayShadow='#8fb8b1',trayMint='#d1e9dc',trayLight='#fffff6';
const foamEdge='#afcddb',foamBase='#e0f1f5',foamShadow='#bad9e8';

function washGradient(ctx,x1,y1,x2,y2,...colors){
  const gradient=ctx.createLinearGradient(x1,y1,x2,y2);
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
  return gradient;
}
function washOval(ctx,x,y,rx,ry,fill,edge,width){
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
}

export function drawWashingBack(ctx,{x,lipY,bowlScale}){
  ctx.save();ctx.translate(x,lipY);ctx.scale(bowlScale,bowlScale);
  washOval(ctx,0,0,29,9,trayLight,trayEdge,.42);
  washOval(ctx,0,0,26.6,7.3,washGradient(ctx,0,-7,0,2,trayShadow,trayMint,trayLight),'#a1c4b9',.28);
  washOval(ctx,0,.68,25.8,6.1,'#afd9db','#e8ffff',.24);
  ctx.restore();
}

// Keep paths in tray or foam coordinates so every size shares the same outlines.
const trayShade=new Path2D('M-30 0 C-29 14 29 14 30 0');
const trayFoot=new Path2D('M-25 10 Q0 15 25 10 L25 15 H-25Z');
const trayReflection=new Path2D('M-24 5 Q-23 8 -20 10.8 Q-19 11.8 -16 11.9 L-19 6 Z');
const trayGlint=new Path2D('M-13 10.8 Q-9 11.6 -6 11.5');
const rimGlint=new Path2D('M-25 3.2 C-20 7 -6 8.3 3 8.15 M15 6.9 Q20 6.1 22 5.1');
function drawWashingDishFront(ctx,{x,lipY,bowlScale}){
  ctx.save();ctx.translate(x,lipY);ctx.scale(bowlScale,bowlScale);
  ctx.lineCap=ctx.lineJoin='round';
  ctx.beginPath();ctx.ellipse(0,0,29,9,0,Math.PI,0,true);
  ctx.lineTo(23,12.2);ctx.quadraticCurveTo(22.4,trayDepth,19.8,trayDepth);
  ctx.lineTo(-19.8,trayDepth);ctx.quadraticCurveTo(-22.4,trayDepth,-23,12.2);ctx.closePath();
  ctx.fillStyle=washGradient(ctx,-28,0,28,0,trayShadow,trayMint,'#e1f6f4',trayMint,trayShadow);
  ctx.fill();
  ctx.save();ctx.clip();
  ctx.strokeStyle=trayEdge+'44';ctx.lineWidth=1.8;ctx.stroke(trayShade);
  ctx.fillStyle=trayEdge+'33';ctx.fill(trayFoot);
  ctx.fillStyle='#ffffffa0';ctx.fill(trayReflection);
  ctx.strokeStyle='#ffffffb8';ctx.lineWidth=.48;ctx.stroke(trayGlint);
  ctx.restore();
  ctx.strokeStyle=trayEdge;ctx.lineWidth=.4;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,29,9,0,0,Math.PI);
  ctx.lineTo(-26.6,0);ctx.ellipse(0,0,26.6,7.3,0,Math.PI,0,true);ctx.closePath();
  ctx.fillStyle=washGradient(ctx,0,0,0,9,trayLight,trayLight,trayMint);ctx.fill();
  ctx.lineWidth=.35;ctx.stroke();
  ctx.strokeStyle='#fffef0';ctx.lineWidth=.41;ctx.stroke(rimGlint);
  ctx.restore();
}

// A single thick coat outline, rather than a ring of separate small bubbles.
const foamCoat=new Path2D(
  'M-.25 -.42 C-.27 -.51 -.10 -.53 -.05 -.46 C.03 -.55 .17 -.51 .20 -.44 '+
  'C.31 -.50 .45 -.43 .43 -.34 C.56 -.36 .63 -.23 .56 -.16 '+
  'C.69 -.10 .66 .03 .59 .07 C.68 .17 .61 .29 .54 .30 '+
  'C.61 .41 .50 .49 .40 .46 C.36 .57 .20 .56 .15 .51 '+
  'C.06 .61 -.08 .58 -.12 .52 C-.23 .59 -.37 .55 -.39 .47 '+
  'C-.53 .51 -.63 .40 -.56 .31 C-.69 .28 -.70 .12 -.61 .07 '+
  'C-.71 -.02 -.65 -.15 -.57 -.16 C-.65 -.28 -.53 -.39 -.43 -.35 '+
  'C-.45 -.45 -.33 -.50 -.25 -.42 Z'
);
const foamTufts=[
  [-.54,.25,.17],[-.35,.41,.17],[-.07,.43,.16],[.16,.39,.18],[.39,.34,.18],[.57,.18,.13],
  [-.53,.02,.145],[.48,.04,.17],[-.41,-.18,.165],[.39,-.23,.165],[-.22,-.32,.16],[.075,-.34,.17]
];
const foamBubbles=[
  [-.45,-.24,.042],[.29,-.34,.057],[-.45,.20,.053],[.37,.24,.042],
  [.08,.36,.04],[-.18,-.33,.031],[.51,.02,.034]
];
const tuftShade=new Path2D('M-.73 .22 Q-.52 .85 .04 .70Q.50 .73 .61 .41');
const tuftLight=new Path2D('M-.64 -.27Q-.39 -.81 .24 -.50');
const bubbleGlint=new Path2D('M-.68 -.21Q-.55 -.66 -.13 -.69');
const rimFoam=new Path2D(
  'M-.132 .005C-.15 -.039 -.104 -.064 -.073 -.049C-.064 -.106 .038 -.109 .051 -.04'+
  'C.112 -.049 .111 .037 .071 .043Q.029 .083 -.023 .053Q-.081 .079 -.102 .035Q-.13 .033 -.132 .005Z'
);
const rimFold=new Path2D('M-.071 -.024Q-.052 -.048 -.03 -.033');

function drawSoapBubble(ctx,x,y,r){
  ctx.save();ctx.translate(x,y);ctx.scale(r,r);
  const gloss=washGradient(ctx,-.7,-.8,.5,.9,'#ffffffdf','#dcfaff99','#c7e8fa88','#ffffff');
  washOval(ctx,0,0,1,1,gloss,foamEdge,.105);
  ctx.strokeStyle='#fff';ctx.lineWidth=.2;ctx.stroke(bubbleGlint);
  washOval(ctx,.37,.51,.13,.12,'#fff');
  ctx.restore();
}

function drawFoamCoat(ctx,{width,foamHeight,faceX,faceY,faceRX,faceRY}){
  ctx.save();
  ctx.beginPath();ctx.rect(faceX-width,faceY-foamHeight,width*2,foamHeight*2);
  ctx.ellipse(faceX,faceY,faceRX,faceRY,0,0,2*Math.PI);ctx.clip('evenodd');
  ctx.save();ctx.translate(faceX,faceY);ctx.scale(width,foamHeight);
  ctx.lineJoin=ctx.lineCap='round';
  ctx.fillStyle=washGradient(ctx,0,-.49,0,.58,'#fff','#fff',foamBase,foamShadow);
  ctx.fill(foamCoat);
  ctx.save();ctx.clip(foamCoat);
  const highlight=washGradient(ctx,0,-1,0,1,'#ffffffee','#ffffffaf','#ffffff08');
  for(const [x,y,r] of foamTufts){
    ctx.save();ctx.translate(x,y);ctx.scale(r,r*.86);
    washOval(ctx,0,0,.97,.97,highlight);
    ctx.strokeStyle='#b6d6e3';ctx.lineWidth=.062;ctx.stroke(tuftShade);
    ctx.strokeStyle='#ffffffcc';ctx.lineWidth=.104;ctx.stroke(tuftLight);
    ctx.restore();
  }
  for(const [x,y,r] of foamBubbles){
    drawSoapBubble(ctx,x,y,r*.94);
    washOval(ctx,x+r,y-r,r*.32,r*.32,'#fff',foamEdge,.004);
  }
  ctx.restore();
  ctx.strokeStyle=foamEdge;ctx.lineWidth=.018;ctx.stroke(foamCoat);ctx.restore();
  washOval(ctx,faceX,faceY,faceRX,faceRY,null,foamEdge,Math.max(1.2,width*.014));
  ctx.restore();
}

const washingHandAreas=[[.47,-.25],[.53,.08],[.33,.38],[.48,.20]];
const washingHandSides=[-1,1];
const lipTufts=[[-.36,1],[.31,.85]];

export function washingHandFrames({width,foamHeight,faceX,faceY},age){
  return washingHandSides.map((side,index)=>{
    const phase=Math.max(0,age)/1.65+index*2;
    const step=Math.floor(phase),mix=(1-Math.cos((phase-step)*Math.PI))/2;
    const from=washingHandAreas[step%washingHandAreas.length],to=washingHandAreas[(step+1)%washingHandAreas.length];
    return {side,x:faceX+side*width*(from[0]+(to[0]-from[0])*mix+Math.sin(age*5+index)*.022),
      y:faceY+foamHeight*(from[1]+(to[1]-from[1])*mix+Math.cos(age*5+index)*.016),
      angle:Math.sin(age*3+index*2)*.16,scale:width/260};
  });
}

export function drawWashingFront(ctx,painter,bath,age){
  const {width:w,height:h,foamHeight:fh,lipY,faceX,faceY}=bath;
  drawFoamCoat(ctx,bath);
  drawWashingDishFront(ctx,bath);
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  for(const [dx,size] of lipTufts){
    ctx.save();ctx.translate(faceX+w*dx,lipY+h*.05);ctx.scale(w*size,h*size);
    ctx.fillStyle=washGradient(ctx,0,-.055,0,.06,'#fff','#fff',foamBase);ctx.fill(rimFoam);
    ctx.strokeStyle=foamEdge;ctx.lineWidth=.008;ctx.stroke(rimFoam);
    ctx.strokeStyle=foamShadow;ctx.lineWidth=.009;ctx.stroke(rimFold);
    ctx.restore();
  }
  for(let i=0;i<3;i++){
    const bx=faceX+w*(-.58+i*.55),by=faceY-fh*(.56+i%2*.10)+Math.sin(age*1.8+i)*h*.018;
    drawSoapBubble(ctx,bx,by,w*(.035+i*.009));
  }
  for(const hand of washingHandFrames(bath,age)){
    ctx.save();ctx.translate(hand.x,hand.y);ctx.scale(hand.side,1);
    painter.drawPalm(0,0,hand.angle,hand.scale);ctx.restore();
  }
  ctx.restore();
}
