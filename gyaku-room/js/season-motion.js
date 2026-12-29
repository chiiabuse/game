import { mildLines } from './season-dialogue.js';
import { lastMotionFrame } from './daily-motion.js';
import { limbs, hasUsableArm } from './limb-loss.js';
import { seasonDurations, petalDelightAt, nutFoundAt, nutBiteAt, nutFinishedAt } from './season-activity.js';

const seasonFrames=12;
function easeSeason(a,b,t){
  const p=Math.min(1,Math.max(0,(t-a)/(b-a)));
  return p*p*(3-2*p);
}
const holdSeason=(a,b,c,d,t)=>easeSeason(a,b,t)*(1-easeSeason(c,d,t));
// Keep the resting pose in the same pane as the short speech gestures.
function mildBody(kind,missing,t){
  const seated=!!(missing&(limbs.leftLeg|limbs.rightLeg));
  const buna=kind==='buna';
  return {pose:buna?'crawl':seated?'sit':'stand',ordinary:{
    clip:null,frame:0,width:1,height:1+.008*Math.sin(4*t),tilt:0,dip:0,shiftX:buna?25:43
  }};
}

export function mildIdleFrame(phase,age,kind,missing,brazen){
  const f=mildBody(kind,missing,age);
  f.mildPhase=phase;
  if(phase==='curious'){
    f.face=brazen?'smug':'searching';
    f.text='窓の外で辺りを見回している。';
    f.ordinary.tilt=.039*Math.sin(age*1.8);
  }else if(phase==='playing'){
    f.face=brazen?'smug':'smile';
    f.text='窓の外で体を揺らしている。';
    f.ordinary.tilt=.055*Math.sin(age*3);
  }else if(phase==='bored'){
    f.face=brazen?'averted':'neutral';
    if(kind!=='buna'&&(brazen||age%16<8))f.pose='sit';
    f.text='窓の外でじっとしている。';
  }else{
    f.face=brazen?'angry':phase==='lonely'?'uneasy':'worried';
    f.text='窓の外からこちらを見上げている。';
  }
  return f;
}

function mildActionLog(n,kind,missing){
  const log=mildLines[n].log;
  const buna=kind==='buna',arms=hasUsableArm(kind,missing);
  const seated=buna||!!(missing&(limbs.leftLeg|limbs.rightLeg));
  const single=!!(missing&(limbs.leftArm|limbs.rightArm));
  if(n===15&&seated)return '体を揺らし、こちらを急かしている。';
  if(n===16&&seated)return '体を揺らしながら、部屋へ戻せと訴えている。';
  if(n===11&&seated)return '目を細め、その場でじっとしている。';
  if(n===14&&seated)return '涙目で身を縮めている。';
  if(n===8&&buna)return 'こちらに顔を向け、鳴いている。';
  if(n===5&&buna)return '体を傾け、赤く染まった葉を眺めている。';
  if(!arms){
    if(n===2)return '舞い落ちる花びらに顔を寄せている。';
    if(n===4)return '桜の下で体を伸ばしている。';
    if(n===7)return 'むっとした顔で、落ち葉に身を寄せている。';
    if(n===10)return '顔を上げ、胸を張っている。';
    if(n===14)return '涙目で座り込み、身を縮めている。';
    if(n===16)return '跳ねながら、部屋へ戻せと訴えている。';
  }
  return single?log.replace('両腕','片腕'):log;
}

