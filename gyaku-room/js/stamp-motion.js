import { limbs } from './limb-loss.js';

// A at 3x: four alternating steps, then a short rest, repeating every 1/3 s.
// Store each distinct drawing once.
const stampHeights=[1,.95,.89,.68,.67,.4,.25,.13];
const planted=2*stampHeights.length;
export const stampFrameCount=planted+1;
// A single composite drawing for the observation book, outside the live cycle.
export const stampCardFrame=stampFrameCount;
const stampSequence=[planted,7,5,3,2,0,0,1,4,6,planted,planted];
export function stampFrame(seconds,missing=0,single=false){
  const tick=single?Math.max(0,Math.floor(seconds*60)):Math.floor(seconds*180+5+1e-7)%60;
  if(tick>=(single?12:48))return planted;
  const lift=stampSequence[tick%12];
  if(lift===planted)return planted;
  const right=single?!!(missing&limbs.leftLeg):Math.floor(tick/12)%2===1;
  return lift+(right?stampHeights.length:0);
}

export function stampFeetSVG(frame,missing,fur,detail){
  const foot=(x,bit,start)=>{
    if(missing&bit)return '';
    const card=frame===stampCardFrame;
    const h=card?1:(stampHeights[frame-start]??0);
    const up=h>=.22;
    const shape=up?'M-10 0 C-13 -8 -9 -16 0 -16 C9 -16 13 -8 10 0 Q9 10 0 10 Q-9 10 -10 0Z'
      :'M-10 -10 C-12 -4 -11 10 0 10 C11 10 12 -4 10 -10';
    const inner=up?shape:'M-10 -10 Q-11 -4 -9 1 M10 -10 Q11 -4 9 1';
    const edge=detail?`<g data-inner-boundary="limb" fill="none" stroke="${detail}" stroke-width="3.2"><path d="${inner}"/></g>`:'';
    if(card){
      const side=start===0?-1:1;
      return `<g data-stamp="${bit}" data-stamp-trail="" transform="translate(${x} 182)">
        <path d="${shape}" fill="${fur}"/>${edge}
        <g transform="scale(${side} 1)" fill="none" stroke-width="3">
          <path opacity=".42" d="M-9 26 Q-9 40 0 40 Q10 40 9 25" fill="${fur}"/>
          <path d="M-6 14v11 M1 17v14 M8 13v8"/>
          <path d="M16 34l9 -9 M20 41l11 -1 M-15 37l-6 -8"/>
        </g>
      </g>`;
    }
    const lines=h<.43?'':`<path transform="translate(${x} ${220-18*h})" d="M-5 0v7 M2 3v10 M8 1v5" fill="none" stroke-width="1.85"/>`;
    return `<g data-stamp="${bit}" transform="translate(${x} ${208-22*h})"><path d="${shape}" fill="${fur}"/>${edge}</g>${lines}`;
  };
  return foot(72,limbs.leftLeg,0)+foot(135,limbs.rightLeg,stampHeights.length);
}
