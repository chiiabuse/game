import { emotionDeltas } from '../emotion-config.js';
import { applyBodyDamage, physicalActionDamage } from '../vital-state.js';
import { visibleSceneBounds } from '../scene-viewport.js';

// Keep the recipient and the package inside the current zoomed viewport.
export function placeParcel(context,baby,stationary,distance=92){
  const {x,y,kind,view,canvasWidth}=context;
  const {left,right}=visibleSceneBounds(view,canvasWidth);
  const side=x>=(left+right)/2?1:-1;
  const buna=kind==='buna',unit=baby?.74:1;
  const gap=baby?105:buna?145:150;
  const space=(side>0?x-left:right-x)-gap-150*unit;
  const travel=stationary?0:Math.max(0,Math.min(space,distance*unit));
  const stop=x-side*travel,base=Math.min(598,y+36*unit);
  return {buna,baby,stationary,context,side,travel,stop,base,cx:stop-side*gap,gap,unit};
}

export function outfitChange(first,worn,opening,firstResult,name){
  return {first,worn,duration:first?5:1.2,changeAt:first?2.15:.5,
    opening:first?opening:'着替えている。',
    result:first?firstResult:name+(worn?'を着た。':'を脱いだ。')};
}

export function applyGiftTrick(p,{emotions,vitals,elapsed},impactCause,missFear){
  const deltas=impactCause?emotionDeltas.kick:[20,-30,missFear];
  ['hate','satisfaction','fear'].forEach((key,i)=>{
    emotions[key]=Math.max(0,Math.min(100,emotions[key]+deltas[i]));
  });
  if(impactCause)applyBodyDamage(vitals,physicalActionDamage('kick',p),impactCause,elapsed);
}

export function receiveOutfit(emotions){
  emotions.satisfaction=Math.min(100,emotions.satisfaction+50);
  emotions.hate=Math.max(0,emotions.hate-30);
  emotions.fear=Math.max(0,emotions.fear-40);
}

export function drawOutfitGift(ctx,{age:a,change:r,parcel},x,y,baby,drawPackage,shineOnRemoval=true){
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
  if(shine>0&&(r.worn||shineOnRemoval)){
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4+.17;
      spark(x+Math.cos(angle)*(74+68*burst)*unit,y-(113+Math.sin(angle)*(76+48*burst))*unit,shine*unit*(i%2?1:1.55));
    }
  }
  if(r.first)drawPackage({shape,spark,unit,progress,a,r,parcel});
  ctx.restore();
}
