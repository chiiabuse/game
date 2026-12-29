import { babyVoice } from './speech-text.js';

// Larger priorities interrupt smaller ones. Independent infant calls and
// effects have no priority and do not occupy the main voice channel.
export const voicePriority={
  soft:-3, alternative:-2, context:-1, generic:0, birth:1,
  reaction:2, guard:3, infantFinal:4, final:5
};
export const genericVoiceVolume=.85;
export const infantVoiceVolume=.85;

// Expand at registration, de-duplicating unchanged and already softened words.
export function bothReadings(lines){
  return new Set(lines.flatMap(line=>[line,babyVoice(line)]));
}

// Exact matches must never silently replace an earlier entry.
export function registerVoiceLine(index,text,reading){
  if(index.has(text))throw new Error('Duplicate voice line: '+text);
  index.set(text,reading);
}

export function voiceLineMap(entries){
  const index=new Map();
  for(const [text,reading] of entries)registerVoiceLine(index,text,reading);
  return index;
}
