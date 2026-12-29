import { seasonSky, drawSeasonWeather } from './season-art.js';
import { toiletSpots } from './toilet-state.js';
import { createCanvasPainter } from './canvas-painter.js';
import { futonCenter } from './futon-sleep-art.js';

export const feedingBowl={x:197,y:546,scale:1.45};
const petSheetBorder=[[706,498],[831,498],[861,574],[673,574]];
const petSheetSurface=[[713,505],[826,505],[850,566],[685,566]];
export const waterDish={x:197,y:463};
const waterDishOutline=[[-42,0],[42,0],[32,22],[-30,22]].map(([dx,dy])=>[waterDish.x+dx,waterDish.y+dy]);
const crumbOutlines=[[269,502],[287,510],[309,497]].map(([x,y])=>[[x,y],[x+5,y-2],[x+7,y+3],[x+2,y+5]]);
const petSheetDots=new Path2D();
for(let row=0;row<4;row++)for(let col=0;col<5;col++){
  const x=717+col*24-row*4,y=515+row*12;
  petSheetDots.moveTo(x+1.5,y);
  petSheetDots.ellipse(x,y,1.5,.9,0,0,Math.PI*2);
}

const toiletMarkOutline=new Path2D('M-17 2 C-18-2-14-6-8-6 C-4-7-1-5 1-5 C5-6 7-5 9-6 C14-8 18-7 18-3 C18 1 14 3 10 4 C6 7 2 6-1 7 C-7 9-16 7-17 2 Z');
const toiletMarkShade=new Path2D('M-16 1 C-12 5-5 5-1 4 C4 5 7 2 10 2 C14 0 16-1 17-3 C17 1 14 3 10 4 C6 7 2 6-1 7 C-7 9-15 7-16 1 Z');
const toiletMarkSeams=new Path2D('M-4-5 Q-9-3-10 2 M5-5 Q3-3 2 0 M12-6 Q10-4 10-1');
const toiletMarkHighlight=new Path2D('M-14-1 Q-12-4-8-4 M-5 0 Q-3-2 0-2 M12-4 L15-5');

function createRoomScenery(ctx,painter){
  const { ellipse, path, line, round } = painter;
function drawShelter(){
  // Open cardboard box. The far flaps sit behind the opening, the near flaps sit over its rim.
  ellipse(655, 467, 132, 26, '#807a6220');
  path([[557, 340], [700, 322], [674, 292], [531, 310]], '#c9ad83', '#a18f6c');
  path([[700, 322], [772, 366], [808, 343], [736, 299]], '#d5b98e', '#a18f6c');
  path([[557, 340], [700, 322], [772, 366], [629, 385]], '#8c7351', '#967d5b');
  path([[629, 385], [772, 366], [772, 452], [629, 479]], '#b39a70', '#9e8966');
  path([[557, 340], [629, 385], [629, 479], [557, 431]], '#d0b58b', '#aa9573');
  path([[557, 340], [629, 385], [593, 388], [521, 343]], '#dbc39c', '#aa9573');
  path([[629, 385], [772, 366], [796, 376], [653, 395]], '#dac098', '#aa9573');
}
function drawBackground(night,boxPresent,season,roomEvent){
  let g=ctx.createLinearGradient(0, 0, 0, 620);
  g.addColorStop(0, night?'#8f9c9f':'#e9e6d8');
  g.addColorStop(1, night?'#b0ada2':'#f4f0df');
  ctx.fillStyle=g;
  ctx.fillRect(0, 0, 900, 620);
  ctx.fillStyle=night?'#b2ab98':'#dcd3bc';
  ctx.fillRect(0, 367, 900, 253);
  ctx.fillStyle=night?'#92978c':'#c8c6b1';
  ctx.fillRect(0, 355, 900, 13);
  line(0, 367, 900, 367, '#8f978443', 2);
  for(let i=0; i<9; i++){
    let xx=i*140-190;
    line(xx, 620, xx+160, 369, '#b6ad932c', 1)
  }
  for(let yy of [407, 473, 555])line(0, yy, 900, yy, '#b6ad9329', 1);
  // window, soft daylight
  round(93, 54, 270, 239, 5, '#c1c9b5', '#abb4a0');
  round(104, 65, 248, 216, 2, night?'#526779':'#c9dcd4');
  ctx.save();
  ctx.beginPath();
  ctx.rect(105, 65, 247, 215);
  ctx.clip();
  if(season){
    ctx.drawImage(seasonSky(season,night),104.5,64.5,248,216);
  }else{
    // Some observation illustrations have no individual season.
    ellipse(300, 107, 26, 26, night?'#f4eccb':'#f7f0d4');
    path([[105, 190], [145, 145], [181, 173], [220, 138], [270, 177], [352, 155], [352, 281], [105, 281]], night?'#546e69':'#aebfaf');
    path([[105, 228], [183, 192], [253, 220], [310, 191], [352, 210], [352, 281], [105, 281]], night?'#485f5c':'#9db49f');
  }
  ctx.restore();
  ctx.fillStyle='#edeadd';
  ctx.fillRect(220, 65, 9, 218);
  ctx.fillRect(104, 170, 249, 8);
  round(80, 286, 296, 15, 3, '#d4d2bf');
  if(!night){
    path([[104, 304], [350, 304], [700, 554], [299, 554]], '#fbf4cf32');
    path([[104, 304], [212, 304], [479, 554], [299, 554]], '#fff7d431')
  }
  // curtain
  path([[55, 35], [98, 35], [94, 281], [69, 316], [53, 309]], '#e1dfcc', '#c8cbb8', 1);
  for(let i=0; i<3; i++)line(64+i*10, 42, 61+i*11, 300, '#c1c5af66', 1);
  if(!roomEvent?.drawRoom){
    // little wall note
    ctx.save();
    ctx.translate(451, 154);
    ctx.rotate(-.07);
    round(0, 0, 105, 92, 2, '#eee9d7', '#d0cebb');
    ctx.fillStyle='#c3c7ac';
    ctx.fillRect(32, -7, 40, 15);
    line(19, 31, 79, 31, '#c1c4af');
    line(19, 47, 69, 47, '#c1c4af');
    line(19, 63, 55, 63, '#c1c4af');
    ctx.restore();
  }
  if(!roomEvent?.replacesPlant){
    // plant on low stand
    round(34, 352, 96, 13, 4, '#a8ae92');
    line(44, 365, 39, 410, '#a8ae92', 5);
    line(120, 365, 125, 410, '#a8ae92', 5);
    path([[55, 306], [112, 306], [104, 352], [64, 352]], '#c4af92', '#a99c84', 1);
    line(82, 312, 82, 252, '#758c6a', 3);
    for(let i=0; i<5; i++){
      ctx.save();
      ctx.translate(81, 263+i*9);
      ctx.rotate((i%2?1:-1)*.65);
      ellipse(i%2?12:-12, 0, 17, 7, '#8fa381');
      ctx.restore()
    }
  }
  if(roomEvent?.drawRoom){
    ctx.save();
    roomEvent.drawRoom(ctx,night);
    ctx.restore();
  }
  if(boxPresent)drawShelter();
}
  return {drawShelter,drawBackground};
}

