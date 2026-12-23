// The reaction keeps its selected dish even when the event ends during a meal.
export const christmasMeals=[
  {
    id:'turkey',observation:'christmas.meal',action:'feed',name:'ターキー',label:'ターキーをあげる',
    hungerPoints:100,recovery:25,emotions:[-10,40,-10],
    describe:text=>text.replace('以前の出来事を思い出し、こちらの様子を確かめながら','警戒しながら')
      .replace('こちらの様子を確かめながら','こちらをうかがいながら')
      .replaceAll('餌皿','ターキーの皿').replaceAll('餌','ターキー'),
    voice:text=>text.replace(/タパスタ|タパシュチャ|チャパシュチャ/g,'オニク'),
    happyPhase:1,line:'わァ……！ オニク、デッカ！',
    draw:(ctx,x,y,scale,food)=>drawChristmasDish(ctx,'turkey',x,y,scale*1.13,food)
  },
  {
    id:'cake',observation:'christmas.meal',action:'snack',name:'クリスマスケーキ',label:'ケーキをあげる',
    hungerPoints:40,recovery:10,emotions:[-30,60,-20],
    describe:text=>text.replace('こちらの手元を確かめながら、','手元を警戒しつつ')
      .replace('差し出されたシュークリームを見つけ','シュークリームを見つけ')
      .replace('を頬張り、口元を白くして目を細めている。','で口元を白くし、目を細めた。')
      .replace(/シュークリーム|おやつ/g,'クリスマスケーキ'),
    voice:text=>text,
    happyPhase:0,line:'イチゴ……！ アマアマッ！',
    draw:(ctx,x,y,scale,food)=>drawChristmasDish(ctx,'cake',x,y,scale*1.19,food)
  }
];

