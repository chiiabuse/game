import { customInitialHunger } from './vital-state.js';
import { portraitSVG, renderSex, renderPortrait, personalityHTML } from './subject-profile.js';
import { pickupTypes, hasAdultSex, pickupLengthRange, pickupLengthBands, createIndividual, individualProfile } from './individuality.js';
import { bindDialogKeyboard } from './dialog-keyboard.js';
import { profiles } from './game-data.js';
import { readSave, readCustomPickupSettings } from './storage.js';
import { pickupTemperaments, temperamentKeyFor, temperamentLabelFor } from './temperament.js';
import { toiletUrgeLimit } from './toilet-state.js';
import { $, setText, setHidden } from './ui-elements.js';

// The draft, including custom settings, belongs to the picker until the user confirms.
export let pendingPickup=null;
const pickupPanels=['picker-choices','custom-pickup','pickup-preview'];
function showPickupPanel(activePanel,titleId){
  for(const panel of pickupPanels)setHidden(panel,panel!==activePanel);
  $('picker').setAttribute('aria-labelledby',titleId);
}
export function showPickupChoices(){
  pendingPickup=null;
  showPickupPanel('picker-choices','picker-title');
}
const customPickupTraits=['defiance','appetite','timidity','attachment'];
const customPickupFields=['type','sex','temperament','length',...customPickupTraits,'hunger','urge'];
function customPickupSettings(){
  const settings=Object.fromEntries(customPickupFields.map(field=>[field,$('custom-pickup-'+field).value]));
  if(settings.sex==='male')settings.jiku=$('custom-pickup-jiku').value;
  if(settings.sex==='female'&&$('custom-pickup-pregnancy').value)settings.pregnancy=$('custom-pickup-pregnancy').value;
  return settings;
}
const customInitialUrge={none:0,moderate:5,max:toiletUrgeLimit};
function setPickupOptions(select,choices){
  const value=select.value;
  select.innerHTML=choices.map(([key,label])=>`<option value="${key}">${label}</option>`).join('');
  select.value=choices.some(([key])=>key===value)?value:choices[0][0];
}
function setCustomPickupField(field,choices,fixedLabel=null){
  const selectId='custom-pickup-'+field;
  const select=$(selectId);
  const labelId=selectId+'-fixed';
  const fixed=fixedLabel!==null;
  select.hidden=select.disabled=fixed;
  setHidden(labelId,!fixed);
  if(fixed)setText(labelId,fixedLabel);
  setPickupOptions(select,choices);
}
function updateSexSpecificFields(){
  const sex=$('custom-pickup-sex').value;
  for(const [field,required] of [['jiku','male'],['pregnancy','female']]){
    const id='custom-pickup-'+field;
    const select=$(id);
    select.hidden=select.disabled=sex!==required;
    setHidden(id+'-fixed',sex===required);
  }
}
let customAdultSex='';
function updateCustomPickupOptions(){
  const type=$('custom-pickup-type').value;
  const automatic=['','お任せ'];
  const sex=$('custom-pickup-sex');
  if(hasAdultSex(type)){
    setCustomPickupField('sex',[automatic,['male','オス'],['female','メス']]);
    sex.value=customAdultSex;
  }else{
    setCustomPickupField('sex',[['unknown','不明']],'不明');
  }
  updateSexSpecificFields();
  const temperaments=pickupTemperaments(type);
  const fixedTemperament=temperaments.length===1;
  setCustomPickupField('temperament',fixedTemperament?temperaments:[automatic,...temperaments],fixedTemperament?temperaments[0][1]:null);
  const lengthLabel=(label,{min,max})=>`${label}（${min}〜${max}cm）`;
  const automaticLength=lengthLabel('お任せ',pickupLengthRange(type));
  const bands=pickupLengthBands(type);
  const lengths=[['',automaticLength],...bands.map(band=>[band.key,lengthLabel(band.label,band)])];
  setCustomPickupField('length',lengths,bands.length?null:automaticLength);
}
function showCustomPickup(){
  pendingPickup=null;
  showPickupPanel('custom-pickup','custom-pickup-title');
  // Focusing a native select from a tap can open its picker on iOS.
  $('custom-pickup-title').focus({preventScroll:true});
  $('picker-card').scrollTop=0;
}
function openCustomPickup(){
  const saved=readCustomPickupSettings();
  const type=pickupTypes.some(choice=>choice.type===saved.type)?saved.type:'adult';
  $('custom-pickup-type').value=type;
  customAdultSex='';
  updateCustomPickupOptions();
  const choices={
    sex:hasAdultSex(type)?['male','female']:['unknown'],
    temperament:pickupTemperaments(type).map(([key])=>key),
    length:pickupLengthBands(type).map(band=>band.key),
    hunger:Object.keys(customInitialHunger),
    urge:Object.keys(customInitialUrge)
  };
  for(const field of customPickupFields.slice(1)){
    const allowed=choices[field]||['low','normal','high'];
    const fallback=allowed.length===1?allowed[0]:'';
    $('custom-pickup-'+field).value=allowed.includes(saved[field])?saved[field]:fallback;
  }
  if(hasAdultSex(type))customAdultSex=$('custom-pickup-sex').value;
  $('custom-pickup-jiku').value=['0','5','10'].includes(saved.jiku)?saved.jiku:'';
  $('custom-pickup-pregnancy').value=['yes','no'].includes(saved.pregnancy)?saved.pregnancy:'';
  updateSexSpecificFields();
  showCustomPickup();
}
function leaveCustomPickup(){
  showPickupChoices();
  $('custom-pickup-open').focus();
}
function submitCustomPickup(event){
  event.preventDefault();
  const custom={
    pregnancy:$('custom-pickup-pregnancy').value,
    sex:$('custom-pickup-sex').value,
    temperament:$('custom-pickup-temperament').value,
    lengthBand:$('custom-pickup-length').value,
    initialHunger:customInitialHunger[$('custom-pickup-hunger').value],
    initialUrge:customInitialUrge[$('custom-pickup-urge').value],
    traits:Object.fromEntries(customPickupTraits.map(key=>[key,$('custom-pickup-'+key).value]))
  };
  pickupIndividual($('custom-pickup-type').value,$('custom-pickup-confirm'),custom);
  pendingPickup.customSettings=customPickupSettings();
}
const pickupQuestionNames={evil:'白豚',normal:'白豚',red:'赤糞',white:'巻糞',buna:'ゴミ'};
function initialPregnancy(kind,subject,choice,random=Math.random){
  if(subject.sex!=='female'||!hasAdultSex(kind))return false;
  if(choice==='yes'||choice==='no')return choice==='yes';
  return random()<(temperamentKeyFor(kind,subject)==='modest'?0.3:0.5);
}
function pickupIndividual(type,trigger,custom){
  pendingPickup={...createIndividual(type,Math.random,Date.now,custom),trigger,initialHunger:custom?.initialHunger,initialUrge:custom?.initialUrge};
  const {kind:pickupKind,individual:pickup}=pendingPickup;
  const preview=individualProfile(profiles[pickupKind],pickupKind,pickup);
  renderSex($,'pickup-sex',pickup.sex);
  renderPortrait($('pickup-portrait'),pickupKind,{sex:pickup.sex,spriteScale:preview.spriteScale});
  $('pickup-name').textContent=preview.name;
  $('pickup-sub').textContent=preview.sub;
  $('pickup-temperament').textContent=temperamentLabelFor(pickupKind,pickup);
  const pregnant=initialPregnancy(pickupKind,pickup,custom?.sex==='female'?custom.pregnancy:'');
  if(pregnant)pickup.initialPregnant=true;
  const eligible=hasAdultSex(pickupKind)&&pickup.sex==='female';
  setHidden('pickup-pregnancy-row',!eligible);
  setText('pickup-pregnancy',eligible?(pregnant?'している':'していない'):'');
  setText('pickup-preview-title','この'+pickupQuestionNames[pickupKind]+'を拾う？');
  $('pickup-personality').innerHTML=personalityHTML(preview.personality);
  $('pickup-place').textContent=preview.capturePlace;
  $('pickup-length').textContent=preview.length;
  $('pickup-feature').textContent=preview.feature;
  $('pickup-overwrite').hidden=Object.keys(readSave(pickupKind)).length===0;
  showPickupPanel('pickup-preview','pickup-preview-title');
  $('picker-card').scrollTop=0;
  $('pickup-back').focus();
}
function cancelPickup(){
  const trigger=pendingPickup?.trigger;
  if(trigger===$('custom-pickup-confirm')){showCustomPickup();return;}
  showPickupChoices();
  (trigger||$('options').querySelector('button')).focus();
}
export function installPickupPicker({confirmPickup,hasCurrentIndividual,resumeCurrentGame,openTitle}){
  for(const choice of pickupTypes){
    const b=document.createElement('button');
    b.className='option';
    b.setAttribute('data-pickup-type',choice.type);
    b.innerHTML=portraitSVG(choice.art)+`<strong>${choice.name}</strong><small>${choice.sub}</small><p>${choice.description}</p>`;
    b.onclick=()=>pickupIndividual(choice.type,b);
    $('options').append(b);
  }
  setPickupOptions($('custom-pickup-type'),pickupTypes.map(({type,name})=>[type,name]));
  for(const key of customPickupTraits){
    setPickupOptions($('custom-pickup-'+key),[['','お任せ'],['low','控えめ'],['normal','普通'],['high','強め']]);
  }
  $('custom-pickup-open').onclick=openCustomPickup;
  $('custom-pickup-back').onclick=leaveCustomPickup;
  $('custom-pickup-type').onchange=updateCustomPickupOptions;
  $('custom-pickup-sex').onchange=()=>{
    customAdultSex=$('custom-pickup-sex').value;
    updateSexSpecificFields();
  };
  $('custom-pickup-form').onsubmit=submitCustomPickup;
  $('pickup-back').onclick=cancelPickup;
  $('pickup-confirm').onclick=confirmPickup;
  bindDialogKeyboard($('picker'),document,()=>{
    if(pendingPickup)return [$('pickup-back'),$('pickup-confirm')];
    if(!$('custom-pickup').hidden)return [...$('custom-pickup').querySelectorAll('button,select')].filter(control=>!control.hidden&&!control.disabled);
    return [...$('picker-choices').querySelectorAll('button')].filter(button=>!button.hidden);
  },()=>{
    if(pendingPickup)cancelPickup();
    else if(!$('custom-pickup').hidden)leaveCustomPickup();
    else if(hasCurrentIndividual())resumeCurrentGame();
    else openTitle();
  });
}