// Cache only fixed scenery. The padding keeps the floor lines beyond the room edges.
function createBackgroundLayer(ctx,createCanvas){
  let layer=null;
  return function drawCachedBackground(night,boxPresent,season,roomEvent){
    const transform=ctx.getTransform?.();
    if(!transform||transform.b!==0||transform.c!==0||transform.a!==transform.d||transform.a<=0)return false;
    const {a:scale,e:x,f:y}=transform;
    const left=Math.floor(x-192*scale), top=Math.floor(y);
    const offsetX=x-left, offsetY=y-top;
    if(!layer||layer.roomEvent!==roomEvent||layer.boxPresent!==boxPresent||layer.season!==season||layer.night!==night||layer.scale!==scale||layer.offsetX!==offsetX||layer.offsetY!==offsetY){
      const width=Math.ceil(offsetX+(900+192)*scale), height=Math.ceil(offsetY+622*scale);
      if(width*height>4_000_000)return false;
      const canvas=layer?.canvas||createCanvas();
      layer=null;
      canvas.width=width;
      canvas.height=height;
      const background=canvas.getContext('2d');
      if(!background)return false;
      background.setTransform(scale,0,0,scale,offsetX,offsetY);
      createRoomScenery(background,createCanvasPainter(background)).drawBackground(night,boxPresent,season,roomEvent);
      layer={canvas,roomEvent,season,boxPresent,night,scale,offsetX,offsetY};
    }
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    ctx.drawImage(layer.canvas,left,top);
    ctx.restore();
    return true;
  };
}

export function drawToiletMark(ctx,painter,{x,y},scale=1){
  const {ellipse}=painter;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale*1.5,scale*1.5);
  ellipse(0,7,19,4.5,'#78573b38');
  ctx.fillStyle='#a06d40';
  ctx.fill(toiletMarkOutline);
  ctx.fillStyle='#885932';
  ctx.fill(toiletMarkShade);
  ctx.lineJoin='round';
  ctx.lineCap='round';
  ctx.lineWidth=1.3;
  ctx.strokeStyle='#68462e';
  ctx.stroke(toiletMarkOutline);
  ctx.lineWidth=.9;
  ctx.strokeStyle='#805331';
  ctx.stroke(toiletMarkSeams);
  ctx.strokeStyle='#bf8d58';
  ctx.stroke(toiletMarkHighlight);
  ctx.restore();
}

