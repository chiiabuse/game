const commandTabs=['harm','indirect','care'];
export function selectCommandTab(doc,active){
  if(!commandTabs.includes(active))active='harm';
  doc.getElementById('play-panel').setAttribute('data-command-tab',active);
  for(const name of commandTabs){
    const button=doc.getElementById('tab-'+name);
    button.setAttribute('aria-selected',String(name===active));
    button.tabIndex=name===active?0:-1;
  }
}

export function resetCommandScroll(doc){
  for(const grid of doc.querySelectorAll?.('.command-grid')??[])grid.scrollTop=0;
}

function watchCommandOverflow(doc,win){
  for(const grid of doc.querySelectorAll?.('.command-grid')??[]){
    const update=()=>grid.parentElement.classList.toggle('has-more-below',
      grid.scrollHeight-grid.clientHeight-grid.scrollTop>1);
    grid.addEventListener('scroll',update,{passive:true});
    // Individual buttons may appear or wrap without resizing the grid.
    const observer=new win.ResizeObserver(update);
    observer.observe(grid);
    for(const button of grid.children)observer.observe(button);
  }
}

export function showOutdoorCommands(doc){
  const moveFocus=doc.activeElement===doc.getElementById('leaveOutside');
  selectCommandTab(doc,'care');
  if(moveFocus)doc.getElementById('tab-care').focus({preventScroll:true});
  // Reveal the return command inside a short grid without scrolling the room.
  const grid=doc.getElementById('care-commands');
  if(grid.getAttribute('data-outdoor-care')==='true'){
    grid.scrollTop=0;
    return;
  }
  if(grid.scrollHeight<=grid.clientHeight)return;
  const button=doc.getElementById('bringInside').getBoundingClientRect();
  const panel=grid.getBoundingClientRect();
  if(button.bottom>panel.bottom)grid.scrollTop+=button.bottom-panel.bottom;
  else if(button.top<panel.top)grid.scrollTop-=panel.top-button.top;
}

// Suppress Safari's own tap gesture only on the controls and in the command area. A short
// single-finger tap must still go through the button's regular click handler.
function guardCommandTaps(doc,play){
  const capture={capture:true,passive:true};
  let tap;
  function clear(){tap=null;}
  function inCommands(target){
    return target===play||play.contains(target)&&target.closest('.controls,.command-tabs,.command-panels');
  }
  function near(touch){
    return touch&&touch.identifier===tap.id&&Math.hypot(touch.clientX-tap.x,touch.clientY-tap.y)<=12;
  }
  // A second finger may land outside the panel during a pinch.
  doc.addEventListener('touchstart',event=>{
    clear();
    if(event.touches.length!==1||!inCommands(event.target))return;
    const touch=event.touches[0],button=event.target.closest('button');
    tap={x:touch.clientX,y:touch.clientY,id:touch.identifier,
      button:button?.disabled?null:button,time:event.timeStamp};
  },capture);
  play.addEventListener('touchmove',event=>{
    if(tap&&(event.touches.length!==1||!near(event.touches[0])))clear();
  },capture);
  play.addEventListener('touchcancel',clear,capture);
  play.addEventListener('touchend',event=>{
    if(!tap)return;
    const touch=event.changedTouches[0],{button,time}=tap;
    const single=!event.touches.length&&near(touch)&&event.timeStamp-time<=550;
    clear();
    if(!single||!event.cancelable||event.defaultPrevented)return;
    event.preventDefault();
    if(!event.defaultPrevented||!button||button.disabled)return;
    if(doc.elementFromPoint(touch.clientX,touch.clientY)?.closest('button')===button)button.click();
  },{capture:true,passive:false});
  play.addEventListener('dblclick',event=>{
    if(inCommands(event.target))event.preventDefault();
  },true);
}

export function setupCompactUI(doc,win,onDetailsClose){
  const get=id=>doc.getElementById(id);
  const play=get('play-panel'),drawer=get('secondary-panel'),scrim=get('details-scrim');
  watchCommandOverflow(doc,win);
  guardCommandTaps(doc,play);
  const buttons=commandTabs.map(name=>get('tab-'+name));
  let returnFocus=null;
  function setOpen(open){
    const wasOpen=!scrim.hidden;
    if(open)returnFocus=doc.activeElement;
    drawer.classList[open?'add':'remove']('is-open');
    scrim.hidden=!open;
    play.inert=open;
    get('open-details').setAttribute('aria-expanded',String(open));
    if(open){drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');drawer.setAttribute('aria-labelledby','details-title');get('close-details').focus();}
    else{drawer.removeAttribute?.('role');drawer.removeAttribute?.('aria-modal');if(returnFocus){returnFocus.focus();returnFocus=null;}}
    if(wasOpen&&!open)onDetailsClose();
  }
  buttons.forEach((button,index)=>{
    button.onclick=()=>selectCommandTab(doc,commandTabs[index]);
    button.onkeydown=event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const last=buttons.length-1;
      const target=event.key==='Home'?0:event.key==='End'?last:
        (index+(event.key==='ArrowLeft'?last:1))%buttons.length;
      selectCommandTab(doc,commandTabs[target]);
      buttons[target].focus();
    };
  });
  get('open-details').onclick=()=>setOpen(true);
  get('close-details').onclick=()=>setOpen(false);
  scrim.onclick=()=>setOpen(false);
  for(const id of ['choose','reset'])get(id).addEventListener('click',()=>setOpen(false));
  doc.addEventListener('keydown',event=>{if(event.key==='Escape'&&!scrim.hidden)setOpen(false);});
  const media=win.matchMedia?.('(max-width:850px)');
  media?.addEventListener('change',event=>{
    if(!event.matches)setOpen(false);
  });
  selectCommandTab(doc,'harm');
  return ()=>!media?.matches||!scrim.hidden;
}
