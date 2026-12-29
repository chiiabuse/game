import { placeParcel, outfitChange, receiveOutfit } from '../outfit-gift.js';
import { advanceTrickBag } from './bag-trick.js';
import { drawBagSmoke } from './ball-burst.js';
import { drawLuckyBag } from './lucky-bag.js';
import { sheepOutfit } from './outfit.js';

export const sheepRecord={
  id:'newYear.sheep',kind:'normal',spriteScale:1.1,outfit:true,title:'ひつじの格好をする',
  description:'福袋に入っていたひつじの衣装を着た。壁の絵馬とおそろいだ。',
  hint:'お正月に福袋を渡してみよう。'
};

export const trickBagRecord={
  id:'newYear.trick',kind:'normal',spriteScale:1.1,title:'ハズレの福袋',
  description:'福袋を開けた。待っていたのは、福とはほど遠いものだった。',
  hint:'お正月の福袋。渡せるのは一種類だけ？'
};

export function drawBagObservation(ctx,{event,kind,spriteScale,id},room,character){
  const trick=id===trickBagRecord.id;
  ctx.save();
  ctx.scale(320/610,320/610);
  ctx.translate(-270,-46);
  room.drawRoom({season:event.season,night:false,roomEvent:event,weatherTime:103,boxPresent:false,
    blanketPresent:false,bedOffset:0,crumbsEaten:true});
  const x=trick?639:519,y=462;
  character({kind,originalKind:kind,sex:'male',baby:false,spriteScale,key:'look',x,y,t:3,target:{x,y},
    pose:trick?'sit':'reach',face:trick?'cry':'smile',damage:0,missingLimbs:0})?.drawHands?.();
  if(trick){
    // An opened bag without a prize works for either outcome.
    drawLuckyBag(ctx,{age:8,change:{first:true,changeAt:2.15,duration:10.75},
      parcel:{trick:true,bagX:458,base:y+36}},x,y,false);
  }
  ctx.restore();
}

const sheepLines={
  1:'わァ……！ コレ、チャルノ……？',
  2:'ムオッ！ ナカミ、ハヨッ！',
  3:'ブ……？ ブニャッ！',
  4:'わァ！ チャル、ヒツジサン！ メェ〜♪',
  5:'ミテ！ ポンポン、モコモコ！',
  6:'ムオッ！ ツノ、ハエタ！ チャル、ツヨツヨ！',
  7:'フフン！ チャル、エリートヒツジ！',
  8:'ブニャッ！ ブニャ〜♪',
  9:'エヘヘ……マタ、ヒツジサン♪',
  10:'ニンゲンサン、モコモコ、ナデテ……？',
  11:'フッ！ ヤッパ、ツノ、イル！',
  12:'メェ〜♡ ハイ、カワイイ、イウ、ギム！',
  13:'ブッブッ♪ ブニャッ♪',
  14:'アッ……モコモコ、イッチャウ……',
  15:'……メェ……？ モウ、オシマイ……？',
  16:'ハァ！？ チャルノ、ツノ、カエセッ！',
  17:'サムッ！ ニンゲン！ モッカイ、キセル、ギム！',
  18:'ブッ！？ ブニャァ……'
};

function approachBag({age,change,parcel:p}){
  const {side,travel,context,brazen,buna,stationary}=p;
  const walk=.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(age-.58)/.97)));
  const frame={x:context.x-side*travel*walk,face:age<.4?'neutral':brazen?'smug':'delighted'};
  if(!stationary){
    const peek=age>1.56&&age<change.changeAt;
    frame.pose=travel&&walk>0&&walk<1?(side>0?'walkLeft':'walkRight'):
      buna?'crawl':peek?(side>0?'watchLeft':'watchRight'):'open';
    const tilt=peek?-side*.115*Math.sin(Math.PI*(age-1.56)/(change.changeAt-1.56)):0;
    frame.ordinary={width:1,height:1,tilt,dip:0};
  }
  if(!p.noticed&&age>=.4&&age<change.changeAt-.12){
    p.noticed=true;
    frame.line=sheepLines[buna?3:brazen?2:1];
    frame.seconds=change.changeAt-.12-age;
  }
  return frame;
}

function sheepFrame({age,change},buna,brazen){
  const z=Math.max(0,age-change.changeAt),wear=change.worn;
  const pulse=Math.sin(Math.PI*Math.min(1,z/.44));
  const tilt=wear?.055*Math.sin(z*5.4)*Math.exp(-z*.95):
    brazen&&!buna?.057*Math.sin(z*20)*Math.exp(-z*1.8):-.095*pulse;
  const pose=buna?(wear?'rise':'crawl'):wear?(brazen&&z>.6?'fists':'open'):(brazen?'stomp':'fists');
  return {pose,ordinary:{width:1,height:1,tilt,dip:wear?-.056*pulse:0}};
}

export const sheepGift={
  id:'new-year-2027',observation:sheepRecord.id,outfit:sheepOutfit,
  trickLabel:'福袋を渡す(虐)',trickObservation:trickBagRecord.id,trickStatus:'福袋に反応中',drawBehind:drawBagSmoke,
  label(state){
    if(!state)return '福袋を渡す';
    return state.worn?'ひつじ衣装を脱がせる':'ひつじ衣装を着せる';
  },
  start(first,worn){
    return outfitChange(first,worn,'目の前に福袋が置かれた。','福袋が開き、ひつじ衣装に着替えた。','ひつじ衣装');
  },
  prepareParcel(change,{brazen,baby,stationary,context,trick,missingLimbs}){
    const p=placeParcel(context,baby,stationary);
    p.bagX=p.cx-12*p.side*p.unit;
    if(trick){
      const margin=62*p.unit;
      p.floorSpace={left:Math.min(p.bagX,p.stop)-margin,right:Math.max(p.bagX,p.stop)+margin,y:p.base};
    }
    return {...p,brazen,trick,missingLimbs};
  },
  line({first,worn},buna,brazen){
    const base=first?4:worn?9:14;
    return sheepLines[base+(buna?4:(brazen?2:0)+(Math.random()<.5?0:1))];
  },
  undressFace(buna,brazen){return brazen&&!buna?'angry':'worried';},
  advanceParcel(r,state){
    if(!r.trick||r.age+1e-9<r.change.changeAt)return approachBag(r);
    return advanceTrickBag(r,state);
  },
  outfitFrame:sheepFrame,receive:receiveOutfit,draw:drawLuckyBag
};
