import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter } from './character-painter.js';
import { createRoomPainter, drawToiletMark } from './room-painter.js';
import { createTitleMotion } from './title-motion.js';
// Retain the existing model entry point for callers of title-art.js.
export { createTitleMotion } from './title-motion.js';

const titleArtWidth=900,titleArtHeight=620,titleFrameInterval=1/30;

export function drawTitleArt(canvas,readScene){
  canvas.width=titleArtWidth;canvas.height=titleArtHeight;
  const ctx=canvas.getContext('2d'),painter=createCanvasPainter(ctx),motion=createTitleMotion();
  // Share the game's static background cache. Weather moves independently of the care clock.
  const {drawRoom}=createRoomPainter(ctx,painter,()=>document.createElement('canvas'));
  const drawCharacter=createCharacterPainter(ctx,painter,draw);
  let current,sinceDraw=0,weatherTime=0;
  function draw(){
    // A sprite can finish decoding between scheduled paints.
    current??=motion.frame();
    ctx.clearRect(0,0,titleArtWidth,titleArtHeight);
    drawRoom({...readScene(),weatherTime,blanketPresent:true,bedOffset:0,crumbsEaten:false});
    for(const mark of current.marks)drawToiletMark(ctx,painter,mark,1);
    drawCharacter({kind:'evil',baby:false,spriteScale:1,...current});
  }
  draw();
  return {advance(seconds){
    sinceDraw+=seconds;
    weatherTime+=seconds;
    // Keep simulation steps intact, but copy poses and marks only for a draw.
    const due=sinceDraw>=titleFrameInterval;
    current=motion.advance(seconds,due);
    if(!due)return;
    sinceDraw%=titleFrameInterval;
    draw();
  }};
}
