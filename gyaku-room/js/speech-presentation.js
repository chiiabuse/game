import { spokenText } from './speech-text.js';
import { femaleWording, dialogueTone, dialogueFace, personalizeDialogue, isRedCrying } from './dialogue-policy.js';
import { careIds } from './action-data.js';
import { bunaUtterance } from './buna-species.js';

const speechLength=text=>Array.from(text.replace(/\s/g,'')).length;
const speechPunctuation=/[。！？!?、，,…♪]+[」』）】)]*/gu;

function speechLines(utterance){
  const lines=[];
  let remaining=utterance;
  let length=speechLength(remaining);
  while(length>=20){
    const target=Math.min(18,Math.ceil(length/2));
    let bestEnd=0;
    let bestScore=Infinity;
    for(const match of remaining.matchAll(speechPunctuation)){
      const end=match.index+match[0].length;
      const before=speechLength(remaining.slice(0,end));
      if(before<5||length-before<5)continue;
      // Prefer sentence endings and pauses over a nearby comma within a phrase.
      const penalty=/[。！？!?♪]/.test(match[0])?0:match[0].includes('…')?1:6;
      const score=Math.abs(before-target)+penalty;
      if(score<bestScore){
        bestEnd=end;
        bestScore=score;
      }
    }
    if(!bestEnd)break;
    lines.push(remaining.slice(0,bestEnd));
    remaining=remaining.slice(bestEnd);
    length=speechLength(remaining);
  }
  return [...lines,remaining];
}

export function renderSpeechBubble(doc,bubble,utterance){
  const parts=speechLines(utterance).flatMap((line,index)=>index?[doc.createElement('br'),line]:[line]);
  bubble.replaceChildren(...parts);
}

export function speechTiming(utterance,baseSeconds){
  const length=speechLength(utterance);
  const hold=length>=18?Math.min(7,4.5+(length-18)*.125):0;
  const readingSeconds=hold||(length>10?3.5:0);
  return {duration:Math.max(baseSeconds,readingSeconds),hold};
}

// Resolve meaning and appearance before the caller updates simulation state or DOM.
export function resolveSpeechPresentation({reply,kind,individual,emotions,presentation,reaction,idleFace,previousBunaUtterance},random=Math.random){
  const line=typeof reply==='string'?{text:presentation.prevoiced?reply:spokenText(reply,kind)}:reply;
  const {text}=line;
  const guardedCare=reaction&&careIds.includes(reaction.action)&&reaction.ballPlay?.tone!=='afraid';
  const spokenTone=dialogueTone(text,presentation.tone||line.tone||'neutral',guardedCare);
  // An ambiguous opening line must not show a calm face once impact ends.
  const tone=spokenTone==='neutral'&&reaction?.action==='slap'&&reaction.phase===0?'surprise':spokenTone;
  const redCry=presentation.faceOverride==null&&isRedCrying(text,kind);
  const face=presentation.faceOverride??dialogueFace(tone,emotions,presentation.face||line.face||idleFace,{kind,text});
  const utterance=presentation.literal?text:kind==='buna'
    ? bunaUtterance({tone,face,previous:previousBunaUtterance,action:reaction?.action},random)
    : personalizeDialogue(text,kind,tone,individual);
  return {face,redCry,utterance:femaleWording(utterance,kind,individual)};
}