export function drawWaterDish(ctx,painter,night,age=null,frontOnly=false){
  const {ellipse,path,line}=painter;
  const {x,y}=waterDish;
  if(frontOnly){
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x-44,y-3);ctx.quadraticCurveTo(x,y+10,x+44,y-3);
    ctx.lineTo(x+44,y+40);ctx.lineTo(x-44,y+40);ctx.closePath();ctx.clip();
  }
  ellipse(x,y+25,50,12,'#7b81671a');
  path(waterDishOutline,'#d9ddd1','#b1baa7');
  ellipse(x,y-1,42,12,'#e8eadf','#b1baa7');
  ellipse(x,y,33,7,night?'#9badb3':'#b7cfd0');
  line(x-17,y-2,x-3,y-4,'#e8f1e7',2);
  // The profile is already touching the near rim. Keep its reflection
  // below the muzzle so the spray cannot paint over the face.
  if(frontOnly){
    if(age!==null){
      const wave=age%1;
      ellipse(x,y+3,7+22*wave,1+2*wave,'transparent','#f6ffff',1.25);
    }
    ctx.restore();
    return;
  }
  if(age===null)return;
  const wave=age%1;
  ctx.save();
  ctx.globalAlpha=1-wave;
  ellipse(x,y,7+23*wave,1+5*wave,'transparent','#f6ffff',1.5);
  const dropY=y-2-12*Math.sin(wave*Math.PI);
  for(let side=-1;side<=1;side+=2){
    ellipse(x+side*(11+12*wave),dropY,2,3,'#b7dce6','#f6ffff',1);
  }
  ctx.restore();
}

export function drawPetSheet(ctx,painter,night=false){
  const {ellipse,path,line}=painter;
  ellipse(774,582,91,8,'#554a371d');
  path(petSheetBorder,night?'#91aeae':'#afd0d1','#84a5a6',2);
  path(petSheetSurface,night?'#d7e0d5':'#f9fcf5','#d4e1d9',1.5);
  line(684,571,852,571,'#e9f1e7',1.5);
  ctx.fillStyle='#b9cfc75e';
  ctx.fill(petSheetDots);
}

export function createRoomPainter(ctx,painter,createCanvas,drawVisitor){
  const {drawShelter,drawBackground}=createRoomScenery(ctx,painter);
  const drawCachedBackground=createCanvas?createBackgroundLayer(ctx,createCanvas):null;
  const {path,line,drawCloudBed,drawTapasta}=painter;

function drawToiletArea(night,toiletMarks,toiletScale,hiddenToiletMark){
  drawPetSheet(ctx,painter,night);
  for(const spot in toiletMarks){
    if(!Object.hasOwn(toiletMarks,spot))continue;
    for(const slot of toiletMarks[spot]){
      if(spot===hiddenToiletMark?.spot&&slot===hiddenToiletMark.slot)continue;
      drawToiletMark(ctx,painter,toiletSpots[spot][slot],toiletScale);
    }
  }
}

function drawMovingShelter(frame){
  ctx.save();
  ctx.translate(0,frame.dy);
  ctx.globalAlpha=frame.opacity;
  drawShelter();
  ctx.restore();
}
function drawRoom({night,season,roomEvent,weatherTime=0,visitor,furniture,boxPresent=true,waterInFront=false,blanketPresent,bedOffset,crumbsEaten,toiletMarks={},hiddenToiletMark=null,hideBowl=false,foodServed=false,foodType,meal,toiletScale=1}){
  const movingBox=furniture&&!furniture.bed;
  if(movingBox)boxPresent=false;
  if(!drawCachedBackground?.(night,boxPresent,season,roomEvent))drawBackground(night,boxPresent,season,roomEvent);
  // Keep moving details out of the cached layer and behind the window frame.
  if(season){
    ctx.save();
    ctx.translate(105,65);
    ctx.beginPath();
    ctx.rect(0,0,115,105);
    ctx.rect(124,0,123,105);
    ctx.rect(0,113,115,102);
    ctx.rect(124,113,123,102);
    ctx.clip();
    if(visitor)drawVisitor(ctx,night,visitor);
    drawSeasonWeather(ctx,season,night,weatherTime);
    ctx.restore();
  }
  // Cloud-shaped bedding; keep the existing ownership and bed movement.
  if(movingBox&&!furniture.front)drawMovingShelter(furniture);
  if(furniture?.bed){
    ctx.save();
    ctx.globalAlpha=furniture.opacity;
    drawCloudBed(futonCenter.x+bedOffset+furniture.dx,futonCenter.y+furniture.dy,furniture.scale);
    ctx.restore();
  }else if(blanketPresent)drawCloudBed(futonCenter.x+bedOffset,futonCenter.y);
  // water dish and floor crumbs
  if(!waterInFront)drawWaterDish(ctx,painter,night);
  if(!hideBowl){
    if(meal)meal.draw(ctx,feedingBowl.x,feedingBowl.y,feedingBowl.scale,foodServed);
    else drawTapasta(feedingBowl.x,feedingBowl.y,feedingBowl.scale,foodServed,foodType);
  }
  if(!crumbsEaten){
    for(const outline of crumbOutlines)path(outline,'#ac9165');
  }
  // Visible floor scuff.
  line(87, 566, 107, 563, '#a59d7d55', 1);
  drawToiletArea(night,toiletMarks,toiletScale,hiddenToiletMark);
}
  return { drawShelter, drawMovingShelter, drawRoom };
}
