import { $, setHidden } from './ui-elements.js';
import { hasAcceptedNotice, saveNoticeConsent } from './storage.js';

export function requireNoticeConsent(start){
  if(hasAcceptedNotice())return start();
  const check=$('notice-check'),button=$('notice-accept');
  check.checked=false;
  button.disabled=true;
  check.onchange=()=>{button.disabled=!check.checked;};
  button.onclick=()=>{
    if(!check.checked)return;
    button.onclick=check.onchange=null;
    saveNoticeConsent();
    setHidden('notice-screen',true);
    start();
  };
  setHidden('notice-screen',false);
}
