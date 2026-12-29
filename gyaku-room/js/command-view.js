import { supportsLimbLoss } from './limb-loss.js';
import { actionTitle } from './reaction-description.js';
import { recommendCommands } from './command-hints.js';
import { hasToiletMarks } from './toilet-state.js';
import { $, setText, setDisabled, setHidden } from './ui-elements.js';

const disabledAfterDeath=['pause','speed','choose','reset','open-details','balance-despair'];

let visibleRecommendations=[];
function renderCommandHints(hints,outside,canReturn,urgentMilk){
  const recommended=outside?(canReturn?['bringInside']:[]):recommendCommands(hints);
  if(urgentMilk)recommended.push('formulaMilk');
  if(recommended.length){
    const hasCare=recommended.some(id=>id!=='scold');
    if(recommended.includes('scold'))recommended.push('tab-indirect');
    if(hasCare)recommended.push('tab-care');
  }
  if(recommended.length===visibleRecommendations.length&&recommended.every((id,index)=>id===visibleRecommendations[index]))return;
  for(const id of visibleRecommendations){
    if(recommended.includes(id))continue;
    $(id).classList.remove('is-recommended');
    $(id).removeAttribute?.('aria-description');
  }
  for(const id of recommended){
    if(visibleRecommendations.includes(id))continue;
    $(id).classList.add('is-recommended');
    $(id).setAttribute('aria-description',id.startsWith('tab-')?'場面に合う操作があります':'今の場面に合う操作');
  }
  visibleRecommendations=recommended;
}

// These commands depend on the mother's and children's locations independently.
export const allowedOutside=action=>action==='bringInside'||action==='formulaMilk';

