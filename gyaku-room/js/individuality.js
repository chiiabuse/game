import { profiles } from './profile-data.js';
import { emotionDefaults } from './emotion-config.js';
import { fearVoiceLines } from './temperament-dialogue.js';
import { babyVoice } from './speech-text.js';
import { readTemperament, temperamentRulesFor, hasRandomTemperament, drawTemperament, pickupTemperaments } from './temperament.js';
import { chooseWeighted } from './random-choice.js';

export const pickupTypes = [
  {type:'adult',art:'evil',name:'白鼠種（成体）',sub:'成体',description:'一般的な白い成体。気質は個体ごとに異なる。'},
  {type:'red',art:'red',name:profiles.red.name,sub:profiles.red.sub,description:'生後間もない薄赤い幼体。気質は個体ごとに異なる。'},
  {type:'white',art:'white',name:profiles.white.name,sub:profiles.white.sub,description:'生後間もない白い幼体。巻き毛が目印。気質は悪辣。'},
  {type:'buna',art:'buna',name:profiles.buna.name,sub:profiles.buna.sub,description:'手足・耳・尻尾なし。腹這いで移動。気質は個体ごとに異なる。'}
];
export const capturePlaces=['路地裏の隅','公園の草陰','空き地の植え込み','駐輪場の裏','住宅街の物陰','商店街の裏路地'];
// Keys are the former upper bounds, retained for saved custom selections.
const adultLengthBands=[
  {key:'18',label:'極小',min:12,max:16,spriteScale:.8,weight:10},
  {key:'22',label:'小',min:17,max:22,spriteScale:.9,weight:20},
  {key:'26',label:'中',min:23,max:29,spriteScale:1,weight:40},
  {key:'30',label:'大',min:30,max:39,spriteScale:1.1,weight:20},
  {key:'34',label:'極大',min:40,max:49,spriteScale:1.2,weight:10}
];
const adultLengthRange={min:adultLengthBands[0].min,max:adultLengthBands.at(-1).max};
const babyLengthRange={min:5,max:8};
const individualLengthRanges={evil:adultLengthRange,normal:adultLengthRange,red:babyLengthRange,white:babyLengthRange,buna:adultLengthRange};
export function pickupLengthRange(type){
  return individualLengthRanges[type==='adult'?'evil':type];
}
export function pickupLengthBands(type){
  return pickupLengthRange(type)===adultLengthRange?adultLengthBands:[];
}
function adultLengthBand(lengthCm){
  return adultLengthBands.find(({min,max})=>lengthCm>=min&&lengthCm<=max);
}
function generatedDetails(placeDraw,lengthDraw,lengthBand){
  const capturePlace=capturePlaces[Math.min(capturePlaces.length-1,Math.floor(placeDraw*capturePlaces.length))];
  if(lengthBand){
    const {min,max}=lengthBand;
    return {capturePlace,lengthCm:min+Math.floor(lengthDraw*(max-min+1))};
  }
  const {min,max}=babyLengthRange;
  return {capturePlace,lengthCm:Math.round((min+(max-min)*lengthDraw)*10)/10};
}
function legacyDetails(id,kind){
  // Missing old fields keep their stable legacy defaults, separate from new weighted draws.
  let hash=2166136261;
  for(const char of id)hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
  const bands=pickupLengthBands(kind);
  const lengthBand=bands.length?bands[hash%bands.length]:undefined;
  return generatedDetails((hash%65536)/65536,(hash>>>16)/65536,lengthBand);
}
const traitNames={defiance:'強がり',appetite:'食い意地',timidity:'臆病さ',attachment:'物への執着'};
const pickupTraitValues={low:.25,normal:.5,high:.75};
export function traitValue(individual,key){
  const value=individual?.traits?.[key];
  return Number.isFinite(value)?Math.max(0,Math.min(1,value)):.5;
}
export function traitLevel(individual,key){
  const value=traitValue(individual,key);
  return value>=.67?2:value<=.33?0:1;
}
export function traitFactor(individual,key,spread=1){
  return 1+(traitValue(individual,key)-.5)*spread;
}
export function hasAdultSex(kind){
  return ['adult','normal','evil','buna'].includes(kind);
}
export function drawSex(random){
  return random()<.5?'male':'female';
}
export function readIndividual(saved,kind){
  const id=typeof saved?.id==='string'&&/^[a-z0-9-]{1,80}$/i.test(saved.id)?saved.id:'legacy-'+kind;
  const {min,max}=pickupLengthRange(kind);
  const savedLength=saved?.lengthCm;
  const lengthValid=Number.isFinite(savedLength)&&savedLength>=min&&savedLength<=max;
  const placeValid=capturePlaces.includes(saved?.capturePlace);
  const fallback=lengthValid&&placeValid?null:legacyDetails(id,kind);
  return {
    id,
    sex:hasAdultSex(kind)?(saved?.sex==='female'?'female':'male'):'unknown',
    ...(hasAdultSex(kind)&&saved?.sex==='female'&&saved.initialPregnant===true?{initialPregnant:true}:{}),
    ...(hasRandomTemperament(kind)?{temperament:readTemperament(saved)}:{}),
    traits:Object.fromEntries(Object.keys(traitNames).map(key=>[key,traitValue(saved,key)])),
    capturePlace:placeValid?saved.capturePlace:fallback.capturePlace,
    lengthCm:lengthValid?Math.round(savedLength*10)/10:fallback.lengthCm
  };
}
export function createIndividual(type,random=Math.random,now=Date.now,custom={}){
  if(!pickupTypes.some(choice=>choice.type===type))throw new Error('Unknown pickup type');
  const temperament=pickupTemperaments(type).some(([key])=>key===custom.temperament)?custom.temperament:undefined;
  // Internal styles select dialogue, not distinct adult species.
  const kind=type==='adult'?((temperament??drawTemperament(random))==='modest'?'normal':'evil'):type;
  const traits=Object.fromEntries(Object.keys(traitNames).map(key=>{
    const bias=kind==='white'&&key==='defiance'?.1:kind==='red'&&key==='timidity'?.05:0;
    const level=custom.traits?.[key];
    return [key,Object.hasOwn(pickupTraitValues,level)?pickupTraitValues[level]:Math.min(.95,.15+random()*.7+bias)];
  }));
  const individual={id:now().toString(36)+'-'+Math.floor(random()*0x100000000).toString(36)+'-'+Math.floor(random()*0x100000000).toString(36),traits};
  if(hasRandomTemperament(kind))individual.temperament=temperament??drawTemperament(random);
  const placeDraw=random();
  const bands=pickupLengthBands(type);
  const lengthBand=bands.length?(bands.find(({key})=>key===custom.lengthBand)??chooseWeighted(bands,random)):undefined;
  Object.assign(individual,generatedDetails(placeDraw,random(),lengthBand));
  individual.sex=hasAdultSex(kind)?(['male','female'].includes(custom.sex)?custom.sex:drawSex(random)):'unknown';
  return {kind,individual};
}
export function individualProfile(base,kind,individual){
  const standardAdult=!base.baby&&kind!=='buna';
  const personality=Object.entries(traitNames).map(([key,label])=>label+' '+['控えめ','普通','強め'][traitLevel(individual,key)]).join('\n');
  const lengthCm=Math.round(individual.lengthCm);
  const size=base.baby?undefined:adultLengthBand(lengthCm);
  return {
    ...base,
    capturePlace:individual.capturePlace,
    length:`約${lengthCm}cm${size?` (${size.label}サイズ)`:''}`,
    spriteScale:size?.spriteScale??1,
    name:standardAdult?'白鼠種（成体）':base.name,
    sub:standardAdult?'成体':base.sub,
    personality,
    feature:standardAdult?'特になし':base.feature
  };
}
export function individualInitialEmotions(kind,individual){
  const defaults=emotionDefaults[kind],offset=temperamentRulesFor(kind,individual)?.initial||[0,0,0];
  const base={hate:defaults.hate+offset[0],satisfaction:defaults.satisfaction+offset[1],fear:defaults.fear+offset[2]};
  return {
    hate:Math.max(0,Math.min(100,base.hate+(traitValue(individual,'defiance')-.5)*20)),
    satisfaction:Math.max(0,Math.min(100,base.satisfaction-(traitValue(individual,'appetite')-.5)*12)),
    fear:Math.max(0,Math.min(100,base.fear+(traitValue(individual,'timidity')-.5)*24))
  };
}
export function individualDeltaFactor(individual,action,key,delta){
  if(key==='hate')return traitFactor(individual,'defiance',delta>0?.9:-.35);
  if(key==='fear')return traitFactor(individual,'timidity',delta>0?1.1:-.4);
  if(action==='feed'||action==='disciplineFeed'||action==='snack'||action==='tease')return traitFactor(individual,'appetite',.9);
  if(['gift','pochette','cape','takeCape','sasumata','takeSasumata','takePochette','toy','blanket','restore','shift'].includes(action))return traitFactor(individual,'attachment',.8);
  return 1;
}
export function individualStateWeight(key,individual){
  if(['crumb','sniff'].includes(key))return traitFactor(individual,'appetite',1.2);
  if(['guard','wash'].includes(key))return traitFactor(individual,'timidity',.9);
  if(['walk','look'].includes(key))return traitFactor(individual,'defiance',.8);
  if(['blanket','sleep'].includes(key))return traitFactor(individual,'attachment',.6);
  return 1;
}
export function individualCareCandidates(candidates,individual,action,baby,kind=null){
  const scaled=candidates.map(item=>({...item,weight:item.weight*(item.tone==='cautious'?traitFactor(individual,'timidity',1):item.tone==='happy'?traitFactor(individual,(action==='feed'||action==='snack')?'appetite':'attachment',.8):1)}));
  let lines=[];
  if(action==='feed'&&traitValue(individual,'appetite')>=.67)lines=['タパスタ！ マダ、アル？','オカワリ！ タークタク！'];
  if(action==='snack'&&traitValue(individual,'appetite')>=.67)lines=['アマアマ！ マダ、アル？','アマアマ、モット！'];
  const food=lines.length>0;
  if(action==='pet'&&traitValue(individual,'timidity')>=.67)lines=['ソット……ナデテ……ネ？','ナデル、ダケ……？','コワイ……ヤサシク、シテ……'];
  if(action==='washBody'&&traitValue(individual,'timidity')>=.67)lines=['ソット……アワアワ……','アラウ、ダケ……？','コワイ……ヤサシク、オネシマ……'];
  const voices=lines.length&&!food?fearVoiceLines(action==='pet'?'timidPet':'timidWash',kind,individual,lines):lines;
  return [...scaled,...voices.map(text=>({text:baby?babyVoice(text):text,tone:food?'happy':'cautious',reason:food?'appetite':'timidity',weight:2*lines.length/voices.length}))];
}
