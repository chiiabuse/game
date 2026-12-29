// File order is also preload order. Keep dedicated cues before everyday clips.
// Speaker is the recording profile. Actual triggers (including newborn age)
// live in voice-clips.js, independently of the filename.
const dedicatedRecordings=[
  ['02','adult'], ['08','buna'], ['11','baby'],
  ['14','adult'], ['15','baby'], ['16','buna'], ['17','adult'], ['18','adult'],
  ['19','baby'], ['20','buna'], ['21','child'], ['22','child'],
  ['23','bunaChild'], ['24','bunaChild'], ['25','child'], ['26','child'],
  ['27','bunaChild'], ['28','bunaChild'], ['29','bunaChild'],
  ['31','adult'], ['33','red'], ['34','white'], ['36','baby'],
  ['38','adult'], ['39','baby'], ['40','baby'], ['41','baby'], ['42','baby'],
  ['165','red'], ['166','red'], ['167','red'], ['168','white'],
  ['169','bunaChild'], ['170','bunaChild'], ['171','child'], ['172','child'],
  ['215a','adult'], ['239a','adult'], ['239b','baby']
];
const everydayRecordings=[
  {numbers:[43,44,45,46,47,48,49], speakers:['adult','baby']},
  {numbers:[50,51,52,53,54,55,56], speakers:['adult','baby']},
  {numbers:[57,58,59,60,61,63,64,65], speakers:['adult','baby']},
  {numbers:[66,67,68,69,70,71,72,73], speakers:['adult','baby']},
  {numbers:[74,75,76,77], speakers:['adult','baby']},
  {numbers:[78,79], speakers:['red']},
  {numbers:[80,82,83,85], speakers:['adult','baby']},
  {numbers:[86,87,88,89,90,93,94,98,100,101,102,104], speakers:['adult','baby']},
  {numbers:[105], speakers:['adult']},
  {numbers:[106,109,111,113,114], speakers:['adult','baby']},
  {numbers:[117,119,120,122,123,124,126,127,129], speakers:['buna']},
  {numbers:[130,131,132], speakers:['adult','baby']},
  {numbers:[92,95,99,103,107], speakers:['adult','baby']},
  {numbers:[115], speakers:['adult']},
  {numbers:[134,135], speakers:['adult','baby']},
  {numbers:[136,137], speakers:['adult']},
  {numbers:[138,139,141,142,143,145,146,147,148,152,153,154,156,157,159,164], speakers:['adult','baby']},
  {numbers:[133], speakers:['white']},
  {numbers:[173,174,176,177,178,180,181,182,183,184,186], speakers:['adult','baby']},
  {numbers:[97], speakers:['adult']},
  {numbers:[185,187], speakers:['buna']},
  {numbers:[188,189,190,191,192,193,194,195,199,201,202,203,204,206,207,208,213,214], speakers:['adult','baby']},
  {numbers:[216], speakers:['adult','baby']},
  {numbers:[218,220], speakers:['adult']},
  {numbers:[222,223,224,228,229,230,232,238], speakers:['adult','baby']},
  {numbers:[240], speakers:['adult']}
];
const playableSpeakers={
  adult:{suffix:'a',kinds:['normal','evil']},
  buna:{suffix:'a',kinds:['buna']},
  baby:{suffix:'b',kinds:['red','white']},
  red:{suffix:'b',kinds:['red']},
  white:{suffix:'b',kinds:['white']}
};

export const voiceCatalog=dedicatedRecordings.map(([id,speaker])=>({
  id,speaker,type:'voice',usage:'dedicated'
}));
// Reuse reward, protest and landing clips without loading a second copy.
// The event selects the priority, not the recording.
const everydayIds=new Map([['16:buna','16'],['20:buna','20'],['33:red','33'],['34:white','34'],
  ['31:evil','31'],['31:white','36'],
  ['18:normal','18'],['18:evil','18'],['19:red','19'],['19:white','19']]);
for(const {numbers,speakers,type='voice'} of everydayRecordings){
  for(const number of numbers){
    for(const speaker of speakers){
      const {suffix,kinds}=playableSpeakers[speaker];
      const id=number+suffix;
      voiceCatalog.push({id,speaker,type,usage:'generic'});
      for(const kind of kinds){
        const key=number+':'+kind;
        if(everydayIds.has(key))throw new Error('Duplicate voice mapping: '+key);
        everydayIds.set(key,id);
      }
    }
  }
}

export const voiceIds=voiceCatalog.map(clip=>clip.id);
export function genericClipId(number,kind){
  return everydayIds.get(number+':'+kind);
}
