import { careIds } from './action-data.js';
import { genericClipId } from './voice-catalog.js';
import { genericVoiceVolume, voicePriority } from './voice-rules.js';
import { createSoundMixer } from './sound-mixer.js';
import { bindSoundConfig } from './sound-config.js';
import { genericRepeatSeconds } from './buna-voice.js';
import { renderVoicePhrase } from './voice-phrase.js';
import { selectVoice, voiceIds } from './voice-clips.js';
import { createGameEffects, effectIds, waitsForContact } from './sound-effects.js';

const speakerIcon='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 4 5.6 8.5H2.5v7h3.1L11 20Z"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/><path class="on" d="M15 8a5.8 5.8 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';

// Set to true to restore the 2 s gap and the 10 s (Buna reactions: 3 s) repeat limit.
// Infant cooldowns (5 s shared, 10 s per clip) can be restored independently.
// Neither switch removes the one-at-a-time check.
const voiceSettings={enforceGenericIntervals:false,enforceInfantIntervals:false};
const voiceFadeSeconds=.012;
// Other nonempty subject sources identify command replies, even when deferred.
const autonomousVoiceSources=new Set(['crumb','threat','eventMoment','lifespan']);

// A command marks the outgoing voice, but its reply may wait for contact.
// Automatic actions instead keep one owner through successive bubbles.
function canInterruptVoice(active,{priority,command,child,actionOwner},event){
  if(!child&&!active.child&&active.priority!==voicePriority.final){
    if(active.interrupted&&(event||actionOwner))return true;
    if(actionOwner&&actionOwner!==active.actionOwner)return true;
  }
  if(priority<=voicePriority.generic&&active.priority<=voicePriority.generic&&command!==active.command){
    return command;
  }
  return priority>active.priority;
}

// Both optional limits count starts, never a rejected or unloaded call.
// An infant's dedicated cry resets the shared gap but not the per-line wait.
function voiceIntervals(gap){
  let lastStart=-Infinity;
  const byId=new Map();
  return {
    check(now,id,repeat){
      if(now-lastStart<gap)return 'interval';
      if(now-(byId.get(id)??-Infinity)<repeat)return 'sameClip';
    },
    record(start,id){
      lastStart=start;
      if(id!=null)byId.set(id,start);
    },
    reset(){
      lastStart=-Infinity;
      byId.clear();
    }
  };
}

const isSob=id=>id==='183a'||id==='183b';
// The isolated nasal intake is the same take and level as the end of 183.
function nasalClipId(kind){
  return kind==='red'||kind==='white'?'239b':'239a';
}
function withSniff(clip,event,glow,buffer){
  if(event.quiet||event.despair||event.activity!==glow.step?.type)return clip;
  const cry=event.activity==='sniff'&&event.kind==='buna'&&event.face==='cry'&&!careIds.includes(glow.action);
  const relief=event.activity==='relax'&&event.face==='relieved'&&event.text.startsWith('……ホッ……');
  if(!cry&&!relief)return clip;
  const nose={id:nasalClipId(event.kind),from:0};
  if(!buffer(nose.id))return clip;
  if(relief){
    const sigh=genericClipId(184,event.kind);
    if(clip&&clip.id!==sigh)return clip;
    if(!clip&&sigh&&buffer(sigh))clip={id:sigh,priority:voicePriority.soft,volume:genericVoiceVolume};
  }
  if(!clip)return;
  const words=clip.parts??[{id:clip.id,from:0}];
  return {...clip,parts:cry?[...words,180,nose]:[nose,90,...words],sniff:true,stopOnCommand:true};
}

