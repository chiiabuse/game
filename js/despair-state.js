import { temperamentKeyFor } from './temperament.js';
import { readNannareDancePlan } from './nannare-dance.js';

export const despairLimits={minFear:95,maxSatisfaction:5,severeSeconds:30,minFollowUps:2,followUpInterval:5,recoverySeconds:10,recoveryMaxFear:90,recoveryMinSatisfaction:50};
const despairFollowUpActions=new Set(['pluck','slap','ballHit','kick','poke','roughToilet']);
const despairCareItems={snack:'アマアマ',feed:'タパスタ',pet:'ナデナデ',washBody:'アワアワ',ballPlay:'コロコロ',gift:'クマチャ',pochette:'ポシェ',sasumata:'サス',cape:'マント',restore:'フワフワ'};
const sharedDespairLines=['フッ……','モウ……ナンデモ……イイ……','チャル、ナンノタメ、ウマレタ……？'];
const adultDespairLines=['コンナコトナラ、モウ、イキターク……',...sharedDespairLines];
const babyDespairLines=['コンナコチョナリャ、モウ、イキチャーク……',...sharedDespairLines];
const recoveryLines={
  evil:['フッ！ チャル、ナンナッタ！','チャル、カワイイ！ モット、オセワ！'],
  buna:['わァ！ チャル、ナンナッタ！','フッ！ チャル、ゲンキ！'],
  red:['ピャーイ！ チャル、ナンナッタ！','ピャーイ！ チャル、ゲンキ！'],
  white:['フッ！ チャル、ナンナッタ！ ヤッパ、エリート！','ケヘッ！ ヤッパ、エリート！']
};

export function isSevereDespair(emotions){
  return emotions.fear>=despairLimits.minFear&&emotions.satisfaction<=despairLimits.maxSatisfaction;
}
export function readDespair(value){
  const finite=(number,max)=>Number.isFinite(number)?Math.max(0,Math.min(max,number)):0;
  const version=value?.ruleVersion;
  const state={
    ruleVersion:4,
    active:value?.active===true,
    severe:[2,3,4].includes(version)?finite(value.severe,despairLimits.severeSeconds):0,
    followUps:[3,4].includes(version)&&Number.isInteger(value.followUps)?finite(value.followUps,despairLimits.minFollowUps):0,
    followUpCooldown:version===4?finite(value.followUpCooldown,despairLimits.followUpInterval):0,
    recovery:finite(value?.recovery,despairLimits.recoverySeconds)
  };
  const nannare=readNannareDancePlan(value?.nannare);
  if(!state.active&&state.severe>0&&nannare)state.nannare=nannare;
  return state;
}
export function enterDespair(state){
  if(state.active)return null;
  state.active=true;
  state.recovery=0;
  return 'entered';
}
export function advanceDespairState(state,emotions,d,followUpAction){
  if(state.active){
    state.recovery=emotions.fear<despairLimits.recoveryMaxFear&&emotions.satisfaction>=despairLimits.recoveryMinSatisfaction?Math.min(despairLimits.recoverySeconds,state.recovery+d):0;
    if(state.recovery>=despairLimits.recoverySeconds){
      state.active=false;
      state.severe=state.followUps=state.followUpCooldown=state.recovery=0;
      return 'recovered';
    }
  }else if(!isSevereDespair(emotions)){
    state.severe=state.followUps=state.followUpCooldown=0;
  }else{
    state.severe=Math.min(despairLimits.severeSeconds,state.severe+d);
    state.followUpCooldown=Math.max(0,(state.followUpCooldown||0)-d);
    if(despairFollowUpActions.has(followUpAction)&&state.followUps<despairLimits.minFollowUps&&state.followUpCooldown<=1e-9){
      state.followUps++;
      state.followUpCooldown=despairLimits.followUpInterval;
    }
    if(state.severe>=despairLimits.severeSeconds&&state.followUps>=despairLimits.minFollowUps){
      return enterDespair(state);
    }
  }
  return null;
}
export function despairLines(baby){
  return baby?babyDespairLines:adultDespairLines;
}
export function despairCareLines(action){
  if(action==='treat')return ['……','……テアテ……？'];
  return ['……'+despairCareItems[action]+'……？','……'];
}

export function despairRecoveryMoment(kind,individual){
  const moment={type:'revive',duration:5};
  if(temperamentKeyFor(kind,individual)==='modest'){
    return {
      ...moment,pose:'sit',face:'relieved',fixedFace:true,
      text:'少し元気を取り戻し、涙を浮かべてほっと息をついた。',
      lines:['チャル、スコシ、ゲンキ、ナッタ']
    };
  }
  return {
    ...moment,pose:'fists',face:'smug',
    text:'急に胸を張り、何とかなったと得意げに声を上げている。',
    lines:recoveryLines[kind]??recoveryLines.buna
  };
}
