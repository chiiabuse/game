import { traitValue } from './individuality.js';
import { hateRules } from './emotion-config.js';

// Position is measured from the person in front of the room (the bottom edge).
export const neutralDistance={mode:'neutral'};
const approachDistance={
  mode:'approach',x:430,y:568,pose:'reach',text:'機嫌よくこちらへ近づき、短い手を差し出している。',
  lines:['ニンゲンサン！ チャル、ココ！','チャル、ココ！ オセワ、ネ？']
};
const adultProtestDistance={
  mode:'protest',x:310,y:455,pose:'stomp',text:'少し離れた場所で、涙をこらえながら抗議している。',
  lines:['イヤッ！ モーヤメッ！','チャル、イヤ！']
};
const babyProtestDistance={...adultProtestDistance,x:340,y:480};
const adultHideDistance={
  mode:'hide',x:570,y:440,pose:'crouch',text:'段ボールの陰へ下がり、こちらの手元をうかがっている。',
  lines:['……コワイ……コナイデ……','ココ……イテ、イイ……？','ナニスン……？ チャル、イヤ……','ココ、カクレル……']
};
const babyHideDistance={...adultHideDistance,x:550,y:420};

export function distanceBehavior(emotions, baby=false, individual=null) {
  const {hate:h,fear:f,satisfaction:s}=emotions;
  const timidity=traitValue(individual,'timidity')-.5;
  const hideAt=48-timidity*20;
  const protestAt=35-(traitValue(individual,'defiance')-.5)*12;
  if(h>=hateRules.strongThreshold||(f<hideAt&&h>=protestAt&&s<=25))return baby?babyProtestDistance:adultProtestDistance;
  if(f>=hideAt)return baby?babyHideDistance:adultHideDistance;
  if(s>=60&&f<30-timidity*12&&h<35)return approachDistance;
  return neutralDistance;
}
