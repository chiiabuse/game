import { christmasLine } from './dialogue.js';
import { prepareParcel, advanceParcel } from './parcel.js';
import { drawSpringGlove } from './spring-glove.js';
import { drawToiletMark } from '../../room-painter.js';
import { santaOutfit } from './outfit.js';

const reveal=2.15;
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
  receive(emotions){
    emotions.satisfaction=Math.min(100,emotions.satisfaction+50);
    emotions.hate=Math.max(0,emotions.hate-30);
    emotions.fear=Math.max(0,emotions.fear-40);
  },
  start(first,worn){
    return {
      first,worn,duration:first?5:1.2,changeAt:first?reveal:.5,
      opening:first?'目の前にクリスマスプレゼントが届いた。':'着替えている。',
      result:first?'プレゼントを開け、サンタ衣装に着替えた。':worn?'サンタ衣装を着た。':'サンタ衣装を脱いだ。'
    };
  },
  draw:drawChristmasGift
};

function drawChristmasGift(ctx,{age:a,change:r,parcel},x,y,baby,painter){
  const unit=baby?.74:1;
  const progress=v=>Math.max(0,Math.min(1,v));
  const burst=progress((a-r.changeAt+.2)/(r.first?1.38:.84));
  const shine=parcel?.trick?0:Math.sin(Math.PI*burst);
  function shape(d,color,width=3,stroke='#512c27'){
    const p=new Path2D(d);
    ctx.fillStyle=color;ctx.fill(p);
    if(width){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p);}
  }
  function spark(cx,cy,size){
    ctx.save();ctx.translate(cx,cy);ctx.scale(size,size);
    shape('M0 -12 Q2 -2 9 0 Q2 2 0 12 Q-2 2 -9 0 Q-2 -2 0 -12Z','#ffe378',1.4,'#fffbed');
    ctx.restore();
  }
  ctx.save();ctx.lineJoin=ctx.lineCap='round';
  if(shine>0){
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4+.17;
      spark(x+Math.cos(angle)*(74+68*burst)*unit,y-(113+Math.sin(angle)*(76+48*burst))*unit,shine*unit*(i%2?1:1.55));
    }
  }
  if(r.first){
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
  ctx.restore();
}
