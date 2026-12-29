export const seasonIds=Object.freeze(['spring','summer','autumn','winter']);

// Read the device's local month on every fresh start, including a same-profile reset.
export function calendarSeason(date=new Date()){
  return seasonIds[Math.floor(((date.getMonth()+10)%12)/3)];
}
export function savedSeason(value){
  return seasonIds.includes(value)?value:'winter';
}

// Per game second, except for a single conception roll every 30 outdoor seconds.
const outdoorRules={
  spring:{day:0,   night:0,   cause:null,        hate:.1, fear:.1, conception:.60},
  summer:{day:.75, night:.50, cause:'heatstroke',hate:.4, fear:.6, conception:.35},
  autumn:{day:0,   night:0,   cause:null,        hate:.1, fear:.1, conception:.70},
  winter:{day:.50, night:.75, cause:'cold',      hate:.4, fear:.6, conception:.35}
};
export function outdoorRulesFor(season){
  return outdoorRules[savedSeason(season)];
}
