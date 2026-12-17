import { limbs, allBodyParts } from './limb-loss.js';

const faceLabels={surprise:'びっくり',neutral:'ふつう',smile:'にっこり',despair:'絶望',hurt:'痛がる',cry:'大泣き',
  worried:'涙目でこらえる',alert:'警戒',scared:'おびえる',angry:'怒る',plead:'おねだり',
  sleep:'眠る',waking:'寝起き',relieved:'ほっとする',content:'穏やか',smug:'ムン顔',pout:'不満'};
const poseLabels={stand:'立つ',fists:'手を胸元で握る',open:'腕を広げる',stomp:'地団駄',crouch:'うずくまる',
  threat:'威嚇する',nannare:'ナンナレダンス',collapsed:'横たわる',prone:'伏せる',supine:'仰向け',
  flat:'平たく伏せる',curl:'体を縮める',sit:'座る',backSit:'背を向けて座る',backRise:'背を向けて体を起こす',suckle:'指をつっぱつっぱ',reach:'手を伸ばす',crawl:'腹這い',rise:'体を起こす',squirm:'身をよじる'};
const partLabels={leftArm:'右腕',rightArm:'左腕',leftLeg:'右脚',rightLeg:'左脚',leftEar:'右耳',rightEar:'左耳',tail:'尻尾'};
const missingPartNames=Object.entries(limbs).map(([key,bit])=>[bit,partLabels[key]]);
// There are only 128 body-part masks; reuse labels while the details are visible.
const missingPartLabels=new Map([[0,'なし']]);
export const faceLabel=face=>faceLabels[face]||face;
export const poseLabel=pose=>poseLabels[pose]||pose;
export function missingPartsLabel(mask){
  const knownMask=mask&allBodyParts;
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
export function renderSubjectState(get,{face,pose,missingLimbs}){
  updateSubjectField(get,'subject-face',(pose==='backSit'||pose==='backRise')?'確認不可（背面）':faceLabel(face));
  updateSubjectField(get,'subject-pose',poseLabel(pose));
  updateSubjectField(get,'subject-missing',missingPartsLabel(missingLimbs));
}
