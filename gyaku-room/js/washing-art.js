import { isBunaUpright } from './buna-appearance.js';

export function washingGeometry({x,y,width,height,kind,pose,head}){
  const low=pose==='collapsed'||pose==='prone'||kind==='buna'&&!isBunaUpright(pose);
  const diameter=width*1.60;
  const bowlScale=diameter/58;
  const depth=19*bowlScale;
  // The creature sits inside the dish. Lower the rim for a face close to the floor.
  const baseY=y+depth*(low?.98:.45);
  return {x,y:baseY,width,height,depth,diameter,bowlScale,lipY:baseY-depth,
    foamHeight:height*(low?.75:1),
    faceX:head.x,faceY:head.y+12+height*(pose==='supine'?.10:pose==='prone'?.26:.34),
    faceRX:width*.30,faceRY:height*(low?.22:.235)};
}

export function drawWashingBack(ctx,bath){
  const {x,lipY,bowlScale}=bath;
  ctx.save();ctx.translate(x,lipY+bowlScale);ctx.scale(bowlScale,bowlScale);
  // Match the food dish colours; the rim and sides share the same endpoints.
  ctx.beginPath();ctx.moveTo(-29,-1);ctx.bezierCurveTo(-29,-13,29,-13,29,-1);
  ctx.lineTo(22,18);ctx.lineTo(-22,18);ctx.closePath();
  ctx.fillStyle='#d5d7cf';ctx.fill();ctx.strokeStyle='#969c90';ctx.lineWidth=2/bowlScale;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-1,29,9,0,0,Math.PI*2);
  ctx.fillStyle='#f2f0e7';ctx.fill();ctx.strokeStyle='#a5aa9c';ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-1,25,6.8,0,0,Math.PI*2);ctx.fillStyle='#e5e4d9';ctx.fill();ctx.restore();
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
const foamFolds=new Path2D(
  'M-.42 -.26 C-.39 -.32 -.30 -.33 -.26 -.28 M-.17 -.38 C-.13 -.43 -.03 -.43 .01 -.37 '+
  'M.21 -.32 C.28 -.39 .39 -.34 .38 -.27 M.46 -.09 C.53 -.08 .54 -.01 .50 .03 '+
  'M-.49 .05 C-.54 .11 -.50 .18 -.43 .18 M-.36 .30 C-.32 .23 -.21 .23 -.17 .30 '+
  'M.04 .35 C.09 .27 .23 .29 .25 .37 M.36 .20 C.43 .14 .51 .18 .51 .24 '+
  'M-.19 .46 C-.13 .40 -.05 .42 -.03 .47'
);

function drawWashingDishFront(ctx,{x,lipY,bowlScale}){
  ctx.save();ctx.translate(x,lipY+bowlScale);ctx.scale(bowlScale,bowlScale);
  ctx.beginPath();ctx.ellipse(0,-1,29,9,0,Math.PI,0,true);
  ctx.lineTo(22,18);ctx.lineTo(-22,18);ctx.closePath();
  ctx.fillStyle='#d5d7cf';ctx.fill();
  ctx.beginPath();ctx.moveTo(-29,-1);ctx.lineTo(-22,18);ctx.lineTo(22,18);ctx.lineTo(29,-1);
  ctx.strokeStyle='#969c90';ctx.lineWidth=2/bowlScale;ctx.stroke();
  // A filled half-ring joins the rear rim without stroke caps or a horizontal seam.
  ctx.beginPath();ctx.ellipse(0,-1,29,9,0,0,Math.PI);
  ctx.lineTo(-25,-1);ctx.ellipse(0,-1,25,6.8,0,Math.PI,0,true);ctx.closePath();
  ctx.fillStyle='#f2f0e7';ctx.fill();
  ctx.beginPath();ctx.ellipse(0,-1,29,9,0,0,Math.PI);ctx.stroke();ctx.restore();
}

const washingHandAreas=[[.47,-.25],[.53,.08],[.33,.38],[.48,.20]];
const washingHandSides=[-1,1];
const foamTufts=[[-.40,-.12,.13,.11],[.37,-.19,.14,.10],[-.23,.25,.18,.12],[.17,.30,.21,.13],[-.02,-.37,.15,.09]];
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
  const {width:w,height:h,foamHeight:fh,lipY,faceX,faceY,faceRX,faceRY}=bath;
  ctx.save();
  // Cut out the existing face, so expressions, tears and species colours survive.
  ctx.beginPath();ctx.rect(faceX-w,faceY-fh,w*2,fh*2);
  ctx.ellipse(faceX,faceY,faceRX,faceRY,0,0,Math.PI*2);ctx.clip('evenodd');
  ctx.save();ctx.translate(faceX,faceY);ctx.scale(w,fh);
  const shade=ctx.createLinearGradient(0,-.5,0,.56);
  shade.addColorStop(0,'#fffffe');shade.addColorStop(.48,'#fffefd');shade.addColorStop(1,'#e8eef6');
  ctx.fillStyle=shade;ctx.fill(foamCoat);ctx.strokeStyle='#c5d6e2';ctx.lineWidth=.018;ctx.lineJoin='round';ctx.stroke(foamCoat);
  ctx.strokeStyle='#dbe5ed';ctx.lineWidth=.010;ctx.lineCap='round';ctx.stroke(foamFolds);
  // Broad, pale overlapping tufts give the coat volume without a beaded outline.
  for(const [cx,cy,rx,ry] of foamTufts){
    ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fillStyle='#ffffffa8';ctx.fill();
  }
  ctx.restore();
  ctx.beginPath();ctx.ellipse(faceX,faceY,faceRX,faceRY,0,0,Math.PI*2);
  ctx.strokeStyle='#d1dfe9';ctx.lineWidth=Math.max(1.2,w*.014);ctx.stroke();
  ctx.restore();
  drawWashingDishFront(ctx,bath);
  // Only a few tufts spill over the lip; keep the dish's front silhouette clear.
  ctx.save();
  for(const [dx,size] of lipTufts){
    const cx=faceX+w*dx,cy=lipY+h*.05;
    ctx.beginPath();ctx.ellipse(cx,cy,w*.10*size,h*.065*size,0,0,Math.PI*2);
    ctx.ellipse(cx-w*.06,cy-h*.018,w*.075*size,h*.06*size,0,0,Math.PI*2);
    ctx.fillStyle='#fffefd';ctx.fill();ctx.strokeStyle='#d1dfe9';ctx.lineWidth=Math.max(1,w*.008);ctx.stroke();
  }
  for(let i=0;i<3;i++){
    const bx=faceX+w*(-.58+i*.55),by=faceY-fh*(.56+i%2*.10)+Math.sin(age*1.8+i)*h*.018;
    const radius=w*(.035+i*.009);
    ctx.beginPath();ctx.ellipse(bx,by,radius,radius,0,0,Math.PI*2);
    ctx.fillStyle='#edf9ff66';ctx.fill();ctx.strokeStyle='#b8d6e2';ctx.lineWidth=1.4;ctx.stroke();
    ctx.beginPath();ctx.arc(bx,by,radius*.65,Math.PI,Math.PI*1.5);ctx.strokeStyle='#fffefd';ctx.stroke();
  }
  for(const hand of washingHandFrames(bath,age)){
    ctx.save();ctx.translate(hand.x,hand.y);ctx.scale(hand.side,1);
    painter.drawPalm(0,0,hand.angle,hand.scale);ctx.restore();
  }
  ctx.restore();
}
