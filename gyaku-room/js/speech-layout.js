import { $ } from './ui-elements.js';

// Cache CSS pixels so following a moving character never forces a layout read per frame.
const speechBounds={width:0,height:0,roomWidth:0,roomHeight:0};
export function positionSpeechBubble(anchor,view,dead,windup=false){
  const canvas=$('room');
  const x=(anchor.x*view.scale+view.offsetX)/canvas.width;
  const below=anchor.belowY!==undefined;
  const y=((anchor.belowY??anchor.y)*view.scale+view.offsetY)/canvas.height;
  // An off-screen voice still goes into the journal. Don't pin it to the edge.
  const outside=view.room&&(x<0||x>1||anchor.y*view.scale+view.offsetY>canvas.height||
    (anchor.y+(anchor.height??0)*.6)*view.scale+view.offsetY<0);
  const visibility=outside||windup?'hidden':'';
  const bubble=$('speech');
  if(bubble.style.visibility!==visibility)bubble.style.visibility=visibility;
  // Resize observers refit the bubble independently, even when the anchor stays still.
  if(x===speechBounds.x&&y===speechBounds.y&&dead===speechBounds.dead&&below===speechBounds.below)return;
  if(below!==speechBounds.below){
    if(below)bubble.classList.add('below');
    else bubble.classList.remove('below');
  }
  const style=bubble.style;
  if(x!==speechBounds.x)style.left=x*100+'%';
  if(y!==speechBounds.y||dead!==speechBounds.dead){
    const top=y*100+'%';
    style.top=dead?'calc('+top+' - 10px)':top;
  }
  speechBounds.x=x;
  speechBounds.y=y;
  speechBounds.dead=dead;
  speechBounds.below=below;
  fitSpeechBubble();
}
function speechShift(x,y,width,height,roomWidth,roomHeight,below){
  const inset=6,half=width/2;
  const dx=Math.max(inset+half-x,Math.min(0,roomWidth-inset-half-x));
  const dy=below
    ?Math.max(inset+7-y,Math.min(0,roomHeight-inset-height-y))
    :Math.max(inset+height-y,Math.min(0,roomHeight-inset-7-y));
  return {dx,dy};
}
// Reconstruct the ordinary speech obstacle while the displayed room is zoomed.
export function roomSpeechRect(anchor,view,canvas,rect,{width,height}){
  const x=(anchor.x*view.scale+view.offsetX)*rect.width/canvas.width;
  const below=anchor.belowY!==undefined;
  const y=((anchor.belowY??anchor.y)*view.scale+view.offsetY)*rect.height/canvas.height-(speechBounds.dead?10:0);
  const {dx,dy}=speechShift(x,y,width,height,rect.width,rect.height,below);
  const left=rect.left+x+dx-width/2,top=rect.top+y+dy-(below?0:height);
  return {left,right:left+width,top,bottom:top+height};
}
function fitSpeechBubble(){
  const {width,height,roomWidth,roomHeight}=speechBounds;
  if(!width||!height||!roomWidth||!roomHeight||speechBounds.x===undefined)return;
  const style=$('speech').style;
  const x=speechBounds.x*roomWidth;
  const y=speechBounds.y*roomHeight-(speechBounds.dead?10:0);
  const {dx,dy}=speechShift(x,y,width,height,roomWidth,roomHeight,speechBounds.below);
  if(speechBounds.dx!==dx){
    speechBounds.dx=dx;
    style.setProperty('--bubble-shift',dx+'px');
  }
  if(speechBounds.dy!==dy){
    speechBounds.dy=dy;
    style.marginTop=dy+'px';
  }
}
export function setSpeechRoomSize(width,height){
  speechBounds.roomWidth=width;
  speechBounds.roomHeight=height;
  fitSpeechBubble();
}
export function observeSpeechSize(){
  new ResizeObserver(()=>{
    const {width,height}=$('speech').getBoundingClientRect();
    Object.assign(speechBounds,{width,height});
    fitSpeechBubble();
  }).observe($('speech'));
}
