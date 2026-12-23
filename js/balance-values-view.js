import { despairLimits, isSevereDespair } from './despair-state.js';
import { readBalanceValuesVisible, writeBalanceValuesVisible } from './storage.js';
import { toiletUrgeLimit } from './toilet-state.js';

export function createBalanceValuesView(doc,readValues){
  const panel=doc.getElementById('balance-values');
  const toggle=doc.getElementById('toggle-balance-values');
  const despairField=doc.getElementById('balance-despair');
  const help=doc.getElementById('despair-help');
  const close=doc.getElementById('despair-close');
  despairField.onclick=()=>{
    const {despair}=readValues();
    const {severeSeconds,minFollowUps,recoverySeconds}=despairLimits;
    doc.getElementById('despair-title').textContent=despair.active?'絶望から回復する条件':'絶望する条件';
    doc.getElementById('despair-progress').textContent=despair.active
      ? `回復 ${Math.floor(despair.recovery)}/${recoverySeconds}秒`
      : `判定 ${Math.floor(despair.severe)}/${severeSeconds}秒　追い打ち ${despair.followUps}/${minFollowUps}回`;
    doc.getElementById('despair-conditions').hidden=despair.active;
    doc.getElementById('despair-recovery').hidden=!despair.active;
    help.showModal();
    help.scrollTop=0;
  };
  close.onclick=()=>help.close();
  const jikuRow=doc.getElementById('balance-jiku-row');
  const jikuField=doc.getElementById('balance-jiku');
  const urgeField=doc.getElementById('balance-toilet-urge');
  const emotionFields=['hate','satisfaction','fear'].map(key=>[key,doc.getElementById('balance-'+key)]);

  function updateField(field,text){
    if(field.textContent!==text)field.textContent=text;
  }
  function render(){
    if(panel.hidden)return;
    const {emotions,despair,toilet,jiku}=readValues();
    if(jikuRow.hidden!==!jiku)jikuRow.hidden=!jiku;
    if(jiku)updateField(jikuField,jiku.lost?'機能喪失':Math.floor(jiku.value+1e-9)+'/10');
    for(const [key,field] of emotionFields)updateField(field,String(Math.round(emotions[key])));
    updateField(despairField,despair.active?'絶望中':isSevereDespair(emotions)?'絶望判定中':'絶望なし');
    updateField(urgeField,toilet.urge+'/'+toiletUrgeLimit);
  }
  function setVisible(visible){
    panel.hidden=!visible;
    updateField(toggle,visible?'感情値を隠す':'感情値を表示');
    toggle.setAttribute('aria-pressed',String(visible));
    render();
  }

  setVisible(readBalanceValuesVisible());
  toggle.onclick=()=>{
    const visible=panel.hidden;
    setVisible(visible);
    writeBalanceValuesVisible(visible);
  };
  return render;
}
