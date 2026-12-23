import { journalLogLimit } from './profile-state.js';
import { listRunHighlights } from './run-highlights.js';
import { canGroupLogRecords, groupLogEntries, createJournalEntry, updateJournalEntry, createHighlightEntry } from './journal-log.js';

export function createJournalView(doc,stamp){
  const get=id=>doc.getElementById(id);
  let renderedGroups=[];
  let sourceLogs=null;
  let sourceLength=0,firstRecord=null;

  function renderLogText(record){
    // Only live rows need updates; saved records must not retain discarded DOM nodes.
    const group=renderedGroups.find(group=>group.newest===record);
    if(group)updateJournalEntry(group,stamp);
  }
  function renderLog(logs){
    if(logs===sourceLogs&&logs.length===sourceLength&&logs[0]===firstRecord)return;
    const log=get('log');
    const prepended=typeof log.prepend==='function'&&logs.length>0&&logs[1]===firstRecord
      &&logs.length===sourceLength+1;
    if(prepended){
      const record=logs[0],head=renderedGroups[0];
      if(canGroupLogRecords(head?.newest,record)){
        head.newest=record;
        head.count++;
        updateJournalEntry(head,stamp);
      }else{
        const group=createJournalEntry(doc,{newest:record,oldest:record,count:1},stamp);
        renderedGroups.unshift(group);
        log.prepend(group.entry);
        if(renderedGroups.length>journalLogLimit){renderedGroups.pop();log.lastElementChild?.remove();}
      }
    }else{
      renderedGroups=groupLogEntries(logs,journalLogLimit).map(data=>createJournalEntry(doc,data,stamp));
      log.replaceChildren(...renderedGroups.map(group=>group.entry));
    }
    sourceLogs=logs;
    sourceLength=logs.length;
    firstRecord=logs[0];
  }

  function renderHighlights(highlights,pregnancy,clockOffset,originalKind){
    const timeline=get('journal-highlights');
    const moments=listRunHighlights(highlights,Infinity,{pregnancy,clockOffset,originalKind});
    timeline.hidden=moments.length===0;
    get('journal-highlights-empty').hidden=!timeline.hidden;
    timeline.replaceChildren(...moments.map(moment=>createHighlightEntry(doc,moment,stamp)));
  }

  return {renderLog,renderLogText,renderHighlights};
}
