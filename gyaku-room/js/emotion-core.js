import { careIds } from './action-data.js';
import { temperamentRulesFor } from './temperament.js';
import { traitFactor, individualDeltaFactor } from './individuality.js';
import { emotionDefaults, emotionDeltas, personalityMultipliers, repeatLimits, hateRules } from './emotion-config.js';

export function readEmotions(data, k){
  const defaults=emotionDefaults[k];
  return Object.fromEntries(Object.keys(defaults).map(key=>[key, Number.isFinite(data?.[key])?Math.max(0, Math.min(100, data[key])):defaults[key]]));
}
export function satisfiedSongMood(emotions){
  return emotions.satisfaction>=65&&emotions.fear<25&&emotions.hate<35;
}
export function toneWeights(emotions,individual=null,kind=null){
  const temperament=temperamentRulesFor(kind,individual);
  const {
    hate:h,
    satisfaction:s,
    fear:f
  } =emotions;
  return {
    neutral:1.2,
    angry:(.03+h*h/600*(1+f/100))*traitFactor(individual,'defiance',1)*(temperament?.anger||1),
    afraid:(.02+f*f/600*(1-h/100*.65))*traitFactor(individual,'timidity',1.2)*(temperament?.fear||1),
    sad:.04+(100-s)*(100-s)/1800,
    happy:.02+s*s/650*(1-f/110),
    plead:(.3+(100-s)/65)*traitFactor(individual,'appetite',1)
  };
}
export function emotionFace(emotions, fallback, canRelieve=false){
  // Resentment takes precedence even when fear is also high.
  if(emotions.hate>=hateRules.strongThreshold)return 'worried';
  if(emotions.fear>=75)return 'scared';
  if(emotions.fear>=48)return 'worried';
  if(emotions.satisfaction<=16)return 'cry';
  if(emotions.satisfaction>=65&&emotions.fear<30)return 'smile';
  if(canRelieve&&emotions.satisfaction>=45&&emotions.fear<25&&emotions.hate<35)return 'relieved';
  return fallback;
}
// Return new values; the caller owns when and where simulation state changes.
export function actionEmotionValues(emotions,action,count,kind,individual,lossScale=1,baby=kind==='red'||kind==='white',favorite=false,meal=null){
  const deltas=action==='pluckCurl'?[60,-60,emotionDeltas.pluck[2]]:meal?.emotions??emotionDeltas[action];
  if(action==='pluckCurl'||action==='pluck'||action==='assistJiku'||action==='roughJiku'){
    return Object.fromEntries(['hate','satisfaction','fear'].map((key,i)=>[key,Math.max(0,Math.min(100,emotions[key]+deltas[i]))]));
  }
  const capeScale=(action==='cape'||action==='takeCape')&&baby?1.5:1;
  const repeat=careIds.includes(action)?1:Math.min(repeatLimits.maxMultiplier,1+Math.max(0,count-1)*repeatLimits.step);
  const rules=temperamentRulesFor(kind,individual);
  const personality=rules?.multipliers||personalityMultipliers[kind];
  const temperament=rules?.deltas||[1,1,1];
  return Object.fromEntries(['hate','satisfaction','fear'].map((key,index)=>{
    const favoriteScale=favorite?[1.3,1.5,1.2][index]:1;
    const change=deltas[index]*favoriteScale*capeScale*repeat*personality[index]*temperament[index]*lossScale*individualDeltaFactor(individual,action,key,deltas[index]);
    return [key,Math.max(0,Math.min(100,emotions[key]+change))];
  }));
}
export function hateAfterTreatment(hate,healed){
  return Math.max(0,hate-healed*hateRules.treatmentReliefPerDamage);
}
function settledSatisfaction(value,seconds,hasFuton,lossPerSecond){
  const target=hasFuton?48:18;
  const rate=hasFuton?.045:.035;
  if(lossPerSecond<=rate){
    const adjustedRate=value>target?rate+lossPerSecond:rate-lossPerSecond;
    const difference=target-value;
    return value+Math.sign(difference)*Math.min(Math.abs(difference),seconds*adjustedRate);
  }
  // A strong enough penalty carries satisfaction below its normal resting value.
  const aboveRate=rate+lossPerSecond;
  const secondsAbove=Math.min(seconds,Math.max(0,value-target)/aboveRate);
  const secondsBelow=seconds-secondsAbove;
  return Math.max(0,value-secondsAbove*aboveRate-secondsBelow*(lossPerSecond-rate));
}
// The simulation reuses its live object; other callers get a separate snapshot.
export function settledEmotionValues(emotions,seconds,hasFuton,{satisfactionLossPerSecond=0,hateDecayMultiplier=1}={},result={}){
  const {strongThreshold,strongDecayPerSecond,decayPerSecond}=hateRules;
  const hateSeconds=seconds*hateDecayMultiplier;
  const strongSeconds=Math.min(hateSeconds,Math.max(0,emotions.hate-strongThreshold)/strongDecayPerSecond);
  const hateDecay=strongSeconds*strongDecayPerSecond+(hateSeconds-strongSeconds)*decayPerSecond;
  result.hate=Math.max(0,emotions.hate-hateDecay);
  result.satisfaction=settledSatisfaction(emotions.satisfaction,seconds,hasFuton,satisfactionLossPerSecond);
  result.fear=Math.max(0,emotions.fear-seconds*(hasFuton?.09:.025));
  return result;
}
