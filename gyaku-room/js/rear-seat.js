import { limbs } from './limb-loss.js';
import { earRootsSVG } from './limb-root-art.js';
import { injurySVG } from './injury-art.js';

export function rearGear(pose,cape,pochette){
  return pose==='backSit'?(cape?'cape':'')+(pochette?'strap':''):'';
}

// The limb mask uses front-view coordinates. Mirror the seated outline and
// ear marks together. Hands, feet and the bag are hidden on the far side.
export function rearSeatSVG(outline,head,headTransform,missing,wounds,gear,tailStroke='inherit',outer=''){
  const body='<g transform="translate(208 0) scale(-1 1)"><path d="'+outline+'"/>'
    +earRootsSVG(head,headTransform,false,missing)
    +'<g transform="'+headTransform+'">'+injurySVG(wounds,'head')+'</g>'+injurySVG(wounds,'body')+'</g>';
  const strap=gear.includes('strap')
    ?'<path data-rear-strap="" d="M180 155 Q112 179 26 181" fill="none" stroke="#a79b91" stroke-width="6"/><path d="M180 155 Q112 179 26 181" fill="none" stroke="#fff9e8" stroke-width="3"/>':'';
  const cape=gear.includes('cape')
    ?'<g data-rear-cape="" stroke="#84413c" stroke-width="3"><path d="M37 141 Q105 169 171 141 Q180 172 196 196 Q155 212 104 202 Q53 212 12 196 Q28 172 37 141Z" fill="#d94b4b"/><path d="M60 154 Q56 175 43 192 M148 154 Q152 175 165 192" stroke="#ba393f" fill="none"/><path d="M36 140 Q103 161 172 140 Q175 146 170 151 Q105 173 38 151Z" fill="#ef6561"/></g>':'';
  const tail=missing&limbs.tail?'':'<circle data-rear-tail="" cx="104" cy="203" r="11" stroke="'+tailStroke+'" stroke-width="3.5"/>';
  return '<g data-pose="backSit">'+body+strap+cape+outer+tail+'</g>';
}
