// Approved clothing only: no skin, facial features or forelock artwork.
function collapsedClothing(outline){
  const neckline='M184 151 C165 148 150 153 144 168 C137 187 136 202 119 211';
  const fabricOutline=neckline+' L119 226 H225 V145 Z';
  const fabric='<path d="'+fabricOutline+'" fill="#f8dfe4" stroke="none"/>';
  const panel='<path d="M146 173 Q161 167 176 172 Q186 182 180 192 Q173 202 156 201 Q145 200 138 194" fill="white" stroke-width="2.5"/>';
  const seams='<path d="'+neckline+'" fill="none" stroke-width="3"/><path d="M194 177 Q199 185 196 191" fill="none" stroke="#c995a5" stroke-width="2"/>';
  return '<defs><clipPath id="white-clothing-collapsed"><path d="'+outline+'"/></clipPath>'
    +'<clipPath id="white-clothing-fabric"><path d="'+fabricOutline+'"/></clipPath></defs>'
    +'<g clip-path="url(#white-clothing-collapsed)">'+fabric+panel+seams+'</g>'
    +'<g clip-path="url(#white-clothing-fabric)"><path d="'+outline+'" fill="none"/></g>';
}

function supineClothing(outline){
  const neckline='M127 47 C119 60 116 77 108 93 Q101 118 97 131';
  const fabric='<path d="'+neckline+' L97 146 H251 V33 H127 Z" fill="#f8dfe4" stroke="none"/>';
  const panel='<path d="M142 82 Q157 69 178 76 Q196 82 196 99 Q196 116 174 120 Q151 123 135 109 Q126 100 142 82Z" fill="white" stroke-width="2.5"/>';
  return '<defs><clipPath id="white-clothing-supine"><path d="'+outline+'"/></clipPath></defs>'
    +'<g clip-path="url(#white-clothing-supine)"><g transform="translate(32 7) scale(.86 .95)">'+fabric+panel
    +'<path d="'+neckline+'" fill="none" stroke-width="3"/></g></g>';
}

export function whiteBabyClothingSVG(pose,outline){
  let contents;
  if(pose==='collapsed')contents=collapsedClothing(outline);
  else if(pose==='supine')contents=supineClothing(outline);
  else{
    const panel=pose==='prone'
      ?'<path d="M62 181 Q66 206 104 207 Q142 206 146 181" fill="white" stroke-width="2.5"/>'
      :'<path d="M63 157 Q64 191 104 193 Q143 191 143 157" fill="white" stroke-width="3"/>';
    contents='<path d="'+outline+'" fill="#f8dfe4"/>'+panel;
  }
  return '<g data-white-baby-clothes="'+pose+'" stroke="#49302b">'+contents+'</g>';
}
