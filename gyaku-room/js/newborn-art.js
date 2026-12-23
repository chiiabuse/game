import { limbs } from './limb-loss.js';

// Private room sprites. The edition supplies its own head, markings and strokes.
export function newbornBody(outlineTop,wide,air,features,limb){
  const back=wide?' C194 184 167 207 114 207 C67 207 33 190 20 153Z':' C177 188 151 207 109 208 C66 209 33 190 28 155Z';
  const arms=air?'M28 153 C5 143 -4 151 1 161 Q5 170 33 170 M177 156 C201 142 211 147 208 158 Q206 165 175 172':
    'M56 147 C75 135 86 145 81 155 Q78 162 61 164 M145 144 C130 135 118 142 124 153 Q128 159 140 161';
  const feet=air?'M58 196 Q53 214 62 216 Q72 220 77 202 M131 206 Q141 226 150 218 Q157 213 147 199':
    'M72 197 C58 180 70 168 80 175 Q88 179 90 193 M121 193 C119 180 131 166 141 175 Q149 183 138 198';
  return '<g data-newborn="'+(air?'air':'held')+'" transform="translate(104 112) rotate('+(air?-5:-54)+') scale(.89 .91) translate(-104 -112)">'
    +'<circle cx="113" cy="202" r="10" stroke-width="3.6"/><path d="'+outlineTop+back+'"/>'
    +'<g transform="translate('+(air?0:7)+' '+(wide?5:6)+')">'+features+'</g>'
    +limb(arms,air?'':arms)+limb(feet,air?'':feet)+'</g>';
}

export function cradlePaws(missing){
  return (missing&limbs.leftArm?'':'M52 152 Q59 148 68 148 C81 148 85 166 73 170 Q66 172 58 172')
    +(missing&limbs.rightArm?'':'M148 172 Q140 172 134 170 C122 166 126 148 139 148 Q147 148 154 152');
}
