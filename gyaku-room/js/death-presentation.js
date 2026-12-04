import { deathUtterance } from './death-sequence.js';

// Only presentation. Death timing and terminal simulation state stay with the caller.
export function createDeathPresentation(doc){
  const get=id=>doc.getElementById(id);
  return {
    hideSpeech(){get('speech').classList.remove('show');},
    showDeath(restored=false,kind=null){
      get('mood').textContent='死亡した。';
      get('live').textContent='● 終了';
      if(restored)get('speech').classList.remove('show');
      else{
        // Deliberately bypass every species' voice conversion, including Buna.
        get('speech').textContent=deathUtterance(kind);
        get('speech').classList.add('show');
        get('secondary-panel').classList.remove('is-open');
        get('details-scrim').hidden=true;
        get('open-details').setAttribute('aria-expanded','false');
        get('game-main').inert=true;
      }
    }
  };
}
