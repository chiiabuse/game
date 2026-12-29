import { seasonClips } from './season-motion.js';
import { stampFrame, stampFrameCount } from './stamp-motion.js';
import { isProfileWalk, profileWalkFrames, profileWalkRate } from './profile-walk.js';
import { gestureAnimations, gestureFrame } from './gesture-art.js';
import { ordinaryAnimations, lastMotionFrame } from './ordinary-motion.js';
import { jikuLaunch } from './jiku-action.js';

const spriteAnimations={
  ...gestureAnimations,...seasonClips,...ordinaryAnimations,sideMeal:{frames:lastMotionFrame+1,rate:1},
  bellyRub:{rate:10,frames:8},groom:{rate:10,frames:8},babyHero:{rate:1,frames:4},
  flail:{rate:9,frames:2},suckle:{rate:3,frames:2},threat:{rate:9,frames:2},
  sasumataThreat:{rate:9,frames:2},sasumataPlay:{rate:1,frames:8},nannare:{rate:8,frames:8}
};

// Pose priority and clock priority differ. For example, a weapon can replace
// pumpArm with heroReady while retaining the gesture's start time.
function visibleClip({pose,ordinary,caring,afterglow,moment,heroFrame,bounce,kind,weaponPlay,weaponThreat}){
  if(pose==='pumpArm'&&weaponPlay)return 'heroReady';
  if(gestureAnimations[pose])return pose;
  if(ordinary?.clip)return ordinary.clip;
  if(caring&&afterglow.step.rub)return 'bellyRub';
  if(moment==='groom'&&pose==='reach')return 'groom';
  if(heroFrame!==null)return 'babyHero';
  if(bounce&&kind!=='buna')return 'flail';
  if(weaponPlay)return 'sasumataPlay';
  if(weaponThreat)return 'sasumataThreat';
  return pose;
}

function clipClock({pose,gestureAge,t,ordinary,heroFrame,weaponPlay,playFrame,bounce,afterglow}){
  if(gestureAnimations[pose])return gestureAge??t;
  if(ordinary?.clip)return ordinary.frame;
  if(heroFrame!=null)return heroFrame;
  if(weaponPlay)return playFrame;
  if(bounce)return afterglow.age-jikuLaunch;
  return t;
}

function pawSprite({base,l,r,legs,head}){
  const points=row=>row.map(Math.round);
  const art={base,l:points(l),r:points(r),legs:legs?.map(points),head:Math.round(head)};
  return {pose:'commandPaws',frame:0,frames:1,armFrame:art,geometryKey:JSON.stringify(art),bounded:true};
}

export function characterSequence(state){
  if(state.ordinary?.sequence)return state.ordinary.sequence;
  if(state.ordinary?.paws){
    const sequence=pawSprite(state.ordinary.paws);
    sequence.upcoming=state.ordinary.nextPaws?.map(pawSprite);
    sequence.command=state.reaction;
    return sequence;
  }
  const pose=visibleClip(state);
  if(pose==='sideMeal'&&state.ordinary?.mochi){
    // Reserve the second bank of frames for the tucked arm only.
    const count=lastMotionFrame+1;
    return {pose,frame:count+state.ordinary.frame,frames:count*2,bounded:true};
  }
  const clock=clipClock(state);
  if(pose==='stomp'||pose==='protest'){
    // For a protest, each arm pose owns a full, independently timed foot cycle.
    const {reaction,missingLimbs,stampAge,t}=state;
    const frame=reaction?.scoldResponse?.stomp
      ?stampFrame(reaction.age-.2,missingLimbs,true)
      :stampFrame(stampAge??t,missingLimbs);
    return {pose,frame,frames:stampFrameCount,armFrame:pose==='protest'?clock:null,bounded:true};
  }
  if(isProfileWalk(pose)){
    const cycle=state.ordinary?.profilePhase??(state.stride?state.stride.phase/(2*Math.PI)+.25:null);
    const frame=cycle===null?Math.floor(clock*profileWalkRate(state.kind))%profileWalkFrames
      :Math.round((cycle-Math.floor(cycle))*profileWalkFrames)%profileWalkFrames;
    return {pose,frame,frames:profileWalkFrames,bounded:true};
  }
  const animation=spriteAnimations[pose];
  if(!animation)return {pose,frame:0,frames:1};
  const frame=gestureAnimations[pose]?gestureFrame(pose,clock):Math.floor(clock*animation.rate)%animation.frames;
  return {pose,frame,frames:animation.frames,bounded:!!(pose==='sideMeal'||gestureAnimations[pose]||ordinaryAnimations[pose]||seasonClips[pose])};
}
