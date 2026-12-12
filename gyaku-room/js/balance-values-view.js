import { despairLimits } from './despair-state.js';
import { readBalanceValuesVisible, writeBalanceValuesVisible } from './storage.js';
import { toiletUrgeLimit } from './toilet-state.js';

export function createBalanceValuesView(doc,readValues){
  const panel=doc.getElementById('balance-values');
  const toggle=doc.getElementById('toggle-balance-values');
  const despairField=doc.getElementById('balance-despair');
  const compactDespairField=doc.getElementById('balance-despair-compact');
  const urgeField=doc.getElementById('balance-toilet-urge');
  const emotionFields=['hate','satisfaction','fear'].map(key=>[key,doc.getElementById('balance-'+key)]);

  function updateField(field,text){
    if(field.textContent!==text)field.textContent=text;
  }
  function render(){
    if(panel.hidden)return;
    const {emotions,despair,toilet}=readValues();
    for(const [key,field] of emotionFields)updateField(field,String(Math.round(emotions[key])));
    const status=despair.active
      ? `絶望中 · 回復 ${Math.floor(despair.recovery)} / ${despairLimits.recoverySeconds}秒`
      : `絶望判定 ${Math.floor(despair.severe)} / ${despairLimits.severeSeconds}秒 · 追い打ち ${despair.followUps} / ${despairLimits.minFollowUps}回`;
    if(despairField.textContent!==status){
      despairField.textContent=status;
      updateField(compactDespairField,status.replaceAll(' ','').replace('·','・').replace(/回$/,''));
    }
    updateField(urgeField,toilet.urge+' / '+toiletUrgeLimit);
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
