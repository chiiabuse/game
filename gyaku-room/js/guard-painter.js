import { isBunaInfant } from './infant-kind.js';
import { guardDrop } from './baby-guard.js';
import { infantAppearance } from './infant.js';
import { needsNewbornSupport } from './newborn-carry.js';
import { limbs } from './limb-loss.js';
import { characterDimensions } from './character-painter.js';
import { babyImage, paintPlacedInfant } from './family-scene.js';

const guardRamp=(q,a,b)=>Math.max(0,Math.min(1,(q-a)/(b-a)));
const guardArch=(q,a,b)=>Math.sin(Math.PI*guardRamp(q,a,b));
function guardEase(q,a,b){
  const t=guardRamp(q,a,b);
  return t*t*(3-2*t);
}
function liftFraction(q,held){
  return held?guardEase(q,.10,.46):guardEase(q,.24,.59);
}
// Use the same sprite and arm masks as the newborn carry, rotating each
// supporting paw around its own shoulder in the mother's local coordinates.
export function guardMotion({lift:q,pos,x,held}){
  const raise=liftFraction(q,held);
  const crouch=held?guardArch(q,.07,.30)*.18:guardEase(q,.055,.23)*(1-guardEase(q,.24,.54));
  const nervous=held?guardArch(q,.035,.19):guardArch(q,.01,.115);
  const reach=Math.max(-94,Math.min(94,pos.x-x));
  const direction=reach<0?-1:1;
  const shiftX=reach*.81*crouch+guardEase(q,.53,.60)*Math.sin(q*48)*1.3-3*nervous;
  return {clip:'cradleMother',frame:0,shiftX,dip:0,tilt:direction*.105*crouch-.034*nervous,
    width:1+.055*crouch-.022*nervous,height:1-.19*crouch+.021*nervous,
    guardHands(ctx,hands,missing,w,top){
      const join=held?1:guardEase(q,.025,.22);
      const down=held?0:(1-raise)*join;
      for(const side of [-1,1]){
        if(missing&(side<0?limbs.leftArm:limbs.rightArm))continue;
        const paw=hands(side<0?limbs.rightArm:limbs.leftArm);
        if(!paw.naturalWidth)continue;
        const ax=side<0?53:153;
        ctx.save();
        ctx.translate(-w/2,top);
        ctx.scale(w/224,w/224);
        ctx.translate(-side*7*raise+down*(direction*8-side*14),down*(24-side*2)+10*(1-join));
        ctx.translate(ax+8,161);
        ctx.rotate(side*(.733*raise-.86*down-.95*(1-join)));
        ctx.drawImage(paw,-ax-8,-161-9*raise,224,240);
        ctx.restore();
      }
    }};
}
export function shieldLook(child,now){
  return {pose:isBunaInfant(child.kind)?'rise':needsNewbornSupport(child,now)?'newbornHeld':'sit',face:'surprise',bare:infantAppearance(child,now,false).bare};
}
export function prepareGuardImages(child,now){
  const look=shieldLook(child,now);
  const dead={...child,dead:true,diedAt:now};
  babyImage(child,look);
  for(const pose of ['watchLeft','watchRight'])babyImage(child,{...look,pose,face:'worried'});
  babyImage(dead,look,true);
  babyImage(dead,infantAppearance(dead,now,false));
  for(const face of ['cry','worried'])babyImage(child,{...infantAppearance(child,now,false),face});
}
export function paintGuardChild(ctx,scene,age,now,night,motherX){
  const {x,y,child,pos,floor,scale,held,lift:q}=scene;
  const landed=scene.hit&&age>=guardDrop;
  if(landed||!held&&!scene.hit&&q<.24){
    const look=infantAppearance(child,now,night);
    if(!child.dead){
      if(landed){
        look.face=age<(child.guardDamage===2?2:1.25)?'cry':'worried';
        if(child.guardDamage===2&&age>=2&&!needsNewbornSupport(child,now)){
          look.pose=motherX<floor.x?'watchLeft':'watchRight';
        }
      }
      else if(q>.15)look.face='surprise';
    }
    const point=landed?{...floor,scale:1}:pos;
    paintPlacedInfant(ctx,child,look,point,'floor',landed&&!child.dead?3*guardArch(age,guardDrop,.46):0);
    return point;
  }
  const rise=liftFraction(q,held),v=guardRamp(age,0,guardDrop);
  const unit=characterDimensions(false,null,null,scale).width/224;
  const target=y-108*unit+34;
  const point={scale:1+.07*rise*(1-v),cradle:true,
    x:x+(pos.x-x)*(1-rise)+(floor.x-x)*(1-(1-v)**1.25),
    y:pos.y+(target-pos.y)*rise-(held?4:10)*guardArch(q,held?.10:.24,held?.46:.59)
      +(floor.y-target)*v*v-9*guardArch(age,0,guardDrop),
    tilt:-.16*guardArch(q,.24,.59)-.27*guardArch(age,0,guardDrop)};
  paintPlacedInfant(ctx,child,scene.look,point,'care',0,true);
  return point;
}
