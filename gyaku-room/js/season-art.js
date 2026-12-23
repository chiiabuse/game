import { seasonIds } from './season.js';

// Each landscape has its own deterministic detail. Never consume the simulation RNG.
export const seasonTrunk='M-6 222L-6 0H9Q31 60 24 97Q37 83 42 58L49 56L44 80L79 53L81 58Q59 79 39 100Q14 131 28 210Z';
const seasonTau=Math.PI*2;
// Keep only the last static sky for uncached (large or transformed) room canvases.
let recentSky;
export function seasonSky(season,night){
  if(recentSky&&recentSky.season===season&&recentSky.night===night)return recentSky.sheet;
  if(season==='autumn')maple??=new Path2D(maplePath);
  const s=seasonIds.indexOf(season), n=Number(night);
  const sheet=document.createElement('canvas');sheet.width=741;sheet.height=645;
  const c=sheet.getContext('2d');c.scale(3,3);
  let seed=42;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const color=(d,m)=>n?m:d;
  const circle=(x,y,r,col,ry=r)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,ry,0,0,seasonTau);c.fill()};
  const path=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
  const gradient=c.createLinearGradient(0,0,0,158);
  const palette=[
  ['#99cdda','#fff1d9','#394669','#958499','#a6b9a5','#635f7b','#8faf8d','#465a63'],
  ['#70bcdf','#d5f2ea','#243e61','#58799a','#79ac9b','#355371','#528e74','#234758'],
  ['#a6c9cc','#ffe5b9','#38425f','#af8179','#ba9980','#795769','#a2724c','#543e53'],
  ['#9cbacd','#edf1ee','#344664','#788fa4','#9ab3c7','#506781','#829dad','#3d576e']
  ][s];
  gradient.addColorStop(0,palette[2*n]);gradient.addColorStop(1,palette[2*n+1]);
  c.fillStyle=gradient;c.fillRect(0,0,247,215);
  if(n)for(let i=0;i<32;i++)circle(rnd()*247,rnd()*103,rnd()*.85+.4,'#fff4ce99');
  const glow=c.createRadialGradient(194,41,17,194,41,46);
  glow.addColorStop(0,'#fff5c047');glow.addColorStop(1,'#fff7cc00');
  circle(194,41,46,glow);circle(194,41,21,color('#fff6d6','#fff2c9'));
  if(s===1){
    function cloud(x,y,k){
      c.save();c.translate(x,y);c.scale(k,k);
      path('M-62 0Q-66 -15 -47 -16Q-49 -36 -34 -37C-36 -54 -20 -52 -22 -60C-20 -90 24 -87 22 -58Q42 -51 36 -34Q57 -34 55 -13Q79 -12 85 0Z',color('#fffdf0','#6e85a0'));
      path('M-62 0Q-59 -10 -37 -10Q-38 -25 -26 -26Q-34 -38 -13 -40Q-32 -28 -10 -20Q8 -36 20 -18Q47 -21 47 -8Q70 -8 85 0Z',color('#d0e7ed','#526a88'));
      c.restore()
    }
    cloud(123,91,.94);cloud(242,94,.56);
  }else {
    for(const [x,y,w] of [[73,60,34],[13,64,30],[149,77,26],[240,69,16]])circle(x,y,w,color('#fffdf378','#dbcdd22c'),2.2);
  }
  path('M-2 129 L38 82 L68 102 L117 66 L168 111 L216 86 L250 105 L250 219H-2Z',palette[4+n]);
  const bark=color('#84635a','#493c51');
  function tree(){
  path(seasonTrunk,bark);
  path('M-2 91Q40 53 93 47L100 42Q48 47 6 70Z',bark);
  }
  if(s===3){
    path('M4 121L38 82L68 102L117 66L168 111L216 86L250 105L250 117L219 105L225 114L208 102L193 113L197 106L166 122L131 98L140 112L114 87L99 102L101 93L70 116L38 99L21 114L27 102Z',color('#fffcf1','#d7e4eb'));
  }
  path('M-4 149 Q59 108 118 140 Q198 101 251 134 V216H-4Z',palette[6+n]);
  function snowyTree(){
    tree();
    // Visible limbs continue the forks hidden by the foliage in other seasons.
    path('M9 46 Q19 30 43 17 L63 1 L48 17 L80 13 L68 17 L44 21 Q26 32 18 57 Z',bark);
    path('M44 20 Q37 14 35 -2 L38 -1 Q39 10 47 17 Z M60 17 L71 5 L65 17 Z',bark);
    path('M38 56 Q60 44 65 25 Q67 36 55 49 L79 40 L93 27 L85 40 L111 32 L97 43 L75 48 Z',bark);
    path('M42 62 Q45 47 34 35 L47 46 L51 33 L49 59 Z M70 61 L98 55 L116 46 L102 56 L114 60 L96 59 L62 71 Z',bark);
    path('M22 109 Q42 96 58 95 L79 80 L63 95 L91 90 L64 99 Q31 105 20 131 Z',bark);
    path('M12 151 L-6 103 L-4 126 L12 171 Z',bark);
    const snow=color('#fffcf5','#d9e8ee');
    path('M15 35 Q16 28 24 25 Q28 21 33 22 L47 13 Q54 12 55 15 L73 13 Q78 13 77 15 L50 19 Q40 18 33 26 Q30 30 25 29 L18 36Z',snow);
    path('M11 67 Q13 60 22 59 Q25 54 33 55 Q37 50 43 52 Q49 48 53 48 Q60 42 67 43 Q74 37 81 38 Q86 39 90 36 Q96 34 101 34 L108 32 Q109 36 97 40 Q91 44 81 43 L62 50 Q53 55 44 55 Q40 59 31 59 Q26 63 18 65 Z',snow);
    path('M43 81 Q47 71 54 70 Q58 64 65 62 Q71 55 79 56 Q85 51 92 54 Q98 51 102 54 Q93 58 83 58 Q73 60 66 67 Q58 74 43 81Z',snow);
    path('M24 109 Q28 101 36 101 Q46 91 59 93 Q65 89 71 92 Q78 87 87 90 L79 94 L58 97 Q43 98 24 109Z',snow);
    path('M0 210Q9 201 18 204 Q25 199 33 204 Q39 204 44 210 L29 215H0Z',color('#f8fbef','#c0d3df'));

  }
  const leaves=[
    [['#ce8c9b','#edacb7','#f5c3cb','#ffe0dd','#fff0e8'],['#84566f','#aa728d','#c58ba7','#e4acbc','#fad4d2']],
    [['#346958','#458068','#68a076','#90b66a','#bed58b'],['#153e45','#21515a','#316368','#4b7d76','#76a68c']],
    [['#a44736','#c85b31','#dc7c35','#efaa49','#ffcb68'],['#743242','#924649','#b96047','#ce8052','#e8ab68']]
,
    [['#71929d','#88a6af','#a5bdc6','#d9e6e8','#fffdf6'],['#334f64','#46617b','#66839d','#9fb8d0','#d8e7f0']]
  ][s][n];

  function bush(x,y,r,bright){
    circle(x,y,r,leaves[bright]);
    const caps=[];
    for(let j=0;j<14;j++){
      let a=j*seasonTau/14,dx=Math.cos(a)*r*.8,dy=Math.sin(a)*r*.78;
      const rr=r*(.28+rnd()*.18);
      circle(x+dx,y+dy,rr,leaves[Math.min(4,bright+(dy<1?1:0))]);
      if(s===3&&dy<-1)caps.push([x+dx,y+dy-rr*.23,rr*.98,leaves[4],rr*.78]);
    }
    for(const cap of caps)circle(...cap);
    if(s===3)circle(x,y-r*.67,r*.87,leaves[4],r*.38);
    for(let j=0;j<10;j++)circle(x+(rnd()-.5)*r*1.65,y-rnd()*r,1+rnd()*2.5,s===3?'transparent':leaves[Math.min(4,bright+2)],1+rnd()*1.5);
  }
  for(let i=0;i<15;i++)bush(i*19,155+Math.sin(i*.78)*13,14+rnd()*9,Math.floor(rnd()*2));
  path('M-5 182 Q76 154 156 177 Q190 184 252 163 V219H-5Z',s===3?color('#f7f9f4','#bacfdf'):s===2?color('#c39356','#604958'):color('#97b575','#405c58'));
  for(let i=0;i<20;i++)circle(rnd()*247,180+rnd()*36,2+rnd()*3,s===3?leaves[3]:leaves[i%5],1.4);
  if(s===3)snowyTree();else tree();
  for(const item of [[1,45,44,0],[38,50,33,1],[78,37,28,1],[8,90,25,1],[10,4,43,2],[55,5,36,2],[102,9,23,2],[242,156,29,0],[227,143,20,1],[254,115,28,2]]){
    c.save();if(s===3&&item[0]<200)c.globalAlpha=0;
    bush(...item);c.restore();
  }
  if(s===0){
    for(let [x,y,r] of [[16,51,7],[35,18,8],[64,39,6],[89,21,6],[9,78,6],[232,140,6],[46,58,5],[247,110,7],[13,29,5],[73,11,6]]){
      for(let j=0;j<5;j++)circle(x+Math.sin(j*seasonTau/5)*r*.63,y+Math.cos(j*seasonTau/5)*r*.63,r*.51,leaves[4]);
      circle(x,y,r*.23,'#dfa49a')
    }
  }
  if(s===2)for(const [x,y] of [[15,76],[46,61],[59,31],[86,53],[222,131],[237,149],[93,21],[20,12],[40,32]]){c.save();c.translate(x,y);c.rotate(rnd()*4);c.scale(1.5,1.5);c.fillStyle=leaves[0];c.fill(maple);c.restore()}
  recentSky={season,night,sheet};
  return sheet;
}
const maplePath='M0 6 L-.4 2 L-5 3 L-4 .6 L-7 -2 L-3 -1 L-4 -5 L-1 -3 L0 -8 L1.5 -3 L4 -5 L3 -1 L7 -2 L4 .6 L5 3 L.4 2 L.5 6Z';
const blossomPath='M0 6Q-6 0 -3 -5L0 -3L2 -6Q6 2 0 6';
let maple,blossom;
export function drawSeasonWeather(c,season,night,t){
  const s=seasonIds.indexOf(season), n=Number(night);
  if(s===1||s===3&&!n)return;
  if(s===0)blossom??=new Path2D(blossomPath);
  if(s===2)maple??=new Path2D(maplePath);
  const snow=s===3, count=snow?49:s===0?13:8;
  for(let i=0;i<count;i++){
    let k=(i*17%31)/31;
    const y=((i*73.1+t*(snow?14+k*26:16+k*18))%245)-15;
    const x=(i*42.6+63+Math.sin(t*.85+i*9.71)*11+y*.19)%270-10;
    c.save();c.translate(x,y);
    if(snow){
      c.globalAlpha=.52+k*.48;c.fillStyle='#fff';c.beginPath();c.arc(0,0,1+k*1.8,0,seasonTau);c.fill();
    }else{
      c.rotate(i+Math.sin(t*1.3+7*i)*1.1+t*.3);c.scale(.5+Math.abs(Math.cos(t+i))*.48,.72+k*.42);
      c.fillStyle=s===0?['#ffb9c9','#fff1f2','#f586a2'][i%3]:['#ee7b32','#fac558','#c74327'][i%3];
      c.fill(s===0?blossom:maple)
    }
    c.restore()
  }
}
