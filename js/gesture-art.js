import { limbs } from './limb-loss.js';
import { gestureExpressions, gestureAvailable } from './expression-catalog.js';

// Frame zero is the held pose used by the still preview. One-shot motions
// run from the last frame to zero; periodic ones close on the held pose.
const gestureRates={heroReady:7,shyRub:5,askSoftly:5,marvel:7,turnAway:12,clenchHands:15,recoil:12,
  wipeTears:5,scanRoom:4,pumpArm:7,crossLegs:7,hideHands:5,cryShout:14,claspHands:5,shieldEyes:6,headTilt:8};
export const gestureAnimations=Object.fromEntries(Object.entries(gestureRates).map(([pose,rate])=>[pose,{rate,frames:8}]));
export function gestureFrame(pose,age){
  const index=Math.floor(Math.max(0,age)*gestureRates[pose]);
  return ['turnAway','headTilt','recoil'].includes(pose)?Math.max(0,7-index):index%8;
}
function blendPath(front,side,progress){
  const values=side.match(/-?[\d.]+/g);
  let i=0;
  return front.replace(/-?[\d.]+/g,n=>String(Math.round((+n+(values[i++]-n)*progress)*100)/100));
}
const turnOutline='M25 152 C7 135 4 112 13 88 C18 66 26 52 39 43 C28 35 30 24 39 22 C47 20 53 27 54 35 C68 29 89 25 110 29 C113 16 123 11 131 17 C140 23 137 34 132 36 C166 45 191 70 197 97 C204 124 195 147 173 159 C183 172 185 189 172 200 Q154 218 95 218 Q41 218 25 196 C16 184 18 166 25 152Z';
export function gestureDrawing(pose,frame,kind,missing){
  if(!Object.hasOwn(gestureExpressions,pose)||!gestureAvailable(pose,kind,missing))return null;
  const seat=['shieldEyes','headTilt','turnAway','wipeTears','scanRoom'].includes(pose);
  const wave=Math.sin(frame*Math.PI/4),rise=(1-Math.cos(frame*Math.PI/4))/2;
  const progress=1-frame/7;
  const result={base:seat?'sit':'stand',arms:[],back:[],head:'',features:'',whole:'',feet:[],tail:'',extra:''};
  const move=(x,y)=>'translate('+x+' '+y+')';
  const rotate=(a,x=103,y=210)=>'rotate('+a+' '+x+' '+y+')';
  function pair(d,tr='',detail=d){
    result.arms=[[d,tr,detail],[d,'translate(206 0) scale(-1 1) '+tr,detail]];
  }
  switch(pose){
    case 'shieldEyes':
      pair('M43 127 Q42 115 61 95 C68 87 78 88 82 95 C86 103 81 109 75 115 Q67 122 63 131',move(0,2*wave));
      break;
    case 'headTilt':
      result.defaultArms=true;
      result.head=rotate(13*progress,103,106);
      result.whole=rotate(2*progress);
      break;
    case 'claspHands':
      pair('M68 164 Q77 166 85 155 C92 146 103 149 103 159 L103 170 Q97 183 74 183',move(0,2*wave));
      result.head=move(0,10+2*wave);
      break;
    case 'shyRub':
      result.back=[['M37 146 C7 144 -1 125 1 106 Q2 93 16 94 L39 119',rotate(6*rise,34,145)]];
      result.arms=[['M169 144 Q179 162 188 151 Q191 143 175 134','','M169 144 Q174 153 178 154']];
      result.whole=rotate(-2+3*wave);
      break;
    case 'askSoftly':
      pair('M79 165 C97 158 107 170 101 179 Q96 186 83 181',move(-4*rise,0));
      result.features=move(-3,5);
      break;
    case 'marvel':
      pair('M65 144 C55 135 45 145 48 154 Q53 165 65 158 Q69 156 69 151',rotate(-19*rise,62,151));
      result.whole=move(0,-5*rise);
      break;
    case 'turnAway': {
      const turn=(a,b)=>blendPath(a,b,progress);
      result.arms=[
        [turn('M60 160 C42 152 43 176 57 176 Q70 175 69 164','M35 158 C20 151 14 165 24 172 Q28 175 34 174')],
        [turn('M147 160 C164 151 168 174 153 175 Q141 174 140 164','M104 160 C88 151 81 171 92 176 Q99 179 105 176')]];
      result.feet=[
        turn('M56 198 C60 191 72 191 75 198 C77 202 77 210 74 214 C70 220 61 219 57 214 C54 210 54 204 56 198 Z','M31 192 C24 188 14 193 14 201 C14 206 20 209 28 209 C34 209 39 206 41 201 C42 197 37 194 31 192 Z'),
        turn('M132 198 C135 191 147 191 151 198 C153 204 153 210 150 214 C146 219 137 220 133 214 C130 210 130 202 132 198 Z','M88 198 C81 195 71 197 68 204 C65 211 69 217 76 218 C82 220 92 217 94 212 C97 206 95 200 88 198 Z')];
      result.features=move(103-29*progress,85-8*progress)+' rotate('+(-7*progress)+') scale('+(1-.09*progress)+' 1) translate(-103 -85)';
      result.tail=move(5*progress,-4*progress);
      result.accessory=move(-20*progress,-3*progress);
      break;
    }
    case 'clenchHands':
      pair('M53 150 C70 141 78 157 67 164 Q52 172 46 156',move(1.3*wave,0));
      result.extra='M76 148 l3 -2 M78 156 l4 0 M130 148 l-3 -2 M128 156 l-4 0';
      result.features=move(.7*wave,0);
      break;
    case 'recoil':
      result.arms=[['M41 146 Q38 123 53 126 Q65 129 58 146',rotate(75*(1-progress),50,145)],['M145 148 Q163 137 167 152 Q169 165 153 164']];
      result.whole=move(0,-5*rise);
      break;
    case 'wipeTears':
      result.arms=[['M62 171 Q45 164 46 179 Q48 191 64 185'],['M138 167 Q135 145 149 146 Q163 148 155 168',rotate(-8*rise,150,165)]];
      result.features=move(-4,kind==='white'?12:28);
      result.whole=move(.9*wave,0);
      break;
    case 'scanRoom':
      result.arms=[['M46 159 Q43 139 56 140 Q69 142 64 158'],['M153 159 Q164 176 174 168 Q179 162 165 150']];
      result.features=move(10+[-26,-26,0,26,26,0,-26,-26][frame],0)+' scale(.9 1)';
      result.whole=rotate(-4+8*rise);
      break;
    case 'pumpArm':
      result.arms=[['M37 143 Q22 140 17 128 C10 114 -2 122 1 134 Q7 152 31 161 M17 128 Q9 128 12 134',rotate(16*rise,38,155),'M37 143 Q30 141 27 139'],['M165 149 Q185 145 182 162 C178 173 158 169 160 160','','M174 168 Q160 171 160 160']];
      break;
    case 'crossLegs':
      pair('M66 153 Q68 172 81 170 C93 166 83 155 75 150');
      result.whole=rotate(-5+10*rise);
      result.feet=['M90 204 Q94 211 105 220 Q112 225 117 217 Q120 213 110 203'];
      break;
    case 'hideHands':
      result.back=[['M26 126 Q11 160 42 159 L50 130'],['M26 126 Q11 160 42 159 L50 130','translate(206 0) scale(-1 1)']];
      result.whole=rotate(-5+3*rise);
      break;
    case 'cryShout':
      pair('M33 145 C19 144 9 154 13 162 Q20 171 35 160',rotate(25*rise,33,151),'M33 145 L28 145');
      result.whole=move(1.5*wave,0);
      break;
  }
  result.outline=(outline,dressed,insetEars=false)=>{
    if(pose==='turnAway'&&kind!=='white'&&!(missing&(limbs.leftEar|limbs.rightEar)))return blendPath(outline,turnOutline,progress);
    if(insetEars&&pose==='wipeTears'&&kind!=='white'&&!(missing&(limbs.leftEar|limbs.rightEar))){
      result.insetEars='M47 66 C34 47 56 36 65 53 M136 50 C149 34 169 52 156 65';
      return outline.replace(/M28 155 .*? C184 166/,'M28 155 C9 141 5 118 10 92 C16 43 54 20 101 20 C156 19 192 51 198 99 C204 124 196 144 176 158 C184 166');
    }
    if(['askSoftly','hideHands','crossLegs'].includes(pose)){
      const lower=pose==='crossLegs'?'Q175 192 115 205 L99 220 Q93 225 87 220 Q83 214 94 205 Q37 198 28 139Z':'Q173 196 119 205 Q117 219 110 218 Q105 218 103 211 Q102 218 96 218 Q88 218 87 205 Q34 196 28 139Z';
      return dressed?'M176 139 '+lower:outline.replace(/Q177 172 150 199.*$/,lower);
    }
    if(pose==='headTilt'&&!dressed&&kind!=='white'&&!(missing&(limbs.leftEar|limbs.rightEar))){
      const a=13*progress*Math.PI/180;
      const point=(x,y)=>[103+(x-103)*Math.cos(a)-(y-106)*Math.sin(a),106+(x-103)*Math.sin(a)+(y-106)*Math.cos(a)].map(n=>n.toFixed(2)).join(' ');
      return outline.replace(/M28 155 (.*?) C184 166/,(_,head)=>{
        const mid=head.slice(head.indexOf('C15 68'),head.indexOf('C180 54')).replace(/(\d+) (\d+)/g,(_,x,y)=>point(x,y));
        return 'M28 155 C8 136 6 112 '+point(10,92)+' '+mid+'C'+point(180,54)+' 196 84 198 108 C199 131 190 146 176 158 C184 166';
      });
    }
    return outline;
  };
  return result;
}
export function gestureGroup(transform,content){
  return transform&&content?'<g transform="'+transform+'">'+content+'</g>':content;
}
