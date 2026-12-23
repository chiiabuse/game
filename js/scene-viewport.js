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

// The unzoomed view remains the coordinate system for physics and game events.
const roomZoomSteps=[
  {factor:1,label:'拡大1'},
  {factor:1.8,label:'拡大2'},
  {factor:2.4,label:'戻す'}
];

export function createRoomCamera(canvas,button,label,glass,redraw){
  let step=0,cx=450,cy=310,drag=null;
  function view(room=sceneViewport(canvas.width,canvas.height)){
    if(!step||!room.scale)return room;
    const scale=room.scale*roomZoomSteps[step].factor;
    const halfW=canvas.width/(2*scale),halfH=canvas.height/(2*scale);
    cx=halfW>=450?450:Math.max(halfW,Math.min(900-halfW,cx));
    cy=Math.max(halfH,Math.min(620-halfH,cy));
    return {scale,offsetX:canvas.width/2-cx*scale,offsetY:canvas.height/2-cy*scale,room};
  }
  function endDrag(event){
    if(!drag||event?.pointerId!=null&&event.pointerId!==drag.id)return;
    const id=drag.id;
    drag=null;
    canvas.classList.remove('dragging');
    if(canvas.hasPointerCapture?.(id))canvas.releasePointerCapture(id);
  }
  function move(x,y){
    cx=x;cy=y;
    view();
    redraw();
  }
  function setStep(index){
    endDrag();
    step=index;
    const text=roomZoomSteps[step].label;
    button.setAttribute('aria-pressed',String(step!==0));
    button.setAttribute('data-reset',String(step===2));
    button.setAttribute('aria-label',text);
    button.title=text;
    label.textContent=text;
    if(step)canvas.classList.add('panning');
    else canvas.classList.remove('panning');
    redraw();
  }
  function reset(){
    if(step)setStep(0);
  }
  function windowCenter(){
    return {x:glass.x+glass.width/2,y:glass.y+glass.height/2+3};
  }
  // Only change the framing once at an event boundary. A later drag wins.
  function focus(point,onlyOutside=false){
    if(!step)return;
    const v=view();
    const x=point.x*v.scale+v.offsetX,y=point.y*v.scale+v.offsetY;
    if(onlyOutside&&x>=0&&y>=0&&x<=canvas.width&&y<=canvas.height)return;
    endDrag();
    move(point.x,point.y);
  }
  function cycle(initialFocus){
    setStep((step+1)%roomZoomSteps.length);
    if(step===1)focus(initialFocus());
  }
  function zoomWindow(){
    setStep(2);
    focus(windowCenter());
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!step||drag||!e.isPrimary||e.button!==0)return;
    if(e.pointerType==='mouse')e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    const units=canvas.height/(view().scale*canvas.getBoundingClientRect().height);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,units};
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    move(drag.cx-(e.clientX-drag.x)*drag.units,drag.cy-(e.clientY-drag.y)*drag.units);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,endDrag);
  window.addEventListener('blur',endDrag);
  return {view,reset,cycle,zoomWindow,windowCenter,focus,get zoomed(){return step!==0;}};
}

// Start with the youngest or held child, then fit siblings where space permits.
export function familyFocus(parent,children,layout,position){
  const living=children.filter(c=>!c.away&&!c.dead&&!c.stillborn);
  const held=living.find(c=>layout?.has(c.id));
  const child=held??living.at(-1);
  if(!child)return parent;
  const pos=position(child);
  let left=pos.x-40,right=pos.x+40,top=pos.y-100,bottom=pos.y+14;
  if(held){
    left=Math.min(left,parent.x-100);right=Math.max(right,parent.x+100);
    top=Math.min(top,parent.y-113);bottom=Math.max(bottom,parent.y+110);
  }
  const factor=roomZoomSteps[1].factor;
  for(const sibling of living.reverse()){
    if(sibling===child)continue;
    const p=position(sibling);
    const l=Math.min(left,p.x-40),r=Math.max(right,p.x+40);
    const t=Math.min(top,p.y-100),b=Math.max(bottom,p.y+8);
    if(r-l<=900/factor){left=l;right=r;}
    if(b-t<=620/factor){top=t;bottom=b;}
  }
  return {x:(left+right)/2,y:(top+bottom)/2};
}
