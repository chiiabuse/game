// Fit the complete room height: never crop the floor or futon at short viewports.
export function sceneViewport(width, height) {
  const scale = height / 620;
  return { scale, offsetX: (width - 900 * scale) / 2, offsetY: 0 };
}

export function visibleSceneBounds(view,canvasWidth){
  if(!view.scale)return {left:0,right:900};
  return {
    left:Math.max(0,-view.offsetX/view.scale),
    right:Math.min(900,(canvasWidth-view.offsetX)/view.scale)
  };
}
