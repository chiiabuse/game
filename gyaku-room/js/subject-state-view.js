import { isProfileWalk } from './profile-walk.js';
import { limbs, curlPart, allBodyParts } from './limb-loss.js';

const bunaPoseLabels={walkLeft:'左向きで這う',walkRight:'右向きで這う'};
const faceLabels={'blink-neutral':'目を閉じる',surprise:'びっくり',neutral:'ふつう',smile:'にっこり',despair:'絶望',hurt:'痛がる',cry:'大泣き',clenched:'歯を食いしばる',
  worried:'涙目でこらえる',alert:'警戒',scared:'おびえる',angry:'怒る',plead:'おねだり',
  sleep:'眠る',waking:'寝起き',relieved:'ほっとする',content:'穏やか',smug:'ムン顔',scorn:'見下した笑み',
  stunned:'呆然',
  tearSmile:'涙を浮かべた笑顔',
  implore:'必死に訴える',
  bliss:'恍惚とした満足顔',
  puzzled:'疑問・困惑',
  bashful:'照れ隠し',
  timid:'おずおずと頼む',
  delighted:'わァ！',
  averted:'ぷいっ',
  frustrated:'悔し涙',
  flinch:'びくっと片目を閉じる',
  sniffle:'うつむいて泣く',
  searching:'きょろきょろ',
  determined:'気合いを入れる',
  uneasy:'そわそわ',
  forcedSmile:'冷や汗の愛想笑い',
  outraged:'泣きながら怒鳴る'};
const poseLabels={sideMeal:'横向きで食べる',sideSip:'横向きで飲む',watchLeft:'左のベビを見守る',watchRight:'右のベビを見守る',
  walkLeft:'左向きで歩く',walkRight:'右向きで歩く',
  headTilt:'首をかしげる',
  claspHands:'両手を合わせて懇願する',
  shyRub:'頬の後ろに手を回す',
  askSoftly:'お腹の前で手を合わせる',
  marvel:'胸元で両手を上げる',
  turnAway:'座ってそっぽを向く',
  clenchHands:'両手を握りしめる',
  recoil:'びくっと手を上げる',
  wipeTears:'うつむいて涙をぬぐう',
  scanRoom:'座って左右を見回す',
  pumpArm:'片手を振り上げる',
  crossLegs:'足を交差してそわそわ',
  hideHands:'手を背中に隠す',
  cryShout:'両腕を広げて震える',
  shieldEyes:'両手で顔を覆う',
  stand:'立つ',fists:'手を胸元で握る',open:'腕を広げる',stomp:'地団駄',crouch:'うずくまる',
  threat:'威嚇する',nannare:'ナンナレダンス',collapsed:'横たわる',prone:'伏せる',supine:'仰向け',
  flat:'平たく伏せる',curl:'体を縮める',sit:'座る',backSit:'背を向けて座る',backRise:'背を向けて体を起こす',suckle:'指をつっぱつっぱ',reach:'手を伸ばす',crawl:'腹這い',rise:'体を起こす',squirm:'身をよじる'};
const partLabels={leftArm:'右腕',rightArm:'左腕',leftLeg:'右脚',rightLeg:'左脚',leftEar:'右耳',rightEar:'左耳',tail:'尻尾',curl:'巻き毛'};
const missingPartNames=Object.entries({...limbs,curl:curlPart}).map(([key,bit])=>[bit,partLabels[key]]);
// There are only 256 body-part masks; reuse labels while the details are visible.
const missingPartLabels=new Map([[0,'なし']]);
export const faceLabel=face=>faceLabels[face]||face;
export const poseLabel=pose=>poseLabels[pose]||pose;
export function missingPartsLabel(mask){
  const knownMask=mask&(allBodyParts|curlPart);
  let label=missingPartLabels.get(knownMask);
  if(label===undefined){
    label=missingPartNames.filter(([bit])=>knownMask&bit).map(([,name])=>name).join('・');
    missingPartLabels.set(knownMask,label);
  }
  return label;
}
function updateSubjectField(get,id,text){
  const field=get(id);
  if(field.textContent!==text)field.textContent=text;
}
export function renderSubjectState(get,{kind,face,pose,missingLimbs}){
  updateSubjectField(get,'subject-face',(pose==='backSit'||pose==='backRise')?'確認不可（背面）':faceLabel(face));
  updateSubjectField(get,'subject-pose',kind==='buna'&&isProfileWalk(pose)?bunaPoseLabels[pose]:poseLabel(pose));
  updateSubjectField(get,'subject-missing',missingPartsLabel(missingLimbs));
}
