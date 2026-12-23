import { chooseWeighted } from '../../random-choice.js';
import { limbs, hasUsableArm } from '../../limb-loss.js';
import { christmasCues, christmasSpeech, christmasFrame, drawChristmasEffects, sleighEnd } from './activity-motion.js';

const christmasMoments=[
  {name:'tree',weight:40,text:'ツリーの星を見上げている。',target:{x:484,y:448},start:.25,arrival:1.68},
  {name:'stocking',weight:25,text:'靴下の中をのぞき込んでいる。',target:{x:357,y:415},start:.28,arrival:1.85},
  {name:'bells',weight:25,text:'鈴を鳴らして踊っている。',outfit:true},
  {name:'sleigh',weight:10,text:'窓の向こうのサンタを見送っている。',window:true}
];
const christmasRest=60;
export const christmasActivity={
  id:'christmas-2026',
  restore(saved,elapsed){
    if(saved?.id!==this.id)return;
    const nextAt=Number.isFinite(saved.nextAt)?Math.min(saved.nextAt,elapsed+christmasRest):0;
    return {id:this.id,nextAt:Math.max(30,nextAt),sleighSeen:saved.sleighSeen===true};
  },
  plan({history,elapsed,night,worn,visitor,kind,missing,brazen,x,y},random=Math.random){
    if(elapsed<(history?.nextAt??30)||random()>=.2)return;
    const candidates=christmasMoments.filter(m=>(!m.outfit||worn)&&(!m.window||night&&!visitor&&!history?.sleighSeen));
    const choice=chooseWeighted(candidates,random);
    const buna=kind==='buna';
    const legs=!buna&&!(missing&(limbs.leftLeg|limbs.rightLeg));
    const arms=hasUsableArm(kind,missing);
    // Keep the sample timing for short walks. Allow extra travel from the far end of the room.
    let route,extra=0;
    if(choice.target){
      const target=choice.target;
      const distance=Math.hypot(target.x-x,target.y-y);
      const travel=choice.arrival-choice.start;
      extra=Math.max(0,distance/(legs?170:110)-travel);
      route={x,y,target,start:choice.start,arrival:choice.arrival,extra,distance};
    }
    const duration=choice.window?sleighEnd+1.92:5+extra;
    return {
      ...choice,route,duration,buna,legs,arms,brazen,
      observation:'christmas.'+choice.name,observeAt:christmasCues[choice.name]+extra,
      history:{id:this.id,nextAt:elapsed+christmasRest,sleighSeen:!!(history?.sleighSeen||choice.window)}
    };
  },
  move({route},age){
    if(!route)return;
    const {start,arrival,extra,x,y,target}=route;
    const progress=Math.min(1,Math.max(0,(age-start)/(arrival+extra-start)));
    const fraction=.5-.5*Math.cos(Math.PI*progress);
    return {x:x+(target.x-x)*fraction,y:y+(target.y-y)*fraction};
  },
  speech:christmasSpeech,
  frame:christmasFrame,
  draw:drawChristmasEffects
};