function drawChristmasDish(c,type,x,y,scale,amount=1){
  c.save();c.translate(x,y);c.scale(scale,scale);c.lineJoin=c.lineCap='round';
  const cake=type==='cake', cocoa='#824333',cream='#fffbee';
  function paint(p,f,s,w=1.4){
    if(f){c.fillStyle=f;c.fill(p)}
    if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
  }
  function d(str,...args){paint(new Path2D(str),...args)}
  function o(x,y,a,b,f,s,w,angle=0){
    let p=new Path2D();p.ellipse(x,y,a,b,angle,0,Math.PI*2);paint(p,f,s,w)
  }
  function dot(x,y,r,...args){o(x,y,r,r,...args)}
  function at(x,y,f,s=1,a=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);f();c.restore()}
  function holly(x,y,s=1){at(x,y,()=>{
    for(const sign of [-1,1]){c.save();c.scale(sign,1);
      d('M0 0 Q4 -3 4 -8 Q8 -6 12 -10 Q11 -6 16 -5 Q12 -2 14 0 Q6 -1 0 1Z','#48885a','#315d42',1);
      d('M0 1L10 -5',null,'#b2c579',1);c.restore()}
    for(let [dx,dy] of [[-3,0],[2,0],[0,-4]]){dot(dx,dy,2.7,'#e73e42','#a43335',.7);dot(dx-.7,dy-1,1,'#ffb596')}
  },s)}
  function plate(y,w){
    o(0,y+5,w,10,'#54332b27');
    o(0,y+2,w,11,'#be8564','#85624a',1.3);
    o(0,y,w,11,'#fffae4','#b27f49',1.4);
    o(0,y,w-4,8.2,'#f0e1bf','#ba4842',1.3)
  }
  if(!cake){
    plate(3,38);
    if(amount>0){
      c.save();c.scale(.52+.48*amount,.6+.4*amount);
      for(let [x,y,a] of [[-24,-3,-.6],[-29,1,-.2],[21,-5,.3],[27,0,-.1],[20,4,-.6],[-20,5,.6]]){
        o(x,y,6,4,'#5b9346','#426633',1,a);
        o(x+1,y-2,4,2,'#9dbf5c',null,0,a)
      }
      const roast=c.createLinearGradient(0,-34,0,5);
      roast.addColorStop(0,'#ffcb69');roast.addColorStop(.34,'#ed8a32');roast.addColorStop(.84,'#ac4820');roast.addColorStop(1,'#823d1e');
      function bone(){
        d('M-3 1 L-3 -12 C-10 -11 -11 -20 -4 -20 Q-1 -20 0 -18 C4 -24 12 -16 7 -12 Q6 -11 3 -12 L3 1Z','#fff5d8',cocoa,1.5)
      }
      at(11,-23,bone,.83,1.08);
      d('M-21 0C-33 -10 -21 -31 -4 -31C16 -33 24 -21 21 -6 C18 7 -9 9 -21 0Z',roast,cocoa,1.65);
      d('M-18 -20 Q-13 -28 -4 -27',null,'#ffdf90',3);
      d('M-23 -8 Q-28 -20 -21 -17 Q-15 -16 -13 -9 Q-11 -2 -22 -2Z','#c66025',cocoa,1.15);
      at(16,-12,bone,1,.98);
      d('M-5 -7 C-5 -16 6 -15 11 -18 Q18 -24 22 -17 Q26 -11 18 -7 Q12 -3 10 1 C4 9 -7 3 -5 -7Z','#d96a21',cocoa,1.6);
      d('M-2 -6 Q3 5 17 -8 Q11 6 5 4 Q-1 4 -2 -6Z','#a4411b');
      d('M0 -9 Q2 -12 9 -12',null,'#ffba62',2.6);
      for(let [x,y] of [[-6,-19],[-10,-21],[1,-24],[8,-21],[5,-6],[-11,-12]])dot(x,y,1,'#ac4d24')
      for(let [x,y] of [[-26,2],[24,4]]){dot(x,y,4,'#df3d33','#9a382d',1);dot(x-1,y-1.5,1.3,'#ffb593')}
      holly(-11,6,.85);
      c.restore()
    }
  }else{
    plate(17,42);
    if(amount>0){
     c.save();
     if(amount<1){c.beginPath();c.rect(-35,-55,70*amount,86);c.clip()}
     d('M-30 -10 L30 -10 L30 13 Q27 25 0 21 Q-26 19 -30 15Z','#efaf57','#945432',1.5);
     d('M-30 -2 L30 0 V8 Q27 15 0 12 L-30 7Z','#fff7df','#d89c55',.8);
     for(let x of [-23,-11,1,13,24]){
       const y=x<-17?2:x<-6?4:x>20?5:6;
       o(x,y,4.5,4,'#e74745','#ad302c',.6);
       o(x,y+.5,2.2,2.3,'#ffb189');
     }
     d('M-30 -12 L19 -19 Q33 -17 32 -9 L31 0 Q29 6 24 1 Q20 -4 17 2 Q13 10 8 2 Q5 -2 2 1 Q-2 6 -8 1 Q-13 -4 -16 -1 Q-20 3 -24 -2 L-30 -4 Z',cream,'#bc8b63',1.3);
     d('M-31 -10 L12 -22 Q31 -20 32 -10 Q28 -4 13 -4Z','#fffefa','#c99d70',1);
     for(let x of [6,15,24]){
        at(x,-13,()=>d('M-6 0 Q-7 -4 -2 -6 L1 -11 C4 -7 9 -3 6 0 Q1 4 -6 0Z','#fffefa','#d7b995',1))
     }
     holly(11,-25,.75);
     at(-6,-23,()=>{
       d('M0 -13 C-6 -13 -14 0 -11 5 Q-8 12 3 11 Q13 10 11 2 Q9 -11 0 -13Z','#ef4145','#aa2928',1.4);
       d('M-9 -8 L-5 -14 L-1 -11 L4 -15 L4 -10 L9 -8 L2 -8 L-1 -5 L-3 -9Z','#5c9246','#3a693b',1);
       for(let [x,y] of [[-5,-4],[-7,2],[0,1],[5,-3],[6,4],[-2,6]])o(x,y,1,1.4,'#ffe695');
     },1.08,.14);
     c.restore()
    }
  }
  c.restore()
}
