export const sheepOutfit=(()=>{
  const wool='#fff9e7',cream='#f0debf',horn='#e4ba8e',ink='#503027';
  const g=(s,t='')=>'<g fill="none" stroke="'+ink+'" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" transform="'+t+'">'+s+'</g>';
  const p=(d,c=wool,w=3.8,stroke=ink)=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const cap=p(`M8 68 Q-1 61 5 51 Q1 38 13 33 Q12 23 24 19 Q27 7 39 6 Q45 -6 60 -5
  Q67 -15 80 -12 Q91 -22 104 -16 Q116 -22 127 -13 Q142 -16 149 -6 Q164 -6 169 6 Q181 7 185 19 Q197 23 195 34
  Q206 40 202 52 Q209 63 199 70 Q188 71 185 60 Q174 60 171 49 Q158 52 152 41 Q138 46 129 36 Q115 43 104 33
  Q92 42 79 36 Q68 46 56 41 Q49 51 37 49 Q33 60 22 60 Q18 71 8 68 Z`)
  +p('M8 53 Q14 63 21 52 Q30 54 35 42 Q47 46 54 34 Q67 40 77 29 Q90 36 104 26 Q115 36 130 29 Q139 40 154 34 Q160 45 173 42 Q179 55 187 52 Q191 62 200 59 Q199 67 195 67 Q190 66 187 58 Q176 58 172 47 Q159 50 153 39 Q139 43 130 34 Q115 40 104 31 Q92 40 78 34 Q68 43 55 39 Q48 49 36 47 Q31 58 21 58 Q15 69 10 66 Q4 62 8 53',cream,0);
  const ear=p('M32 27 C22 18 6 18 -3 27 C-13 37 -8 46 6 44 Q17 43 25 34',wool)+p('M2 38 Q10 31 18 32 Q10 39 2 38',cream,0);
  const curl=p('M51 18 C52 3 42 -11 27 -9 C10 -7 7 16 19 25 C31 35 47 29 51 18 Z',horn,4.1)
  +p('M50 18 C48 5 34 1 30 11 Q28 15 32 19','none',4.3);
  const fleece=cap+ear+g(ear,'translate(208 0) scale(-1 1)');
  const hood=fleece+curl+g(curl,'translate(208 0) scale(-1 1)');
  const withBow=fleece+curl+g(curl,'translate(214 1) scale(-.92 .94)');
  const cape=p(`M25 128 Q12 136 17 147 Q9 160 18 168 Q13 182 26 187 Q28 199 42 198 Q51 208 64 202
  Q75 210 88 204 Q103 211 117 204 Q130 210 141 202 Q155 208 164 198 Q180 199 181 186 Q195 182 189 168 Q199 157 190 147
  Q196 135 181 128 C156 142 134 146 104 146 Q55 146 25 128 Z`)
  +p('M23 175 Q30 189 44 187 Q52 198 65 193 Q76 202 88 196 Q103 204 116 196 Q129 202 141 193 Q154 198 164 188 Q180 190 186 175 Q187 182 179 185 Q178 197 163 196 Q154 206 141 200 Q130 207 117 202 Q103 209 88 202 Q75 207 64 200 Q50 205 43 196 Q31 198 28 185 Q20 182 23 175',cream,0)
  +p('M30 129 Q54 142 104 142 Q153 142 177 129 C189 123 194 137 184 143 Q181 152 169 151 Q162 161 149 156 Q140 166 127 160 Q115 169 104 162 Q91 169 79 160 Q65 166 56 156 Q44 161 37 151 Q27 152 23 143 C13 135 20 124 30 129Z',wool,3.3);
  // Each layer uses the existing body coordinates. Leave the face and limbs to the edition's renderer.
  const tr=(art,x,y,sx=1,sy=sx)=>g(art,'translate('+x+' '+y+') scale('+sx+' '+sy+')');
  function frontLayers(kind,pose,offset,ribbon){
    const prone=pose==='prone',white=kind==='white';
    const scale=1-(prone?54:offset)/91-(white?.16:0);
    return {hat:tr(ribbon?withBow:hood,0,offset,1,prone?.75:1),
      cape:tr(cape,white?4:0,207*(1-scale),white?.96:1,scale)};
  }
  const side={hat:tr(cap+ear+g(curl,'translate(107 7)'),12,2,.91,1),cape:tr(cape,31,27,.8,.86)};
  // As the character lies down, turn the neckline with its shoulders.
  const foldedCape=u=>g(cape,'translate('+(104+70*u)+' '+(174+3*u)+') rotate('+(-85*u)+') scale('+
    (1-.64*u)+' '+(.826+.114*u)+') translate(-104 -167)');
  const low=foldedCape(1);
  const crawl={hat:tr(hood,2,82,.9,.85),cape:low};
  function profileLayers(kind){return kind==='buna'?crawl:side;}
  function fall(u){
    return foldedCape(u)+tr(hood,-5*u,16+65*u,1-.08*u,1-.21*u);
  }
  const prone=fall(1);
  const supine=g(cape,'translate(177 89) rotate(-76) scale(.55 1.41) translate(-104 -167)')+
    g(hood,'translate(74 74) rotate(-27) scale(.77) translate(-103 -89)');
  function resting({fold,chin=0,curl}){
    const dip=fold?(1-chin)*-23:0;
    const hat=tr(hood,-5+40*curl,fold?81+dip:16+58*curl,.94-.12*curl,fold?.8:.97-.15*curl);
    return (fold?tr(low,0,dip):foldedCape(curl))+hat;
  }
  return {id:'sheep',frontLayers,profileLayers,prone,supine,resting,fall,rearHat:hood,rear:cape};
})();
