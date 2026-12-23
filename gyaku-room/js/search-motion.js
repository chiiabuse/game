// The trip, the side view and the look-around gesture share one pause.
const searchLeg=.45;
const searchReturn=1-searchLeg;

export function searchDistanceFraction(age,duration){
  const progress=Math.min(1,age/duration);
  return Math.min(progress,1-progress,searchLeg)/searchLeg;
}

export function searchScanAge(age,duration){
  const start=duration*searchLeg;
  return age>=start&&age<duration*searchReturn?age-start:null;
}

export function searchLegOrigin(route,age,duration){
  const progress=age/duration;
  if(progress>=searchLeg&&progress<searchReturn)return;
  return progress<searchLeg?route:route.target;
}
