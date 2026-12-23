import { hasUsableArm } from './limb-loss.js';
import { temperamentKeyFor } from './temperament.js';

export function isThreatening(kind,individual,emotions,distanceMode,missingLimbs=0){
  return hasUsableArm(kind,missingLimbs)&&temperamentKeyFor(kind,individual)==='brazen'
    &&emotions.hate>=60&&emotions.fear>=40
    &&(distanceMode==='hide'||distanceMode==='protest');
}
export const threatLines=['キッ！','キッ！ コッチ、クンナ！','キッ！ チャル、マケナ！'];
