import { drawOutdoorScene } from './outdoor-scene.js';
import { createRoomPainter } from './room-painter.js';
import { createObservationScene } from './observation-scene.js';
import { observationHints } from './observation-hints.js';
import { observationCategories } from './observation-book.js';
import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter } from './character-painter.js';
import { posedSVG } from './silhouette-art.js';
import { bindDialogKeyboard } from './dialog-keyboard.js';
import { futonCenter } from './futon-sleep-art.js';

function drawObservationArt(canvas,entry){
  canvas.width=320;canvas.height=240;
  const ctx=canvas.getContext('2d');
  const painter=createCanvasPainter(ctx);
  const drawCharacter=createCharacterPainter(ctx,painter,draw);
  const scene=createObservationScene(ctx,painter,entry);
  function draw(){
    ctx.clearRect(0,0,320,240);
    const originalKind=entry.originalKind||entry.kind;
    const baby=originalKind==='red'||originalKind==='white';
    if(entry.outdoors){
      ctx.save();ctx.translate(-66,-45);
      createRoomPainter(ctx,painter).drawRoom({night:false,blanketPresent:false,bedOffset:0,crumbsEaten:true});
      drawOutdoorScene(ctx,drawCharacter,{kind:entry.kind,originalKind,baby,spriteScale:1,t:0,face:entry.face,pose:entry.pose,cold:true,freezing:entry.freezing,damage:entry.damage??0,missingLimbs:0});
      ctx.restore();return;
    }
    const sleep=entry.inFuton===true;
    const characterY=sleep?futonCenter.y:218;
    scene?.drawBehind();
    ctx.save();
    // The shared futon painter uses room coordinates; map its baseline into this thumbnail.
    if(sleep)ctx.translate(0,190-futonCenter.y);
    drawCharacter({kind:entry.kind,originalKind,baby,spriteScale:sleep&&entry.kind==='buna'?1:baby?1.35:.9,
      key:entry.behaviorKey||'look',x:160,y:characterY,t:0,target:{x:160,y:characterY},pose:entry.pose,face:entry.face,
      dead:!!entry.dead,missingLimbs:entry.missingLimbs||0,
      capePresent:entry.prop==='cape',sasumataPresent:entry.prop==='sasumata',toyPresent:entry.prop==='toy',pochettePresent:entry.prop==='pochette',
      futonX:sleep?160:null,toyInFuton:sleep&&entry.prop==='toy',...scene?.character});
    ctx.restore();
    scene?.drawFront();
  }
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label',entry.title);
  draw();
}

