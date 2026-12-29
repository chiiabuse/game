// Seasonal backdrop for the existing 900 x 620 room.
export function drawNewYear(c,night){
  const tan='#bc8a55', dark='#87543a', red='#c44036',scarlet='#e95b43',green='#37644b',sage='#799450',cream='#fff8e2',gold='#e6ae46',white='#fffdf3';
  const TAU=2*Math.PI;
  c.lineCap=c.lineJoin='round';
  function at(x,y,f,s=1,r=0){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
  function draw(shape,fill,stroke,width=1.7){
    if(fill){c.fillStyle=fill;c.fill(shape)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(shape)}
  }
  function path(data,...a){draw(new Path2D(data),...a)}
  function oval(x,y,a,b,...args){const path=new Path2D();path.ellipse(x,y,a,b,0,0,TAU);draw(path,...args)}
  function dot(x,y,a,...args){oval(x,y,a,a,...args)}
  function gradient(x,y,u,v,...colors){
    const grad=c.createLinearGradient(x,y,u,v);
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color));
    return grad;
  }
  function glow(x,y,r,color){
    const light=c.createRadialGradient(x,y,2,x,y,r);
    light.addColorStop(0,color);
    light.addColorStop(1,color.slice(0,7)+'00');
    dot(x,y,r,light);
  }
  function plum(x,y,r,col=red){
    at(x,y,()=>{
      for(let i=0;i<5;i++)at(0,0,()=>oval(0,-5.2,4.6,5.2,col),1,i*TAU/5);
      dot(0,0,2.1,gold);
      for(let i=0;i<5;i++)at(0,0,()=>{path('M0 0V-4',null,'#f9c359',.78);dot(0,-4.35,.95,'#ffde8e')},1,i*TAU/5);
    },r/10,.16);
  }
  function leaf(x,y,r,a,color=green){
    at(x,y,()=>{path('M0 0 Q-15 -16 0 -38 Q15 -15 0 0',color);path('M0 -2 L0 -27',null,'#d0c68190',1.6)},r/38,a);
  }
  function sprig(x,y,z,a){
    at(x,y,()=>{
      for(let j=0;j<3;j++)at(0,0,()=>{
        for(let i=-3;i<=3;i++)at(0,0,()=>path('M0 1 L0 -'+(30-Math.abs(i)*2),null,i%2?green:'#498058',3.2),1,i*.15);
        path('M0 1 V-15',null,'#b6b35a',1.6)
      },(j===1?1:.73),(j-1)*.88)
    },z,a)
  }
  function berry(x,y,angle){
    at(x,y,()=>{
      path('M0 0Q0 -32 9 -55M1 -18L-10 -38M3 -28L16 -41',null,dark,2);
      for(const [u,v] of [[9,-55],[-9,-39],[15,-43],[1,-45],[7,-34],[-5,-28],[2,-20]]){dot(u,v,4.1,red);dot(u-1,v-1,1.5,'#fb9561')}
    },1,angle)
  }
  function orange(x,y,sz){
    at(x,y,()=>{
      oval(0,1,15,13,gradient(0,-12,2,13,'#ffd256','#f28b20','#db601b'),'#bd6723',1.35);
      path('M-9 -5Q-7 -9 -4 -8',null,'#fff1a6',2.2);
      path('M0 -10Q0 -15 -3 -17',null,green,2.5);
      leaf(0,-12,19,1.4,'#54823b');
    },sz)
  }
  function paper(x,y,r,s=1){
    at(x,y,()=>{
      path('M-7 0H9L3 12H14L7 27H19L9 46H-6L3 32H-10L-2 17H-13Z',white,'#cbbd9a',1);
      path('M3 12L-2 17H-13L-8 12Z M7 27L3 32H-10L-7 27Z','#e3dbbc')
    },s,r)
  }
  function knot(x,y,z=1){
    at(x,y,()=>{
      const shape='M0 0C-30 -31 -38 5 0 0C38 5 30 -31 0 0M0 0 Q-7 16 -23 25M0 0 Q8 17 23 25';
      path(shape,null,red,5);path(shape,null,'#f6c75a',1.25);dot(0,0,4.6,red);dot(0,0,2,gold)
    },z)
  }

  // Window, behind the game's moving snow.
  c.save();c.beginPath();
  for(let x of [105,229])for(let y of [65,178])c.rect(x,y,x===105?115:123,y===65?105:102);
  c.clip();
  c.fillStyle=night?gradient(0,65,0,276,'#283959','#51648b','#92a5b6'):gradient(0,65,0,242,'#9ec5ce','#f9d5aa','#fff2cb');
  c.fillRect(104,64,250,218);
  glow(298,116,62,night?'#fff2c784':'#ffeb97cf');
  dot(298,116,22,night?'#fff5cb':gradient(0,94,0,138,'#fb835c','#ea5341'));
  if(night){
    for(const [x,y] of [[126,108],[187,88],[204,78],[329,139],[254,93],[274,135],[168,108],[319,86],[137,134]])dot(x,y,1.4,'#fff9de');
  }
  c.save();c.globalAlpha=night ? .25 : .78;
  for(const [x,y,l] of [[246,136,1],[338,148,.63],[117,118,.68],[253,96,.47]]){
    at(x,y,()=>{path('M-36 0H32 M-16 -6H7 M0 6H47',null,'#fff9df',3.3)},l)
  }
  c.restore();
  path('M65 210Q126 182 163 128L191 128Q230 178 299 199L365 208L360 264H60Z',night?'#475c80':'#7299b1');
  path('M180 135 Q195 175 253 206L189 192L191 174L177 166Z',night?'#394973':'#6083a2');
  path('M118 172Q146 150 163 128L191 128Q212 156 240 173L209 160L213 167L187 148L190 156L174 144L149 165L157 149L142 160L145 154Z',night?'#d0dff1':'#fffaf0');
  path('M190 128Q208 153 236 171L202 151L197 153L179 136L163 130Z',night?'#f7f4db':'#ffdbc1');
  path('M86 228Q130 190 170 206Q205 216 263 181Q278 173 298 184Q330 203 365 177V281H85Z',night?'#435f77':'#91b0b4');
  path('M92 250Q132 206 200 233Q273 230 311 213Q333 206 361 213V290H92Z',night?'#293f57':'#668c86');
  for(let i=0;i<14;i++){
    let x=97+i*21,y=216+12*Math.sin(.72*i);
    oval(x,y,17,14,night?'#31485c':'#6e948e');oval(x,y-7,17,9,night?'#9eacc5':'#eef4f2');
  }
  path('M83 246Q148 216 241 242Q305 252 366 235V293H83Z',night?'#a8bdd2':'#fffdf3');
  path('M88 267Q181 224 346 268Q294 261 272 271Q190 243 88 272',night?'#93aec8':'#e0ebee');
  path('M101 190Q121 125 157 103L178 78M118 144Q128 100 116 70M137 118L172 110L206 92',null,night?'#413c4c':'#845542',5);
  path('M131 128L145 109L166 106M117 90L133 109M161 100L161 90',null,'#fffaf0',3);
  for(let [x,y,r] of [[124,128,6],[156,108,7],[143,116,4],[179,105,5],[172,88,6],[121,93,6],[198,97,4]])plum(x,y,r,'#d7595b');
  c.restore();

  // Kadomatsu at the plant's spot.
  at(82,406,()=>{
    oval(0,0,61,12,'#5b4c3531');
    sprig(-29,-88,1.8,-.66);sprig(27,-93,1.75,.54);
    for(let [x,y] of [[0,-194],[21,-169],[-21,-153]]){
      at(x,y,()=>{
        const h=-y-50;
        path('M-11 0V'+h+'H11V0',gradient(-11,0,11,0,'#709348','#9cb35c','#638341'),'#536e38',1.2);
        for(let k=37;k<h;k+=42){
          path('M-11 '+k+'q10 3 22 0',null,'#55773c',4);
          path('M-11 '+(k-1)+'q10 3 22 0',null,'#c5cb7a',2)
        }
        oval(0,0,11,20,'#e9d991','#627339',1.4);
        oval(0,-1,7.7,15,'#aea052');oval(0,3,7,10,'#dac576')
      },1,x*.004)
    }
    berry(28,-69,.4);berry(-35,-58,-.37);
    for(let i=-2;i<=2;i++)sprig(i*18,-60+3*Math.abs(i),1.35,i*.7);
    leaf(-22,-64,44,-1.2,sage);leaf(21,-65,43,1.12,sage);leaf(-11,-61,40,-.42,sage);
    path('M-43 -65Q-2 -59 43 -65L37 -6Q0 7 -37 -6Z',gradient(-43,0,40,0,'#bb864a','#e7bf70','#c69451'),tan);
    for(let i=-34;i<=34;i+=5)path('M'+i+' -59l'+(-i*.13)+' 53',null,'#98743777',1.7);
    path('M-42 -48Q0 -40 42 -48M-38 -17Q0 -8 38 -17',null,dark,4);
    path('M-41 -39Q0 -31 41 -39L40 -25Q0 -18 -40 -25Z',red);
    path('M-40 -33Q0 -25 40 -33',null,gold,2);
    plum(0,-30,11,cream);plum(20,-67,14,cream);plum(-23,-70,11,red);plum(-1,-62,17,scarlet);
  },.94);

  // Shimenawa, braided straw rope and folded paper.
  at(508,120,()=>{
    dot(0,4,48,null,'#63523220',20);
    dot(0,0,48,null,'#aa8047',21);
    dot(0,0,48,null,'#d9ac5c',17);
    for(let i=0;i<30;i++){
      at(0,0,()=>{
        path('M-6 -57Q4 -49 4 -39',null,'#ac7e40',2.5);
        path('M-3 -56Q7 -47 7 -41',null,'#f4d58a',2.2)
      },1,i*TAU/30);
    }
    for(let k of [-1,1]){
      at(k*26,44,()=>{
        path('M-7 -3L-14 46Q3 54 16 46L6 -3Z','#d7a852','#bc8e4b');
        for(let j=-3;j<=3;j++)path('M'+j+' 1L'+j*4+' 46',null,'#b6843e',1.2)
      },.87,-k*.6)
      paper(k*24,46,-k*.22,.91)
      sprig(k*16,25,1.35,k*1.2)
    }
    at(0,35,()=>{
      path('M0 0L-34 -27Q0 -58 34 -27Z',red,'#b23c2c');
      for(let i=-3;i<=3;i++)at(0,0,()=>path('M0 -3 L0 -40',null,i%2?cream:gold,3),1,i*.26)
      path('M-35 -27Q0 -59 35 -27',null,'#ebbb5d',3)
    },.89)
    leaf(-5,38,43,-1.3,sage);leaf(6,38,40,1.17,sage);
    orange(0,35,1.08);knot(0,55,.93);
  },1.06);

  // Votive plaque with a sheep for the year of the sheep.
  at(701,137,()=>{
    path('M-9 -40Q-14 -54 0 -80Q17 -58 9 -40',null,'#8c372e',4.6);
    dot(0,-80,4.5,'#a87950');
    path('M-69 -25L0 -51L69 -25V51Q69 56 63 56H-63Q-69 56 -69 50Z','#b58045','#b98d5b',1.5)
    path('M-69 -30L0 -56L69 -30V46Q69 51 63 51H-63Q-69 51 -69 45Z',gradient(0,-55,0,50,'#f7d6a3','#efc287'),'#b8884f',2)
    path('M-62 -25L0 -49L62 -25V44H-62Z',null,'#d59d65',1.6);
    dot(0,-37,4,dark);path('M0 -37V-53',null,red,3.5);
    at(-15,2,()=>{
      for(let k of [-1,1]){oval(k*14,28,4.5,9,'#8c6649');oval(k*24,19,6,5,'#80583e')}
      path('M-24 14Q-36 8 -27 -4Q-29 -15 -18 -16Q-14 -28 -2 -22Q9 -32 17 -19Q32 -16 26 -5Q37 3 27 14Q26 25 13 24Q5 32 -4 25Q-16 31 -19 22Q-27 22 -24 14Z',white,'#af8053',1.7)
      for(let k of [-1,1]){
        at(0,0,()=>{c.scale(k,1);dot(21,-4,8.8,'#b68455');path('M16 -1C17 4 30 0 26 -7Q22 -13 19 -7Q18 -4 22 -4',null,'#f8d797',2.4)})
      }
      oval(0,4,16,14,'#f0ce96');
      for(let k of [-1,1]){dot(7*k,3,2.1,'#6a4939');oval(k*11,8,3,2,'#e58c72')}
      path('M-3 9Q0 13 3 9M0 10V7',null,'#7e4e39',1.7);
      oval(-7,-9,7,5,white);oval(1,-9,7,7,white);oval(8,-9,6,5,white)
    });
    c.fillStyle='#a0392b'; c.font='bold 31px "Noto Serif CJK JP",serif';c.textAlign='center';c.fillText('未',36,13);
    plum(46,29,7);plum(-50,-15,7,red);plum(-55,1,4,cream);
  },1.02,.07)

  // Kagami mochi on a sanbo tray.
  at(837,394,()=>{
    oval(0,0,61,12,'#5b4c3524');
    path('M-38 -56H38V-6L0 0L-38 -6Z','#e7b672','#b58752');
    path('M15 -53V-2L38 -6V-53','#c69257');
    path('M-21 -27Q-22 -33 -17 -34Q-13 -43 -7 -34Q-1 -33 -1 -27Q-2 -20 -11 -22Q-20 -20 -21 -27','#946845');
    path('M-57 -57L-46 -75H45L57 -57V-48H-57Z','#ac4333','#934633');
    path('M-54 -55H55',null,gold,2.5);
    for(let i of [-1,1]){leaf(i*21,-65,42,i*1.61,green);paper(i*36,-62,-i*.25,.85)}
    path('M-44 -61L0 -36L44 -61',white,red,2);
    oval(0,-62,45,6,'#8d704e30');
    function rice(y,r,h){
      c.save();c.translate(0,y);c.scale(r,h);
      path('M-1 0C-1 -.8 -.68 -1 0 -1C.68 -1 1 -.8 1 0C1 .39 -1 .39 -1 0Z',gradient(0,-.8,0,.25,white,'#fffdf9','#e8deca'),'#b6976b',.042)
      c.restore()
    }
    rice(-73,44,32);rice(-100,32,25);
    path('M-31 -99Q0 -94 31 -99',null,red,3);
    knot(0,-96,.66);orange(0,-133,.95)
  },.93)
  if(night){
    c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(43,57,89,.18)';c.fillRect(-170,0,1200,620);c.restore();
    glow(298,116,57,'#fff3bd61');dot(298,116,21.6,'#fff7cf');
    path('M104 302L351 302L626 549L304 551Z',gradient(0,302,0,550,'#b5e1ff38','#d7e4f10c'));
  }
}
