import { lifeOutline, restingOutline, sitting } from '../../life-body.js';
import { lifeEase } from '../../life-motion.js';
import { limbs } from '../../limb-loss.js';
import { bodyLimbRootsSVG, collapsedLimbRootsSVG, earRootsSVG } from '../../limb-root-art.js';
import { ribbonSVG } from '../../ribbon-art.js';
import { injuryStage, injurySVG } from '../../injury-art.js';

// Corresponding control points for a forward fall from the seated outline.
// Both editions supply their own details, including which strokes are visible.
const landed='M30 192 C11 184 4 166 9 144 C12 126 24 110 45 101 C34 94 37 81 48 80 C59 78 64 87 61 94 C85 84 116 88 138 96 C137 83 149 78 158 85 C168 93 163 102 155 105 C174 118 182 135 184 151 C199 151 212 165 211 184 C214 192 213 198 207 203 Q189 212 145 209 Q95 210 45 211 C32 212 24 210 21 202 C16 199 20 196 30 192Z';

export function mochiFallBody(u,missing,ribbon,damage,features,limb,clothes,outfit){
  const m=(a,b)=>a+(b-a)*u;
  const outline=lifeOutline(restingOutline(sitting,missing),restingOutline(landed,missing),u);
  const tail=missing&limbs.tail?'':'<circle cx="'+m(176,201)+'" cy="'+m(192,190)+'" r="'+m(11,10)+'" stroke-width="3.5"/>';
  const bow=ribbon?ribbonSVG(m(143,148),m(32,96)):'';
  const head='translate('+m(0,-8)+' '+m(16,104)+') rotate('+m(0,-9)+' 94 82) scale('+m(1,.88)+' '+m(1,.74)+')';
  const stage=injuryStage(damage);
  const marks=stage?'<g transform="translate('+25*u+' '+43*u+') scale('+m(1,.98)+' '+m(1,.82)+')">'+injurySVG(stage,'body')+'</g>':'';
  const roots=u>.55?collapsedLimbRootsSVG(outline,missing):
    bodyLimbRootsSVG(outline,'sit',missing)+earRootsSVG(outline,'',false,missing);
  const body='<path d="'+outline+'"/>'+(clothes?.(outline,u)??'')+marks+roots;
  const upper='<g transform="'+head+'">'+features+injurySVG(stage,'head')+'</g>';
  const lower=lifeEase(u,0,.77);
  const backFoot=missing&limbs.leftLeg?'':'<g transform="translate('+(65-20*lower)+' '+(194+4*lower)+') scale('+(1-.36*lower)+' '+(1-.8*lower)+')">'+limb('M-5 0 Q-13 18 -5 23 Q6 28 9 13 L10 1',u)+'</g>';
  const leg=missing&limbs.rightLeg?'':'<g transform="translate('+m(141,192)+' '+m(195,203)+') rotate('+(-90*u)+') scale('+m(1,.82)+')">'+limb('M-9 0 Q-13 22 0 23 Q12 22 9 0',u)+'</g>';
  const far=missing&limbs.leftArm?'':limb(lifeOutline('M54 155 Q48 167 40 179 Q46 191 56 189 L72 164','M29 193 Q9 187 2 198 Q-2 205 13 205 L37 204',u),u);
  const near=missing&limbs.rightArm?'':limb(lifeOutline('M146 163 Q153 185 165 186 Q177 186 177 176 L163 154','M111 202 Q99 219 108 222 Q120 223 123 214 L125 208',u),u);
  return tail+(u>.53?backFoot+body:body+backFoot)+leg+upper+(outfit?.fall?.(u)??'')+far+near+bow;
}