export function createObservationView(doc,book){
  const get=id=>doc.getElementById(id);
  let category=null;
  let filter='all';
  const filters=['all','unknown','known'];
  let detailEntry=null,hintOpen=false;
  const categoryButtons=[];
  // Art is fixed by catalog ID. Keep at most one thumbnail per discovered item.
  const artCache=new Map();
  function artFor(entry){
    const cached=artCache.get(entry.id);
    if(cached)return cached;
    let art;
    if(entry.category==='individual'){
      // Native SVG images handle cached and delayed decoding without a Canvas repaint race.
      art=doc.createElement('img');art.alt=entry.title;art.width=320;art.height=240;art.decoding='async';
      art.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(posedSVG(entry.kind,entry.pose,null,0,null,0,entry.missingLimbs||0,entry.originalKind||entry.kind));
    }else{
      art=doc.createElement('canvas');
      drawObservationArt(art,entry);
    }
    artCache.set(entry.id,art);
    return art;
  }
  function resetScroll(){
    get('observation-grid').scrollTop=0;
    get('observation-screen').scrollTop=0;
  }
  function renderDetail(){
    const entry=detailEntry,button=get('observation-hint');
    const hint=entry&&!entry.unlocked?observationHints[entry.id]:null;
    get('observation-detail').hidden=!entry;
    button.hidden=!hint;
    button.textContent=hintOpen?'ヒントを隠す':'ヒントを見る';
    button.setAttribute('aria-expanded',String(hintOpen));
    get('observation-detail-number').textContent=entry?.number??'';
    get('observation-detail-title').textContent=entry?.title??'';
    const description=get('observation-description');
    description.textContent=hintOpen?hint:entry?.description??'';
    description.scrollTop=0;
  }
  function showDetail(entry){
    detailEntry=entry;
    hintOpen=false;
    renderDetail();
  }
  get('observation-hint').onclick=()=>{
    if(!detailEntry||detailEntry.unlocked||!observationHints[detailEntry.id])return;
    hintOpen=!hintOpen;
    renderDetail();
  };
  function render(){
    book.refresh();
    let entries=[];
    for(const {id,name,button,count} of categoryButtons){
      const {found,total}=book.progress(id);
      count.textContent=found+'/'+total+' · '+Math.round(100*found/total)+'%'+(found===total?' ✓':'');
      button.setAttribute('aria-pressed',String(id===category));
      if(id===category){
        get('observation-content').setAttribute('aria-label',name);
        entries=book.entries(id).map((entry,index)=>({...entry,number:'No.'+String(index+1).padStart(2,'0')}));
      }
    }
    get('observation-content').hidden=category===null;
    if(category===null){get('observation-grid').replaceChildren();showDetail(null);return;}
    for(const id of filters)get('observation-'+id).setAttribute('aria-pressed',String(id===filter));
    if(filter!=='all')entries=entries.filter(entry=>entry.unlocked===(filter==='known'));
    const empty=get('observation-empty');
    empty.hidden=entries.length>0;
    if(!entries.length){
      showDetail(null);
      empty.textContent=filter==='unknown'?'このカテゴリはすべて確認済みです。':'このカテゴリには確認済みの項目がありません。';
    }
    let selectedCard=null;
    function selectCard(card,entry){
      if(selectedCard===card)return;
      selectedCard?.setAttribute('aria-pressed','false');
      selectedCard=card;
      card.setAttribute('aria-pressed','true');
      showDetail(entry);
    }
    const cards=entries.map(entry=>{
      const card=doc.createElement('button');
      card.type='button';card.className='observation-card'+(category==='death'?' is-text-card':'')+(entry.unlocked?'':' is-unknown');
      card.setAttribute('data-number',entry.number);
      if(entry.isNew)card.setAttribute('data-new','NEW');
      card.setAttribute('aria-label',entry.number+' '+entry.title+(entry.isNew?' 今回の飼育で初確認':''));
      card.setAttribute('aria-pressed','false');
      if(category!=='death'){
        if(entry.unlocked){
          card.append(artFor(entry));
        }else{
          const mark=doc.createElement('span');mark.className='observation-unknown';mark.textContent='？';mark.setAttribute('aria-hidden','true');card.append(mark);
        }
      }
      const label=doc.createElement('strong');label.textContent=entry.title;card.append(label);
      card.onclick=()=>selectCard(card,entry);
      return card;
    });
    get('observation-grid').replaceChildren(...cards);
    if(entries.length){
      const first=Math.max(0,entries.findIndex(entry=>entry.unlocked));
      selectCard(cards[first],entries[first]);
    }
  }
  for(const id of filters){
    get('observation-'+id).onclick=()=>{
      if(filter===id)return;
      filter=id;
      render();
      resetScroll();
    };
  }
  for(const item of observationCategories){
    const button=doc.createElement('button');button.type='button';
    for(const part of item.name.split(/(?=状態の変化|との行動)/)){
      const label=doc.createElement('span');
      label.textContent=part;
      button.append(label);
    }
    button.setAttribute('aria-controls','observation-content');
    button.onclick=()=>{category=item.id;get('observation-message').hidden=true;render();resetScroll();};
    const count=doc.createElement('span');
    count.className='observation-count';
    button.append(count);
    categoryButtons.push({id:item.id,name:item.name,button,count});
    get('observation-categories').append(button);
  }
  function setDeleteOpen(open){
    get('observation-delete-dialog').hidden=!open;
    get('observation-panel').inert=open;
    get('observation-delete-error').hidden=true;
    (open?get('observation-delete-cancel'):get('observation-delete')).focus({preventScroll:true});
  }
  function open(message='カテゴリを選択してください。'){
    category=null;
    filter='all';
    get('observation-delete-dialog').hidden=true;
    get('observation-panel').inert=false;
    get('observation-message').hidden=false;
    get('observation-message').textContent=message;
    render();
    resetScroll();
  }
  get('observation-delete').onclick=()=>setDeleteOpen(true);
  get('observation-delete-cancel').onclick=()=>setDeleteOpen(false);
  get('observation-delete-confirm').onclick=()=>{
    if(!book.clear()){get('observation-delete-error').hidden=false;return;}
    artCache.clear();
    setDeleteOpen(false);open('観察記録を削除しました。');
  };
  bindDialogKeyboard(get('observation-delete-dialog'),doc,()=>[get('observation-delete-cancel'),get('observation-delete-confirm')],()=>setDeleteOpen(false));
  return {open,render};
}
