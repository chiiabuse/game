// Stable discoveries span campaigns. Scene coordinates are the approved 4:3 crops.
export const christmasObservations=[
  {
    id:'christmas.meal',title:'クリスマス限定の餌を食べる',
    description:'クリスマス限定の餌を食べた。普段の餌よりも随分と満足したようだ。',
    hint:'クリスマスくらいは、少し贅沢をさせてみよう。',
    scene:'meal',kind:'normal',spriteScale:1.1,time:61/30,x:282,y:566,crop:[95,344,350]
  },
  {
    id:'christmas.gift',title:'サンタの格好をする',
    description:'クリスマスプレゼントをもらい、サンタの格好をした。プレゼントを配るつもりはないらしい。',
    hint:'クリスマスに、飼い主から特別な贈り物を。',
    scene:'gift',kind:'normal',spriteScale:1.1,outfit:true,time:89/30,x:430,y:478,crop:[232,164,484]
  },
  {
    id:'christmas.tree',title:'ツリーの星に手を伸ばす',
    description:'ツリーのてっぺんに輝く星に手を伸ばした。当然ながら届かなかった。',
    hint:'クリスマスの飾り付けの中に、気になるものがあるようです。',
    scene:'tree',kind:'normal',spriteScale:1.1,time:105/30,x:610,y:461,crop:[358,32,540]
  },
  {
    id:'christmas.stocking',title:'靴下をのぞき込む',
    description:'プレゼントを期待して靴下の中を二度ものぞき込んだ。何度見ても空っぽだった。',
    hint:'窓の下に吊るされたものが気になるようです。',
    scene:'stocking',kind:'evil',spriteScale:.9,time:86/30,x:373,y:415,crop:[93,198,363]
  },
  {
    id:'christmas.bells',title:'鈴を鳴らして踊る',
    description:'サンタの衣装についた鈴の音が気に入り、ご機嫌で踊り始めた。',
    hint:'せっかくのクリスマス衣装。着せたまま、しばらく様子を見てみよう。',
    scene:'bells',kind:'white',spriteScale:1,baby:true,outfit:true,time:50/30,x:515,y:508,crop:[338,302,300]
  },
  {
    id:'christmas.sleigh',title:'サンタを目撃する',
    description:'窓の外をソリに乗って通り過ぎるサンタを目撃した。この家には用がなかったらしい。',
    hint:'クリスマスの夜。機嫌を良くして、部屋でのんびり過ごしていると……。',
    scene:'sleigh',kind:'normal',spriteScale:1.1,time:99/30,x:321,y:405,crop:[38,34,528]
  },
  {
    id:'christmas.trick',title:'残念なプレゼント',
    description:'プレゼントの中身にがっかりして泣いた。',
    hint:'プレゼントは良いものだけとは限りません。',
    scene:'trick',kind:'normal',spriteScale:1.1,time:3.5,x:560,y:478,crop:[256,207,428]
  },
];

// Freeze the real room, effects and outfit at the sampled frame, even after the event.
export function drawChristmasObservation(ctx,entry,room,character,bodyHeight){
  const {event,scene,kind,spriteScale,baby=false,time,x,y,crop:[left,top,width]}=entry;
  const night=['tree','bells','sleigh'].includes(scene);
  const scale=320/width;
  ctx.save();
  ctx.scale(scale,scale);
  ctx.translate(-left,-top);
  const meal=scene==='meal'?event.meals.find(item=>item.id==='turkey'):null;
  room.drawRoom({season:event.season,night,roomEvent:event,weatherTime:100+time,boxPresent:false,
    blanketPresent:false,bedOffset:0,crumbsEaten:scene==='bells'||scene==='trick',meal,foodServed:meal?5/6:0});
  let frame;
  if(meal){
    frame={pose:'sideMeal',face:'content',ordinary:{clip:'sideMeal',frame:3,tilt:0,height:1,width:1,dip:0}};
  }else if(scene==='gift'){
    frame={pose:'open',face:'smile'};
  }else if(scene==='trick'){
    frame={pose:'sit',face:'cry'};
  }else{
    const moment={name:scene,arms:true,legs:true,brazen:kind!=='normal'};
    event.activity.draw(ctx,moment,time,{x,y,baby});
    frame=event.activity.frame(moment,time,{profile:true,x,bodyHeight});
  }
  const anchor=character({kind,originalKind:kind,sex:scene==='gift'?'female':'male',baby,
    spriteScale,key:'look',x,y,t:time,target:{x,y},damage:0,missingLimbs:0,...frame});
  if(scene==='gift')event.gift.draw(ctx,{age:time,change:event.gift.start(true,true)},x,y,baby);
  if(scene==='trick'){
    // Leave the open box empty for both outcomes.
    const parcel={trick:true,base:y+21,cx:x-130,side:1};
    event.gift.draw(ctx,{age:time,change:event.gift.start(true,true),parcel},x,y,baby);
  }
  anchor?.drawHands?.();
  ctx.restore();
}
