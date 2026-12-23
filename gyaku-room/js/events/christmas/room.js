// Static room coordinates (900 x 620). The room painter composites furniture and visitors above this layer.
export function drawChristmasRoom(ctx,night){
  const pine='#345643', red='#b43e3d', cream='#fff1cd', gold='#f1bd53', brown='#815338';
  ctx.lineJoin=ctx.lineCap='round';

  function at(x,y,draw,scale=1,angle=0){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(scale,scale);
    draw();
    ctx.restore();
  }
  function paint(shape,fill,stroke,width=1.7){
    if(fill){ctx.fillStyle=fill;ctx.fill(shape);}
    if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke(shape);}
  }
  function path(data,...style){
    paint(new Path2D(data),...style);
  }
  function oval(x,y,rx,ry,...style){
    const shape=new Path2D();
    shape.ellipse(x,y,rx,ry,0,0,2*Math.PI);
    paint(shape,...style);
  }
  function dot(x,y,r,...style){
    oval(x,y,r,r,...style);
  }
  function glow(x,y,r,color='255,192,70',alpha=.5){
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
    for(const t of [0,.33,1])gradient.addColorStop(t,'rgba('+color+','+alpha*(1-t)**2+')');
    dot(x,y,r,gradient);
  }
  function lamp(x,y,r,k=gold){
    if(night)glow(x,y,6*r,'255,192,67',.93);
    dot(x,y,r,night?'#fff9be':k,night?'#ffde83':'#a87b38',1);
    if(night)dot(x,y,r*.56,'#fffef0');
  }

  function star(x,y,r,lit=false){
    if(lit&&night)glow(x,y,r*3);
    at(x,y,()=>{
      path('M0 -20 Q1 -21 3 -17 L7 -8 L18 -6 Q21 -5 18 -2 L10 5 L12 16 Q12 20 8 18 L0 13 L-10 18 Q-13 19 -12 15 L-10 5 L-19 -3 Q-21 -6 -17 -6 L-6 -8 Z',night&&lit?'#ffe686':'#ffda71','#b98538',1.6);
      path('M0 -14 L0 1 L-14 -3 L-4 -4 Z',cream);
    },r/20);
  }

  function bow(x,y,s){
    at(x,y,()=>{
      path('M-5 -1 Q-10 15 -23 23 L-13 23 L-10 31 Q0 22 1 3 L6 2 Q6 18 18 29 L19 21 L28 19 Q14 11 8 -1Z',red,'#883431');
      path('M0 0 Q-29 -26 -29 -10 Q-35 19 -17 12 L0 4 Q31 23 31 7 Q32 -18 22 -14 Q13 -12 0 0Z','#d65449','#953b35');
      path('M-16 -3 L-2 2 L-19 6 M18 5 L5 1 L18 -6','#ad3735');
      oval(0,1,6.5,8,'#eb6650','#a4372f');
      path('M-24 -9 Q-21 -11 -15 -7',null,'#ff9981',2);
    },s);
  }

  function leaves(x,y,a,s=1){
    at(x,y,()=>{
      for(const i of [-1,1])at(0,0,()=>path('M0 0 Q7 -10 21 -1 Q10 7 0 0Z',i<0?'#438064':'#769a65',pine,1),1,.56*i);
      dot(2,1,3.2,'#d7533d');
      dot(-1,-3,2.8,red);
    },s,a);
  }

  if(night){
    ctx.fillStyle='#1522493a';
    ctx.fillRect(0,0,900,620);
    glow(748,210,345,'255,187,80',.49);
    glow(497,80,220,'255,196,92',.24);
  }

  // Ceiling garland
  for(const [x0,x1,top,d] of [[52,360,13,25],[360,643,13,45],[643,915,13,24]]){
    const pos=i=>[x0+(x1-x0)*i,top+4*d*i*(1-i)];
    path('M'+x0+' '+top+' Q'+(x0+x1)/2+' '+(top+2*d)+' '+x1+' '+top,null,'#53745b',3.4);
    for(let j=1;j<12;j++){
      const [x,y]=pos(j/12),len=j===6?23:j%4===0?12:6;
      path('M'+x+' '+y+'v'+len,null,'#847654',1.5);
      if(j===6)star(x,y+len+6,11,true);
      else lamp(x,y+len,4.1,[gold,'#e06b55','#fcdb81','#7fb399'][j%4]);
    }
  }
  for(const x of [53,360,643,881]){
    leaves(x,16,0,1.2);
    leaves(x,16,Math.PI,1.2);
    bow(x,19,.56);
  }

  // Lights on the snow-covered branches.
  const bulbs=[
    [119,105,3],[140,116,3],[162,112,3],[181,104,3],[193,84,2.5],
    [125,148,3],[143,157,3],[163,159,3],[186,150,3],[205,136,3]
  ];
  for(const [x,y,r] of bulbs)lamp(x,y,r,'#ffe098');
  path('M119 105 Q158 134 193 84 M125 148 Q166 176 205 136',null,'#6b665990',1);
  for(const [x,y,r] of bulbs)dot(x,y,r*.78,night?'#fff5ae':gold);

  // Wreath
  at(499,164,()=>{
    dot(1,5,48,null,'#43331220',24);
    dot(0,0,48,null,pine,21);
    for(let i=0;i<23;i++){
      at(0,0,()=>{
        at(48,0,()=>{
          path('M-1 7 Q-15 4 -14 -15 Q-4 -14 -1 7',i%2?'#87a264':'#709361',pine,1);
          path('M-1 8 Q-3 -12 13 -19 Q16 -1 -1 8',i%3?'#508260':'#669568',pine,1);
        });
      },1,i*Math.PI*2/23);
    }
    for(let i=0;i<11;i++){
      const a=i*2*Math.PI/11,x=Math.sin(a)*48,y=-Math.cos(a)*48;
      if(i%2){lamp(x,y,4.3);continue}
      dot(x-5,y,4.8,'#d64e45','#7e3627',1);
      dot(x+3,y-4,4.3,'#f17b55','#933b2f',1);
      dot(x+2,y+4,4.9,red,'#7e3627',1);
    }
    path('M0 -38 L0 -13',null,'#a98544',2);
    star(0,-5,15,true);
    bow(0,46,1.05);
  },.92);

  // Stockings
  function sock(x,y,color,a){
    at(x,y,()=>{
      path('M-14 4V40 Q-14 60 6 59 L25 55 Q44 51 38 35 Q34 26 23 29 L15 31 V4Z',color,'#824135');
      path('M23 30 Q36 26 39 39 Q41 49 27 54 Q18 45 23 30 M-13 39 Q2 37 5 58 Q-13 58 -13 39',cream,'#b28067',1);
      path('M-17 -2H15Q20 -2 20 3V10Q20 14 15 14H-15Q-20 14 -20 9V2Q-20 -2 -17 -2',cream,'#af9068',1.5);
      path('M-8 23L8 31 M-8 31L8 23 M0 18V36',null,cream,2.6);
    },1,a);
  }
  for(const [x,a,k] of [[159,.14,'#c8433d'],[250,-.18,'#52836b']]){
    path('M'+x+' 294l-6 11h12Z',null,red,2);
    dot(x,294,3.6,'#b98652');
    sock(x,304,k,a);
  }

  // Tree
  at(754,0,()=>{
    oval(0,388,119,14,'#48341a24');
    path('M-38 342H38L28 387H-28Z','#ad7041',brown);
    path('M-32 365H32',null,'#804c32',4);
    function tier(y,w,k){
      at(0,y,()=>{
        path('M0 -100 C-19 -78 -42 -40 -94 -13 Q-106 -4 -90 1 Q-76 5 -59 -2 Q-64 15 -42 12 L-19 7 Q-11 17 2 17 Q15 17 24 7 Q53 19 59 0 Q107 6 95 -10 Q39 -47 0 -100Z',k,'#315743',2.3);
        path('M-92 -9 Q-83 0 -54 -11 Q-60 5 -18 -3 Q-9 9 1 8 Q18 9 24 -2 Q47 7 56 -9 Q79 -4 96 -10 Q104 4 58 -1 Q53 17 24 6 Q3 27 -19 6 Q-65 20 -59 -3 Q-89 8 -92 -9','#143f3333');
      },w/100);
    }
    tier(334,129,'#38755a');
    tier(273,105,'#478364');
    tier(218,83,'#528d69');
    tier(170,62,'#669c72');
    path('M-36 149 Q0 178 35 147 M-60 202 Q-3 243 60 196 M-81 257 Q-11 306 83 248 M-99 315 Q0 361 95 303',null,'#f4d28d',3);
    for(const [y,w,drop,count] of [[148,36,15,5],[199,60,20,7],[253,82,24,9],[310,98,25,11]]){
      for(let j=0;j<count;j++){
        const u=2*j/(count-1)-1;
        lamp(w*u,y+drop*(1-u*u)-4*u,3.6);
      }
    }
    for(const [x,y,k] of [[0,136,red],[-26,190,gold],[21,186,'#d94d45'],[-57,242,'#ea6350'],[-6,248,'#ffda8d'],[44,229,'#c94143'],[-44,299,gold],[7,309,'#d75044'],[62,291,'#f7eee0'],[84,332,red]]){
      path('M'+x+' '+(y-13)+'v9',null,'#b68754',5);
      dot(x,y,10,k,'#674839',1.4);
      dot(x-3.5,y-4,2.8,'#fff7c4');
    }
    for(const [x,y] of [[-20,227],[43,264],[-79,280]])star(x,y,11,true);
    bow(-6,203,.46);
    bow(34,298,.52);
    star(0,94,29,true);
  });

  // Presents
  function gift(x,y,w,h,k,r){
    at(x,y,()=>{
      path('M0 0h'+w+'v'+h+'H0Z',k,brown);
      path('M-2 0h'+(w+4)+'v10H-2Z',k,brown);
      ctx.fillStyle=r;
      ctx.fillRect(w/2-5,0,10,h);
      bow(w/2,-2,w/88);
    });
  }
  gift(807,369,65,41,'#e4ad54','#cd473a');
  gift(775,398,53,36,'#ad4641','#f8d67c');
}
