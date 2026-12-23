// Announce a voice once, even when the camera is looking elsewhere. Restore and result views have
// no start event. The journal also records silent lifespan lines, but omits
// the subject's terminal cry, as before.
export function createSpeechEvents(history){
  const listeners=new Set();
  const displayedCues=new WeakSet();
  function onStart(listener){
    listeners.add(listener);
    return ()=>listeners.delete(listener);
  }
  function start(time,kind,text,final,childId=null){
    if(childId!==null)history.add(time,text,kind);
    else if(!final)history.add(time,text);
    const event={time,kind,text,final,childId};
    for(const listener of listeners)listener(event);
  }
  function infant(time,cue,bubble,family){
    // A reply hidden behind another bubble may become visible later.
    if(!cue||displayedCues.has(cue)||bubble.hidden||cue.blocked)return;
    const child=family?.children.find(c=>c.id===cue.id);
    if(!child)return;
    displayedCues.add(cue);
    start(time,child.kind,cue.text,!!cue.final,child.id);
  }
  return {
    onStart,infant,
    subject(time,kind,text){start(time,kind,text,false);},
    death(time,kind,text){start(time,kind,text,true);}
  };
}
