// Local character coordinates. The body, paws, gender accessories and masks
// stay in the edition's original renderer. Reuse the static SVG fragments.
export const santaOutfit=buildSantaOutfit();
function buildSantaOutfit(){
  const scarlet='#dc3940', shade='#ac2934', snow='#fffaf0', ink='#512c27';
  const group=(s,tr='')=>'<g fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.3" transform="'+tr+'">'+s+'</g>';
  const path=(d,f='none',w=3.3,s=ink)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'" stroke="'+s+'"/>';
  const star=(x,y,r)=>group(path('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10Z','#ffe489',1,'#fff7d2'), 'translate('+x+' '+y+') scale('+r+')');
  function cap(){
   return group(
   path('M25 2 Q32 -34 66 -55 Q87 -69 106 -63 Q137 -51 154 -1 Q104 -20 25 2Z',scarlet)+
   path('M104 -62 Q132 -51 152 -2 L131 -9 Q123 -42 104 -62','#c42d3b',0)+
   path('M30 0 Q43 -26 70 -37 L65 -20Z',shade,0)+
   path('M35 -7 Q56 -26 75 -34','none',3,'#9c2935')+
   path('M82 -51 Q98 -59 108 -50','none',4,'#ef6664')+
   path('M35 -9 C53 -19 104 -27 146 -15 Q161 -13 160 -4 Q165 1 159 8 Q159 18 149 18 C119 11 72 13 42 27 Q28 32 24 24 Q15 23 17 14 Q10 5 20 -2 Q21 -8 35 -9Z',snow)+
   path('M25 21 Q35 26 51 16 Q84 4 125 7 L156 10 Q156 17 149 16 Q98 7 46 24 Q30 30 25 21','#f1dcc8',0)+
   path('M26 6 Q25 1 33 0 M91 -14 Q97 -17 105 -15 M145 10 Q152 12 153 7','none',2,'#dfcaba')+
   path('M30 -8 Q24 -12 17 -8 Q8 -11 5 -3 Q-4 -1 0 8 Q-5 14 0 20 Q-1 28 9 29 Q16 37 22 30 Q34 33 36 23 Q44 18 38 9 Q40 0 33 0 Q34 -6 30 -8Z',snow)+
   path('M2 18 Q8 24 13 22 Q23 28 29 17 Q35 19 37 12 Q40 18 34 22 Q32 30 22 28 Q15 35 10 27 Q2 26 2 18','#f1dcc8',0)
   )
  }
  function bell(x,y,s=1){
   return group(path('M-6 -6 Q-8 -15 0 -14 Q8 -15 6 -6','#f7c441',2.2)+
   path('M-11 0 A11 11 0 1 1 11 0 A11 11 0 1 1 -11 0','#ffcc45',2.8)+
   path('M-9 1 Q0 11 9 -2 Q9 6 1 9 Q-8 10 -9 1','#e79427',0)+
   path('M-6 -3 Q-5 -6 -2 -6','none',3,'#fff6b4')+
   path('M0 10 V4 M-1 3 H1','none',3),'translate('+x+' '+y+') scale('+s+')')
  }
  const low=group(
   path('M164 127 Q180 131 190 150 Q226 161 222 191 Q209 209 157 202 Q146 190 161 176 Q172 153 164 127',scarlet)+
   path('M158 186 Q190 197 219 184 C228 181 231 193 221 198 Q207 207 196 203 Q179 210 165 203 Q151 207 148 197Z',snow,3)+
   path('M163 125 Q177 144 161 172 Q150 189 123 191 Q112 196 123 205 Q158 209 178 172 Q190 147 174 125 Q168 117 163 125Z',snow,3)+bell(123,200,.9)
  );
  const longerFront=group(
   path('M29 128 Q46 142 104 145 Q155 141 179 128 Q190 170 205 189 Q164 213 104 196 Q55 212 3 189 Q18 170 29 128Z',scarlet)+
   path('M20 189 Q53 197 103 182 Q149 197 189 189 Q144 218 105 193 Q50 211 20 189',shade,0)+
   path('M52 156 L45 181 M156 156 L163 181 M104 156 V195','none',3,'#ab2731')+
   group(path('M5 168 Q42 184 96 170 Q104 166 112 170 Q163 184 202 168 C211 165 215 174 208 181 Q193 188 179 188 Q171 193 161 190 Q149 194 138 190 Q120 191 104 184 Q88 191 71 190 Q60 194 48 190 Q38 193 29 188 Q16 187 1 181 C-6 176 -4 166 5 168Z',snow,3),'translate(0 16)')+path('M31 124 Q58 145 104 144 Q151 145 177 124 Q187 122 188 132 Q183 142 172 144 Q167 151 156 150 Q149 156 140 154 Q130 160 121 157 Q111 163 104 159 Q95 163 86 157 Q78 160 68 154 Q58 156 52 150 Q40 150 36 144 Q23 140 20 133 Q20 123 31 124Z',snow,3)+bell(104,161));
  const longerSide=group(
   path('M50 137 Q117 140 178 117 Q192 162 221 180 Q188 211 119 199 Q71 201 47 185Z',scarlet)+
   path('M150 162 Q181 163 207 180 M145 145 Q173 145 186 158','none',3,'#a82a37')+
   group(path('M51 155 Q147 182 217 151 Q226 150 225 160 Q221 169 210 169 Q195 179 186 177 Q172 184 164 181 Q145 187 129 181 Q107 183 96 177 Q80 178 75 172 Q54 171 47 166 Q43 158 51 155Z',snow,3),'translate(0 23)')+path('M48 133 Q83 142 133 125 Q169 116 174 111 Q188 107 187 123 Q181 134 167 132 Q154 143 140 140 Q129 146 118 144 Q97 155 84 151 Q75 155 64 151 Q42 153 42 141 Q42 136 48 133Z',snow,3)+bell(50,150,.88));
  const longerRear=group(
   path('M32 132 Q96 170 176 132 Q190 167 200 185 Q105 226 7 185 Q26 152 32 132Z',scarlet)+
   path('M54 167 L43 189 M153 167 L165 189','none',3,shade)+
   group(path('M8 166 Q104 204 198 166 Q211 163 206 177 Q199 182 189 183 Q178 192 169 190 Q153 198 142 195 Q122 203 105 198 Q85 204 72 196 Q54 199 43 192 Q27 193 20 185 Q-2 182 1 173 Q1 168 8 166Z',snow,3),'translate(0 10)')+path('M33 121 Q103 152 175 121 Q190 115 187 132 Q177 145 151 145 Q130 155 105 151 Q80 156 55 145 Q32 146 22 133 Q17 119 33 121Z',snow,3)+star(104,175,1.1));
  const hat=cap();
  const profileHat=group(hat,'translate(224 18) scale(-1 1)');
  const lowHat=group(hat,'translate(2 85) scale(.97)');
  const rearHat=group(hat,'translate(207 32) scale(-1 1)');
  const prone=low+lowHat;
  // The sleeping body rolls into a different coordinate system.
  const supine=group(low,'translate(12 -53) scale(1 .9)')+group(hat,'translate(-6 22) scale(.8)');
  const tr=(art,x,y,sx=1,sy=sx)=>group(art,'translate('+x+' '+y+') scale('+sx+' '+sy+')');
  function frontLayers(kind,pose,offset,ribbon){
    const white=kind==='white';
    const helm=tr(hat,white?2:ribbon?1:10,offset+(white?5:6));
    // Keep the trim at the feet as the neck moves down.
    const dip=pose==='prone'?54:offset;
    const scale=1-dip/91-(white?.16:0);
    const cape=tr(longerFront,white?4:0,Math.round(207*(1-scale)),white?.96:1,scale);
    return {hat:helm,cape};
  }
  function profileLayers(kind){
    if(kind==='buna')return {hat:tr(hat,13,96,.88),cape:tr(low,-12,8,.96,.96)};
    return {hat:profileHat,cape:longerSide};
  }
  function resting({fold,chin=0,curl}){
    const y=fold?(1-chin)*-20:0;
    const cape=tr(low,0,y,.98,1);
    const head=tr(hat,2+40*curl,fold?85+y:22+59*curl,1-.12*curl);
    if(fold)return cape+head;
    return '<g opacity="'+(1-curl)+'">'+tr(longerFront,0,34,1,.84)+'</g>'+
      '<g opacity="'+curl+'">'+cape+'</g>'+head;
  }
  return {id:'santa',frontLayers,profileLayers,prone,supine,resting,rearHat,rear:longerRear};
}
