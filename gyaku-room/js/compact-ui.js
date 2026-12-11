function setupCommandLayout(get,doc,media){
  const panels=['harm','care'].map(name=>{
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

export function setupCompactUI(doc,win,onDetailsClose){
  const get=id=>doc.getElementById(id);
  const play=get('play-panel'),drawer=get('secondary-panel'),scrim=get('details-scrim');
  const buttons=[get('tab-harm'),get('tab-care')];
  let returnFocus=null;
  function selectTab(index){
    play.setAttribute('data-command-tab',index===0?'harm':'care');
    buttons.forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
  }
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
    button.onclick=()=>selectTab(index);
    button.onkeydown=event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();
      const next=event.key==='Home'?0:event.key==='End'?1:1-index;
      selectTab(next);buttons[next].focus();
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
  selectTab(0);
  return ()=>!media?.matches||!scrim.hidden;
}
