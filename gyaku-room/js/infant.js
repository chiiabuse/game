import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { deathUtterance } from './death-sequence.js';
import { careRules, isNursing } from './parenting.js';
const infantSounds={
  red:['ピャッ！','ピャーイ！','ピャ？','ピャァ……','ビャァァー！','スゥ……'],
  white:['エヒッ！','エヒヒッ！','エヒ？','ケヘッ！','ビャァァー！','スゥ……'],
  buna:['ブッ！','ブブッ！','ブ？','ブゥ……','ブゥゥー！','ブ……']
};
const firstSounds=['ヂッ……','ヂヂッ……','ヂィ……','ヂ……ヂ……','ヂィィー……！','ヂヂヂッ……！'];
const firstBunaSounds=['ブ…','ブブ…','ブ……？','ブブ……','ブ……！','ブブ……！'];
const youngBunaSounds=['ブ！','ブブ！','ブ？','ブブ……','ブブ……！','ブ……'];
export function newbornSound(child,now,mood,random=Math.random){
  if(child.dead)return '';
  const age=now-child.bornAt;
  const buna=isBunaInfant(child.kind);
  const first=buna?firstBunaSounds:firstSounds;
  const sounds=buna?(age<120?youngBunaSounds:infantSounds.buna):infantSounds[child.kind];
  if(age<60&&mood===4)return first[4+Math.floor(random()*2)];
  if(mood==='first')return first[Math.floor(random()*2)];
  if(age>=60&&age<120&&(mood===4||mood===1)){
    if(random()<.5)return first[(mood===4?4:0)+Math.floor(random()*2)];
    return sounds[mood];
  }
  if(age<60||age<120&&random()<.5)return first[Math.floor(random()*first.length)];
  return sounds[mood];
}
// Match the actual utterance, including the mixed newborn vocabulary before 120s.
const infantVoiceFaces=new Map([
  ...[firstSounds,firstBunaSounds].flatMap(sounds=>sounds.map((text,i)=>[text,i>=4?'cry':'waking'])),
  ['ブ！','surprise'],['ブブ！','smile'],
  ...Object.entries(infantSounds).flatMap(([kind,sounds])=>{
    const faces=['surprise','smile','surprise',kind==='white'?'smile':'worried','cry','sleep'];
    if(kind==='white')faces[0]='smile';
    return sounds.map((text,i)=>[text,faces[i]]);
  })
]);
export function emergingAppearance(child){
  return {pose:isBunaInfant(child.kind)?'rise':'fists',face:child.dead?'despair':'cry',bare:isWhiteInfant(child.kind)};
}
export function infantAppearance(child,now,night,cue){
  const age=now-child.bornAt;
  const buna=isBunaInfant(child.kind);
  const bare=isWhiteInfant(child.kind)&&(child.diedAt??now)-child.bornAt<120;
  if(age<0||child.stillborn)return emergingAppearance(child);
  if(child.dead)return {pose:child.crushed?(buna?'stand':'sit'):'collapsed',face:'despair',bare};
  const restingPose=buna?'stand':age<30?'collapsed':'sit';
  if(child.cryLevel)return {pose:restingPose,face:child.cryLevel===2||cue?.id===child.id&&cue.cry?'cry':'worried',bare};
  if(now-child.fedAt<3)return {pose:restingPose,face:'smile',bare};
  if(age<10)return {pose:restingPose,face:'cry',bare};
  const voiceFace=cue&&cue.id===child.id&&!cue.blocked&&now<cue.until?infantVoiceFaces.get(cue.text):null;
  if(voiceFace){
    const alert=age>=60&&voiceFace==='surprise';
    return {pose:alert?(buna?'rise':'fists'):restingPose,face:voiceFace,bare};
  }
  if(age<30||night)return {pose:restingPose,face:'sleep',bare};
  if(age<60)return {pose:restingPose,face:'waking',bare};

  // Saved ages and IDs keep the siblings' timing staggered across reloads.
  const phase=(Math.floor(age-60)+(child.id%6)*7)%36;
  if(phase<5)return {pose:buna?'squirm':'suckle',face:'smile',bare,frame:Math.floor(age*3)%2};
  if(phase>=12&&phase<16)return {pose:buna?'rise':'fists',face:'surprise',bare};
  if(phase>=23&&phase<28)return {pose:restingPose,face:'smile',bare};
  return {pose:restingPose,face:'neutral',bare};
}

