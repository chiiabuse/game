import { lifeEase } from './life-motion.js';
import { limbs } from './limb-loss.js';
import { ribbonSVG } from './ribbon-art.js';
import { injuryStage, injurySVG } from './injury-art.js';

// The two outlines use corresponding control points. Missing parts are
// removed before drawing, never by masking a rendered character.
export function lifeOutline(a,b,progress){
  const number=/-?\d+(?:\.\d+)?/g;
  const target=b.match(number);
  let index=0;
  return a.replace(number,v=>(Number(v)*(1-progress)+Number(target[index++])*progress).toFixed(2));
}
export const sitting='M28 155 C8 139 4 117 10 92 C15 68 29 49 51 41 C40 31 47 18 56 18 C65 17 70 27 69 33 C88 27 113 26 132 32 C136 19 144 14 151 20 C162 28 155 38 151 41 C180 54 194 76 198 99 C204 124 196 144 176 158 C184 166 188 183 178 196 Q160 218 102 218 Q46 218 29 196 C23 187 22 177 24 168 C25 163 26 158 28 155Z';
const curled='M33 198 C15 189 7 173 10 152 C12 130 20 116 34 104 C36 102 38 101 40 100 C42 98 46 96 49 95 C54 92 62 90 68 89 C59 80 65 67 75 67 C85 67 90 77 87 86 C116 83 140 95 155 114 C179 114 202 134 203 160 C206 191 186 210 158 212 Q139 215 115 211 Q91 216 65 210 C59 209 52 207 47 206 C42 204 37 201 33 198Z';

// Keep the same number of control points when an ear or foot is missing.
export function restingOutline(path,missing){
  if(missing&limbs.leftEar)path=path
    .replace('C38 73 43 60 55 59 C65 58 70 68 68 74','C52 80 55 79 58 78 C61 76 65 75 68 74')
    .replace('C34 94 37 81 48 80 C59 78 64 87 61 94','C48 99 50 98 53 97 C56 96 58 95 61 94');
  if(missing&limbs.rightEar)path=path
    .replace('C137 62 146 58 155 64 C165 72 159 83 152 85','C137 76 141 78 144 80 C147 81 150 83 152 85')
    .replace('C137 83 149 78 158 85 C168 93 163 102 155 105','C141 97 144 98 147 100 C150 102 152 103 155 105');
  if(missing&limbs.leftEar)path=path.replace('C40 31 47 18 56 18 C65 17 70 27 69 33','C54 39 57 37 60 36 C62 35 65 34 69 33');
  if(missing&limbs.rightEar)path=path.replace('C136 19 144 14 151 20 C162 28 155 38 151 41','C135 33 138 34 141 36 C145 38 148 40 151 41')
    .replace('C59 80 65 67 75 67 C85 67 90 77 87 86','C71 88 74 87 78 87 C81 86 84 86 87 86');
  return path;
}

