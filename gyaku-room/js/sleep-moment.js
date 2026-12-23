import { hasUsableArm } from './limb-loss.js';

const coldDream={
  type:'talk',text:'寒そうに身を縮め、寝言を言っている。',
  lines:['サム……フーカフカ……','フワフワ……ホシ……','ヌークヌク……シタイ……']
};
const dreams={
  normal:{
    text:'幸せそうに、小さな声で寝言を言っている。',
    lines:['タパスタ……オイシ……','ニンゲンサン……アリガト……','チャル……シアワセ……']
  },
  evil:{
    text:'眠ったまま、こちらに命令するように寝言を言っている。',
    lines:['ニンゲン……タパスタ、ハヨ……','チャルノ……オセワ、ギム……','モット……ナデナデ、シロ……']
  },
  red:{
    text:'眠りながら、小さな声で寝言を言っている。',
    lines:['ウミャウミャ……ミョッチョ……','ピャ……ピャァ……','チャリュ……ヒーリョー……','ムニャ……ムニャ……'].map(text=>({text}))
  },
  white:{
    text:'眠りながら、小さな声で寝言を言っている。',
    lines:['アミャアミャ……ミョッチョ……','ケヘッ……チャリュ、プリチー……','ナデナデ……チュヂュケリュ……','エヒヒッ……ソレ、チャリュノ、ミョノ……'].map(text=>({text}))
  },
  whiteHero:{
    text:'夢の中でヒーローになりきっているようだ。',
    lines:['エヒヒッ……チャリュ、ヒーリョー……','エリーチョ……ヒーリョー……','ケヘッ……チャリュ、チュヨイ……']
  },
  buna:{text:'眠ったまま、小さく鳴いている。'}
};
const badDream={
  text:'怖い夢を見ているのか、眠ったまま体をびくつかせた。',
  lines:['イヤ……ヤメ……','モーヤメ……','コワイ……イヤ……']
};
const turnOver={text:'眠ったまま、もぞもぞと寝返りを打った。'};
const bunaTurn={text:'小さく鳴きながら、ごろんと寝返りを打った。'};
const sleepingSuckle={text:'眠りながら、指をつっぱつっぱと舐めている。',lines:['つっぱ……つっぱ……']};

// One opportunity per sleep period, including a new period when sleep continues at night.
export function chooseSleepMoment({kind,missingLimbs,inFuton,recentScare,motherCalled=false,capePresent=false},random=Math.random){
  if(!inFuton)return random()<.65?coldDream:null;
  if(recentScare&&random()<.3)return {type:'nightmare',...badDream};
  const roll=random();
  if(roll<.2)return null;
  if(roll<.5)return {type:'turn',...(kind==='buna'?bunaTurn:turnOver)};
  if(kind==='red'&&hasUsableArm(kind,missingLimbs)&&roll<.75){
    return {type:'suckle',...sleepingSuckle};
  }
  if(kind==='red'&&!motherCalled&&random()<.25){
    return {type:'talk',motherCall:true,text:'眠りながら、母ちいを呼んでいる。',
      lines:[{text:'ミャンミャ……チャリュ、ヒチョリ……'}]};
  }
  if(kind==='white'&&random()<(capePresent?.6:.3))return {type:'talk',...dreams.whiteHero};
  return {type:'talk',...dreams[kind]};
}

export const sleepMomentDuration=4;
// Breathing continues between dreams, both on the floor and under the quilt.
export function sleepingMotion(episode,time,baby){
  const moment=episode?.moment&&sleepMotionFrame(episode.moment,time-episode.start);
  return {breath:Math.sin(time*(baby?2.6:1.95)),...(moment??{turn:0,twitch:0,nod:0})};
}
export function sleepMotionFrame(moment,age){
  if(!moment||age>=sleepMomentDuration)return null;
  const progress=age/sleepMomentDuration;
  const envelope=Math.sin(Math.PI*progress)**2;
  const turn=moment.type==='turn'?envelope*moment.direction:0;
  const twitch=moment.type==='nightmare'?Math.sin(age*26)*Math.max(0,Math.sin(age*5))*envelope:0;
  const suckle=moment.type==='suckle'?Math.min(1,envelope*3):0;
  const nod=moment.type==='talk'?Math.sin(age*6)*envelope:0;
  return {turn,twitch,suckle,nod,age};
}
