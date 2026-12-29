// Build only the requested phrase, as one mono voice on the existing audio clock.
// Decoded buffers use the device sample rate, which need not be the WAV rate.
export function renderVoicePhrase(context,buffer,parts){
  const rate=context.sampleRate;
  const frames=ms=>Math.round(ms*rate/1000);
  const segments=parts.map(part=>{
    if(typeof part==='number')return frames(part);
    const source=buffer(part.id);
    if(!source)return;
    return source.getChannelData(0).subarray(frames(part.from),part.to==null?undefined:frames(part.to));
  });
  // Never render a partial phrase. Arrival greetings wait upstream for all parts.
  if(segments.includes(undefined))return;
  const length=segments.reduce((sum,s)=>sum+(typeof s==='number'?s:s.length),0);
  const result=context.createBuffer(1,length,rate);
  const data=result.getChannelData(0);
  const fade=frames(5);
  let offset=0;
  for(const segment of segments){
    if(typeof segment==='number'){offset+=segment;continue;}
    data.set(segment,offset);
    for(let i=0;i<fade;i++){
      data[offset+i]*=i/fade;
      data[offset+segment.length-1-i]*=i/fade;
    }
    offset+=segment.length;
  }
  return result;
}
