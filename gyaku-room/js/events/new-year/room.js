// Seasonal backdrop for the existing 900 x 620 room.
export function drawNewYear(c,night){
  const red='#b94c3e', cream='#fff8e6', gold='#e5b459', white='#fffdf5';
  const pine='#486d58', bamboo='#78935a', straw='#c69b5c', wood='#ad7950';
  const tau=2*Math.PI;
  c.lineCap=c.lineJoin='round';
  function at(x,y,f,s=1,r=0){
    c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);
    f();
    c.restore();
  }
  function draw(shape,fill,stroke,width=1.7){
    if(fill){c.fillStyle=fill;c.fill(shape)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(shape)}
  }
  function path(data,...style){draw(new Path2D(data),...style)}
  function oval(x,y,a,b,...style){
    const shape=new Path2D();
    shape.ellipse(x,y,a,b,0,0,tau);
    draw(shape,...style);
  }
  function dot(x,y,r,...style){oval(x,y,r,r,...style)}
  function gradient(x,y,u,v,...colors){
    const grad=c.createLinearGradient(x,y,u,v);
    colors.forEach((color,i)=>grad.addColorStop(i/(colors.length-1),color));
    return grad;
  }
  function plum(x,y,r,color=red,angle=0){
    at(x,y,()=>{
      path('M-3 -4C-6 -12 6 -12 4 -4C11 -7 13 3 5 3C10 10 0 13 0 6C-4 13 -11 7 -5 2C-13 3 -10 -8 -3 -4Z',color);
      dot(0,0,2.4,gold);
      dot(0,-1,1,cream);
    },r/10,angle);
  }
  function leaf(x,y,length,angle,color=pine){
    at(x,y,()=>{
      path('M0 0Q-14 -12 1 -40Q13 -14 0 0',color);
      path('M0 -2Q-2 -11 1 -28',null,'#f1d69380',1.4);
    },length/40,angle);
  }
  function orange(x,y,size){
    at(x,y,()=>{
      path('M0 -11C19 -15 20 13 1 13C-19 14 -19 -14 0 -11Z',
        gradient(0,-10,2,12,'#ffbc4a','#e78629'),'#bd6c2c',1.45);
      path('M-9 -3Q-8 -6 -5 -6',null,'#ffe3a1',2.2);
      path('M0 -10Q1 -13 -2 -16',null,pine,2.6);
      path('M0 -12Q7 -23 20 -15Q11 -8 0 -12','#54814a');
    },size);
  }
  function knot(x,y,size){
    at(x,y,()=>{
      const loops='M0 0C-21 -24 -40 -1 0 0C35 0 25 -23 0 0M0 0Q-4 11 -19 18M0 0Q6 13 21 15';
      path(loops,null,red,5);
      path(loops,null,'#ffd999',1.4);
      oval(0,0,4,3.6,red);
    },size);
  }

  // The weather and visitors are drawn later, in the same four panes.
  function landscape(){
    c.save();
    c.beginPath();
    for(const x of [105,229])for(const y of [65,178])c.rect(x,y,x===105?115:123,y===65?105:102);
    c.clip();
    c.fillStyle=night?gradient(0,65,0,221,'#303f62','#536c92','#a8b7cb')
      :gradient(0,65,0,202,'#abcdd4','#f5d7b7','#ffedc7');
    c.fillRect(104,64,250,218);
    const glow=c.createRadialGradient(297,116,20,297,116,67);
    glow.addColorStop(0,night?'#fff1c784':'#ffed9aaa');
    glow.addColorStop(1,'#ffe6b300');
    dot(297,116,67,glow);
    if(!night)dot(297,116,21,gradient(0,95,0,137,'#fb926b','#e96a53'));
    path('M224 106Q236 101 243 103Q250 95 263 103L273 106ZM252 149Q264 145 272 146Q281 140 297 146Q308 144 322 149Z',
      night?'#e7e3fb30':'#fff5dfcb');
    // Fuji. Leave its crest clear of the plum blossom and the crossbar.
    path('M75 207Q138 176 172 127Q175 124 182 125L195 125C220 157 247 178 316 202V233H75Z',night?'#465a7b':'#82a3b9');
    path('M181 132Q173 157 138 195L179 181L172 194L205 181L197 154Z',night?'#394d70':'#7190ac');
    path('M125 175Q154 152 172 127Q174 124 183 125H195Q215 152 243 169L214 156L218 164L193 144L197 158L180 143L159 164L164 149Z',
      night?'#becfe2':'#fffaf3');
    path('M183 125H195Q215 152 243 169L214 156L218 164L193 144L197 158L186 138Z',night?'#e0e5f0':'#ffe2ca');
    path('M88 195Q130 180 175 202C219 228 263 174 300 186Q343 200 365 179V250H88Z',night?'#354d65':'#a1b9b6');
    path('M93 212Q121 192 169 215T270 209T362 200V264H93Z',night?'#2d435e':'#729594');
    path('M92 218Q132 196 198 220Q240 232 279 218Q321 203 365 213V290H92Z',night?'#94abc4':'#e0ebee');
    path('M89 238Q147 208 215 228Q278 246 365 228V290H89Z',night?'#b2c5d9':'#fffdf4');
    path('M185 285Q265 220 365 228V290H185Z',night?'#a1b7d0':'#ecf3f3');
    function fir(x,y,s){
      at(x,y,()=>{
        path('M-2 -19H2V1H-2Z',night?'#34455a':'#795e4e');
        path('M0 -68Q-4 -52 -13 -44L-8 -43Q-11 -35 -18 -30L-11 -29Q-14 -21 -23 -14Q0 -6 22 -14L11 -29H18L8 -43H13Z',
          night?'#344e65':'#567d76');
        path('M0 -69Q-4 -53 -13 -44Q-8 -41 -1 -46Q5 -42 13 -44Z M-11 -38L-19 -29Q-4 -26 0 -32Q10 -27 18 -29L13 -36Q5 -33 0 -39Q-6 -34 -11 -38Z M-17 -22L-24 -13Q-16 -10 -6 -14Q10 -10 23 -13L16 -22Q9 -17 1 -20Q-6 -15 -17 -22Z',
          night?'#b6c8dd':'#f8faf5');
      },s);
    }
    fir(335,236,.86);fir(311,241,.58);fir(127,229,.62);
    path('M222 281Q309 223 366 233V289H216Z',night?'#b8ccde':'#fffefa');
    path('M107 243Q139 225 183 233Q138 231 107 247ZM269 275Q316 249 362 255Q307 254 269 275Z',
      night?'#94aec7':'#dae8ea');
    // A continuous branch with shorter offshoots, buds and open flowers.
    const bark=night?'#44394b':'#885d4e';
    path('M99 156Q112 128 126 117L121 100L113 90L124 98L132 114Q148 108 156 98L185 90L158 102L146 114L161 114L138 119Q114 137 102 176Z',bark);
    path('M123 101L124 81M154 102L161 80M174 94L192 80M112 131L106 113',null,bark,2.5);
    plum(123,88,6,cream);plum(125,118,8.4,'#ce6664',.3);
    plum(148,109,6.5,cream);plum(162,97,7,'#da7070',.4);
    plum(181,90,5.3,'#cb5151');dot(161,81,3.2,'#d15c59');dot(108,118,3.1,'#c74342');
    c.restore();
  }

  function kadomatsu(){
    oval(5,0,54,9,'#5d503023');
    oval(0,-1,36,5,'#67563730');
    // The three stalks diverge from the centre of the straw barrel.
    function stalk(x,y,r){
      at(x,y,()=>{
        const h=-y-51;
        path('M-12 0V'+h+'H12V0',gradient(-12,0,12,0,'#6e8a53','#a9ba6b','#749053'),'#637c4e',1.5);
        for(let k=41;k<h;k+=44){
          path('M-12 '+k+'q11 4 24 0',null,'#587449',4);
          path('M-12 '+(k-1)+'q11 4 24 0',null,'#ced891',2);
        }
        oval(0,0,12,19,'#f3df95','#697c44',1.6);
        oval(0,.8,8.6,14,'#a39450');
        path('M-8 6Q0 -4 8 6Q6 15 0 15Q-6 15 -8 6','#dcc57b');
      },1,r);
    }
    stalk(0,-177,0);stalk(25,-142,.03);stalk(-26,-150,-.06);
    function pineBough(x,y,r,s){
      at(x,y,()=>{
        path('M-3 0Q-15 -5 -24 -18Q-26 -22 -17 -18Q-26 -35 -11 -24Q-14 -41 -5 -29Q-1 -52 5 -30Q15 -41 12 -23Q29 -34 18 -16Q34 -19 21 -10Q12 -3 4 0Z',pine);
        path('M0 0L-2 -26M-1 -4L-15 -17M1 -7L13 -21',null,'#96ae74',2.4);
      },s,r);
    }
    pineBough(-31,-84,-.64,1.13);pineBough(27,-80,.55,1.17);
    pineBough(-32,-59,-1.13,.92);pineBough(28,-60,1.36,.95);
    for(const k of [-1,1]){
      leaf(k*15,-58,48,k*.87,bamboo);
      leaf(k*24,-56,39,k*1.29,'#8ea75c');
    }
    path('M-2 -67L-20 -104M-14 -91L-29 -98M8 -66L25 -97L27 -112M23 -94L36 -101',null,'#826446',2);
    for(const [x,y] of [[-19,-104],[-28,-99],[-15,-93],[27,-111],[36,-101],[24,-99]])dot(x,y,4.8,'#bf4d3f');
    path('M-41 -59Q0 -52 41 -59L35 -6Q2 4 -35 -6Z','#dfbd80',wood);
    path('M23 -55L41 -59L35 -6L17 -3Z','#c99c60');
    path('M-33 -53L-28 -8M-26 -50L-22 -9M-13 -51L-11 -6M2 -50V-5M17 -50L15 -8M31 -52L26 -8',null,'#af814771',2.4);
    path('M-40 -48Q0 -40 40 -48M-36 -16Q0 -8 36 -16',null,'#946b46',3.2);
    path('M-39 -38Q0 -30 39 -38L38 -25Q0 -18 -38 -25Z',red);
    path('M-38 -32Q0 -24 38 -32',null,gold,2.3);
    plum(-23,-66,12,cream,.1);plum(20,-72,12.5,red,.35);plum(-1,-64,17,'#d66550',-.24);
    plum(0,-28,9,cream,.15);
  }

  function shimekazari(){
    // A small peg and a shallow shadow anchor the rope to the wall.
    dot(0,5,48,null,'#67533822',17);
    dot(0,-57,4,wood);
    dot(0,0,48,null,'#a98250',19);
    dot(0,0,48,null,'#e4be77',16);
    for(let i=0;i<21;i++){
      at(0,0,()=>{
        path('M-9 -55Q3 -61 9 -39Q-3 -36 -9 -55Z','#d6ac69','#b38a53',1.5);
        path('M-6 -54Q0 -54 5 -43',null,'#f7d993',3);
      },1,i*tau/21);
    }
    for(const k of [-1,1]){
      at(0,0,()=>{
        c.scale(k,1);
        path('M15 34Q30 48 58 64L42 83Q28 69 11 45Z','#e0b86c',straw);
        path('M21 46L48 76M27 48L54 69',null,'#bc8f52',2);
        // Shide folded over the rope.
        path('M16 39L36 43L28 58L39 60L31 75L42 78L34 94L18 91L25 79L14 76L21 62L11 60Z',white,'#cbbb9c',1.4);
        path('M11 60L28 58L39 60L21 62ZM14 76L31 75L42 78L25 79Z','#e3dbc8');
        leaf(6,38,52,1.34,pine);
        leaf(6,34,44,.93,bamboo);
        leaf(5,38,37,1.78,'#65844f');
      });
    }
    path('M0 34L-30 6Q-1 -19 30 6Z','#c65642','#a74a32');
    path('M-30 6Q-1 -19 30 6',null,gold,3);
    path('M0 32L-17 -1M0 32V-5M0 32L17 -1',null,cream,2.7);
    plum(-28,30,9,cream,.34);plum(28,33,10,red,-.18);
    orange(0,27,1.08);knot(0,49,.96);
  }

  // Ema for the year of the sheep. The cord runs through the hole to a single hook.
  function ema(){
    const plaque='M-71 -28L0 -54L71 -28V47Q71 52 66 52H-66Q-71 52 -71 47Z';
    at(3,7,()=>path(plaque,'#69513525'));
    path('M-7 -50Q-9 -68 -2 -82Q8 -87 7 -70L6 -51',null,'#994138',3.6);
    dot(0,-82,4.3,wood);
    at(0,4,()=>path(plaque,'#bf8c55','#aa7848'));
    path(plaque,gradient(0,-52,0,52,'#fae1b7','#f1cf99'),wood,2);
    path('M-64 -23L0 -47L64 -23V45H-64Z',null,'#d6ac76',1.4);
    dot(0,-36,4.8,'#92603d');
    path('M0 -36Q2 -48 6 -53M-1 -36Q-2 -44 -7 -52',null,red,3.1);
    at(-20,6,()=>{
      path('M-18 16L-16 31Q-11 34 -9 30L-8 21M8 21L11 32Q17 34 18 29L19 14','#866047','#826048');
      path('M-26 11Q-35 1 -27 -6Q-29 -19 -17 -19Q-12 -30 -2 -24Q9 -33 17 -20Q30 -20 27 -8Q36 0 27 9Q29 21 17 21Q11 30 1 24Q-8 30 -15 23Q-29 25 -26 11Z',white,'#af8053',2);
      oval(0,2,17,15,'#efd1a1');
      for(const k of [-1,1]){
        at(0,0,()=>{
          c.scale(k,1);
          oval(27,2,6.6,3.8,'#d59c69','#aa744b');
          dot(21,-6,8.3,'#e2af73','#a76c47',1.8);
          path('M16 -1C23 5 32 -8 23 -11Q17 -12 18 -6Q19 -3 22 -5',null,'#905e42',2.1);
          dot(7,1,2,'#664739');oval(11,6,3.3,2.3,'#e89782');
        });
      }
      path('M-3 7Q0 11 3 7M0 8V5',null,'#794e39',1.6);
      path('M-13 -12C-13 -19 -4 -20 -2 -17Q4 -23 8 -17Q18 -17 12 -9Q9 -6 5 -9Q0 -4 -5 -9Q-11 -6 -13 -12Z',white);
    });
    // Keep the same brush strokes on devices with different Japanese fonts.
    path('M22 -8Q36 -9 49 -10M17 2Q35 1 54 0M35 -18Q36 5 35 21M34 2Q27 13 16 18M37 2Q46 14 54 16',null,'#a54538',3.6);
    plum(49,32,7,'#c95646');plum(-51,-17,8,'#c95646',.35);plum(-56,1,4,cream);
  }

  function kagamiMochi(){
    oval(2,1,51,9,'#64543527');
    // Raised sanbo with a folded sheet of red-edged paper.
    path('M-36 -56H36V-4L11 0L-36 -4Z','#e6be87',wood);
    path('M11 -54V-1L36 -5V-54Z','#c79a66',wood,1.3);
    path('M-22 -22V-27Q-22 -32 -18 -32Q-14 -39 -10 -32Q-5 -32 -5 -27V-22Z','#956443');
    path('M-51 -58L-42 -75H44L51 -58V-47H-51Z','#ebcb94',wood);
    path('M-51 -57H51V-48H-51Z','#bd5441','#a0503b');
    path('M-47 -65L0 -36L47 -65Z',white,red,2.4);
    for(const k of [-1,1]){
      leaf(k*15,-65,40,k*1.15,pine);
      leaf(k*20,-63,37,k*1.52,bamboo);
    }
    oval(1,-61,35,5,'#8d583828');
    const rice=gradient(0,-93,0,-61,white,'#fffdf9','#ebe0cd');
    path('M-43 -72C-43 -92 -26 -101 0 -101C25 -101 43 -92 43 -72C43 -56 -43 -56 -43 -72Z',rice,'#ad9067');
    path('M-32 -99C-31 -116 -18 -126 0 -126C20 -126 32 -116 32 -99C31 -87 -31 -87 -32 -99Z',cream,'#b69669');
    path('M-33 -97Q0 -88 33 -97',null,red,2.5);
    knot(0,-92,.69);
    orange(0,-136,.92);
  }

  landscape();
  at(72,404,kadomatsu,.93);
  at(508,117,shimekazari);
  at(698,138,ema,.96,.054);
  at(841,398,kagamiMochi,.88);
  if(night){
    c.save();
    c.globalCompositeOperation='source-atop';
    c.fillStyle='rgba(43,57,89,.18)';
    c.fillRect(-170,0,1200,620);
    // Paint the moon over the night tint. Snow still passes in front of it.
    dot(297,116,21,'#fff7d7');
    c.restore();
    path('M104 302L351 302L626 549L304 551Z',gradient(0,302,0,550,'#b5e1ff38','#d7e4f10c'));
  }
}
