// Shared by SVG geometry and Canvas sizing; keep posture classification consistent.
const bunaHorizontalScale=1.18;
// Anchors are in the supine drawing's unscaled coordinates.
export const bunaSupineLayout={scale:.88,offsetY:87,head:{x:74,y:14},belly:{x:185,y:87},rear:{x:234,y:115}};
export function isBunaUpright(pose){
  return pose==='rise'||pose==='backRise'||pose==='squirm';
}
export function bunaPostureScale(pose){
  if(pose==='supine')return bunaHorizontalScale*1.08;
  return isBunaUpright(pose)?1:bunaHorizontalScale;
}
