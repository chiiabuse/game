// Local head coordinates. The outer character group handles rotation and scaling.
export function ribbonSVG(x,y,angle=12){
  return `<g data-accessory="ribbon" transform="translate(${x} ${y}) rotate(${angle})" fill="#ff76ce" stroke="#382330" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
    <path d="M0 0 Q-24 -21 -24 -11 Q-26 1 -22 13 Q-19 19 0 4 Q20 19 22 12 Q26 1 24 -12 Q22 -20 0 0Z"/>
    <path d="M-4 0 Q-17 -10 -10 0 L-4 3 M4 0 Q17 -10 10 0 L4 3" fill="none" stroke-width="1.6"/>
    <rect x="-4.5" y="-6" width="9" height="14" rx="2"/>
  </g>`;
}
