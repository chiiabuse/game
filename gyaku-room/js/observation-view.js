import { isWhiteInfant, isBunaInfant } from './infant-kind.js';
import { createWindowVisitorPainter } from './window-visitor-art.js';
import { drawObservationLandscape, drawObservationSnapshot } from './observation-snapshots.js';
import { guardMotion } from './guard-painter.js';
import { travelBeat } from './daily-motion.js';
import { heatPresentation } from './summer-heat.js';
import { seasonActionFrame } from './season-motion.js';
import { isProfileWalk } from './profile-walk.js';
import { ordinaryMotion, gestureMotion } from './ordinary-motion.js';
import { drawOutdoorFigure, drawOutdoorScene, outdoorWindow } from './outdoor-scene.js';
import { createRoomPainter } from './room-painter.js';
import { createObservationScene } from './observation-scene.js';
import { observationHints } from './observation-hints.js';
import { observationCategories } from './observation-book.js';
import { createCanvasPainter } from './canvas-painter.js';
import { infantSpriteSVG, createCharacterPainter } from './character-painter.js';
import { posedSVG } from './silhouette-art.js';
import { bindDialogKeyboard } from './dialog-keyboard.js';
import { futonCenter } from './futon-sleep-art.js';

// Sample the gesture itself, after any approach to a prop. Never run the simulation here.
function observationGesture(entry){
  if(isProfileWalk(entry.pose)||entry.behaviorKey==='walk'&&entry.kind==='evil')return;
  if(entry.id==='behavior.red.sniff')return gestureMotion(entry.kind,'ask',entry.pose,0);
  if(entry.id==='item.cuddle')return gestureMotion(entry.kind,'cuddle',entry.pose,2.5);
  if(entry.id==='item.toyPride')return gestureMotion(entry.kind,'toyPride',entry.pose,2.5);
  const key=entry.id==='behavior.sing'?'sing':entry.behaviorKey;
  const age={sniff:1.14,walk:.25,look:entry.kind==='normal'?2.31:1.3,stretch:3,blanket:entry.kind==='red'?4:1.3,
    wash:entry.kind==='red'?5.65:1.15,crumb:entry.kind==='buna'?5.15:entry.kind==='normal'?5.65:6,sing:.39}[key];
  if(age===undefined)return;
  return ordinaryMotion(entry.kind,key,age,entry.kind==='evil'||entry.kind==='white',
    key==='walk'?40:0,entry.missingLimbs);
}
function outdoorReference(ctx,drawCharacter,frame,season,weatherTime,x=160){
  drawObservationLandscape(ctx,season,weatherTime);
  const scale=1.29*(frame.baby?outdoorWindow.babyScale:outdoorWindow.scale);
  ctx.save();ctx.translate(x,218);ctx.scale(scale,scale);
  drawOutdoorFigure(ctx,drawCharacter,frame);
  ctx.restore();
}
// Decode each infant once per card. Late image loads repaint the static scene.
function familyReference(ctx,painter,drawCharacter,entry,redraw){
  const id=entry.id,images=new Map();
  function baby(kind,x,y,face='cry',angle=0,dead=false){
    const pose=isBunaInfant(kind)?'rise':dead?'fists':'sit';
    if(!images.has(kind)){
      const image=new Image();
      image.onload=redraw;
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(infantSpriteSVG(kind,pose,face,isWhiteInfant(kind)&&id.startsWith('family.birth.')));
      images.set(kind,image);
    }
    const image=images.get(kind);
    if(!image.naturalWidth)return;
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.drawImage(image,-38,-38,76,76);ctx.restore();
  }
  return ()=>{
    const sleep=id==='family.sleep',rub=id==='family.rub';
    const centered=sleep||rub||id==='family.rock'||id==='family.pride';
    const x=centered?160:202,y=sleep?futonCenter.y:211;
    const frame={kind:entry.kind,sex:'female',baby:false,spriteScale:.88,t:.2,x,y,pose:entry.pose,
      face:entry.face,key:'look',target:{x,y},missingLimbs:0};
    if(id==='family.guard'){
      const ordinary=guardMotion({lift:.6,x,pos:{x},held:true});
      const anchor=drawCharacter({...frame,ordinary});
      baby('red',x,126,'surprise');
      anchor?.drawHands?.();
      ctx.save();ctx.translate(70,116);ctx.rotate(-.16);ctx.scale(.78,.78);
      painter.drawSidePalm();ctx.restore();
      return;
    }
    if(id==='family.talk')Object.assign(frame,{pose:'watchLeft',face:'neutral'});
    if(id==='behavior.secretTrip'||id==='reaction.forcedTrip'){
      outdoorReference(ctx,drawCharacter,frame,'winter',2.2,id==='behavior.secretTrip'?93:160);
      return;
    }
    if(id==='reaction.worryBaby'){
      ctx.save();ctx.translate(-66,-45);
      createRoomPainter(ctx,painter).drawRoom({night:false,blanketPresent:false,bedOffset:0,crumbsEaten:true});
      drawOutdoorScene(ctx,drawCharacter,frame);
      ctx.restore();
      baby('red',55,201);
      return;
    }
    ctx.save();
    if(sleep)ctx.translate(0,190-futonCenter.y);
    drawCharacter({...frame,belly:rub?2:0,afterglow:rub?{step:{type:'pregnancy',rub:true},age:1}:null,
      futonX:sleep?160:null,siblings:sleep?()=>baby('red',83,futonCenter.y-77,'sleep'):null});
    ctx.restore();
    switch(id){
      case 'reaction.reclaimBaby':
        painter.drawGrip(63,78,0,.8,'back');
        baby('red',59,112);
        painter.drawGrip(63,78,0,.8,'front');
        break;
      case 'family.birth.red':baby('red',79,182);break;
      case 'family.birth.white':baby('white',79,182);break;
      case 'family.birth.buna':case 'family.birth.whiteBuna':baby(id.split('.')[2],61,182);break;
      case 'family.grief':baby('red',77,190,'despair',Math.PI/2,true);break;
      case 'family.rock':baby('red',163,149,'smile',.21);break;
      case 'family.nuzzle':baby('red',147,105,'content',-.18);break;
      case 'family.talk':baby('red',79,178,'surprise');break;
      case 'family.pride':baby('white',145,139,'smile');break;
      case 'family.neglect':baby('buna',50,178);break;
      case 'family.changed':baby('red',50,178);baby('white',202,153,'smile');break;
    }
  };
}

