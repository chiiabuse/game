import { seasonIds } from './season.js';
import { seasonSky, drawSeasonWeather } from './season-art.js';

const seasonNames=['春','夏','秋','冬'];
const sun='<circle cx="12" cy="12" r="5.7" fill="#de913b"/><path d="M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4" fill="none" stroke="#db852b" stroke-width="2" stroke-linecap="round"/>';
const moon='<path fill="currentColor" d="M19.9 15.5A9.5 9.5 0 0 1 8.5 4.1a9.5 9.5 0 1 0 11.4 11.4Z"/><path fill="currentColor" d="m16 1 1.2 3.8L21 6l-3.8 1.2L16 11l-1.2-3.8L11 6l3.8-1.2Z"/>';
const petals=Array.from({length:12},(_,i)=>'<ellipse transform="rotate('+i*30+' 12 10)" cx="12" cy="4.7" rx="1.92" ry="4.6" fill="'+(i%2?'#ed9f13':'#ffbf20')+'"/>').join('');
const sunflower='<path d="M12 14v9" stroke="#528142" stroke-width="2.3"/><path d="M12 22Q5 24 2 16Q10 15 12 22M12 22Q14 15 22 16Q19 24 12 22" fill="#629342"/>'+petals+'<circle cx="12" cy="10" r="5.25" fill="#774427"/>';
const seasonIcons=[
 '<g fill="#d97e97">'+[0,72,144,216,288].map(v=>'<path transform="rotate('+v+' 12 12)" d="M12 13Q5 5 10 1L12 3L14 1Q19 5 12 13"/>').join('')+'</g><circle cx="12" cy="12" r="2.4" fill="#ffe2aa"/>',
 sunflower,
 '<path fill="#c35c32" d="M12 1L15 8L20 5L18 11L23 10L20 14L22 17L13 17L13 23H11V17H2L4 14L1 10L6 11L4 5L9 8Z"/>',
 '<g fill="none" stroke="#507d96" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+[0,60,120].map(v=>'<path transform="rotate('+v+' 12 12)" d="M12 1V23M9 3L12 6L15 3M9 21L12 18L15 21"/>').join('')+'</g>'
];

const icon=svg=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+svg+'</svg>';

export function createSeasonPicker(doc,{state,choose}){
  const byId=id=>doc.getElementById(id);
  const dialog=byId('season-view'),button=byId('season'),apply=byId('season-apply');
  const day=byId('season-day'),night=byId('season-night');
  const periods=[icon(sun)+'昼',icon(moon)+'夜'];
  const cards=seasonIds.map((id,i)=>{
    const option=byId('season-'+id);
    option.querySelector('b').innerHTML=icon(seasonIcons[i])+seasonNames[i];
    option.onclick=()=>{
      if(!dialog.open||initial.outside)return;
      selected=id;
      updateSelection();
    };
    return {id,option};
  });
  let initial,selected,dark;
  const label=(id,d)=>seasonNames[seasonIds.indexOf(id)]+'の'+(d?'夜':'昼');
  function render(id,d){
    const i=seasonIds.indexOf(id);
    button.innerHTML='<span>'+icon(seasonIcons[i])+seasonNames[i]+'</span><span class="time-label">'+periods[+d]+'</span>';
    button.setAttribute('aria-label','季節と昼夜を選ぶ　現在は'+label(id,d));
  }
  function updateSelection(){
    for(const {id,option} of cards)option.setAttribute('aria-pressed',String(selected===id));
    apply.disabled=selected===initial.season&&dark===initial.night;
    apply.textContent=apply.disabled?'変更する':label(selected,dark)+'に変更';
  }
  // Draw only the preview skies. A season tap just moves the check mark.
  function preview(isNight){
    dark=isNight;
    day.setAttribute('aria-pressed',String(!dark));
    night.setAttribute('aria-pressed',String(dark));
    for(const {id,option} of cards){
      if(option.hidden)continue;
      const c=byId('sky-'+id).getContext('2d');
      c.setTransform(1.6,0,0,1.6,0,0);
      c.drawImage(seasonSky(id,dark),0,0,247,215);
      drawSeasonWeather(c,id,dark,1);
      if(id==='summer')option.querySelector('small').textContent=dark?'夜も暑い':'昼は特に暑い';
      if(id==='winter')option.querySelector('small').textContent=dark?'夜は特に寒い':'昼も寒い';
    }
    updateSelection();
  }
  day.innerHTML=periods[0];
  night.innerHTML=periods[1];
  day.onclick=()=>{if(dialog.open&&dark)preview(false);};
  night.onclick=()=>{if(dialog.open&&!dark)preview(true);};
  button.onclick=()=>{
    if(dialog.open)return;
    initial=state();
    if(initial.locked)return;
    selected=initial.season;
    const {outside}=initial;
    byId('season-title').textContent=outside?'昼夜を選ぶ':'季節と昼夜を選ぶ';
    byId('season-summary').textContent='現在は'+label(selected,initial.night)+(outside?'。屋外では季節は固定です。':'。');
    dialog.setAttribute('data-out',String(outside));
    for(const {id,option} of cards){
      option.disabled=outside;
      option.hidden=outside&&id!==selected;
      option.querySelector('.flag').textContent=outside?'固定':'✓ 選択中';
    }
    preview(initial.night);
    dialog.showModal();
    button.setAttribute('aria-expanded','true');
  };
  function closePicker(event){
    // Native dialog focus restoration is useful for keyboard users only.
    dialog.close();
    if(event?.detail>0||event?.pointerType)button.blur();
  }
  apply.onclick=event=>{
    if(!dialog.open||apply.disabled)return;
    const current=state();
    closePicker(event);
    if(current.locked||current.season!==initial.season||current.night!==initial.night||
        current.outside!==initial.outside||(current.outside&&selected!==current.season))return;
    choose(selected,dark);
  };
  byId('season-cancel').onclick=byId('close-season').onclick=closePicker;
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePicker(e);
  });
  dialog.onclose=()=>{
    if(dialog.open)return;
    button.setAttribute('aria-expanded','false');
  };
  return {render};
}