export function lifeBody(motion,missing,ribbon,damage,features,limb,outfit){
  const {curl:u}=motion;
  const layers=outfit?.resting(motion)??'';
  const m=(a,b)=>a+(b-a)*u;
  const wounds=injuryStage(damage);
  const tail=(x,y)=>missing&limbs.tail?'':'<circle cx="'+x+'" cy="'+y+'" r="11" stroke-width="3.5"/>';
  const arms=(left,right)=>(missing&limbs.leftArm?'':limb(left))+(missing&limbs.rightArm?'':limb(right));
  const bow=(x,y,a=12)=>ribbon?ribbonSVG(x,y,a):'';
  const upper=path=>restingOutline(path,missing);
  if(motion.fold){
    const h=motion.chin;
    const peek='M28 182 C9 171 4 150 9 128 C13 106 27 90 49 82 C38 73 43 60 55 59 C65 58 70 68 68 74 C88 68 112 69 134 75 C137 62 146 58 155 64 C165 72 159 83 152 85 C178 97 190 119 190 139 C207 147 211 167 208 184 C208 199 196 210 173 211 Q140 214 101 213 Q56 215 32 209 C23 207 19 200 21 194 C22 190 25 185 28 182Z';
    const low='M29 192 C12 183 5 166 9 145 C12 126 24 110 45 101 C34 94 37 81 48 80 C59 78 64 87 61 94 C85 84 116 88 138 96 C137 83 149 78 158 85 C168 93 163 102 155 105 C174 118 182 135 184 151 C199 151 211 165 211 184 C212 205 193 210 162 211 Q124 212 92 211 Q58 211 40 211 C29 211 23 207 21 202 C20 198 24 195 29 192Z';
    // 60 minutes: lift the chin from rest, then roll onto the side.
    const s=(raised,lowered,side)=>m(raised+(lowered-raised)*h,side);
    const curve=(raised,lowered,side)=>lifeOutline(lifeOutline(raised,lowered,h),side,u);
    const body=curve(upper(peek),upper(low),upper(curled));
    const left=curve('M56 190 C36 188 29 210 44 215 Q62 220 69 203','M77 198 C62 196 46 205 55 215 Q68 223 85 210','M58 193 C38 193 37 206 47 209 Q61 214 69 203');
    const right=curve('M144 190 C166 189 164 217 147 216 Q132 216 130 202','M122 198 C138 194 153 206 143 215 Q132 223 114 211','M108.3 185.8 C101 202.7 84.8 200.56 84.5 188 Q83.94 179.1 100.2 173.2');
    const foot=missing&limbs.rightLeg?'':'<g transform="translate('+s(191,195,141)+' '+s(193,197,189)+') rotate('+m(44,-45)+') scale('+s(.83,.85,1)+')">'+limb('M9 -4 C11 -17 -6 -20 -10 -6 C-14 5 -7 16 4 13 Q9 11 10 6')+'</g>';
    const head='<g transform="translate('+s(-3,-6,0)+' '+s(55,88,0)+') scale('+s(.98,.96,1)+' '+s(.92,.84,1)+')">'+features+injurySVG(wounds,'head')+'</g>';
    return tail(s(199,201,201),s(171,175,171))+'<path d="'+body+'"/>'+head+injurySVG(wounds,'body')+layers+foot+arms(left,right)+bow(s(146,148,78),s(76,96,86),s(11,8,-10));
  }
  // 50 minutes: nod off from sitting and start awake.
  const frontFoot=(missing&limbs.leftLeg?'':limb('M56 184 C60 177 72 177 75 184 C77 188 77 196 74 200 C70 206 61 205 57 200 C54 196 54 190 56 184 Z'));
  const tuck=lifeEase(u,0,.55);
  const frontLegs='<g opacity="'+(1-lifeEase(tuck,.26,.78))+'" transform="translate(104 '+(218-22*tuck)+') scale('+(1-.26*tuck)+' '+(1-.51*tuck)+') translate(-104 -190)">'+frontFoot+'</g>';
  const foot=missing&limbs.rightLeg?'':'<g transform="translate('+(m(142,141)+9*Math.sin(Math.PI*u))+' '+m(205,189)+') rotate('+m(0,-45)+')">'+limb('M9 -4 C11 -17 -6 -20 -10 -6 C-14 5 -7 16 4 13 Q9 11 10 6')+'</g>';
  const far=lifeOutline('M60 160 C42 152 43 176 57 176 Q70 175 69 164','M58 193 C38 193 37 206 47 209 Q61 214 69 203',u);
  const near=missing&limbs.rightArm?'':'<g transform="translate('+(m(151,96)-10*Math.sin(Math.PI*u))+' '+(m(166,186)-5*Math.sin(Math.PI*u))+') rotate('+m(5,150)+')">'+limb('M-9 -5 C4 -17 17 -7 11 4 Q7 12 -10 9')+'</g>';
  return tail(m(176,201),m(192,171))+'<path d="'+lifeOutline(upper(sitting),upper(curled),u)+'"/>'+frontLegs
    +'<g transform="translate(0 '+m(16,73)+')">'+injurySVG(wounds,'head')+'</g>'+injurySVG(wounds,'body')
    +features+layers+foot+(missing&limbs.leftArm?'':limb(far))+near+bow(m(143,78),m(32,86),m(12,-10));
}