// Buttons are stable for the lifetime of a game. Never use cached presentation to authorize an action.
export function createCommandView(ordinaryActionIds,stateDependentActions,actionAvailable){
  const conditionalActionButtons=Object.keys(stateDependentActions).map(action=>({
    id:action==='restore'?'returnBlanket':action,action,disabled:undefined
  }));
  const indoorButtons=conditionalActionButtons.filter(button=>!allowedOutside(button.action));
  let renderedDeathState,renderedIndoorBlock;

  function renderCommandAvailability(indoorBlocked,dead,lockSeason){
    if(dead!==renderedDeathState){
      for(const id of disabledAfterDeath)setDisabled(id,dead);
      renderedDeathState=dead;
    }
    setDisabled('season',lockSeason);
    // Once locked, no indoor button can change until the lock is lifted.
    if(indoorBlocked&&renderedIndoorBlock)return;
    if(indoorBlocked!==renderedIndoorBlock){
      for(const id of ordinaryActionIds)setDisabled(id,indoorBlocked);
      renderedIndoorBlock=indoorBlocked;
    }
    for(const button of indoorButtons){
      const disabled=indoorBlocked||!actionAvailable(button.action);
      if(disabled!==button.disabled){
        setDisabled(button.id,disabled);
        button.disabled=disabled;
      }
    }
  }

  // Only construct buttons and handlers when the menu changes, never per frame.
  let shownMeals,offerMeal,mealButtons=[];
  function renderMeals(meals,blocked){
    if(meals!==shownMeals){
      shownMeals=meals;
      mealButtons=(meals??[]).map(meal=>{
        const button=document.createElement('button');
        button.id=meal.id;
        button.textContent=meal.label;
        button.onclick=()=>offerMeal(meal);
        return button;
      });
      $('event-meals').replaceChildren(...mealButtons);
      setHidden('event-meals',!mealButtons.length);
    }
    for(const button of mealButtons)if(button.disabled!==blocked)button.disabled=blocked;
  }

  const giftButtons=new Map();
  let offerGift;
  function giftControl(id,action,label,disabled){
    setHidden(id+'-slot',!label);
    if(!label)return;
    let button=giftButtons.get(id);
    if(!button){
      button=document.createElement('button');
      button.id=id;
      button.onclick=()=>offerGift(action);
      $(id+'-slot').append(button);
      giftButtons.set(id,button);
    }
    if(button.textContent!==label)button.textContent=label;
    if(button.disabled!==disabled)button.disabled=disabled;
  }
  // Gift labels distinguish unopened, received and worn. Compare values
  // so a change of outfit or event is visible even while inputs are locked.
  let shownGift,shownWorn,shownGiftBlock;
  function renderGift({eventGift,receivedGift,giftBlocked},blocked){
    const state=eventGift&&receivedGift?.id===eventGift.id?receivedGift:null;
    const worn=state?!!state.worn:null;
    const disabled=!!eventGift&&(blocked||!!giftBlocked);
    if(eventGift===shownGift&&worn===shownWorn&&disabled===shownGiftBlock)return;
    giftControl('event-gift','eventGift',eventGift?.label(state),disabled);
    giftControl('event-trick','eventTrick',eventGift?.trickLabel,disabled);
    shownGift=eventGift;
    shownWorn=worn;
    shownGiftBlock=disabled;
  }

  let shownKind,shownJiku,shownChildren,shownSasumata,shownOutdoorCare;
  function updateVisibility(kind,hasJiku,hasChildren,canUseSasumata){
    if(shownKind!==kind){
      setHidden('assistToilet',kind!=='buna');
      setHidden('roughToilet',kind!=='buna');
      setHidden('pluck',!supportsLimbLoss(kind));
      shownKind=kind;
    }
    if(shownJiku!==hasJiku){
      setHidden('assistJiku',!hasJiku);
      setHidden('roughJiku',!hasJiku);
      shownJiku=hasJiku;
    }
    if(shownChildren!==hasChildren){
      setHidden('discardBaby',!hasChildren);
      setHidden('formulaMilk',!hasChildren);
      shownChildren=hasChildren;
    }
    if(shownSasumata!==canUseSasumata){
      setHidden('sasumata',!canUseSasumata);
      setHidden('takeSasumata',!canUseSasumata);
      shownSasumata=canUseSasumata;
    }
  }

  function renderCommands(hints,view){
    const {dead,blocked,toilet}=hints;
    const {kind,baby,hasJiku,hasChildren,milk,outside,canUseSasumata,capePresent,sasumataPresent,
      toyPresent,pochettePresent,lockSeason,status}=view;
    const indoorBlocked=blocked||outside;
    const canReturn=outside&&!blocked&&actionAvailable('bringInside');
    setDisabled('bringInside',!canReturn);
    setDisabled('formulaMilk',!milk?.canOfferMilk);
    const outdoorCare=outside&&!!milk?.indoorChild;
    if(outdoorCare!==shownOutdoorCare){
      const grid=$('care-commands');
      grid.setAttribute('data-outdoor-care',String(outdoorCare));
      if(outdoorCare)grid.scrollTop=0;
      shownOutdoorCare=outdoorCare;
    }
    renderCommandAvailability(indoorBlocked,dead,lockSeason);
    updateVisibility(kind,hasJiku,hasChildren,canUseSasumata);
    renderMeals(view.meals,indoorBlocked);
    renderGift(view,indoorBlocked);
    setDisabled('assistToilet',!hints.canAssist);
    setDisabled('cleanToilet',indoorBlocked||!hasToiletMarks(toilet));
    setText('cape',capePresent?'マント装着中':hints.returnCape?'マントを返す':'マントを渡す');
    setText('sasumata',sasumataPresent?'さすまた所持中':hints.returnSasumata?'さすまたを返す':'さすまたを渡す');
    setText('gift',toyPresent?'ぬいぐるみ所持中':hints.returnToy?'ぬいぐるみを返す':'ぬいぐるみを渡す');
    setText('toy',actionTitle('toy',toyPresent?'toyTaken':'toyShown'));
    setText('pochette',pochettePresent?(baby||kind==='buna'?'ポシェットで遊んでいます':'ポシェット装着中'):
      hints.returnPochette?'ポシェットを返す':'ポシェットを渡す');
    renderCommandHints(hints,outside,canReturn,milk?.urgentMilk);
    setText('interact-status',status);
  }
  function bindCommandActions(interfere){
    offerGift=interfere;
    offerMeal=meal=>interfere(meal.action,0,meal);
    for(const id of ordinaryActionIds)$(id).onclick=()=>interfere(id);
    for(const {id,action} of conditionalActionButtons){
      if(action==='discardBaby'||action==='pluck')continue;
      $(id).onclick=()=>interfere(action);
    }
  }
  return {renderCommands,bindCommandActions};
}
