// One Web Audio clock and one decoded copy per file, shared by the room and previews.
export const soundKinds=['voice','effects','bgm'];
const soundGains={voice:[0,.25,.5,1],effects:[0,.25,.5,1],bgm:[0,.25,.45,1]};
const loopStartSeconds=3.75,loopEndSeconds=63.75;
// Some MP3 decoders leave the LAME delay (576) and synthesis delay (529)
// in the PCM. The Info tag normally trims both, plus the tail padding.
const mp3LeadSeconds=(576+529)/48000;

export function createSoundMixer(){
  let context,position=0;
  const outputs={},levels={voice:3,effects:3,bgm:3},live={};
  const pending=new Map(),buffers=new Map();
  function resume(){
    if(context&&context.state!=='running')context.resume().catch(()=>{});
  }
  function open(){
    if(!context){
      context=new (window.AudioContext||window.webkitAudioContext)();
      for(const kind of soundKinds){
        const output=context.createGain();
        output.gain.value=soundGains[kind][levels[kind]];
        output.connect(context.destination);
        outputs[kind]=output;
      }
      context.onstatechange=()=>mixer.onchange();
    }
    resume();
    return context;
  }
  async function load(id){
    if(buffers.has(id))return buffers.get(id);
    if(!pending.has(id)){
      const path=id==='bgm'?'bgm.mp3':(id.startsWith('fx')?'effects/':'audio/')+id+'.wav';
      const job=fetch('./assets/'+path).then(response=>{
        if(!response.ok)throw Error(path);
        return response.arrayBuffer();
      }).then(raw=>context.decodeAudioData(raw)).then(buffer=>{
        buffers.set(id,buffer);
        return buffer;
      }).finally(()=>pending.delete(id));
      pending.set(id,job);
    }
    return pending.get(id);
  }
  function setLevel(kind,value){
    levels[kind]=value;
    if(!value)stop(kind);
    if(!context)return;
    const gain=outputs[kind].gain,volume=soundGains[kind][value];
    if(live[kind]?.node&&volume){
      const now=context.currentTime,previous=gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(previous,now);
      gain.linearRampToValueAtTime(volume,now+.015);
    }else{
      gain.cancelScheduledValues(0);
      gain.value=volume;
    }
  }
  function stop(kind){
    const item=live[kind];
    if(!item)return;
    // Invalidate pending loads too. A late decode must never undo mute or close.
    delete live[kind];
    if(item.node){
      const now=context.currentTime;
      if(kind==='bgm'&&!item.trial){
        const {loopStart,loopEnd}=item.node;
        const elapsed=item.offset+Math.max(0,now-item.start);
        position=elapsed<loopEnd?elapsed:loopStart+(elapsed-loopEnd)%(loopEnd-loopStart);
      }
      item.gain.gain.setTargetAtTime(0,now,.004);
      item.node.stop(context.state==='running'?now+.021:now);
    }
    mixer.onchange();
  }
  async function start(kind,id,volume,trial){
    const item=live[kind]={trial};
    try{
      open();
      mixer.onchange();
      const buffer=await load(id);
      if(live[kind]!==item)return;
      const node=context.createBufferSource(),gain=context.createGain();
      node.buffer=buffer;
      const resumeAt=item.trial?0:position,now=context.currentTime;
      let offset=resumeAt;
      if(kind==='bgm'){
        const lead=buffer.duration>loopEndSeconds+mp3LeadSeconds/2?mp3LeadSeconds:0;
        offset=resumeAt||lead;
        node.loop=true;
        node.loopStart=lead+loopStartSeconds;
        node.loopEnd=lead+loopEndSeconds;
      }
      gain.gain.value=volume;
      if(resumeAt){
        gain.gain.setValueAtTime(0,now);
        gain.gain.linearRampToValueAtTime(volume,now+.012);
      }
      node.connect(gain);
      gain.connect(outputs[kind]);
      node.onended=()=>{
        node.disconnect();
        gain.disconnect();
        if(live[kind]===item){
          delete live[kind];
          mixer.onchange();
        }
      };
      Object.assign(item,{node,gain,offset,start:now});
      node.start(now,offset);
      mixer.onchange();
    }catch{
      if(live[kind]!==item)return;
      delete live[kind];
      mixer.onchange();
      mixer.onerror();
    }
  }
  function toggleTrial(kind,id,volume){
    if(!levels[kind]||live[kind]?.trial===false)return;
    if(live[kind])stop(kind);
    else start(kind,id,volume,true);
  }
  function stopTrials(){
    for(const kind of soundKinds)if(live[kind]?.trial)stop(kind);
  }
  function syncMusic(enabled){
    if(!enabled||!levels.bgm){
      if(live.bgm&&!live.bgm.trial)stop('bgm');
    }else if(!live.bgm){
      start('bgm','bgm',1,false);
    }else if(live.bgm.trial){
      // Turning on during a preview adopts the already-playing loop.
      live.bgm.trial=false;
      mixer.onchange();
    }
  }
  function playback(kind){
    const item=live[kind];
    if(!item)return null;
    const waiting=!item.node?'読込中':context.state!=='running'?'再生待ち':'';
    return {trial:item.trial,waiting};
  }
  const mixer={open,resume,load,buffer:id=>buffers.get(id),output:kind=>outputs[kind],
    setLevel,hasVolume:kind=>levels[kind]>0,playback,toggleTrial,stopTrials,syncMusic,onchange(){},onerror(){}};
  return mixer;
}
