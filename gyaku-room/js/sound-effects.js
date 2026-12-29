// Numbering is independent of the voice catalog. The same switch controls both.
import { voicePriority } from './voice-rules.js';
import { kickTiming, kickWallCount } from './kick-motion.js';
import { feedingEatSeconds, feedingBites } from './feeding.js';
import { crumbBiteAt } from './crumb-motion.js';
import { attackTiming, clapTiming, defaultOpeningDuration } from './impact-timing.js';
import { ballTurnAt } from './ball-play.js';
import { roughToiletTiming, toiletDepositTime } from './toilet-state.js';
import { birthTiming } from './family.js';

const contactSounds={poke:'01',slap:'02',ballHit:'03',kick:'04',clap:'08'};
const burstWallLevels=[.82,.75,.71,.69];
const wallLevels=[1.04,.96,.9,.86];
// Seconds within the approved recordings. Start early when the transient
// is inside a clip. Both halves of the ball sound share the same cut.
const ballSplit=.588;
const soundLead={turn:.055,pluck:.064,deposit:2/30,birth:.38};
const biteCues=[
  {level:1,rate:1}, {level:.81,rate:1.08}, {level:.95,rate:.98},
  {level:.76,rate:1.04}, {level:.86,rate:1.01}
];
// Pair each impact with its cry. The last one plays to the end.
const pressCues=[
  {level:1.55,rate:1,   voice:{volume:1.04,rate:1.01,duration:.118}},
  {level:1.50,rate:1.03,voice:{volume:.96, rate:.98, duration:.109}},
  {level:1.60,rate:.99, voice:{volume:1.01,rate:1.03,duration:.121}},
  {level:1.54,rate:1.02,voice:{volume:.97, rate:.99, duration:.111}},
  {level:1.66,rate:.98, voice:{volume:1.1, rate:1}}
];

// Reference mixes used a louder voice track. Keep the existing in-game voice levels.
export const effectLevels={
  '01':1.07/1.26,'02':1.07/1.26,'03':1.07/1.26,'04':1.21/1.24,'05':1.07/1.24,
  '06':1.07/1.26,'07':1.07/1.26,'08':1.07/1.26,'09':1,'10':1.19/1.24,
  '15':.94/1.24,'16':1.04/1.24,'18':1/1.24,'21':1.12/1.24,'22':1.15/1.24,'23':1/1.24,'24':.8,'25':1.24
};
export const effectIds=Object.keys(effectLevels).sort().map(id=>'fx'+id);
const crosses=(before,after,at)=>before+1e-9<at&&after+1e-9>=at;

export function waitsForContact(r){
  if(!r||r.guard||r.bracesForClap||r.action==='pluck')return false;
  return r.action==='clap'?r.age<clapTiming.contact:!!r.pendingHit;
}

export function createGameEffects(play,releaseVoice){
  function sound(id,level=1,options){
    play({id:'fx'+id,volume:effectLevels[id]*level,...options});
  }
  function opening(action){
    if(action==='feed')sound('16');
    if(action==='ballPlay')sound('18',1.12,{duration:ballSplit});
  }
  function burst({parcel:p,age},before,dead){
    if(crosses(before,age,p.hitAt))sound('25');
    // Fatal collisions are advanced by the end sequence instead.
    if(!dead&&age>=p.hitAt){
      const offset=kickTiming.hit-p.hitAt;
      flight({kickFlight:p.flight,age:age+offset},Math.max(0,before+offset),true);
    }
  }
  function flight(r,before,explosion=!!r.giftOwner?.parcel.burst){
    if(!r.kickFlight||r.giftOwner&&!explosion)return;
    const levels=explosion?burstWallLevels:wallLevels;
    const count=kickWallCount(r.kickFlight,r.age);
    for(let i=kickWallCount(r.kickFlight,before);i<count;i++){
      sound('10',levels[Math.min(i,levels.length-1)]);
    }
    if(crosses(before,r.age,kickTiming.duration))sound('05',explosion?.84:1);
  }
  function bite(index){
    const {level,rate}=biteCues[index];
    sound('24',level,{rate});
  }
  function crumb(before,age,reply){
    for(let i=0;i<3;i++){
      if(!crosses(before,age,crumbBiteAt+i*.55))continue;
      if(i===0&&reply)releaseVoice(reply);
      bite(i);
    }
  }
  function motion(r,before){
    if(r.action==='feed'||r.action==='snack'){
      const start=r.action==='feed'?r.feeding.arrival:defaultOpeningDuration;
      if(r.meal?.bites){
        r.meal.bites.forEach((offset,i)=>{if(crosses(before,r.age,start+offset))bite(i);});
        return;
      }
      const period=feedingEatSeconds/feedingBites;
      for(let i=0;i<feedingBites;i++){
        // The mouth closes later on the reluctant first bite.
        const contact=i===0&&r.foodType==='disciplineFeed'?.68:.35;
        if(crosses(before,r.age,start+(i+contact)*period))bite(i);
      }
    }
    if(r.action==='ballPlay'&&r.ballPlay.chases&&crosses(before,r.age,ballTurnAt-soundLead.turn)){
      sound('18',1.04,{offset:ballSplit});
    }
    if(r.action==='pluck'&&crosses(before,r.age,attackTiming.pluck.contact-soundLead.pluck))sound('06');
    const clap=r.action==='clap'&&before<clapTiming.contact&&r.age>=clapTiming.contact;
    if(clap||r.pendingHit&&r.age+1e-9>=r.pendingHit.at){
      if(contactSounds[r.action])sound(contactSounds[r.action]);
      releaseVoice(r);
    }
    if(r.action==='kick')flight(r,before);
  }
  function toilet(trip,before,speed=1){
    if(!trip.rough){
      // The sound's first accent is 67 ms into the file in real time.
      // Changing game speed near contact must neither skip nor repeat it.
      const at=toiletDepositTime(trip);
      if(!trip.soundPlayed&&before<at&&trip.age+1e-9>=at-soundLead.deposit*speed){
        trip.soundPlayed=true;
        sound('21');
      }
      return;
    }
    const {contact,release,presses}=roughToiletTiming;
    const first=toiletDepositTime(trip);
    const period=(release-contact)/(presses-.5);
    for(let i=0;i<presses;i++){
      if(!crosses(before,trip.age,first+i*period))continue;
      const {level,rate,voice}=pressCues[i];
      sound('09',level,{rate});
      // The first punch and its bubble belong to the same action.
      play({id:'20',priority:voicePriority.reaction,...voice},trip);
    }
  }
  function rebuff(action,armed){
    if(action==='toss')sound('05',.8,{rate:1.15});
    else sound(armed?contactSounds.slap:contactSounds.poke,.85);
  }
  function birth(age,delta){
    // 出現途中の山に合わせる。倍速切替でも一度だけ鳴るよう判定時刻は固定。
    if(crosses(age-delta,age,birthTiming.middle-soundLead.birth))sound('23');
  }
  return {opening,motion,flight,burst,toilet,birth,rebuff,crumb,crush:()=>sound('07'),door:()=>sound('15'),clean:()=>sound('22')};
}
