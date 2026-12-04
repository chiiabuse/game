import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter } from './character-painter.js';
import { createRoomPainter, drawToiletMark } from './room-painter.js';
import { createTitleMotion } from './title-motion.js';
// Retain the existing model entry point for callers of title-art.js.
export { createTitleMotion } from './title-motion.js';

const titleArtWidth=900,titleArtHeight=620,titleFrameInterval=1/30;

export function drawTitleArt(canvas){
  canvas.width=titleArtWidth;canvas.height=titleArtHeight;
  const background=document.createElement('canvas');background.width=titleArtWidth;background.height=titleArtHeight;
  const backgroundContext=background.getContext('2d');
  const {drawRoom}=createRoomPainter(backgroundContext,createCanvasPainter(backgroundContext));
  drawRoom({night:false,blanketPresent:true,bedOffset:0,crumbsEaten:false,toiletMarks:{sheet:[],floor:[]},toiletScale:1});
  const ctx=canvas.getContext('2d'),painter=createCanvasPainter(ctx),motion=createTitleMotion();
  const drawCharacter=createCharacterPainter(ctx,painter,draw);
  let current=motion.frame(),sinceDraw=0;
  function draw(){
    ctx.clearRect(0,0,titleArtWidth,titleArtHeight);ctx.drawImage(background,0,0);
    for(const mark of current.marks)drawToiletMark(ctx,painter,mark,1);
    drawCharacter({kind:'evil',baby:false,spriteScale:1,...current});
  }
  draw();
  return {advance(seconds){
    current=motion.advance(seconds);sinceDraw+=seconds;
    if(sinceDraw>=titleFrameInterval){sinceDraw%=titleFrameInterval;draw();}
  }};
}
