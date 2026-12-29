import { bunaNarration } from './buna-species.js';
import { elapsedHundredths, formatElapsed } from './end-screen.js';
import { subjectVitalLabels } from './subject-profile.js';
import { activityForWidth } from './activity-summary.js';
import { limbAwareActivity } from './reaction-description.js';
import { $, setText } from './ui-elements.js';

let lastActivity;
let activityColumns=Infinity;
export function currentActivityText(){
  return lastActivity?.narration??$('action').textContent;
}
export function resizeActivity([{contentRect,target}]){
  if(!contentRect.width)return;
  const columns=Math.floor(contentRect.width/parseFloat(getComputedStyle(target).fontSize));
  if(columns===activityColumns)return;
  activityColumns=columns;
  if(lastActivity)renderActivity();
}
function renderActivity(){
  const full=lastActivity.narration;
  const visible=activityForWidth(full,activityColumns);
  setText('action',visible);
  $('action').title=visible===full?'':full;
}

export function renderActivityText(text,kind,missing){
  if(lastActivity?.source!==text||lastActivity.kind!==kind||lastActivity.missing!==missing){
    const narration=(kind==='buna'?bunaNarration(text):limbAwareActivity(text,missing)).replace(/毛布|寝床/g,'布団');
    lastActivity={source:text,kind,missing,narration};
    renderActivity();
  }
  return lastActivity.narration;
}

// Simulation ticks change raw hunger much more often than the displayed
// percentage. Compare the full label too: a stage may change within one percent.
let displayedDamage,displayedHunger;
export function renderVitalLabels(vitals){
  const {damage,percent,label,hunger}=subjectVitalLabels(vitals);
  if(damage!==displayedDamage){
    setText('body-damage',damage);
    setText('compact-damage',damage);
    displayedDamage=damage;
  }
  if(hunger!==displayedHunger){
    setText('hunger-status',hunger);
    setText('compact-hunger',percent+(label==='衰弱'?'（衰弱）':''));
    displayedHunger=hunger;
  }
}

let displayedElapsedUnits=null;
let displayedFinalTime=false;
export function renderElapsedTime(vitals,elapsed,clockOffset,stamp,force){
  const hundredths=elapsedHundredths(vitals,elapsed,clockOffset);
  // A death within the same tenth must still update both clocks.
  const units=vitals.dead?hundredths:Math.floor(hundredths/10);
  if(!force&&displayedFinalTime===vitals.dead&&displayedElapsedUnits===units)return;
  displayedFinalTime=vitals.dead;
  displayedElapsedUnits=units;
  const elapsedText=formatElapsed(hundredths,stamp,vitals.dead);
  setText('timer',elapsedText);
  setText('compact-timer',elapsedText);
}