// Speech IDs 02, 09 and 10 are issued only by real seasonal actions.
function mildLineFrame(n,t,kind,missing){
  const f=mildBody(kind,missing,t),o=f.ordinary;
  f.mildCue=n;
  f.text=mildActionLog(n,kind,missing);
  const seated=f.pose!=='stand';
  const open=holdSeason(.15,.92,3.15,4,t),wiggle=Math.sin(3.5*t);
  const sit=()=>{if(kind!=='buna')f.pose='sit';};
  function arms(clip,amount){
    if(!hasUsableArm(kind,missing))return;
    o.clip=seated&&clip!=='inspectCrumb'&&clip!=='swatLeft'?'restPaws':clip;
    o.frame=Math.round(lastMotionFrame*amount);
  }
  switch(n){
    case 1:
      f.face=t<.53?'puzzled':t<2.85?'delighted':'smile';
      arms('stretchOut',open);o.height+=.055*open;o.tilt=-.07*open*Math.cos(2*t);
      break;
    case 2:{
      const seasonal=seasonActionFrame('petal',t,kind,missing);
      if(kind!=='buna'&&!(missing&limbs.rightArm))seasonal.shift=22;
      return {...f,ordinary:null,seasonal,pose:seasonal.pose,face:t<1.5?'smile':t<2.85?'delighted':'smile'};
    }
    case 3:{
      f.face=t<1.45?'searching':'smug';
      const proud=holdSeason(1.26,1.9,3.5,4,t);
      arms('springOpen',proud);o.height+=.066*proud;o.tilt=.115*Math.sin(4*t)*holdSeason(0,.35,1.3,1.8,t);
      break;
    }
    case 4:
      f.face='smug';arms('stretchOut',Math.min(1,1.4*open));o.tilt=.045*wiggle*open;o.height+=.055*open;
      break;
    case 5:
      f.face='smile';o.tilt=-.13*open;
      break;
    case 6:case 7:{
      // Show the leaf only. Do not invent an acorn or start a second meal.
      const leaf=seasonActionFrame('nut',0,kind,missing);
      leaf.nut=leaf.groundNut=null;
      leaf.shift=kind==='buna'?16:29;
      const bend=holdSeason(.16,.94,2.78,3.37,t);
      leaf.tilt=(n===6?-.13:.095*wiggle)*bend;leaf.sy-=.08*bend;
      sit();
      if(n===7)arms('swatLeft',holdSeason(.16,.62,.79,1.05,t)+holdSeason(1.8,2.24,2.42,2.87,t));
      o.shiftX=0;
      return {...f,seasonal:leaf,ordinary:o.clip?o:null,face:n===6?'puzzled':'angry'};
    }
    case 8:
      f.face='smug';arms('greet',open);o.tilt=.083*open;
      break;
    case 9:
      sit();f.face=t<1.2?'delighted':'searching';
      arms('inspectCrumb',open*(.83+.17*wiggle));o.tilt=.145*Math.sin(t*2.66)*open;o.height-=.077*open;
      break;
    case 10:
      f.face='smug';arms('greet',Math.min(1,open*1.5));o.height+=.079*open;o.tilt=.066*open;
      break;
    case 11:case 12:
      if(t>=.52)sit();
      f.face=n===11?'waking':'averted';
      o.height-=.091*holdSeason(.05,.48,.57,.86,t)+.035*easeSeason(.89,1.47,t);
      o.tilt=n===11?.065*open:.118*wiggle*open;
      break;
    case 13:
      f.face='uneasy';arms('ask',open);o.height+=.058*open;o.tilt=.054*open;
      break;
    case 14:
      sit();f.face=t<.7?'uneasy':'worried';arms('restPaws',open);
      o.height-=.075*open;o.tilt=-.047*open+.01*Math.sin(t*20)*open;
      break;
    case 15:
      if(!seated)f.pose='stomp';
      f.face='angry';o.tilt=.045*Math.sin(7*t)*open;
      break;
    case 16:{
      const beat=.5-.5*Math.cos(8*t);
      f.face='outraged';arms('stretchUp',open*(.72+.28*beat));
      if(!seated)o.shiftY=-13*beat*open;
      o.height+=.054*open*(beat-.5);o.tilt=.068*open*wiggle;
      break;
    }
  }
  return f;
}

// The four-second gesture follows the visible bubble, not time since arrival.
export function mildSpeechFrame(intent,t,kind,missing,brazen){
  if(t<0||t>=4)return null;
  if(typeof intent==='number')return mildLineFrame(intent,t,kind,missing);
  const autumn=intent==='autumn',call=intent==='call'||intent==='dusk';
  const rise=holdSeason(.18,.88,2.98,3.98,t);
  const lean=holdSeason(.36,1.23,2.31,3.46,t);
  const reach=call ? .9*holdSeason(.32,.92,1.1,1.55,t)+.95*holdSeason(1.42,2,2.52,3.3,t):
    autumn?holdSeason(.91,1.75,2.11,2.96,t):.63*holdSeason(.65,1.32,1.88,2.82,t);
  const dir=autumn?-1:1;
  const face=call?(t<.35?'worried':t<3.25?(brazen?'angry':'plead'):'uneasy'):
    t<.58?'puzzled':t<1.4?'delighted':t<3.4?(autumn?'smile':'content'):'neutral';
  const seated=kind!=='buna'&&!!(missing&(limbs.leftLeg|limbs.rightLeg));
  const clip=hasUsableArm(kind,missing)?(seated?'restPaws':call?'ask':autumn?'wave':'springOpen'):null;
  const text=intent==='dusk'?'暗くなった窓の外を見回している。':
    call?'部屋に入れてほしそうに身を乗り出している。':
    autumn?'体を傾けて、赤く染まった葉を眺めている。':'春の陽気に気持ちよさそうに体を伸ばしている。';
  return {face,text,...(seated?{pose:'sit'}:{}),ordinary:{clip,frame:Math.round(reach*lastMotionFrame),dip:0,
    width:1-.018*rise,height:1+.05*rise+(call ? .034 : .014)*reach,
    tilt:dir*(call ? .046*Math.sin(3*t) : .083)*lean,shiftX:(kind==='buna'?25:43)+dir*(call?4:7)*lean}};
}
const petalFlight=[[0,110,-79],[.84,45,-6],[1.6,132,35],[2.02,201,68],[2.33,211,109],
  [2.53,211,115],[2.82,231,89],[3.38,236,130],[4,212,241]];
