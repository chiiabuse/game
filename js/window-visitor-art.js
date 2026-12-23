import { peekVisibleAt } from './window-visits.js';
import { seasonTrunk } from './season-art.js';
import { createCharacterSprites, spriteReady } from './character-sprites.js';
import { profileWalkFrames } from './profile-walk.js';

// Subtract the same trunk painted in the landscape, including the shadow underneath a walker.
const visitorMask=new Path2D('M-10 -10H260V235H-10Z '+seasonTrunk);
const visitorEase=(t,s,e)=>{
  const z=Math.max(0,Math.min(1,(t-s)/(e-s)));
  return z*z*(3-2*z);
};

export function createWindowVisitorPainter(render,onSpriteLoad){
  // Scenery never shares the player's last decoded pose. A walk loads one 12-frame set.
  const sprites=createCharacterSprites({render,onSpriteLoad});
  function sprite(pose,face='neutral',phase=0,female=false){
    const frames=pose==='walkLeft'||pose==='walkRight'?profileWalkFrames:1;
    const frame=(Math.floor(phase*frames)%frames+frames)%frames;
    sprites.resetFallback();
    return sprites.get({kind:'normal',originalKind:'normal',sex:female?'female':'male',
      face,damage:0,missing:0,dead:false},{pose,frame,frames});
  }
  // Warm the short changes of pose while the visitor is still offscreen.
  let lastVisit;
  function prepare(visit){
    const {mode}=visit;
    if(visit.place||mode==='stop'||mode==='hide'){
      sprite('stand');
      sprite('stand','blink-neutral');
      if(mode==='startle'){
        sprite('stand','surprise');
        sprite('stand','scared');
      }
    }else if(mode==='search'){
      for(const pose of ['stand','walkRight','walkLeft','watchRight','watchLeft'])sprite(pose);
    }
  }
  function peek(g,{mode,place,age:q}){
    const startled=mode==='startle';
    const {x,top,dir}=place;
    const e=(s,b)=>visitorEase(q,s,b);
    const rise=.52*e(.2,.92)+.48*e(1.08,peekVisibleAt);
    const dip=startled?e(2.64,3.02):e(3.48,4.07);
    const tilt=e(1.76,2.15)-(startled?e(2.25,2.37):e(3,3.42));
    const jump=startled?e(2.31,2.48)-e(2.48,2.76):0;
    const blink=startled?q>1.84&&q<1.96:q>2.6&&q<2.74;
    const face=startled&&q>=2.28?(q<2.75?'surprise':'scared'):blink?'blink-neutral':'neutral';
    const stagger=startled?(e(2.27,2.33)-e(2.33,2.59))*Math.sin(q*59)*1.25:0;
    const flinch=startled?3*(e(2.25,2.32)-e(2.32,2.41)):0;
    const image=sprite('stand',face);
    if(!spriteReady(image))return;
    g.globalAlpha*=.97;
    g.translate(x+dir*(4.4*tilt-4*jump-19*dip*Number(startled))+stagger,
      223-(223-top)*(rise-dip)+Math.sin(q*3.6)*.85-12*jump+flinch);
    g.rotate(dir*(.145*tilt-.09*jump-.23*dip*Number(startled)));
    g.drawImage(image,-53,-2,106,106*240/224);
  }
  function step(g,dark,x,y,image,size,hop=0,angle=0,offset=0){
    if(!spriteReady(image))return;
    g.save();
    g.fillStyle=dark?'#0e1e3560':'#4b433347';
    g.beginPath();g.ellipse(x,y,size*.36-hop*.75,2.55-hop*.19,0,0,Math.PI*2);g.fill();
    g.globalAlpha*=.9;
    g.translate(x,y-hop+offset);
    g.rotate(angle);
    g.drawImage(image,-size/2,-size*1.025,size,size*240/224);
    g.restore();
  }
  function cross(g,dark,{mode,age:q,left}){
    const rush=mode==='run',hide=mode==='hide';
    const e=(a,b)=>visitorEase(q,a,b);
    let x,rest=false;
    if(mode==='stop'){
      const coast=(t,d)=>t<0?0:t<d?t*t/(2*d):t-d/2;
      const fromRight=176+coast(1.46-q,.32)*76-coast(q-2.72,.36)*85;
      x=left?fromRight:247-fromRight;
      rest=q>=1.48&&q<2.72;
    }else if(hide){
      x=5+13*e(.2,1.14)+2*e(1.56,1.87)-15*e(2.27,2.66);
      rest=true;
    }else{
      const r=(q-.14)/(rush?2.32:4.42);
      x=left?270-293*r:-23+293*r;
    }
    const y=194-3*Math.sin((x+40)/69);
    if(rest){
      const blink=hide?q>=1.24&&q<1.36:q>=2.14&&q<2.26;
      const tilt=hide?.35*(e(.37,1.12)-e(2.24,2.62)):
        (left?-.16:.16)*(e(1.6,1.98)-e(2.3,2.64));
      step(g,dark,x,y,sprite('stand',blink?'blink-neutral':'neutral'),38,0,tilt);
    }else{
      const phase=(left?300-x:x+24)/(rush?37:29.5);
      const hop=(rush?2.9:1.25)*Math.abs(Math.sin(phase*Math.PI*2));
      step(g,dark,x,y,sprite(left?'walkLeft':'walkRight','neutral',phase),38,hop,rush?(left?-.16:.16):0);
    }
  }
  function chase(g,dark,{age:q,left}){
    const t=q-.12;
    const first=272-111*t-18*visitorEase(t,1.25,1.92);
    const gap=61-20*visitorEase(t,.45,1.21)+16*visitorEase(t,1.35,2);
    for(const follow of [true,false]){
      const pos=first+(follow?gap:0);
      const phase=(390-pos)/(follow?32:36)+(follow?.41:0);
      const bounce=Math.abs(Math.sin(phase*Math.PI*2));
      const leap=Math.sin(Math.PI*visitorEase(pos,136,181));
      const hop=3.3*bounce+(follow?3.2:7.4)*leap;
      const image=sprite(left?'walkLeft':'walkRight',follow?'alert':'smile',phase,follow);
      const x=left?pos:247-pos;
      step(g,dark,x,195+(follow?-4:3)-2*Math.sin(x/50),image,follow?36:39,hop,
        (left?-1:1)*(.14+.042*bounce-.075*leap));
    }
  }
  function search(g,dark,{age:q,left}){
    const e=(s,b)=>visitorEase(q,s,b);
    const pos=-23+110*e(.05,1.62)-34*e(2.66,3.39)+130*e(3.92,5.52)+90*e(6.46,7.74);
    const x=left?247-pos:pos;
    const y=194-3*Math.sin((x+40)/69)+7*e(2.6,3.42)-3*e(3.96,5.45);
    const turn=q>=2.42&&q<2.69||q>=3.72&&q<3.96;
    const reverse=q>=2.69&&q<3.72;
    const facingLeft=left!==reverse;
    const sniff=q>=1.52&&q<2.42||q>=3.37&&q<3.72||q>=5.46&&q<6.5;
    const stage=q<3?1.52:q<4?3.37:5.46;
    const bend=sniff?Math.sin(Math.PI*(q-stage)*2.1)**2:0;
    const phase=(reverse?180-pos:pos+30)/28;
    const pose=turn?'stand':(sniff?'watch':'walk')+(facingLeft?'Left':'Right');
    const angle=(facingLeft?-1:1)*(sniff?.11+.24*bend:turn?0:.085);
    step(g,dark,x,y,sprite(pose,'neutral',phase),40,turn||sniff?0:1.7*Math.abs(Math.sin(phase*Math.PI*2)),angle,sniff?2+.6*bend:0);
  }
  return function drawVisitor(g,dark,visit){
    g.save();
    if(lastVisit!==visit){prepare(visit);lastVisit=visit;}
    if(visit.place)peek(g,visit);
    else{
      // Match the half-pixel bleed of the cached landscape. Only distant visitors go behind the tree.
      g.translate(-.5,-.5);g.scale(248/247,216/215);
      g.clip(visitorMask,'evenodd');
      if(visit.mode==='chase')chase(g,dark,visit);
      else if(visit.mode==='search')search(g,dark,visit);
      else cross(g,dark,visit);
    }
    g.restore();
  };
}
