// Temperament is separate from species, appearance, and the four continuous traits.
const modestProbability=.30;
const temperamentLabels={brazen:'悪辣個体',modest:'善良個体'};
const modestRules={initial:[0,0,0],deltas:[1,1,1],anger:1,fear:1};
const temperamentRules={
  red:{
    brazen:{initial:[10,0,-10],deltas:[1.5,1,.7],anger:1.6,fear:.75},
    modest:modestRules
  },
  buna:{
    brazen:{initial:[18,17,-20],deltas:[1,1,1],multipliers:[1.4,1,.7],anger:1.6,fear:.75},
    modest:modestRules
  }
};
export function hasRandomTemperament(kind){return Object.hasOwn(temperamentRules,kind);}
export function temperamentRulesFor(kind,individual){
  const rules=hasRandomTemperament(kind)?temperamentRules[kind]:null;
  return rules?rules[readTemperament(individual)]:null;
}
export function drawTemperament(random=Math.random){
  return random()<modestProbability?'modest':'brazen';
}
export function temperamentKeyFor(kind,individual){
  if(kind==='normal')return 'modest';
  if(kind==='evil'||kind==='white')return 'brazen';
  return hasRandomTemperament(kind)?readTemperament(individual):undefined;
}
export function temperamentLabelFor(kind,individual){
  return temperamentLabels[temperamentKeyFor(kind,individual)];
}
export function pickupTemperaments(type){
  const fixed=hasRandomTemperament(type)?undefined:temperamentKeyFor(type);
  return Object.entries(temperamentLabels).filter(([key])=>!fixed||key===fixed);
}
export function readTemperament(individual){
  return individual?.temperament==='brazen'?'brazen':'modest';
}
export function isBrazenRed(kind,individual){
  return kind==='red'&&readTemperament(individual)==='brazen';
}
export function isBrazenBuna(kind,individual){
  return kind==='buna'&&readTemperament(individual)==='brazen';
}
