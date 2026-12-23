import { chooseWeighted } from './random-choice.js';

// One roll per visit, including the pair in a chase. Durations are real seconds.
// Both close-up visits finish raising the face at the same point.
export const peekVisibleAt=1.67;
const visitorPatterns=[
  {mode:'walk',weight:30,duration:4.7},
  {mode:'run',weight:15,duration:2.6},
  {mode:'stop',weight:10,duration:5.4},
  {mode:'hide',weight:8,duration:3},
  {mode:'peek',weight:9,duration:4.4},
  {mode:'chase',weight:12,duration:3.3},
  {mode:'search',weight:10,duration:7.9},
  {mode:'startle',weight:6,duration:3.4}
];

export function planWindowVisit(random){
  const pattern=chooseWeighted(visitorPatterns,random);
  const left=random()<.5;
  // Pick a safe centre once, leaving room for the lean and the startled jump.
  const place=pattern.mode==='peek'||pattern.mode==='startle'
    ?{x:(left?47:171)+random()*(left?21:28),top:149-13*random(),dir:left?1:-1}:null;
  return {...pattern,left,place,age:0};
}

export function createWindowVisits(saved){
  // Save the seed at the start of the current plan. The same plan can be rebuilt
  // on reload, without storing sprites or consuming any gameplay random draws.
  let seed,planSeed,visit,wait;
  function random(){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  }
  function schedule(first){
    planSeed=seed;
    wait=(first?10:20)*(1+random());
    visit=planWindowVisit(random);
  }
  const resume=Number.isInteger(saved?.seed)&&saved.seed>=0&&saved.seed<=0xffffffff;
  seed=resume?saved.seed:(new Date().getTime()+Math.floor(performance.now()*1000))>>>0;
  schedule(true);
  if(resume&&Number.isFinite(saved.wait)&&saved.wait>=0&&saved.wait<=40&&
      Number.isFinite(saved.age)&&saved.age>=0&&saved.age<visit.duration&&(!saved.wait||!saved.age)){
    wait=saved.wait;
    visit.age=saved.age;
  }
  function leave(){
    if(!wait)schedule(false);
  }
  function advance(seconds,speed,onPeek){
    // Only the wait uses game time. Carry fractional steps across both boundaries.
    while(seconds>0){
      if(seconds<wait){wait-=seconds;return;}
      seconds-=wait;
      wait=0;
      const remaining=(visit.duration-visit.age)*speed;
      if(visit.place&&visit.age<peekVisibleAt&&visit.age+seconds/speed>=peekVisibleAt)onPeek?.();
      if(seconds<remaining){visit.age+=seconds/speed;return;}
      seconds-=remaining;
      schedule(false);
    }
  }
  return {
    advance,leave,
    get active(){return wait?null:visit;},
    save:()=>({seed:planSeed,wait,age:visit.age})
  };
}
