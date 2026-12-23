import { newbornNames } from './family.js';

// The main journal stores actions. This independent list only receives displayed lines.
const speechHistoryLimit=30;

// Keep the kind at first display, independent of later changes to the family.
function speechEntry(time,text,childKind){
  return typeof childKind==='string'&&Object.hasOwn(newbornNames,childKind)
    ?{time,text,childKind}:{time,text};
}

export function createSpeechHistory(doc,stamp){
  const get=id=>doc.getElementById(id);
  const list=get('speech-history'), log=get('log');
  const actionButton=get('journal-actions'), speechButton=get('journal-speech');
  let entries=[];

  function row(entry){
    const item=doc.createElement('li'),time=doc.createElement('time'),line=doc.createElement('span');
    time.textContent=stamp(entry.time);
    if(entry.childKind){
      const label=doc.createElement('small');
      label.textContent='【'+newbornNames[entry.childKind]+'】';
      line.append(label);
    }
    line.append(entry.text);
    item.append(time,line);
    return item;
  }
  function select(speech){
    actionButton.setAttribute('aria-pressed',String(!speech));
    speechButton.setAttribute('aria-pressed',String(speech));
    log.hidden=speech;
    get('speech-panel').hidden=!speech;
    if(speech){
      list.replaceChildren(...entries.map(row));
      list.scrollTop=0;
      get('speech-empty').hidden=entries.length>0;
    }
  }
  actionButton.onclick=()=>select(false);
  speechButton.onclick=()=>select(true);

  function reset(saved){
    entries=Array.isArray(saved)?saved.filter(e=>Number.isFinite(e?.time)&&e.time>=0&&
      typeof e.text==='string'&&e.text.trim()).slice(0,speechHistoryLimit)
      .map(e=>speechEntry(e.time,e.text,e.childKind)):[];
    list.replaceChildren();
    select(false);
  }
  function add(time,text,childKind){
    if(!text.trim())return;
    const entry=speechEntry(time,text,childKind);
    entries.unshift(entry);
    if(entries.length>speechHistoryLimit)entries.pop();
    if(!log.hidden)return;
    get('speech-empty').hidden=true;
    const atTop=!list.scrollTop;
    list.prepend(row(entry));
    if(list.childElementCount>speechHistoryLimit)list.lastElementChild.remove();
    if(atTop)list.scrollTop=0;
  }
  return {add,reset,save:()=>entries};
}
