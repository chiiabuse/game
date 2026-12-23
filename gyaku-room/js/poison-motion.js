// Uneven stumbles, including consecutive collapses toward the same side.
// Drawing never consumes simulation randomness.
const stumbles=[
  {duration:3.7,pause:.45,lean:1.65,recover:.13,amplitude:.85},
  {duration:2.8,pause:.65,lean:1.05,recover:.10,amplitude:.57},
  {duration:4.6,pause:1.1,lean:1.9,recover:.17,amplitude:-1},
  {duration:3.3,pause:.5,lean:1.35,recover:.12,amplitude:.72},
  {duration:4.1,pause:.9,lean:1.6,recover:.14,amplitude:-.63}
];
const stumbleCycle=stumbles.reduce((total,step)=>total+step.duration,0);
export function poisonStumbleFrame(time){
  let age=((time%stumbleCycle)+stumbleCycle)%stumbleCycle;
  let step=stumbles[0];
  for(const candidate of stumbles){
    step=candidate;
    if(age<step.duration)break;
    age-=step.duration;
  }
  const active=age-step.pause;
  if(active<=0)return {lean:0,tremble:0,sink:0};
  const recovery=active-step.lean;
  let lean;
  if(recovery<=0){
    const progress=active/step.lean;
    lean=step.amplitude*progress*progress;
  }else if(recovery<step.recover){
    lean=step.amplitude*(1-.84*recovery/step.recover);
  }else{
    const settling=recovery-step.recover;
    lean=step.amplitude*.16*Math.max(0,1-settling/.65);
  }
  const tremble=recovery>0&&recovery<.65?Math.sin(active*53)*.035*Math.sin(Math.PI*recovery/.65):0;
  return {lean,tremble,sink:Math.abs(lean)};
}