// Use the audio clock, independent of playback speed and the simulation clock.
// Only the visible arrival greeting may wait for its audio. Other lines never queue.
export function createVoicePlayer(withEffects=false,mixer=createSoundMixer()){
  const phrases=new Map();
  const remaining=new Map();
  if(withEffects)remaining.set('effects',effectIds);
  remaining.set('voice',voiceIds);
  const playing=new Set();
  let context,active,infantVoice,greeting;
  // Keys are transient afterglows or outdoor visits, never persisted game data.
  const sniffed=new WeakSet();
  let lastSob=false;
  const queue=[];
  const loading=new Set();
  const infantIntervals=voiceIntervals(5),genericIntervals=voiceIntervals(2);
  function reset(){
    stop();
    lastSob=false;
    infantIntervals.reset();
    genericIntervals.reset();
  }
  // Defer the initial fetches one microtask so the synchronous greeting can
  // put its actual recordings ahead of the normal effects/voices preload.
  async function loadClip(id){
    loading.add(id);
    try{await mixer.load(id);}
    catch{
      if(greeting?.ids.has(id))cancelGreeting();
    }finally{
      loading.delete(id);
      preload();
    }
    if(greeting?.ids.has(id))tryGreeting();
  }
  function preload(){
    while(loading.size<4&&queue.length)loadClip(queue.shift());
  }
  function unlock(){
    try{
      const opened=mixer.open();
      if(!context)opened.addEventListener?.('statechange',tryGreeting);
      context=opened;
      // A muted category can be enabled later, after returning to the title.
      for(const [kind,clips] of remaining){
        if(!mixer.hasVolume(kind))continue;
        queue.push(...clips);
        remaining.delete(kind);
      }
      if(queue.length)Promise.resolve().then(preload);
    }catch{/* Audio is optional even when the preference is enabled. */}
  }
  function greet(event,visible){
    const clip=selectVoice(event);
    if(!clip||!context)return;
    const ids=new Set(clip.parts?clip.parts.filter(part=>part.id).map(part=>part.id):[clip.id]);
    greeting={event,clip,ids,visible};
    for(const id of ids){
      if(mixer.buffer(id)||loading.has(id))continue;
      const index=queue.indexOf(id);
      if(index>=0)queue.splice(index,1);
      queue.unshift(id);
    }
    if(queue.length)preload();
    tryGreeting();
  }
  function tryGreeting(){
    if(!greeting||context.state!=='running')return;
    for(const id of greeting.ids)if(!mixer.buffer(id))return;
    const {event,clip,visible}=greeting;
    cancelGreeting();
    if(visible())playClip(clip,event);
  }
  function stop(){
    cancelGreeting();
    for(const node of playing)node.stop();
    playing.clear();
    infantVoice=null;
    active=null;
  }
  function stopVoice(fade){
    if(!active)return;
    const {node,gain,start}=active;
    active=null;
    const now=context.currentTime;
    if(fade&&now>start){
      gain.gain.setValueAtTime(gain.gain.value,now);
      gain.gain.linearRampToValueAtTime(0,now+fade);
      node.stop(now+fade);
    }else node.stop();
  }
  function play(event,speed=1,glow,actionOwner){
    let clip=selectVoice(event,speed,mixer.buffer);
    if(glow&&speed===1&&!lastSob&&!sniffed.has(glow)&&!event.final&&!event.source){
      clip=withSniff(clip,event,glow,mixer.buffer);
    }
    return playClip(clip,event,glow,actionOwner);
  }
  function sniff(owner,kind,canPlay){
    if(sniffed.has(owner))return;
    // Consume the cue on entry, even if muted, fast or busy. Never retry on a later frame.
    sniffed.add(owner);
    if(!lastSob&&canPlay())playClip({id:nasalClipId(kind),priority:voicePriority.soft,
      volume:genericVoiceVolume,stopOnCommand:true});
  }
  function clipBuffer({id,parts,sniff}){
    // Cue-specific arrays only live for this reply. Cache the reusable phrases below.
    if(!parts)return mixer.buffer(id);
    const cached=!sniff&&phrases.get(parts);
    if(cached)return cached;
    const buffer=renderVoicePhrase(context,mixer.buffer,parts);
    if(buffer&&!sniff)phrases.set(parts,buffer);
    return buffer;
  }
  function playClip(clip,event,owner,actionOwner){
    if(!clip||context?.state!=='running')return;
    const {id,priority,volume=1,rate=1,offset=0,duration}=clip;
    const mainVoice=priority!==undefined;
    // Independent infant calls share voice volume without occupying the main slot.
    const output=mainVoice||clip.infant?'voice':'effects';
    // Contextual readings share the optional timer but yield to every original voice.
    const timedGeneric=voiceSettings.enforceGenericIntervals&&priority<=voicePriority.generic;
    const now=context.currentTime;
    const overlapping=mainVoice&&active&&active.end>now;
    const child=event?.childId!=null;
    const command=!!event?.source&&!child&&!autonomousVoiceSources.has(event.source);
    const incoming=mainVoice&&{priority,command,child,actionOwner};
    if(overlapping&&!canInterruptVoice(active,incoming,event))return 'busy';
    // Ordinary calls share a slot across siblings. Birth, guard and final
    // cries use the main channel but also block this slot until they end.
    if(clip.infant&&(infantVoice?.end>now||(active?.child&&active.end>now)))return 'busy';
    const timedChild=child&&voiceSettings.enforceInfantIntervals;
    const wait=timedChild&&clip.infant?infantIntervals.check(now,id,10)
      :timedGeneric?genericIntervals.check(now,id,genericRepeatSeconds(event)):null;
    if(wait)return wait;
    const buffer=clipBuffer(clip);
    if(!buffer)return;
    // A final cry starts with its bubble, even when it interrupts another voice.
    // Do not leave a fading child's cry playing after its channel is freed.
    const fade=overlapping&&!active.child&&!event?.final&&active.start<now ? voiceFadeSeconds : 0;
    if(mainVoice)stopVoice(fade);
    if(infantVoice&&mainVoice&&(event?.final||child)){
      infantVoice.node.stop();
      infantVoice=null;
    }
    const node=context.createBufferSource(),gain=context.createGain();
    node.buffer=buffer;
    if(rate!==1)node.playbackRate.value=rate;
    gain.gain.value=volume;
    node.connect(gain);
    gain.connect(mixer.output(output));
    // A bite or impact stays on its cue while the preceding reply fades.
    const start=now+Math.max(clip.delay??0,priority===voicePriority.reaction?0:fade);
    node.onended=()=>{
      playing.delete(node);
      node.disconnect();
      gain.disconnect();
      if(active?.node===node)active=null;
      if(infantVoice?.node===node)infantVoice=null;
    };
    const end=start+(duration??(buffer.duration-offset))/rate;
    if(mainVoice&&duration){
      gain.gain.setValueAtTime(volume,end-.020/rate);
      gain.gain.linearRampToValueAtTime(0,end);
    }
    node.start(start,offset,duration);
    playing.add(node);
    if(clip.infant)infantVoice={node,end};
    if(timedChild)infantIntervals.record(start,clip.infant?id:null);
    if(!mainVoice)return;
    if(!child){
      lastSob=isSob(id)||!!clip.parts?.some(part=>isSob(part.id));
      if(owner&&(lastSob||clip.sniff))sniffed.add(owner);
    }
    if(timedGeneric)genericIntervals.record(start,id);
    active={...incoming,node,gain,start,end,stopOnCommand:clip.stopOnCommand};
  }
  function cancelGreeting(){greeting=null;}
  function interruptForCommand(){
    cancelGreeting();
    if(active?.stopOnCommand)stopVoice(voiceFadeSeconds);
    // Mark only the outgoing node. A delayed impact must still wait for contact.
    else if(active)active.interrupted=true;
  }
  return {unlock,play,sniff,greet,playClip,stop,reset,interruptForCommand,cancelGreeting};
}

