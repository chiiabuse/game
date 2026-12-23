import { newbornNames } from './family.js';
import { childLocation } from './family-layout.js';
import { childIcon } from './family-scene.js';

function infantStatus(c){
  return c.stillborn?'死産':c.dead?'死亡':c.abandoned?'育児放棄':'生存';
}

// Numbers belong to the frozen room view, never to saved birth order.
export function showBabyChoices(get,family,layout,now,execute,view){
  const room=get('room'),cards=get('baby-options'),markers=get('baby-markers');
  const entries=family.children.map((child,index)=>({
    child,status:infantStatus(child),pos:layout?.get(child.id)??childLocation(child,index,family,now)
  })).filter(e=>!e.child.away).sort((a,b)=>a.pos.x-b.pos.x);
  if(!entries.length)return false;
  const solo=entries.length===1;
  let selected;
  function choose(entry){
    selected=entry;
    for(const e of entries){
      e.card.setAttribute('aria-pressed',String(e===entry));
      e.marker?.setAttribute('data-selected',String(e===entry));
    }
    get('baby-hint').hidden=!!entry;
    get('baby-discard').hidden=!entry;
    const crush=get('baby-crush');
    crush.hidden=!entry;
    crush.disabled=!entry||entry.child.dead||entry.child.stillborn;
  }
  function commit(crush){
    if(!selected||get('baby-dialog').hidden)return;
    const {child,status}=selected;
    if(status!==infantStatus(child)||child.away||crush&&(child.dead||child.stillborn))return;
    execute(child,crush);
  }
  for(const e of entries){
    const {child,pos,status}=e;
    const card=e.card=document.createElement('button');
    card.type='button';
    card.onclick=()=>choose(e);
    if(!solo){
      const number=document.createElement('span');
      const marker=e.marker=document.createElement('span');
      number.textContent=marker.textContent=String(entries.indexOf(e)+1);
      marker.style.left=100*(pos.x*view.scale+view.offsetX)/room.width+'%';
      marker.style.top=100*((pos.y-76)*view.scale+view.offsetY)/room.height+'%';
      card.append(number);
    }
    const img=document.createElement('img');
    img.alt='';img.src=childIcon(child,now);
    if(child.stillborn)img.className='stillborn';
    const tag=document.createElement('small');
    tag.textContent=status;
    tag.className=child.dead||child.stillborn?'lost':child.abandoned?'neglect':'';
    card.append(img,newbornNames[child.kind],tag);
  }
  markers.replaceChildren(...(solo?[]:entries.map(e=>e.marker)));
  cards.replaceChildren(...entries.map(e=>e.card));
  get('baby-discard').onclick=()=>commit(false);
  get('baby-crush').onclick=()=>commit(true);
  choose(solo?entries[0]:null);
  return true;
}
