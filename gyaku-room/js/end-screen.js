import { missingPartsLabel } from './subject-state-view.js';
import { deathCauseInfo } from './vital-state.js';
import { renderSubjectProfile } from './subject-profile.js';
import { actionIds, careIds, extraActions } from './action-data.js';
import { createResultScene } from './result-scene.js';
import { listRunHighlights } from './run-highlights.js';
import { actionTitle } from './reaction-description.js';
import { toiletCareIds } from './toilet-state.js';
import { groupLogEntries, createJournalEntry, createHighlightEntry } from './journal-log.js';

const resultActions=[...new Set([...actionIds,...Object.keys(extraActions),'poisonFeed','disciplineFeed','roughToilet','assistJiku','roughJiku','restore',...toiletCareIds])];
const resultCareIds=new Set([...careIds,'assistJiku','returnBox','bringInside',...toiletCareIds]);

export function elapsedHundredths(vitals,elapsed,clockOffset=0){
  const seconds=vitals.dead ? vitals.diedAt||elapsed : elapsed;
  return Math.max(0,Math.floor((seconds+clockOffset)*100+1e-9));
}

export function formatElapsed(hundredths,stamp,precise){
  const fraction=hundredths%100;
  const decimals=precise?String(fraction).padStart(2,'0'):Math.floor(fraction/10);
  return stamp(Math.floor(hundredths/100))+'.'+decimals;
}

export function createEndScreen(doc){
  const get=id=>doc.getElementById(id);
  const drawResultScene=createResultScene(get('end-scene-art'),get('end-scene-speech'));
  return function renderEndScreen(snapshot,stamp){
    get('end-retry').hidden=Boolean(snapshot.previousResult);
    const {profile,elapsed,emotions,vitals,actionCounts,highlights}=snapshot;
    const accordion=get('end-timeline');
    renderSubjectProfile(get,snapshot,'end-');
    get('end-cause').textContent=deathCauseInfo(vitals.cause).label;
    get('end-scene-art').setAttribute('aria-label',profile.name+(snapshot.kind==='buna'&&snapshot.finalScene.pose==='supine'?'が仰向けで、':'が伏せ、')+'頭上に光の輪が浮かんでいる最後の姿');
    drawResultScene(snapshot);
    get('end-subject-missing').textContent=missingPartsLabel(vitals.missingLimbs);
    const moments=listRunHighlights(highlights);
    const timeline=get('end-highlights');
    timeline.replaceChildren(...moments.map(moment=>createHighlightEntry(doc,moment,stamp)));
    timeline.hidden=!moments.length;
    get('end-highlights-empty').hidden=Boolean(moments.length);
    const log=get('end-log');
    log.replaceChildren();
    const groups=groupLogEntries(snapshot.logs||[]);
    for(const group of groups){
      log.append(createJournalEntry(doc,group,stamp,'li').entry);
    }
    get('end-time').textContent=formatElapsed(elapsedHundredths(vitals,elapsed,snapshot.clockOffset),stamp,true);
    get('end-emotions').textContent='ヘイト '+Math.round(emotions.hate)+' / 恐怖 '+Math.round(emotions.fear)+' / 満足 '+Math.round(emotions.satisfaction);
    const entries=resultActions.filter(action=>Number.isFinite(actionCounts[action])&&actionCounts[action]>0)
      .sort((a,b)=>actionCounts[b]-actionCounts[a]);
    const total=entries.reduce((sum,action)=>sum+actionCounts[action],0);
    const care=entries.filter(action=>resultCareIds.has(action)).reduce((sum,action)=>sum+actionCounts[action],0);
    get('end-summary').textContent='操作'+total+'回 (虐'+(total-care)+'回・ご機嫌取り'+care+'回)';
    get('end-operations').replaceChildren();
    if(!entries.length){const text=doc.createElement('p');text.textContent='操作なし';get('end-operations').append(text);}
    for(const action of entries){
      const row=doc.createElement('div'),label=doc.createElement('span'),count=doc.createElement('strong');
      label.textContent=actionTitle(action);count.textContent=actionCounts[action]+'回';row.append(label,count);get('end-operations').append(row);
    }
    get('end-screen').hidden=false;
    // A closed details element has no scrollable layout. Reset while visible,
    // then close it before the browser paints this initial result frame.
    accordion.open=true;
    log.scrollTop=0;
    accordion.open=false;
    get('end-pick').focus({preventScroll:true});
    get('end-card').scrollTop=0;
  };
}