export function bindGameVoice(doc,events,blocked,currentReaction,currentSpeed){
  const mixer=createSoundMixer(),player=createVoicePlayer(true,mixer);
  let config;
  const audibleChannel=kind=>config?.settings.enabled&&mixer.hasVolume(kind)&&!doc.hidden;
  const audible=()=>audibleChannel('voice')&&!blocked();
  const needsClips=()=>audibleChannel('voice')||audibleChannel('effects');
  let pending,silentScold,cryingAtGift=false;
  function stop(){
    pending=null;
    player.stop();
  }
  function resetClips(){
    pending=null;
    silentScold=null;
    cryingAtGift=false;
    player.reset();
  }
  function enter(){
    resetClips();
    if(needsClips())player.unlock();
  }
  const canSniff=()=>currentSpeed()===1&&audible();
  function sniff(owner,kind){
    if(owner.step?.type==='scoldFear'&&(owner!==silentScold||!currentReaction().speaking))return;
    player.sniff(owner,kind,canSniff);
  }
  function cuddle(glow,kind){
    if((glow.action==='gift'&&cryingAtGift)||glow.steps.some((s,i)=>i<glow.index&&s.type==='sniff')){
      sniff(glow,kind);
    }
  }
  function interruptForCommand(crying=false){
    cryingAtGift=crying;
    // Cancel a pending crumb here. The player handles greetings, long bites and chants.
    if(pending?.event.source==='crumb')pending=null;
    player.interruptForCommand();
  }
  const effects=createGameEffects((clip,actionOwner)=>{
    if(audibleChannel('effects')&&!blocked())player.playClip(clip,null,null,actionOwner);
  },owner=>{
    if(pending?.owner!==owner)return;
    const {event}=pending;
    pending=null;
    if(audible())player.play(event,currentSpeed());
  });
  const buttons=['voice-mobile','voice-desktop'].map(id=>doc.getElementById(id));
  function update(enabled){
    for(const button of buttons){
      button.setAttribute('aria-pressed',String(enabled));
      button.title=enabled?'音声をオフにする':'音声をオンにする';
    }
    if(!enabled)stop();
    else if(!doc.getElementById('game-main').hidden&&needsClips())player.unlock();
  }
  function initialize(){
    config=bindSoundConfig(doc,mixer,update);
    for(const button of buttons){
      button.innerHTML=speakerIcon;
      button.onclick=config.toggle;
    }
    update(config.settings.enabled);
  }
  events.onStart(event=>{
    player.cancelGreeting();
    // Buna can replace the silent reaction with an audible call.
    if(event.childId==null){
      silentScold=event.activity==='scoldFear'&&event.text==='……'?currentReaction().afterglow:null;
    }
    if(!audible())return;
    if(event.arriving){
      player.greet(event,()=>audible()&&currentReaction().speaking);
      return;
    }
    const {reaction,lethal,reply,afterglow,actionOwner}=currentReaction(event);
    if(lethal)return;
    // A crumb is announced on approach. Only the very same reply may be released on contact.
    if(event.source==='crumb'&&reply){
      pending={owner:reply,event};
    }else if(event.childId==null&&event.source===reaction?.action&&waitsForContact(reaction)){
      pending={owner:reaction,event};
    }else player.play(event,currentSpeed(),event.childId==null?afterglow:null,actionOwner);
  });
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();});
  window.addEventListener('pagehide',resetClips);
  return {initialize,enter,stop,effects,sniff,cuddle,interruptForCommand,setMusicPaused:value=>config.setMusicPaused(value)};
}
