import { newbornNames } from './family.js';
import { childLocation } from './family-layout.js';
import { formulaCandidate, canDrinkFormula, isNursing, careWait, hungerLevel } from './parenting.js';
import { childIcon } from './family-scene.js';

const milkTags=[
  {status:'満腹',description:'満腹の',tagClass:''},
  {status:'空腹',description:'空腹の',tagClass:'neglect'},
  {status:'衰弱',description:'衰弱していた',tagClass:'cry'}
];
function milkTag(child,now){
  return milkTags[hungerLevel(careWait(child,now))];
}
export function formulaActivity(child,now){
  return milkTag(child,now).description+newbornNames[child.kind]+'に粉ミルクを飲ませた。';
}
function milkStatus(family,child,now){
  if(isNursing(family.care,child))return {status:'授乳中',tagClass:'lost',disabled:true};
  return milkTag(child,now);
}
function infantStatus(c){
  return c.stillborn?'死産':c.dead?'死亡':c.abandoned?'育児放棄':'生存';
}

function statusTag(text,style){
  const tag=document.createElement('small');
  tag.textContent=text;
  tag.className=style;
  return tag;
}
function choiceStatus({child,status,tagClass},milk){
  const tag=statusTag(status,tagClass);
  if(!milk)return tag;
  const tags=document.createElement('div');
  tags.className='milk-tags';
  tags.append(tag);
  if(child.guardDamage>=2)tags.append(statusTag('重傷','severe'));
  else if(child.guardDamage>0)tags.append(statusTag('ケガ','hurt'));
  return tags;
}

// Numbers belong to the frozen room view, never to saved birth order.
export function showBabyChoices(get,family,layout,now,execute,view,milk=false){
  const room=get('room'),cards=get('baby-options'),markers=get('baby-markers');
  const dialog=get('baby-dialog');
  const entries=[];
  family.children.forEach((child,index)=>{
    if(milk?!formulaCandidate(child):child.away)return;
    const tag=milk?milkStatus(family,child,now):{
      status:infantStatus(child),tagClass:child.dead||child.stillborn?'lost':child.abandoned?'neglect':''
    };
    entries.push({child,...tag,pos:layout?.get(child.id)??childLocation(child,index,family,now)});
  });
  entries.sort((a,b)=>a.pos.x-b.pos.x);
  if(!entries.length)return false;
  const solo=entries.length===1;
  dialog.setAttribute('data-milk',String(milk));
  get('baby-title').textContent=milk?'粉ミルクを与えるベビを選ぶ':'処分するゴミを選ぶ';
  let selected;
  function choose(entry){
    if(entry?.disabled)return;
    selected=entry;
    for(const e of entries){
      e.card.setAttribute('aria-pressed',String(e===entry));
      e.marker?.setAttribute('data-selected',String(e===entry));
    }
    get('baby-hint').hidden=!!entry;
    get('baby-feed').hidden=!milk||!entry;
    get('baby-discard').hidden=milk||!entry;
    const crush=get('baby-crush');
    crush.hidden=milk||!entry;
    crush.disabled=!entry||entry.child.dead||entry.child.stillborn;
  }
  function commit(crush){
    if(!selected||dialog.hidden||cards.children[0]!==entries[0].card)return;
    const {child,status}=selected;
    if(milk){
      if(!canDrinkFormula(family,child))return;
    }else if(status!==infantStatus(child)||child.away||crush&&(child.dead||child.stillborn))return;
    execute(child,crush);
  }
  for(const [index,e] of entries.entries()){
    const {child,pos}=e;
    const card=e.card=document.createElement('button');
    card.type='button';
    card.disabled=!!e.disabled;
    card.onclick=()=>choose(e);
    if(!solo){
      const number=document.createElement('span');
      const marker=e.marker=document.createElement('span');
      number.textContent=marker.textContent=String(index+1);
      marker.style.left=100*(pos.x*view.scale+view.offsetX)/room.width+'%';
      marker.style.top=100*((pos.y-76)*view.scale+view.offsetY)/room.height+'%';
      card.append(number);
    }
    const img=document.createElement('img');
    img.alt='';img.src=childIcon(child,now);
    if(child.stillborn)img.className='stillborn';
    card.append(img,newbornNames[child.kind],choiceStatus(e,milk));
  }
  markers.replaceChildren(...(solo?[]:entries.map(e=>e.marker)));
  cards.replaceChildren(...entries.map(e=>e.card));
  get('baby-feed').onclick=milk?()=>commit(false):null;
  get('baby-discard').onclick=milk?null:()=>commit(false);
  get('baby-crush').onclick=milk?null:()=>commit(true);
  const enabled=entries.filter(e=>!e.disabled);
  choose(enabled.length===1?enabled[0]:null);
  return true;
}
