import { defaultOpeningDuration } from './impact-timing.js';
import { traitValue } from './individuality.js';

export const feedingEatSeconds=3.8;
export const feedingBites=5;

const disciplineLines={
  brazen:[
    'コレ、ウマウマ、チガッ！','マズマズ！ ナンコレ！？','クソニンゲン！ ウマウマ、ハヨ、ヨコセ！','マズマズ、イヤッ！',
    'コンナノ、タパスタ、チガッ！','チャル、エリート！ マズマズ、イラナッ！','コレ、マズマズ！ ウマウマ、アタエル、ギム！','チャル、コンナノ、キイテナッ！'
  ],
  modest:[
    'アレ？ ウマウマ、チガ……？','マズマズ……デモ、タベル……','ウゥ……オイシク、ナ……','コレ、ゼンブ、タベル……？',
    'チャル、ウマウマ、ホシカッタ……','ゴメナサ……コレ、マズマズ……','チャル、ワルイコト、シタカラ……？','マズマズ……ガマン、スル……'
  ],
  red:['ピャ……マズマズ……','コリェ、ヤヂャ！ ミャンミャァァー！','ウミャウミャ、ドコ……？'],
  white:['マズマズ！ チャリュ、イヤッ！','ビャァァー！ ウミャウミャ、ヨコシュ、ギミュ！','チャリュ、エリーチョ！ ナンヂェ！？']
};
export function disciplineFoodLines(kind,temperament){
  const common=temperament==='brazen'?disciplineLines.brazen:disciplineLines.modest;
  const baby=kind==='red'||kind==='white';
  return baby?common.concat(disciplineLines[kind].map(text=>({text,weight:2}))):common;
}

// Capture the mood before offering food changes the emotional values.
export function createFeedingApproach({fear,remembered,low,individual,stage=0}){
  const timidity=traitValue(individual,'timidity');
  const appetite=traitValue(individual,'appetite');
  const style=low?'crawl':remembered||fear+timidity*20>=45?'cautious':'eager';
  // Preserve the timing of the first bite without walking to the dish.
  if(stage)return {style,arrival:stage===55?3.38:stage===57?2.45:3.18};
  const travel=(style==='crawl'?3.2:style==='cautious'?2:1.4)*(1.1-appetite*.2);
  const pause=style==='cautious'?.8+timidity*.5:0;
  return {style,travel,pause,arrival:travel+pause};
}

export function feedingFrame(reaction){
  if(reaction?.action!=='feed')return null;
  const {foodType=reaction.action,age,ageStage}=reaction;
  const dish=reaction.meal?{foodType,meal:reaction.meal}:{foodType};
  if(reaction.poisonImmobile)return {food:1,...dish};
  const {travel,pause,arrival,style}=reaction.feeding;
  const food=Math.max(0,1-Math.max(0,age-arrival)/feedingEatSeconds);
  if(ageStage)return {style,...dish,approaching:age+1e-9<arrival,progress:0,food};
  const pauseAt=travel*.45;
  const waiting=pause>0&&age>=pauseAt&&age<pauseAt+pause;
  const movingAge=Math.max(0,age-(age>pauseAt?Math.min(age-pauseAt,pause):0));
  return {
    style,waiting,...dish,approaching:age+1e-9<arrival,
    progress:age+1e-9>=arrival?1:Math.min(1,movingAge/travel),
    food
  };
}

// Snack recovery rules are unchanged; this frame controls only the eating display.
export function snackFrame(reaction){
  if(reaction?.action!=='snack')return null;
  if(reaction.snackOfferAt&&(reaction.age<reaction.snackOfferAt||reaction.age>=defaultOpeningDuration+feedingEatSeconds))return null;
  const eaten=reaction.poisonImmobile?0:Math.max(0,reaction.age-defaultOpeningDuration)/feedingEatSeconds;
  const finishedBites=Math.min(feedingBites,Math.floor(eaten*feedingBites+1e-9));
  return {food:1-finishedBites/feedingBites,eating:!reaction.poisonImmobile&&eaten>0&&eaten<1,offering:reaction.age<defaultOpeningDuration||reaction.poisonImmobile===true};
}
