// Presentation only. All timelines use the activity clock or remaining travel.
export const lastMotionFrame=8;
export const walkStopDistance=5;
export const propReachDistance=28;
export const ramp=(a,b,t)=>{
  const p=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return p*p*(3-2*p);
};
export function gesture(t,rise,hold,end){
  return ramp(0,rise,t)*(1-ramp(hold,end,t));
}

// The path already includes fatigue, acceleration and pauses. Read remaining
// distance instead of keeping a second clock per character. Each half wave
// ends in a foot plant. Shorter steps as the destination approaches.
export function travelBeat(kind,distance,timed=false){
  const baby=kind==='white'||kind==='red';
  const scale=baby?.63:kind==='buna'?1.25:1;
  const d=Math.max(0,distance-(timed?0:walkStopDistance))/scale;
  const steps=timed?d/31:6*Math.log1p(d/74);
  const phase=-Math.PI*steps;
  const weight=ramp(0,14,d);
  const swing=Math.sin(phase)*weight;
  const lift=Math.abs(Math.sin(phase))*weight;
  return {phase,swing,weight,bob:(kind==='buna'?0:kind==='red'?-2:-3.5)*lift,
    settle:gesture(14-d,8,8,14)};
}

export function scentMotion(kind,age,noArms){
  const searching=kind==='evil',low=kind==='buna',small=kind==='white';
  const time=age*(small?1.17:1);
  const side=time<3.15?-1:1;
  const t=side<0?time:time-3.15;
  const notice=gesture(t-.05,.33,.53,.85);
  const lean=gesture(t-.45,.66,1.71,2.38);
  const sniff=gesture(t-.98,.16,.16,.40)+gesture(t-1.48,.18,.18,.5);
  const lift=gesture(t-2.14,.36,.55,.94);
  const focus=searching?gesture(time-5.65,.46,2.14,2.82):0;
  const reach=lean+.22*sniff;
  const tilt=side*(.032*notice+.071*reach-.027*lift)*(small?.74:1);
  const face=searching?(focus>.3?'determined':'searching'):
    t<.28?'neutral':t<.73?'puzzled':t<2.32?'content':side>0?'smile':'neutral';
  return {
    clip:noArms||low?null:side<0?'sniffLeft':'sniffRight',
    frame:Math.round(lastMotionFrame*(.78*lean+.22*sniff)),
    tilt:low?-.045*lean-.024*sniff:tilt,
    shiftX:low?-8*reach-3*sniff:side*3*reach,
    height:1-.067*lean+.041*sniff+.03*lift+.013*notice-.098*focus,
    width:1+(low?.1:.018)*lean-.017*sniff+.047*focus,dip:0,
    face,blink:!searching&&t>=2.32&&t<2.46
  };
}

export function winterShiver(age){
  return 1-gesture(age%3.6-2.22,.27,.93,1.34);
}

export function songSway(age){
  // Two phrases, each ending at rest.
  const t=age%3;
  return Math.sin(age*4)*.04*gesture(t,.24,2.33,2.74);
}

// An undisturbed floor nap uses its own clock. Corners and defensive stances
// settle as the current route ends, without replaying when the idle key changes.
export function arrivalMotion(sleep,age,pose,corner,distance){
  if(!sleep&&!corner&&pose!=='threat')return;
  const weight=sleep?gesture(age,.63,.79,1.6):gesture(38-distance,22,26,38);
  const brace=pose==='threat';
  return {clip:null,frame:0,tilt:(brace?.062:-.048)*weight,shiftX:(brace?-5:3)*weight,
    dip:0,width:1+.034*weight,height:1-(brace?.095:.073)*weight};
}
