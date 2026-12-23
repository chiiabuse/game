import { visibleSceneBounds } from './scene-viewport.js';

export function initialCharacterPosition(width){
  // Stand beside the box's left edge, with feet level with its front lower corner.
  return {x:557-12-width/2,y:495};
}

export function characterMovementBounds({width,height,kind,view,canvasWidth}){
  const {left,right}=visibleSceneBounds(view,canvasWidth);
  const margin=Math.min(width*.55+10,(right-left)/2);
  return {left:left+margin,right:right-margin,top:Math.min(height+10,600),bottom:620-(kind==='buna'?height*.10:0)-10};
}
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
function axisDisplacement(origin,requested,min,max){
  const forward=clamp(origin+requested,min,max)-origin;
  if(Math.abs(forward-requested)<1e-8)return forward;
  const reverse=clamp(origin-requested,min,max)-origin;
  return Math.abs(reverse)>Math.abs(forward)?reverse:forward;
}
export function createCommandDisplacement(context,dx,dy=0){
  const bounds=characterMovementBounds(context);
  return {x:axisDisplacement(context.x,dx,bounds.left,bounds.right),
    y:axisDisplacement(context.y,dy,bounds.top,bounds.bottom),bounds};
}
export function boundedCommandFrame(x,y,displacement){
  if(!displacement)return {x,y};
  const {left,right,top,bottom}=displacement.bounds;
  return {x:clamp(x,left,right),y:clamp(y,top,bottom)};
}