function petalPoint(t){
  for(let i=1;i<petalFlight.length;i++){
    const [a,x,y]=petalFlight[i-1],[b,u,v]=petalFlight[i];
    if(t<=b)return [x+(u-x)*easeSeason(a,b,t),y+(v-y)*(t-a)/(b-a)];
  }
  return petalFlight.at(-1).slice(1);
}

// The pose shown in details stays a normal standing, sitting or resting pose.
// Only the sprite renderer receives the short internal clips below.
export function seasonActionFrame(mode,t,kind,missing=0){
  const buna=kind==='buna',baby=kind==='red'||kind==='white';
  const low=!hasUsableArm(kind,missing);
  const seated=!buna&&!!(missing&(limbs.leftLeg|limbs.rightLeg));
  const reachLeft=!!(missing&limbs.rightArm)||buna;
  const f={mode,age:t,tilt:0,dx:0,dy:0,sy:1,sx:1,pose:buna?'crawl':seated?'sit':'stand',face:'neutral'};
  const duration=seasonDurations[mode];
  // Ease from the usual window position into the clear portion of a pane.
  const shift=mode==='petal'?(buna?-73:reachLeft?-76:baby?20:11):buna?16:mode==='dance'?32:29;
  f.shift=shift*holdSeason(0,.68,duration-.6,duration,t);
  if(mode==='petal'){
    const dir=reachLeft?-1:1;
    const lean=holdSeason(.42,1.05,1.06,1.79,t)*-.57+holdSeason(1.33,2.32,2.76,3.8,t);
    const reach=holdSeason(1.63,2.29,2.69,3.43,t);
    const flutter=holdSeason(2.29,2.44,2.55,2.76,t);
    f.lift=reach-.12*flutter;
    f.tilt=dir*lean*(low?.14:.092);
    f.dx=dir*lean*(low?12:6);
    f.sy=1+.025*reach-.035*flutter;
    f.face=t<.41?'neutral':t<petalDelightAt?'puzzled':t<2.7?'delighted':t<3.34?'smile':'neutral';
    const [x,y]=petalPoint(t);
    f.petal=[103+dir*(x-103)*(buna?.83:1),y+(buna?36:seated?16:0)*holdSeason(0,1.3,2.65,3.92,t),
      dir*(Math.sin(5*t)*.8+t*1.75),1-easeSeason(3.68,3.98,t)];
    f.text=t<1.6?'舞い落ちる花びらを目で追っている。':t<2.8?
      low?'花びらの方へ身を寄せている。':'花びらにそっと片手を伸ばしている。':'ひらりと飛んだ花びらを見送っている。';
  }else if(mode==='dance'){
    f.playing=holdSeason(.04,.42,5.43,5.98,t);
    f.beat=(t-.22)*Math.PI*1.8;
    f.sway=Math.sin(f.beat)*f.playing;
    f.tilt=f.sway*(buna?.124:seated?.092:.112);
    f.dx=f.sway*(buna?8:5);
    f.dy=seated||buna?0:-3.6*(.5-.5*Math.cos(2*f.beat))*f.playing;
    f.sy=1+f.playing*(.033*Math.cos(2*f.beat-.5)-.012);
    f.sx=1+(1-f.sy)*.45;
    f.face=t<.2?'neutral':t>5.48?'content':!buna&&Math.sin(f.beat*2-.5)>=-.67?'smile':'content';
    f.text=buna?'歌いながら体を左右に揺らしている。':seated?'座ったまま歌に合わせて揺れている。':'ご機嫌で歌いながら踊っている。';
  }else{
    const uncover=easeSeason(.48,1.29,t);
    const bend=holdSeason(.25,1.1,1.46,2.32,t);
    const bite=holdSeason(2.35,2.75,2.93,3.26,t)+holdSeason(3.76,4.16,4.32,4.62,t);
    const chew=holdSeason(2.91,3,3.62,3.78,t)+holdSeason(4.34,4.43,5.27,nutFinishedAt,t);
    const munch=chew*Math.sin(t*17);
    const carry=holdSeason(1.48,2.46,4.32,4.99,t),white=kind==='white';
    f.pose=buna?'crawl':low?'prone':'sit';
    f.tilt=-.08*bend+.023*munch;
    f.sy=1-.065*bend-.035*bite+.026*munch+.04*holdSeason(5.17,5.41,5.45,5.79,t);
    f.face=t<.66?'puzzled':t<1.46?'delighted':t<2.51?'neutral':bite>.6?'smile':t<5.23?'content':'smile';
    f.grip=holdSeason(.73,1.46,4.42,4.99,t);
    f.carry=carry;
    const size=1-easeSeason(4.18,4.34,t);
    const gx=buna?70:103,gy=buna?210:202;
    f.leaf=[gx-66*uncover,gy-2-19*Math.sin(Math.PI*uncover),-.45-2.15*uncover];
    if(low){
      f.tilt=-.08*bend-.11*bite+.012*munch;
      f.dx=buna?-4*bite:0;
      f.dy=(buna?4:12)*bite;
      f.sy-=bite*(buna?.035:.17);
      f.groundNut=[gx,gy-(buna?4:0)-bite*6,size,t>=nutBiteAt];
    }else f.nut=[103,198-carry*(48-(white?8:0))-bite*17,size,t>=nutBiteAt];
    f.text=t<nutFoundAt?'落ち葉の下に木の実を見つけた。':t<nutBiteAt?
      low?'木の実にそっと口を寄せている。':missing&(limbs.leftArm|limbs.rightArm)?
      '片手で木の実を拾い、口元へ運んでいる。':'両手で木の実を拾い、口元へ運んでいる。':
      t<4.28?'木の実をひとかじりし、もぐもぐしている。':
      t+1e-8<nutFinishedAt?'残りの木の実も食べている。':'木の実を食べ終えた。';
  }
  return f;
}

