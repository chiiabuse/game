import { limbs } from './limb-loss.js';

const faceLabels={surprise:'びっくり',neutral:'ふつう',smile:'にっこり',despair:'絶望',hurt:'痛がる',cry:'大泣き',
  worried:'涙目でこらえる',alert:'警戒',scared:'おびえる',angry:'怒る',plead:'おねだり',
  sleep:'眠る',waking:'寝起き',relieved:'ほっとする',content:'穏やか',smug:'ムン顔',pout:'不満'};
const poseLabels={stand:'立つ',fists:'手を胸元で握る',open:'腕を広げる',stomp:'地団駄',crouch:'うずくまる',
  threat:'威嚇する',nannare:'ナンナレダンス',collapsed:'横たわる',prone:'伏せる',supine:'仰向け',
  flat:'平たく伏せる',curl:'体を縮める',sit:'座る',suckle:'指をつっぱつっぱ',reach:'手を伸ばす',crawl:'腹這い',rise:'体を起こす',squirm:'身をよじる'};
const partLabels={leftArm:'右腕',rightArm:'左腕',leftLeg:'右脚',rightLeg:'左脚',leftEar:'右耳',rightEar:'左耳',tail:'尻尾'};
export const faceLabel=face=>faceLabels[face]||face;
export const poseLabel=pose=>poseLabels[pose]||pose;
export function missingPartsLabel(mask){
  return Object.entries(limbs).filter(([,bit])=>mask&bit).map(([key])=>partLabels[key]).join('・')||'なし';
}
export function renderSubjectState(get,{face,pose,missingLimbs}){
  for(const [id,text] of [['face',faceLabel(face)],['pose',poseLabel(pose)],['missing',missingPartsLabel(missingLimbs)]]){
    const field=get('subject-'+id);
    if(field.textContent!==text)field.textContent=text;
  }
}
