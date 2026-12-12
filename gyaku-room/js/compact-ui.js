const commandTabs=['harm','care'];
function setupCommandLayout(get,doc,media){
  const panels=commandTabs.map(name=>{
    const grid=get('mobile-'+name+'-commands');
    const commands=[...get(name+'-panel').querySelectorAll('.desktop-commands button')];
    const originals=new Map();
    for(const button of commands){
      const parent=button.parentElement;
      if(!originals.has(parent))originals.set(parent,[]);
      originals.get(parent).push(button);
    }
    return {grid,commands,originals};
  });

  return function setCommandLayout(){
    const focused=doc.activeElement;
    for(const {grid,commands,originals} of panels){
      if(media.matches){
        grid.append(...commands);
        if(grid.id==='mobile-harm-commands')grid.insertBefore(get('ignore'),get('tease'));
      }
      else for(const [parent,buttons] of originals)parent.append(...buttons);
      grid.hidden=!media.matches;
    }
    if(panels.some(({commands})=>commands.includes(focused)))focused.focus({preventScroll:true});
  };
}

function selectCommandTab(doc,active){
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
  const grid=doc.getElementById('mobile-care-commands');
  if(grid.hidden)return;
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
      const next=event.key==='Home'?0:event.key==='End'?1:1-index;
      selectCommandTab(doc,commandTabs[next]);buttons[next].focus();
    };
  });
  get('open-details').onclick=()=>setOpen(true);
  get('close-details').onclick=()=>setOpen(false);
  scrim.onclick=()=>setOpen(false);
  for(const id of ['choose','reset'])get(id).addEventListener('click',()=>setOpen(false));
  doc.addEventListener('keydown',event=>{if(event.key==='Escape'&&!scrim.hidden)setOpen(false);});
  const media=win.matchMedia?.('(max-width:850px)');
  if(media){
    const updateCommandLayout=setupCommandLayout(get,doc,media);
    media.addEventListener('change',event=>{
      if(!event.matches)setOpen(false);
      updateCommandLayout();
    });
    if(media.matches)updateCommandLayout();
  }
  selectCommandTab(doc,'harm');
  return ()=>!media?.matches||!scrim.hidden;
}