function drawObservationArt(canvas,entry){
  canvas.width=320;canvas.height=240;
  const ctx=canvas.getContext('2d');
  const painter=createCanvasPainter(ctx);
  const outfit=entry.outfit?entry.event.gift.outfit:null;
  const drawCharacter=createCharacterPainter(ctx,painter,draw,true,()=>outfit);
  const visitor=entry.id==='behavior.windowPeek'?createWindowVisitorPainter(posedSVG,draw):null;
  const familyCard=entry.familyScene&&familyReference(ctx,painter,drawCharacter,entry,draw);
  const scene=createObservationScene(ctx,painter,entry);
  function draw(){
    ctx.clearRect(0,0,320,240);
    if(scene?.drawEvent)return scene.drawEvent(drawCharacter);
    if(entry.snapshot)return drawObservationSnapshot(ctx,painter,drawCharacter,entry.id,draw,visitor);
    if(familyCard){familyCard();return;}
    const originalKind=entry.originalKind||entry.kind;
    const baby=originalKind==='red'||originalKind==='white';
    if(entry.outdoors){
      const season=entry.season??'winter',t=entry.time??0,damage=entry.damage??0;
      const seasonal=entry.mode?seasonActionFrame(entry.mode,t,entry.kind):null;
      const frame=seasonal?{seasonal,pose:seasonal.pose,face:seasonal.face}:season==='summer'
        ?heatPresentation(entry.kind,0,damage)
        :{face:entry.face,pose:entry.pose,cold:entry.id==='behavior.outdoorCold',freezing:entry.freezing};
      outdoorReference(ctx,drawCharacter,{kind:entry.kind,originalKind,baby,spriteScale:1,t,damage,missingLimbs:0,...frame},season,t);
      return;
    }
    const sleep=entry.inFuton===true;
    const characterY=sleep?futonCenter.y:218;
    scene?.drawBehind();
    ctx.save();
    // The shared futon painter uses room coordinates; map its baseline into this thumbnail.
    if(sleep)ctx.translate(0,190-futonCenter.y);
    const ordinary=observationGesture(entry);
    const stride=isProfileWalk(entry.pose)?travelBeat(entry.kind,40):null;
    drawCharacter({kind:entry.kind,originalKind,baby,spriteScale:sleep&&entry.kind==='buna'?1:baby?1.35:.9,
      ordinary,stride,gestureAge:entry.pose==='headTilt'?1.3:0,key:entry.behaviorKey||'look',x:160,y:characterY,t:0,target:{x:160,y:characterY},pose:entry.pose,face:ordinary?.face??entry.face,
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
  let periods,periodTimer;
  const hintFor=entry=>entry&&!entry.unlocked?(entry.hint??observationHints[entry.id]):null;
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
    const hint=hintFor(entry);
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
    if(!hintFor(detailEntry))return;
    hintOpen=!hintOpen;
    renderDetail();
  };
  function render(currentPeriods=book.limitedPeriods()){
    book.refresh();
    periods=currentPeriods;
    const limitedProgress=book.progress('limited',periods);
    const limited=categoryButtons.at(-1)?.id==='limited';
    if(limitedProgress.total){
      if(!limited)addCategory({id:'limited',name:'期間限定'});
    }else if(limited){
      categoryButtons.pop().button.remove();
      if(category==='limited'){category=null;get('observation-message').hidden=false;}
    }
    let entries=[];
    for(const {id,name,button,count} of categoryButtons){
      const {found,total}=id==='limited'?limitedProgress:book.progress(id);
      count.textContent=found+'/'+total+' · '+Math.round(100*found/total)+'%'+(found===total?' ✓':'');
      button.setAttribute('aria-pressed',String(id===category));
      if(id===category){
        get('observation-content').setAttribute('aria-label',name);
        entries=book.entries(id,periods).map((entry,index)=>({...entry,number:'No.'+String(index+1).padStart(2,'0')}));
      }
    }
    get('observation-content').hidden=category===null;
    const eventLabel=get('observation-event-label');
    eventLabel.hidden=category!=='limited';
    const heading=category==='limited'?entries[0]:null;
    get('observation-event-name').textContent=heading?.eventLabel??'';
    get('observation-event-dates').textContent=heading?.eventDates??'';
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
      const textOnly=category==='death';
      card.type='button';card.className='observation-card'+(textOnly?' is-text-card':'')+(entry.unlocked?'':' is-unknown');
      card.setAttribute('data-number',entry.number);
      if(entry.isNew)card.setAttribute('data-new','NEW');
      card.setAttribute('aria-label',entry.number+' '+entry.title+(entry.isNew?' 今回の飼育で初確認':''));
      card.setAttribute('aria-pressed','false');
      if(!textOnly){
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
    if(entries.length)selectCard(cards[0],entries[0]);
  }
  for(const id of filters){
    get('observation-'+id).onclick=()=>{
      if(filter===id)return;
      filter=id;
      render();
      resetScroll();
    };
  }
  function addCategory(item){
    const button=doc.createElement('button');button.type='button';
    for(const part of item.name.split(/(?=状態の変化|との行動|出産・育児)/)){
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
  for(const item of observationCategories)addCategory(item);
  function close(){
    doc.defaultView?.clearInterval(periodTimer);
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
    // This screen suspends the game loop. Only redraw at a calendar boundary.
    close();
    periodTimer=doc.defaultView?.setInterval(()=>{
      const next=book.limitedPeriods();
      for(const [event,phase] of next){
        if(phase!==periods.get(event)){render(next);break;}
      }
    },1000);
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
  return {open,render,close};
}
