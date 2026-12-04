import { posedSVG } from './silhouette-art.js';
import { temperamentLabelFor } from './temperament.js';
import { vitalLimits, formatBodyDamage, hungerStage, isHungerWeakened } from './vital-state.js';

const subjectHungerLabels=['満たされている','空腹','強い空腹','かなり空腹'];
export function portraitSVG(kind,{originalKind=kind}={}){
  return posedSVG(kind,'stand',null,0,null,0,0,originalKind);
}
export function renderPortrait(element,kind,{spriteScale,...appearance}){
  element.innerHTML=portraitSVG(kind,appearance);
  element.style.setProperty('--portrait-scale',spriteScale);
}

export function subjectVitalLabels(vitals){
  const damage=formatBodyDamage(vitals.damage)+' / '+vitalLimits.damage;
  const percent=Math.floor(vitals.hunger/vitalLimits.hungerSeconds*100)+'%';
  const label=vitals.dead?'終了':isHungerWeakened(vitals.hunger)?'衰弱':subjectHungerLabels[hungerStage(vitals.hunger)];
  return {damage,percent,label,hunger:label+' · '+percent};
}

// individualProfile supplies fixed trait names and levels, never user-entered text.
export function personalityHTML(personality){
  return personality.split('\n').map(line=>{
    const [trait,level]=line.split(' ');
    return `<span class="personality-row"><span>${trait}</span><span>${level}</span></span>`;
  }).join('');
}

// Both screens use the same fields, portrait and wording; result IDs add "end-".
export function renderSubjectProfile(get,{kind,originalKind=kind,profile,individual,vitals},prefix=''){
  const {damage,hunger}=subjectVitalLabels(vitals);
  const values={
    'profile-title':profile.name,
    'profile-sub':profile.sub,
    'profile-temperament':temperamentLabelFor(kind,individual),
    'capture-place':profile.capturePlace,
    length:profile.length,
    feature:profile.feature,
    'body-damage':damage,
    'hunger-status':hunger
  };
  for(const [id,value] of Object.entries(values))get(prefix+id).textContent=value;
  get(prefix+'profile-personality').innerHTML=personalityHTML(profile.personality);
  renderPortrait(get(prefix+'avatar'),kind,{originalKind,spriteScale:profile.spriteScale});
}
