import { drawLuckyBall } from './ball-burst.js';
import { bagEase, ballContact } from './bag-trick.js';
import { drawOutfitGift } from '../outfit-gift.js';

export function drawLuckyBag(ctx,reaction,x,y,baby){
  drawOutfitGift(ctx,reaction,x,y,baby,tools=>drawPaperBag(ctx,tools,reaction.giftFrame?.bag),false);
}

export function drawExplosionObservation(ctx){
  const changeAt=2.15,hitAt=changeAt+ballContact;
  ctx.save();
  ctx.scale(.61,.61);
  drawLuckyBag(ctx,{age:hitAt+.145,change:{first:true,changeAt,duration:10},
    parcel:{trick:true,bagX:105,base:367,unit:1,hitAt,burst:{x:183,y:160,still:true}}},0,0,false);
  ctx.restore();
}

function drawPaperBag(ctx,{shape,spark,unit,progress,a,r,parcel},bag){
  if(!parcel)return;
  const {base,bagX:mid}=parcel,land=progress(a/.58),u=progress((a-(r.changeAt-.53))/.53);
  const open=u*u*(3-2*u),b=Math.sin(Math.PI*u);
  const t=a-r.changeAt;
  const fade=parcel.trick?1-bagEase((a-(parcel.burst?parcel.hitAt+.14:r.duration-.44))/.44):progress((3.55-a)/.65);
  ctx.translate(mid,base);ctx.scale(unit,unit);
  if(parcel.burst)drawLuckyBall(ctx,parcel,mid,t,spark);
  if(!fade)return;
  ctx.globalAlpha*=progress(a/.13)*fade;
  ctx.fillStyle='#39292630';ctx.beginPath();ctx.ellipse(0,1,58,8,0,0,Math.PI*2);ctx.fill();
  if(bag){
    ctx.translate(bag.dx,bag.dy-47);
    if(Math.abs(bag.j)>.47){
      ctx.strokeStyle='#674736ad';ctx.lineWidth=3.3;
      for(const s of [-1,1]){
        ctx.beginPath();ctx.moveTo(s*66,-22);ctx.quadraticCurveTo(s*73,0,s*66,19);ctx.stroke();
      }
    }
    ctx.rotate(bag.angle);
    ctx.translate(0,47);
  }
  ctx.translate(0,-90*(1-land)**2-5*Math.sin(progress((a-.58)/.26)*Math.PI));
  ctx.scale(1+b*.022,1-0.035*Math.sin(progress((a-.58)/.26)*Math.PI));
  // The rear lip bows away as the front one relaxes. Both handles follow the paper.
  const rise=3+10*open,drop=1+8*open;
  const back=-94-rise,front=-94+drop;
  const L='-51 -94',R='43 -94',A='-39 '+back,B='55 '+back;
  const rim='M'+L+' Q-4 '+(-94+2*drop)+' '+R;
  const handle=(x,y,height,lean)=>{
    const cord='M'+(x-24)+' '+y+' c0 '+(-height)+' '+(48+lean)+' '+(-height)+' 48 0';
    shape(cord,'transparent',7,'#603528');
    shape(cord,'transparent',3.2,'#ffd27c');
  };
  handle(8,back+3,47+open*3,0);
  shape('M'+R+' L'+B+' L58 -9 L43 0Z','#b23732',3.4);
  shape('M'+R+' L'+B+' L51 -81Z','#812d29',0);
  shape('M51 -79 L52 -17 L57 -10','transparent',1.6,'#872e29');
  shape(rim+' L'+B+' Q8 '+(back-3*open)+' '+A+' Z','#682e25',3.2);
  if(open>0){
    ctx.save();ctx.globalAlpha*=open;
    shape('M-39 '+(back+2)+' Q7 '+(back-1)+' 51 '+(back+2)+' L44 '+(back+6)+' Q4 '+(back+3)+' -35 '+(back+6)+'Z','#cc5440',0);
    shape('M-48 -94 L-39 '+(back+2)+' L-32 -93Z M40 -93 L51 '+(back+2)+' L46 -93Z','#a64434',0);
    ctx.restore();
  }
  const panel=rim+' L43 0 Q-7 4 -51 0Z';
  shape(panel,'#fff5dc',0);
  shape(rim+' L43 '+(-74+open*4)+' Q-4 '+(-59+open*4)+' -51 '+(-74+open*4)+' Z','#d1443f',0);
  shape('M-50 '+(-74+open*4)+' Q-5 '+(-59+open*4)+' 42 '+(-74+open*4),'transparent',2.6,'#efbd65');
  shape('M-51 -24 Q-17 -8 43 -23 L43 0 Q-7 4 -51 0Z','#cf413a',0);
  shape(panel,'transparent',3.5);
  ctx.save();ctx.translate(-4,-43);
  shape('M-28 0 Q-30 -28 0 -29 Q28 -29 29 0 Q29 28 0 29 Q-29 29 -28 0Z','#fff6d8',3,'#dfad52');
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 42px "Noto Serif CJK JP",serif';ctx.fillStyle='#ba312b';ctx.fillText('福',0,0);
  ctx.restore();
  const anchor=front+10-drop*.26;
  for(const x of [-28,20]){
    ctx.fillStyle='#ffe09a';ctx.strokeStyle='#6d3023';ctx.lineWidth=1.8;
    ctx.beginPath();ctx.arc(x,anchor,4.3,0,2*Math.PI);ctx.fill();ctx.stroke();
  }
  handle(-4,anchor,48-7*open,0);
  if(b>0){spark(-46,-101-31*open,1.2*b);spark(44,-100-43*open,b);spark(0,-111-56*open,1.65*b);}
}
