import { despairLimits } from './despair-state.js';

const scoldScenes=new Set(['toiletMiss','sing','stomp','pochettePride','toyPride','capePride','sasumataPride']);
const treatmentThreshold=75;

// Preserve the old contextual priority, highlighting only the existing command buttons.
function primaryCommand({assistRequested,canAssist,toilet,toiletMeal,weakened,step,scoldScene,damage}){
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

function suggest(buttons,id){
  if(!buttons.includes(id))buttons.push(id);
}

export function recommendCommands(hints){
  const {dead,blocked,weakened,step,scoldScene,distanceMode,despair,emotions,night,
    blanketPresent,returnToy,returnPochette,toilet,reminderActive,toiletMeal,poisonImmobile,damage}=hints;
  if(dead||toiletMeal?.eatUntil!=null)return [];
  // Urgent assistance may interrupt an ordinary care reaction.
  if(hints.assistRequested&&hints.assistUrgent)return hints.canAssist?['assistToilet']:[];
  if(blocked)return [];
  const dirtyCount=toilet.marks.sheet.length+toilet.marks.floor.length;
  const needsCleaning=dirtyCount>=3||(dirtyCount>0&&reminderActive);
  // Terminal poison prevents eating and mood recovery; only effective care remains.
  const buttons=[];
  if(poisonImmobile){
    if(damage>=treatmentThreshold)buttons.push('treat');
    if(needsCleaning)buttons.push('cleanToilet');
    return buttons;
  }
  const primary=primaryCommand(hints);
  if(primary)buttons.push(primary);
  if(step==='hunger')suggest(buttons,'feed');
  if(step==='toiletSuccess')buttons.push('pet');
  if(scoldScene==='hunger'||scoldScene==='approach')buttons.push('scold');
  if(!step&&!weakened&&!despair.active&&(distanceMode==='approach'||distanceMode==='hide'))buttons.push('pet','washBody');
  if(needsCleaning)suggest(buttons,'cleanToilet');
  if(despair.active){
    if(emotions.satisfaction<despairLimits.recoveryMinSatisfaction)buttons.push('snack');
    if(emotions.fear>=despairLimits.recoveryMaxFear){
      suggest(buttons,'pet');
      buttons.push('washBody');
    }
  }
  if(night&&!blanketPresent)buttons.push('returnBlanket');
  if(returnToy)buttons.push('gift');
  if(returnPochette)buttons.push('pochette');
  if(hints.returnSasumata)buttons.push('sasumata');
  if(hints.returnCape)buttons.push('cape');
  return buttons;
}

