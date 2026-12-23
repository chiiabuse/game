// Only explicitly marked automatic reactions may share a display row.
// Commands and legacy records remain individual; the saved array is never edited.
export function canGroupLogRecords(first,next){
  return first?.repeatable===true&&next?.repeatable===true
    &&!first.text.startsWith('【')&&first.text===next.text&&(first.note||'')===(next.note||'');
}

export function groupLogEntries(logs,limit=Infinity){
  const groups=[];
  for(const record of logs){
    const previous=groups.at(-1);
    if(canGroupLogRecords(previous?.newest,record)){
      previous.oldest=record;
      previous.count++;
    }else{
      if(groups.length>=limit)break;
      groups.push({newest:record,oldest:record,count:1});
    }
  }
  return groups;
}

export function logGroupPresentation(group,stamp){
  const {newest,oldest,count}=group;
  const start=stamp(oldest.time),end=stamp(newest.time);
  const note=typeof newest.note==='string'&&newest.note?'\n'+newest.note:'';
  return {
    time:start===end?end:start+'〜'+end,
    text:(newest.text+note).replace(/毛布|寝床/g,'布団')+(count>1?'（×'+count+'）':'')
  };
}

// Both journal screens share the same markup and formatted row content.
export function updateJournalEntry(group,stamp){
  const {time,text}=logGroupPresentation(group,stamp);
  group.time.textContent=time;
  group.label.textContent=text;
}
export function createJournalEntry(doc,data,stamp,tag='div'){
  const entry=doc.createElement(tag),time=doc.createElement('time'),label=doc.createElement('span');
  entry.className='entry';
  const group={...data,entry,time,label};
  updateJournalEntry(group,stamp);
  entry.append(time,label);
  return group;
}
export function createHighlightEntry(doc,{time,text},stamp){
  const entry=doc.createElement('li');
  entry.textContent=(time===null?'--:--':stamp(time))+' '+text;
  return entry;
}