// Keep the existing bounded sprite cache. Decode at most one second of paws per set.
export const seasonClips={};
for(const [mode,duration] of Object.entries(seasonDurations)){
  for(let second=0;second<duration;second++){
    seasonClips[mode+second]={mode,second,frames:seasonFrames,rate:1};
  }
}
export function seasonClip(f,kind,missing){
  if(kind==='buna'||(f.mode!=='dance'&&!hasUsableArm(kind,missing)))return null;
  const second=Math.floor(f.age);
  return {clip:f.mode+second,frame:Math.floor((f.age-second)*seasonFrames),dip:0,tilt:0,width:1,height:1};
}
export function seasonLimbArt(clip,frame,missing,kind,pawPath){
  const {mode,second}=seasonClips[clip];
  const f=seasonActionFrame(mode,second+frame/seasonFrames,kind,missing);
  const base=f.pose==='sit'?16:0;
  const stepping=mode==='dance'&&!base;
  function pair(legs,inset){
    let path='';
    for(const side of [1,-1]){
      const left=side===1;
      if(missing&(legs?(left?limbs.leftLeg:limbs.rightLeg):(left?limbs.leftArm:limbs.rightArm)))continue;
      let x,y,u,v;
      if(legs){
        const lift=Math.max(0,side*f.playing*Math.sin(f.beat-.2));
        [x,y,u,v]=[69,195,67-lift*6,209-lift*10];
      }else if(mode==='petal'){
        const reaching=left===!!(missing&limbs.rightArm);
        [x,y,u,v]=reaching?[39,147+base,28-f.lift*8,163+base-43*f.lift]:[42,146+base,34+f.lift*10,163+base-f.lift*7];
      }else if(mode==='dance'){
        const high=f.playing*(.57+.43*side*Math.sin(f.beat-.36));
        [x,y,u,v]=[37,149+base,29-13*Math.sin(high*2.2),163+base-high*34];
      }else{
        u=51+33*f.grip;
        v=f.nut[1]-19+22*f.grip+6*f.carry;
        x=u-16;y=v+18*f.carry-10;
      }
      path+=pawPath(left?x:206-x,y,left?u:206-u,v,10,inset)+' ';
    }
    return path.trim();
  }
  return {base:f.pose,stepping,arms:pair(false,0),armLines:pair(false,3),
    feet:stepping?pair(true,0):'',footLines:stepping?pair(true,3):''};
}
