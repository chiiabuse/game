import { despairLimits } from './despair-state.js';

const scoldScenes=new Set(['toiletMiss','sing','stomp','pochettePride','toyPride','capePride','sasumataPride']);
const treatmentThreshold=75;

// Preserve the old contextual priority, highlighting only the existing command buttons.
function primaryCommand({blocked,assistRequested,canAssist,assistUrgent,toilet,toiletMeal,
  weakened,step,scoldScene,damage}){
  // Urgent assistance may interrupt an ordinary care reaction.
  if(assistRequested&&assistUrgent)return canAssist?'assistToilet':null;
  if(blocked)return null;
  if(toiletMeal)return 'cleanToilet';
  if(weakened)return 'feed';
  if(step==='dirtySheet'&&toilet.marks.sheet.length)return 'cleanToilet';
  if(assistRequested)return canAssist?'assistToilet':null;
  const canScold=scoldScenes.has(scoldScene);
  if(damage>=treatmentThreshold&&(!canScold||scoldScene==='stomp')){
    return 'treat';
  }
  return canScold?'scold':null;
}

export function recommendCommands(hints){
  const {dead,blocked,weakened,step,scoldScene,distanceMode,despair,emotions,night,
    blanketPresent,returnToy,returnPochette,toilet,reminderActive,toiletMeal,poisonImmobile,damage}=hints;
  if(dead||toiletMeal?.eatUntil!=null)return [];
  const primary=primaryCommand(hints);
  const buttons=primary?[primary]:[];
  if(blocked||hints.assistRequested&&hints.assistUrgent)return buttons;
  const dirtyCount=toilet.marks.sheet.length+toilet.marks.floor.length;
  const needsCleaning=dirtyCount>=3||(dirtyCount>0&&reminderActive);
  // Terminal poison prevents eating and mood recovery; only effective care remains.
  if(poisonImmobile)return [
    ...(damage>=treatmentThreshold?['treat']:[]),
    ...(needsCleaning?['cleanToilet']:[])
  ];
  if(step==='hunger')buttons.push('feed');
  if(scoldScene==='hunger'||scoldScene==='approach')buttons.push('scold');
  if(!step&&!weakened&&!despair.active&&(distanceMode==='approach'||distanceMode==='hide'))buttons.push('pet','washBody');
  if(needsCleaning)buttons.push('cleanToilet');
  if(despair.active){
    if(emotions.satisfaction<despairLimits.recoveryMinSatisfaction)buttons.push('snack');
    if(emotions.fear>=despairLimits.recoveryMaxFear)buttons.push('pet','washBody');
  }
  if(night&&!blanketPresent)buttons.push('returnBlanket');
  if(returnToy)buttons.push('gift');
  if(returnPochette)buttons.push('pochette');
  return [...new Set(buttons)];
}

