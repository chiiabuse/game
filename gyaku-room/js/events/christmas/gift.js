import { christmasLine } from './dialogue.js';
import { prepareParcel, advanceParcel } from './parcel.js';
import { drawSpringGlove } from './spring-glove.js';
import { drawToiletMark } from '../../room-painter.js';
import { santaOutfit } from './outfit.js';
import { drawOutfitGift, outfitChange, receiveOutfit } from '../outfit-gift.js';

export const christmasGift={
  id:'christmas-2026',observation:'christmas.gift',outfit:santaOutfit,
  trickLabel:'プレゼントを渡す(虐)',trickObservation:'christmas.trick',prepareParcel,advanceParcel,
  label(state){
    if(!state)return 'プレゼントを渡す';
    return state.worn?'サンタ衣装を脱がせる':'サンタ衣装を着せる';
  },
  line({first,worn},buna,brazen){
    return christmasLine(first?'gift':worn?'rewear':'undress',buna,brazen);
  },
  receive:receiveOutfit,
  start(first,worn){
    return outfitChange(first,worn,'目の前にクリスマスプレゼントが届いた。','プレゼントを開け、サンタ衣装に着替えた。','サンタ衣装');
  },
  draw(ctx,reaction,x,y,baby,painter){
    drawOutfitGift(ctx,reaction,x,y,baby,tools=>drawChristmasParcel(ctx,x,y,baby,painter,tools));
  }
};

function drawChristmasParcel(ctx,x,y,baby,painter,{shape,spark,unit,progress,a,r,parcel}){
  const land=progress(a/.68),open=progress((a-r.changeAt+.53)/.58),arc=Math.sin(open*Math.PI);
  const {base,cx,side,trick,outcome,hitAt}=parcel??{base:Math.min(598,y+36),cx:x+(x>450?-1:1)*(baby?111:160),side:1};
  ctx.globalAlpha*=progress(a/.15)*progress(((outcome==='punch'?hitAt+2.9:r.duration)-a)/.56);
  ctx.translate(cx,base);ctx.scale(unit*side,unit);
  ctx.fillStyle='#39292630';ctx.beginPath();ctx.ellipse(0,0,60,7,0,0,Math.PI*2);ctx.fill();
  ctx.translate(-76,-102-112*(1-land)**2-8*Math.sin(progress((a-.68)/.33)*Math.PI));
  shape('M37 54 L116 54 L116 99 Q81 107 37 99Z','#bd2d3b');
  shape('M53 58 L114 58 L114 99 L51 100Z','#dc3940',0);
  shape('M72 57 V102 H86 L87 58','#ffd66d',2);
  shape('M36 54 Q50 47 76 46 L115 50 Q125 55 115 59 Q78 67 36 57Z','#793939',2);
  ctx.save();ctx.translate(76-(trick?98:26)*open,54-70*arc+(trick?32:-7)*open);ctx.rotate(-.3*open-.35*arc);
  shape('M-4 -8 Q-44 -32 -30 -40 Q-17 -49 0 -15 Q16 -47 32 -39 Q41 -29 5 -8Z','#f4bd46');
  shape('M-9 -15 Q-33 -30 -25 -34 Q-19 -34 -9 -15 M9 -15 Q24 -38 27 -33 Q32 -29 9 -15Z','#bb7929',1.8);
  shape('M-44 -12 H44 V8 H-44Z','#ef4e4b');shape('M-9 -12 H9 V8 H-9Z','#ffcf5a',2);
  ctx.restore();
  if(outcome==='mark')drawToiletMark(ctx,painter,{x:77,y:55-open*11},1.28);
  if(outcome==='punch')drawSpringGlove(ctx,a-hitAt,parcel,unit);
  if(!trick&&open){spark(98,10,.85*open);spark(130,29,.68*open);spark(20,84,.72*open);}
}