// One shared bubble. Speech scheduling never depends on the canvas frame rate.
const voiceDuration=1.8,voiceYieldDelay=.6;
const daytimeCalls=[0,1,3];
export function babyVoices(){return {queue:[],current:null};}
// Keep simultaneous final calls in order, ahead of ordinary calls and replies.
function queuePriorityCall(voices,entry){
  if(!voices.current?.final)voices.current=null;
  const firstRegular=voices.queue.findIndex(v=>!v.final);
  voices.queue.splice(firstRegular<0?voices.queue.length:firstRegular,0,entry);
}
export function queueLastCall(voices,child,now){
  if(child.stillborn)return;
  queuePriorityCall(voices,{id:child.id,text:deathUtterance(child.kind),final:true,expires:now+12});
  // Impacts can occur after the voice tick. Show the final call in that frame,
  // without interrupting another child's final call.
  if(!voices.current)voices.current={...voices.queue.shift(),until:now+voiceDuration};
}
export function queueBabySound(voices,child,now,mood,random=Math.random){
  if(child.dead||child.cryLevel&&mood!==4)return;
  const text=newbornSound(child,now,mood,random);
  const entry={id:child.id,source:mood==='first'?'birth':'infant',cry:mood===4||infantVoiceFaces.get(text)==='cry',text,expires:now+6,reply:mood===2};
  if(mood==='first')queuePriorityCall(voices,entry);
  else if(!voices.queue.some(v=>v.id===child.id))voices.queue.push(entry);
}
// Only a cry that has reached the shared bubble can prompt a response.
// Wait for the infant to start, then give this particular call just one roll.
export function takeCryCue(cue,now){
  if(!cue?.cry||cue.final||cue.blocked||cue.answered||now>=cue.until||
    now<cue.until-voiceDuration+.45)return false;
  cue.answered=true;
  return true;
}
export function tickBabySounds(voices,children,now,night,motherTalking,random=Math.random,care=null,sharingBed=false){
  const muted=c=>c.dead||isNursing(care,c);
  const valid=v=>children.some(c=>c.id===v.id&&(v.final?c.dead:!muted(c)&&(!c.cryLevel||v.cry)));
  if(voices.current&&!valid(voices.current))voices.current=null;
  if(voices.queue.length)voices.queue=voices.queue.filter(v=>v.expires>now&&valid(v));
  for(const child of children){
    if(muted(child))continue;
    if(child.nextCall==null)child.nextCall=child.bornAt+10+random()*6;
    if(now>=child.nextCall){
      if(child.cryLevel){
        queueBabySound(voices,child,now,4,random);
        const [min,max]=child.cryLevel===2?careRules.wailGap:careRules.cryGap;
        child.nextCall=now+min+random()*(max-min);
        continue;
      }
      queueBabySound(voices,child,now,night||sharingBed&&!child.abandoned?5:daytimeCalls[Math.floor(random()*daytimeCalls.length)],random);
      child.nextCall=now+12+random()*12;
    }
  }
  const cue=voices.current;
  const waiting=cue?.blocked&&now<cue.expires;
  if(waiting){
    // Only a call still waiting for its first placement can yield the bubble.
    cue.until=now+voiceDuration;
    cue.waitSince??=now;
    if(cue.cry||cue.final||now<cue.waitSince+voiceYieldDelay)return;
  }else if(cue&&cue.until>now&&!cue.blocked)return;

  // Don't let a reply waiting for the mother hold up a sibling.
  const index=voices.queue.findIndex(v=>!(v.reply&&motherTalking)&&(!waiting||v.id!==cue.id));
  if(waiting){
    if(index<0)return;
    if(!voices.queue.some(v=>v.id===cue.id)){
      const {blocked,waitSince,until,...pending}=cue;
      voices.queue.push(pending);
    }
  }
  voices.current=index<0?null:{...voices.queue.splice(index,1)[0],until:now+voiceDuration};
}
