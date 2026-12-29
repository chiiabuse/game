import { genericVoiceVolume } from './voice-rules.js';
import { readSoundSettings, saveSoundSettings } from './storage.js';
import { soundKinds } from './sound-mixer.js';
import { effectLevels } from './sound-effects.js';

const initialSound={enabled:false,voice:2,effects:2,bgm:2};
const soundSamples={
  voice:['ボイス','43a',genericVoiceVolume,'<path d="M21 10.5c0 4.7-4 8-9 8a11 11 0 0 1-3-.4L4 21l.9-5A7 7 0 0 1 3 10.5c0-4.5 4-7.5 9-7.5s9 3 9 7.5Z"/><path d="M8 11h.1M12 11h.1M16 11h.1" stroke-width="2.6"/>'],
  effects:['効果音','fx04',effectLevels['04'],'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8q3.3 4 0 8M19 5q5.5 7 0 14"/>'],
  bgm:['BGM','bgm',1,'<path d="M9 17V6l12-3v12M9 10l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>']
};
const soundIcon=shape=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+shape+'</svg>';
const soundSymbols={
  playing:'<path d="M3 9h3v7H3zM8 4h3v16H8zM13 7h3v10h-3zM18 10h3v4h-3z"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="1.3"/>',
  play:'<path d="M6 3v18l15-9Z"/>'
};

function soundRow(doc,kind,mixer,select){
  const [label,id,volume,icon]=soundSamples[kind];
  const row=doc.createElement('div'),line=doc.createElement('div'),button=doc.createElement('button');
  row.className='sound-row';
  line.className='line';
  line.innerHTML='<strong id="label-'+kind+'">'+soundIcon(icon)+label+'</strong>';
  button.type='button';
  button.onclick=()=>mixer.toggleTrial(kind,id,volume);
  line.append(button);
  const steps=doc.createElement('div');
  steps.className='sound-steps';
  steps.setAttribute('role','radiogroup');
  steps.setAttribute('aria-labelledby','label-'+kind);
  const radios=[0,1,2,3].map(value=>{
    const wrap=doc.createElement('label'),input=doc.createElement('input'),number=doc.createElement('span');
    input.type='radio';
    input.name=kind;
    input.value=value;
    input.autocomplete='off';
    input.setAttribute('aria-label',value===0?'0（無音）':String(value));
    input.onchange=()=>select(kind,value);
    number.textContent=value;
    wrap.append(input,number);
    steps.append(wrap);
    return input;
  });
  row.append(line,steps);
  doc.getElementById('mixers').append(row);
  let lastSymbol,lastText;
  return settings=>{
    steps.setAttribute('aria-disabled',String(!settings.enabled));
    radios.forEach((radio,value)=>{
      radio.disabled=!settings.enabled;
      radio.checked=settings[kind]===value;
    });
    const item=mixer.playback(kind),auto=item?.trial===false;
    const text=item?.waiting||(auto?'再生中':item?'停止':'試聴');
    button.disabled=!settings[kind]||auto;
    // Loading, playback and volume changes notify every row. Only rebuild a changed icon or label.
    const symbol=auto?soundSymbols.playing:item?soundSymbols.stop:soundSymbols.play;
    if(symbol===lastSymbol&&text===lastText)return;
    lastSymbol=symbol;
    lastText=text;
    button.className=auto?'running':'';
    button.setAttribute('aria-pressed',String(!!item));
    button.setAttribute('aria-label',label+(auto?'を'+text:item?'の試聴を停止':'を試聴'));
    button.innerHTML=soundIcon(symbol)+text;
  };
}

// Bound once, after consent. Changing the individual never changes this preference.
export function bindSoundConfig(doc,mixer,powerChanged){
  const get=id=>doc.getElementById(id);
  const dialog=get('sound-config'),hint=get('sound-hint'),normalHint=hint.textContent;
  const settings={...initialSound},saved=readSoundSettings();
  if(saved&&soundKinds.every(k=>Number.isInteger(saved[k])&&saved[k]>=0&&saved[k]<=3)){
    for(const k of soundKinds)settings[k]=saved[k];
    settings.enabled=saved.enabled===true;
  }
  let savedOK=true,timer,pageHidden=false,musicPaused=false;
  const hidden=()=>doc.hidden||pageHidden;
  const rows=soundKinds.map(kind=>soundRow(doc,kind,mixer,select));
  function render(){
    get('master-off').checked=!settings.enabled;
    get('master-on').checked=settings.enabled;
    for(const update of rows)update(settings);
  }
  function clearNotice(){
    if(timer)clearTimeout(timer);
    timer=null;
    get('sound-message').textContent='';
    hint.classList.remove('note');
    hint.textContent=savedOK?normalHint:'このページを開いている間だけ有効です。';
  }
  function notify(message){
    clearNotice();
    if(dialog.open){
      hint.classList.add('note');
      hint.textContent=message;
    }else if(!get('game-main').hidden)get('sound-message').textContent=message;
    else return;
    timer=setTimeout(clearNotice,2600);
  }
  function syncMusic(){
    mixer.syncMusic(settings.enabled&&!hidden()&&!musicPaused);
  }
  // This belongs to the current game, not the saved sound preference.
  function setMusicPaused(value){
    if(musicPaused===value)return;
    musicPaused=value;
    syncMusic();
  }
  function save(){
    savedOK=saveSoundSettings(settings);
    clearNotice();
    render();
  }
  function setPower(enabled){
    if(!enabled)mixer.stopTrials();
    settings.enabled=enabled;
    save();
    powerChanged(enabled);
    syncMusic();
    if(enabled&&soundKinds.every(k=>!settings[k]))notify('コンフィグですべての音量が0に設定されています。');
  }
  function select(kind,value){
    if(!settings.enabled)return;
    settings[kind]=value;
    mixer.setLevel(kind,value);
    save();
    if(kind==='bgm')syncMusic();
  }
  function applyLevels(){
    for(const kind of soundKinds)mixer.setLevel(kind,settings[kind]);
  }
  get('master-off').onchange=()=>setPower(false);
  get('master-on').onchange=()=>setPower(true);
  get('title-config').onclick=()=>{clearNotice();dialog.showModal();};
  get('config-close').onclick=get('config-done').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    mixer.stopTrials();
    clearNotice();
    get('title-config').focus({preventScroll:true});
  };
  get('config-reset').onclick=()=>{
    Object.assign(settings,initialSound);
    setPower(false);
    applyLevels();
  };
  // The first gesture can unlock an autoplay-blocked or interrupted audio context.
  const resume=()=>{if(!hidden())mixer.resume();};
  for(const type of ['pointerdown','touchend','keydown','click']){
    doc.addEventListener(type,resume,{capture:true,passive:true});
  }
  function visibility(){
    if(hidden()){
      mixer.stopTrials();
      clearNotice();
    }else resume();
    syncMusic();
  }
  doc.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',()=>{pageHidden=true;visibility();});
  window.addEventListener('pageshow',()=>{pageHidden=false;visibility();});
  mixer.onchange=render;
  mixer.onerror=()=>{if(dialog.open)notify('音源を開けませんでした。再度お試しください。');};
  applyLevels();
  render();
  syncMusic();
  return {settings,setMusicPaused,toggle:()=>setPower(!settings.enabled)};
}
