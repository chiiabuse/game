import { missingPartsLabel } from './subject-state-view.js';
import { birthHistory, newbornNames } from './family.js';
import { deathCauseInfo } from './vital-state.js';
import { renderSubjectProfile } from './subject-profile.js';
import { actionIds, careIds, extraActions } from './action-data.js';
import { createResultScene } from './result-scene.js';
import { listRunHighlights } from './run-highlights.js';
import { actionTitle } from './reaction-description.js';
import { toiletCareIds } from './toilet-state.js';
import { groupLogEntries, createJournalEntry, createHighlightEntry } from './journal-log.js';

const resultActions=[...new Set([...actionIds,...Object.keys(extraActions),'poisonFeed','disciplineFeed','yanpaaFeed','roughToilet','assistJiku','roughJiku','restore',...toiletCareIds])];
const resultCareIds=new Set([...careIds,'formulaMilk','assistJiku','returnBox','bringInside',...toiletCareIds]);

// Each item starts unowned. Only the first handover is a gift; later ones are returns.
const itemReturns={gift:'giftReturn',pochette:'pochetteReturn',cape:'capeReturn',sasumata:'sasumataReturn'};
function resultOperations({actionCounts,toyPresent}){
  const rows=[];
  for(const action of resultActions){
    const count=actionCounts[action];
    if(!Number.isFinite(count)||count<=0)continue;
    const add=(amount,scene)=>{
      if(amount>0)rows.push({action,label:actionTitle(action,scene),amount});
    };
    if(action==='toy'){
      // The bear can only leave via this command. Recover the split even for old saves.
      const gifts=Number.isFinite(actionCounts.gift)?actionCounts.gift:0;
      const taken=Math.max(0,Math.min(count,gifts-(toyPresent?1:0)));
      add(count-taken,'toyShown');
      add(taken,'toyTaken');
    }else if(itemReturns[action]){
      add(1);
      add(count-1,itemReturns[action]);
    }else add(count);
  }
  return rows.sort((a,b)=>b.amount-a.amount);
}

export function elapsedHundredths(vitals,elapsed,clockOffset=0){
  const seconds=vitals.dead ? vitals.diedAt||elapsed : elapsed;
  return Math.max(0,Math.floor((seconds+clockOffset)*100+1e-9));
}

export function formatElapsed(hundredths,stamp,precise){
  const fraction=hundredths%100;
  const decimals=precise?String(fraction).padStart(2,'0'):Math.floor(fraction/10);
  return stamp(Math.floor(hundredths/100))+'.'+decimals;
}

function birthResult(child){
  if(child.stillborn)return '死産';
  if(!child.dead)return child.departed?'遺棄死':'生存';
  if(child.crushed)return '虐死';
  if(child.guardDamage===3)return child.maternalDeath?'母親による虐死':'ベビガード死';
  return child.starved?'餓死':'死亡';
}

function birthRow(doc,child,stamp,offset){
  const row=doc.createElement('li');
  const time=doc.createElement('span'),kind=doc.createElement('span'),state=doc.createElement('span');
  time.textContent='出生 '+stamp(elapsedHundredths({},child.bornAt,offset)/100);
  kind.textContent=newbornNames[child.kind];
  state.textContent=birthResult(child);
  if(child.abandoned){
    const note=doc.createElement('small');
    note.textContent=' (育児放棄)';
    state.append(note);
  }
  row.append(time,kind,state);
  return row;
}

export function createEndScreen(doc){
  const get=id=>doc.getElementById(id);
  const drawResultScene=createResultScene(get('end-scene-art'),get('end-scene-speech'));
  return function renderEndScreen(snapshot,stamp){
    get('end-retry').hidden=Boolean(snapshot.previousResult);
    const {profile,elapsed,emotions,vitals,highlights}=snapshot;
    const accordion=get('end-timeline');
    renderSubjectProfile(get,snapshot,'end-');
    get('end-cause').textContent=deathCauseInfo(vitals.cause).label;
    get('end-scene-art').setAttribute('aria-label',profile.name+(snapshot.kind==='buna'&&snapshot.finalScene.pose==='supine'?'が仰向けで、':'が伏せ、')+'頭上に光の輪が浮かんでいる最後の姿');
    drawResultScene(snapshot);
    get('end-subject-missing').textContent=missingPartsLabel(vitals.missingLimbs);
    const children=birthHistory(snapshot.pregnancy);
    const pregnant=snapshot.pregnancy?.active;
    get('end-births').hidden=!children.length&&!pregnant;
    const summary=get('end-birth-summary');
    summary.textContent='累計出産数 '+children.length+'匹'+(pregnant?' ／ 妊娠中':'');
    if(children.length){
      const hint=doc.createElement('small');
      hint.textContent='飼育開始からの経過時間（分・秒）';
      summary.append(hint);
    }
    get('end-birth-list').replaceChildren(...children.map(c=>birthRow(doc,c,stamp,snapshot.clockOffset)));
    const moments=listRunHighlights(highlights,10,snapshot);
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
    const entries=resultOperations(snapshot);
    const total=entries.reduce((sum,row)=>sum+row.amount,0);
    const care=entries.reduce((sum,row)=>sum+(resultCareIds.has(row.action)?row.amount:0),0);
    get('end-summary').textContent='操作'+total+'回 (虐'+(total-care)+'回・ご機嫌取り'+care+'回)';
    get('end-operations').replaceChildren();
    if(!entries.length){const text=doc.createElement('p');text.textContent='操作なし';get('end-operations').append(text);}
    for(const entry of entries){
      const row=doc.createElement('div'),label=doc.createElement('span'),count=doc.createElement('strong');
      label.textContent=entry.label;count.textContent=entry.amount+'回';row.append(label,count);get('end-operations').append(row);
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
