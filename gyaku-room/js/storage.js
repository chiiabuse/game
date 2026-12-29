// Preserve the existing keys and JSON shape across upgrades.
const selectedKey = 'chii-silhouette-selected-v2';
const balanceValuesKey = 'chii-silhouette-balance-values';
const roomNightKey = 'chii-silhouette-room-night';
const saveKey = k => 'chii-silhouette-observation-v2-' + k;
const lastResultKey='chii-silhouette-last-result-v1';
const readReleaseKey='chii-silhouette-release-read-v1';
const noticeKey='chii-silhouette-notice-v1';
const soundKey='chii-silhouette-sound-v1';
export function readLastResult(profiles){
  try{
    const result=JSON.parse(localStorage.getItem(lastResultKey)||'null');
    return result&&Object.hasOwn(profiles,result.originalKind)&&result.save?.vitals?.dead===true?result:null;
  }catch{return null;}
}
export function writeLastResult(result){
  try{localStorage.setItem(lastResultKey,JSON.stringify(result));}
  catch{/* The last result remains available in memory for this page. */}
}
export function readRoomNight(){
  try {
    return localStorage.getItem(roomNightKey)==='1';
  }catch{
    return false;
  }
}
export function writeRoomNight(night){
  try {
    localStorage.setItem(roomNightKey,night?'1':'0');
  }catch{
    /* Lighting still works for the current page. */
  }
}
export function readBalanceValuesVisible(){
  try {
    return localStorage.getItem(balanceValuesKey)!=='0';
  }catch{
    return true;
  }
}
export function writeBalanceValuesVisible(visible){
  try {
    localStorage.setItem(balanceValuesKey,visible?'1':'0');
  }catch{
    /* The toggle still works for the current page. */
  }
}
export function readSave(k) {
  try {
    const saved=JSON.parse(localStorage.getItem(saveKey(k)) || '{}');
    return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
  }
  catch {
    return {
    };
  }
}
export function writeSave(k, data) {
  try {
    localStorage.setItem(saveKey(k), JSON.stringify(data));
  }
  catch {
    /* Keep running in memory. */
  }
}
export function removeSave(k) {
  try {
    localStorage.removeItem(saveKey(k));
  }
  catch {
    /* In-memory reset still works. */
  }
}
export function readSelected(profiles) {
  try {
    const value=localStorage.getItem(selectedKey);
    return Object.hasOwn(profiles,value)?value:null;
  }
  catch {
    return null;
  }
}
export function writeSelected(k) {
  try {
    localStorage.setItem(selectedKey, k);
  }
  catch {
  }
}

const customPickupKey='chii-silhouette-custom-pickup-v1';
export function readCustomPickupSettings(){
  try {
    const saved=JSON.parse(localStorage.getItem(customPickupKey)||'{}');
    return saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{};
  }catch{return {};}
}
export function writeCustomPickupSettings(settings){
  try {localStorage.setItem(customPickupKey,JSON.stringify(settings));}
  catch{/* Customizing still works when storage is unavailable. */}
}

export function readReleaseVersion(){
  try{return localStorage.getItem(readReleaseKey);}
  catch{return null;}
}
export function writeReleaseVersion(version){
  try{localStorage.setItem(readReleaseKey,version);}
  catch{/* The marker stays cleared until reload if storage is blocked. */}
}

export function hasAcceptedNotice(){
  try{return localStorage.getItem(noticeKey)==='1';}
  catch{return false;}
}
export function saveNoticeConsent(){
  try{localStorage.setItem(noticeKey,'1');}
  catch{/* Storage blocked: consent is valid for this page only. */}
}

// Audio preferences belong to this edition, not to the current individual.
export function readSoundSettings(){
  try{return JSON.parse(localStorage.getItem(soundKey));}
  catch{return null;}
}
export function saveSoundSettings(settings){
  try{
    localStorage.setItem(soundKey,JSON.stringify(settings));
    return true;
  }catch{return false;}
}
