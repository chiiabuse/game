const commandTabs=['harm','indirect','care'];
export function selectCommandTab(doc,active){
  doc.getElementById('play-panel').setAttribute('data-command-tab',active);
  for(const name of commandTabs){
    const button=doc.getElementById('tab-'+name);
    button.setAttribute('aria-selected',String(name===active));
    button.tabIndex=name===active?0:-1;
  }
}

export function showOutdoorCommands(doc){
  const moveFocus=doc.activeElement===doc.getElementById('leaveOutside');
  selectCommandTab(doc,'care');
  if(moveFocus)doc.getElementById('tab-care').focus({preventScroll:true});
  // Reveal the return command inside a short grid without scrolling the room.
  const grid=doc.getElementById('care-commands');
  if(grid.scrollHeight<=grid.clientHeight)return;
  const button=doc.getElementById('bringInside').getBoundingClientRect();
  const panel=grid.getBoundingClientRect();
  if(button.bottom>panel.bottom)grid.scrollTop+=button.bottom-panel.bottom;
  else if(button.top<panel.top)grid.scrollTop-=panel.top-button.top;
}

export function setupCompactUI(doc,win,onDetailsClose){
  const get=id=>doc.getElementById(id);
  const play=get('play-panel'),drawer=get('secondary-panel'),scrim=get('details-scrim');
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
