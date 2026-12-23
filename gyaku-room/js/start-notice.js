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

// Bound only after consent, including when storage is unavailable.
export function bindNoticeReview(setFrontScreen){
  const link=$('title-notice'),close=$('notice-close');
  setHidden('notice-consent',true);
  close.hidden=false;
  link.onclick=()=>{
    setFrontScreen('notice');
    $('notice-screen').scrollTop=0;
    close.focus({preventScroll:true});
  };
  close.onclick=()=>{
    setFrontScreen('title');
    link.focus();
  };
  close.onkeydown=event=>{
    if(event.key==='Escape')close.click();
  };
}
