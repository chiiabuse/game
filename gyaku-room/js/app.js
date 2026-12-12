import { chooseSleepMoment, sleepMotionFrame, sleepMomentDuration } from './sleep-moment.js';
import { babyHeroSteps, babyHeroFrame, heroPlaySteps, heroPatrolProgress, isHeroPatrol } from './hero-play.js';
import { renderSubjectState } from './subject-state-view.js';
import { freezingDamage, freezingLines, thawSeconds, shiverOffset, advanceOutdoorState, outdoorPresentation, outdoorColdLines, outdoorReturnLines, finishOutdoorToiletMeal, depositOutdoorToilet } from './outdoor-state.js';
import { drawOutdoorScene, drawIndoorOutdoorItems } from './outdoor-scene.js';
import { disciplineFoodLines, createFeedingApproach, feedingFrame, feedingEatSeconds } from './feeding.js';
import { adverseReplyCandidates, idleReplyCandidates, attachmentReplyCandidates, careReplyCandidates, commandReplyLines, tapReplyCandidates } from './reply-candidates.js';
import { itemSceneFor, itemSceneDialogue } from './item-dialogue.js';
import { clapAnticipationReply } from './temperament-dialogue.js';
import { renderSpeechBubble, resolveSpeechPresentation, speechTiming } from './speech-presentation.js';
import { createDeathPresentation } from './death-presentation.js';
import { dialogueKind, bunaPose, bunaNarration } from './buna-species.js';
import { ballFloorY, ballRadius, ballPlayOutcome, ballPlayReplyLines, visibleBallX, createBallMotion, ballMotionFrame } from './ball-play.js';
import { createKickFlight } from './kick-motion.js';
import { capeReply, capeActionText } from './cape.js';
import { sasumataHand, sasumataReply, sasumataActionText, sasumataThreatLines, sasumataPlaySteps, sasumataPlayFrame } from './sasumata.js';
import { isThreatening, threatLines } from './threat-pose.js';
import { updateNannareDancePlan, nannareDanceStep } from './nannare-dance.js';
import { initialCharacterPosition, createCommandDisplacement, boundedCommandFrame } from './command-movement.js';
import { attackTiming, attackMotionFrame, clapTiming, defaultOpeningDuration, commandInputDelays, reactionInputReady } from './impact-timing.js';
import { vitalLimits, drawInitialHunger, customInitialHunger, physicalActionDamage, applyVitalAction, advanceVitals, startPoisonCountdown, poisonStage, applyToiletMeal, applyBunaToiletDeath, deathCauseInfo, hungerMoment, hungerStage, hungerRequestThreshold, hungerWeakness, isHungerWeakened, canEatToiletMarkFromHunger, hungerWeaknessFace } from './vital-state.js';
import { poisonSymptoms, finalPoisonLines, immobileCommandResponses } from './poison-dialogue.js';
import { limbLossLine, limbLossDescription } from './limb-loss.js';
import { createLethalImpact, advanceLethalImpact } from './death-sequence.js';
import { addRunHighlight } from './run-highlights.js';
import { createJournalView } from './journal-view.js';
import { createEndScreen } from './end-screen.js';
import { portraitSVG, renderPortrait, renderSubjectProfile, subjectVitalLabels, personalityHTML } from './subject-profile.js';
import { createObservationBook } from './observation-book.js';
import { createObservationView } from './observation-view.js';
import { drawTitleArt } from './title-art.js';
import { nextRepeatStreak } from './action-repeat.js';
import { pickupTypes, pickupLengthRange, pickupLengthBands, createIndividual, individualInitialEmotions, individualProfile } from './individuality.js';
import { rememberEvent, softenEventMemory, fadeEventMemory, recallEvent } from './event-memory.js';
import { bindDialogKeyboard } from './dialog-keyboard.js';
import { readProfileSnapshot, profileFormKind, resolveProfileForm, createBehaviorStates, createReliefMemory } from './profile-state.js';
import { resolveDisplayedFace, resolveIdleFace, resolvePose, automaticPoseFaces } from './display-policy.js';
import { createRoomPainter, feedingBowl, waterDish, drawWaterDish } from './room-painter.js';
import { sceneViewport, visibleSceneBounds } from './scene-viewport.js';
import { setupCompactUI, showOutdoorCommands } from './compact-ui.js';
import { createBalanceValuesView } from './balance-values-view.js';
import { advanceDespairState, isSevereDespair, despairLines, despairCareLines, despairRecoveryMoment } from './despair-state.js';
import { chooseApproachLine } from './approach-dialogue.js';
import { chooseWeighted } from './random-choice.js';
import { commandReplyCandidates, rememberCommandReply } from './command-reply-variety.js';
import { dialogueFace, faceTones, characterVoice, softenModestRequests } from './dialogue-policy.js';
import { toySleepChance, toyTalkFace, toyTalkSteps, finishToyTalk, lossAttachmentScale, pochetteIsWorn } from './item-attachment.js';
import { drinkingSteps, planAfterglow, satisfiedSongStep, toiletAfterglowStep, toiletSceneLines, modestToiletMissFace } from './afterglow-plan.js';
import { reactionDescription, reactionOpeningText, reducedReactionText, commandWindupText, actionTitle } from './reaction-description.js';
import { profiles, careIds, actionIds, extraActions } from './game-data.js';
import { readSave, writeSave, removeSave, readSelected, writeSelected, readRoomNight, writeRoomNight, readCustomPickupSettings, writeCustomPickupSettings, readLastResult, writeLastResult } from './storage.js';
import { emotionMood, actionEmotionValues, hateAfterTreatment, settledEmotionValues } from './emotion-core.js';
import { isFingerSucking } from './profile-data.js';
import { createCanvasPainter } from './canvas-painter.js';
import { createCharacterPainter, characterDimensions, bunaToiletPosition, loweredHeadPosition, drinkingPosition } from './character-painter.js';
import { futonCenter } from './futon-sleep-art.js';
import { idleStateCandidates, idleDistanceBehavior, distanceNarration, idleItemPlan, nightSleepTransition } from './behavior-policy.js';
import { pickupTemperaments, temperamentKeyFor, temperamentLabelFor } from './temperament.js';
import { scoldFace, scoldReactionFor, scoldSceneType, isScoldedPride, isToiletScoldContext } from './scold-reaction.js';
import { recommendCommands } from './command-hints.js';
import { createToiletTrip, advanceToiletTripMotion, toiletTripTiming, isToiletTripApproaching, toiletPressPhase, roughToiletPressFrame, roughToiletTiming, learnToiletFromScold } from './toilet-state.js';
import { addToiletUrge, drawInitialToiletUrge, toiletUrgeLimit, bunaToiletTiming, advanceBunaToiletWait, shouldProtestToilet, depositToiletMark, consumeDirtySheetCue, consumeToiletReminder } from './toilet-state.js';
import { hasToiletMarks, toiletDirtEffect, toiletCleanupFor, clearToiletMarks } from './toilet-state.js';
import { toiletMealTiming, scheduleDespairMeal, isDespairMealReady, nearestToiletMark, approachToiletMeal, finishToiletMeal } from './toilet-state.js';

// Single simulation instance. Pure calculations and drawing live in their own modules.
const fixedElements=new Map();
function $(id){
  const cached=fixedElements.get(id);
  if(cached)return cached;
  const element=document.getElementById(id);
  if(element)fixedElements.set(id,element);
  return element;
}
function setText(id,text){
  const element=$(id);
  if(element.textContent!==text)element.textContent=text;
}
function setDisabled(id,disabled){
  const element=$(id);
  if(element.disabled!==disabled)element.disabled=disabled;
}
function setHidden(id,hidden){
  const element=$(id);
  if(element.hidden!==hidden)element.hidden=hidden;
}
const canvas = $('room');
const ctx = canvas.getContext('2d');
const painter = createCanvasPainter(ctx);
const drawCharacter=createCharacterPainter(ctx,painter);
const renderEndScreen=createEndScreen(document);
const journalView=createJournalView(document,stamp);
const deathPresentation=createDeathPresentation(document);
const observationBook=createObservationBook({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)},window);
const observationView=createObservationView(document,observationBook);
let frontScreen='title';
let titleArt=null;
let gameSessionStarted=false;
const { drawShelter, drawRoom } = createRoomPainter(ctx,painter,()=>document.createElement('canvas'));
const disabledAfterDeath=['pause','speed','choose','reset','open-details'];
const knownActionIds=new Set([...actionIds,'poisonFeed','disciplineFeed','cape','takeCape','sasumata','takeSasumata','leaveOutside','bringInside']);
// A profile may omit a retired behavior, so resolve slots from its actual state list.
let behaviorIndex;
function supportsSasumata(){
  const original=selected||kind;
  return original==='evil'||original==='normal';
}
const stateDependentActions={
  cape:()=>!capePresent,
  takeCape:()=>capePresent,
  leaveOutside:()=>!outdoor.active,
  bringInside:()=>outdoor.active,
  sasumata:()=>supportsSasumata()&&!sasumataPresent,
  takeSasumata:()=>supportsSasumata()&&sasumataPresent,
  roughToilet:()=>kind==='buna',
  shift:()=>blanketPresent,
  blanket:()=>blanketPresent,
  takePochette:()=>pochettePresent,
  gift:()=>!toyPresent,
  pochette:()=>!pochettePresent,
  restore:()=>!blanketPresent,
  treat:()=>vitals.damage>0,
  ballHit:()=>ballX!==null
};
const ordinaryActionIds=[...knownActionIds].filter(id=>!Object.hasOwn(stateDependentActions,id));
const conditionalActionButtons=Object.keys(stateDependentActions).map(action=>[action==='restore'?'returnBlanket':action,action]);
let renderedDeathState,renderedCommandBlock;
let lastBunaMood;
let lastActivity;
let displayedElapsedSecond=null;

let selected = readSelected(profiles);
const initialSlot=selected||'evil';
let {
  kind,profile,individual,vitals,elapsed,logs,seen,toyPresent,ballX,pochettePresent,capePresent,sasumataPresent,blanketPresent,
  bedOffset,actionCounts,repeatStreak,emotions,despair,toilet,outdoor,itemAttachment,eventMemory,highlights,finalScene
}=readProfileSnapshot(readSave(initialSlot),initialSlot);
let lastResult=readLastResult(profiles);
if(!lastResult&&selected&&vitals.dead){
  lastResult={originalKind:selected,save:readSave(selected)};
  writeLastResult(lastResult);
}
let viewingPreviousResult=false;
const renderBalanceValues=createBalanceValuesView(document,()=>({emotions,despair,toilet}));
let paused = false;
let speed = 1;
let night = readRoomNight();
let t = 0;
let stateTime = 0;
const resumeQuietSeconds=2.5;
let resumeIdle=false;
let current = 0;
let x = 615;
let y = 445;
let attention = 0;
let last = performance.now();
let frameQueued=false;
let speechClock=0;
let outdoorToiletNoticeUntil=0;
let freezePresented=false,shiverUntil=0;
let outdoorToiletTrip=null;
let speechUntil=0;
let speechProtectedUntil=0;
let pendingSpeech=null;
let speechFace=null;
let speechIsRedCry=false;
let speechIsLimbLoss=false;
let lastBunaUtterance='';
let lastReply=null;
let recentUtterances=[];
let saveClock = 0;
let pendingPickup=null;
const sceneUtterances=new Map();
const approachHistory=[];
let approachGreeted=false,approachWalked=false;

function makeStates(){
  const result=createBehaviorStates(kind,profile);
  const start=initialCharacterPosition(characterDimensions(profile.baby,kind,null,profile.spriteScale).width);
  Object.assign(result[0],{tx:start.x,ty:start.y});
  behaviorIndex=Object.fromEntries(result.map(({key},index)=>[key,index]));
  return result;
}
let states=makeStates();
let reliefMemory=createReliefMemory();
let distanceMode='neutral';
let threatObservedInEpisode=false;
let lastIdleObservation=null;
let afterglow=null;
let pendingFutonSleepSpeech=false;
let sleepEpisode=null;
let sleepMotherCalled=false;
let bedCompanion=false;
let poisonSpeechUntil=0;
let reaction=null;
// Bowl contents outlive a refused feeding reaction, like other room props.
let uneatenFood=null;
const reactionLogEntries=new WeakMap();
let pendingLossReport=null;
let toiletTrip=null;
let toiletReminderUntil=0;
let toiletProtestPending=false;
let toiletMeal=null;
let deathAge=0;
// Death is latched immediately; only its visual transition waits for the final impact.
let lethalImpact=null;
let lastLivingPose=null;
const hungerRequestInterval=25;
let nextHungerAt=0;
let nextSongAt=0;
let nextDrinkAt=0;
const scoldedPrideUntil=new Map();
let nextToiletHelpCueAt=0;
let showingBunaToiletDistress=false;
function showResults(){
  viewingPreviousResult=false;
  deathPresentation.hideSpeech();
  $('game-main').inert=true;
  const scene=finalScene||{x,y,night:false,crumbsEaten:false};
  renderEndScreen({
    profile,individual,elapsed,emotions,vitals,actionCounts,highlights,logs,kind,originalKind:selected||kind,
    finalScene:scene,toyPresent,pochettePresent,capePresent,sasumataPresent,blanketPresent,bedOffset,ballX,toiletMarks:toilet.marks
  },stamp);
}
function openPreviousResult(){
  if(!lastResult)return;
  if(hasCurrentIndividual()&&vitals.dead){resumeCurrentGame();return;}
  persist();
  const snapshot=readProfileSnapshot(lastResult.save,lastResult.originalKind);
  const origin=createBehaviorStates(snapshot.kind,snapshot.profile)[0];
  viewingPreviousResult=true;
  setFrontScreen('game');
  $('picker').hidden=true;
  $('game-main').inert=true;
  renderEndScreen({...snapshot,originalKind:lastResult.originalKind,previousResult:true,
    finalScene:snapshot.finalScene||{x:origin.tx,y:origin.ty,night:false,crumbsEaten:false,pose:'collapsed'},
    toiletMarks:snapshot.toilet.marks},stamp);
}
function captureFinalScene(x,y){
  return {...(outdoor.active?{outdoors:true}:{}),x,y,night,crumbsEaten:crumbsEaten(),pose:kind==='buna'&&lastLivingPose==='supine'?'supine':'collapsed'};
}
function crumbsEaten(){
  const crumbKey=kind==='red'?'wash':'crumb';
  return states[current].key===crumbKey&&stateTime>=6;
}
function finishRun(){
  // Lethal state has already been latched by vital-state; never schedule another reaction.
  presentPendingLossReport();
  elapsed=vitals.diedAt;
  observationBook.unlock('death.'+vitals.cause);
  lethalImpact=null;
  reaction=null;
  afterglow=null;
  toiletTrip=null;
  toiletProtestPending=false;
  toiletMeal=null;
  outdoorToiletTrip=null;
  attention=0;
  deathAge=0;
  clearSpeechTiming();
  finalScene??=captureFinalScene(x,y);
  deathPresentation.showDeath(false,kind);
  presentActivity(deathCauseInfo(vitals.cause).log);
  actionUI();
}
function restoreEndedRun(){
  lethalImpact=null;
  deathAge=vitalLimits.deathDisplaySeconds;
  reaction=null;afterglow=null;attention=0;
  deathPresentation.showDeath(true);
  showActivity(deathCauseInfo(vitals.cause).log);
  showResults();
  actionUI();
}
function vitalUI(){
  const {damage,percent:hungerPercent,label,hunger}=subjectVitalLabels(vitals);
  setText('body-damage',damage);
  setText('hunger-status',hunger);
  setText('compact-damage',damage);
  setText('compact-hunger',hungerPercent+(label==='衰弱'?'（衰弱）':''));
  renderBalanceValues();
}
function weakenedByHunger(){
  // Hunger still accumulates in despair, but its weakness behavior takes over only after recovery.
  return !despair.active&&isHungerWeakened(vitals.hunger);
}
function describeReducedActivity(fallback,mood,recordEntry){
  const text=reducedReactionText(reaction?.action,fallback);
  if(recordEntry)presentActivity(text);
  else showActivity(text);
  setText('mood',reaction?text:mood);
}
function describeHungerWeakness(recordEntry=false){
  describeReducedActivity(hungerWeakness.text,'空腹で力が出ない。',recordEntry);
}
function presentHungerWeakness(recordEntry=false){
  describeHungerWeakness(recordEntry);
  speak();
}
function startHungerMoment(){
  if(vitals.dead||weakenedByHunger()||despair.active||paused||reaction||afterglow||t<nextHungerAt)return false;
  const step=hungerMoment(vitals.hunger);
  if(!step)return false;
  afterglow={action:'hunger',steps:[step],index:0,age:0};
  nextHungerAt=t+hungerRequestInterval;
  stateTime=0;
  showAfterglowStep();
  return true;
}
const commandReplyHistory=[];
function chooseReply(items,command=null){
  const voiced=items.map(item=>({...item,text:characterVoice(item.text,kind,item.tone,individual)}));
  const candidates=command?commandReplyCandidates(voiced,{...command,elapsed,repeatStreak,kind,individual,emotions,commandCount:actionCounts[command.action]},commandReplyHistory):voiced;
  const {text,tone,reason}=chooseWeighted(candidates,Math.random,recentUtterances);
  if(command)rememberCommandReply(commandReplyHistory,{text,tone},command.action,elapsed,actionCounts[command.action]);
  const replyTone=tone||'neutral';
  recentUtterances=[...recentUtterances,text].slice(-4);
  lastReply={text,tone:replyTone,reason,face:dialogueFace(replyTone,emotions,'neutral',{kind,text})};
  return lastReply;
}
function careReply(base,action,phase,scene,remembered){
  const canRelieve=!remembered&&reliefMemory.threatened&&reliefMemory.cooldown<=0&&emotions.fear<25&&emotions.hate<35&&emotions.satisfaction>=45;
  const reply=chooseReply(careReplyCandidates({base,action,phase,kind,emotions,baby:profile.baby,individual,canRelieve,remembered,scene}));
  if(reply.tone==='relieved'){
    reliefMemory.threatened=false;
    reliefMemory.cooldown=60;
    reliefMemory.until=t+12;
    recordRunHighlight('relieved');
  }
  return reply;
}
function changeEmotions(action,count,lossScale=1){
  Object.assign(emotions,actionEmotionValues(emotions,action,count,kind,individual,lossScale,profile.baby));
}
function despairReply(action){
  const lines=careIds.includes(action)?despairCareLines(action):despairLines(profile.baby);
  return chooseReply(lines.map(text=>({text,tone:'despair',weight:1})));
}
const despairActivity='伏せたまま、涙目でかすかに笑い、力なく声を漏らしている。';
const despairMood='反発する気力も失い、全てを諦めている。';
function presentDespair(recordEntry=false){
  if(bunaToiletDistressed()){waitForToiletHelp(0,true);return;}
  describeReducedActivity(despairActivity,despairMood,recordEntry);
  speak(despairReply(),4,{tone:'despair'});
}
function isPoisonImmobile(){
  return poisonStage(vitals,elapsed)===3;
}
function advanceDespair(d,followUpAction){
  if(isPoisonImmobile())return;
  if(paused||vitals.dead||isEatingToiletMark())return;
  const event=advanceDespairState(despair,emotions,d,followUpAction);
  updateNannareDancePlan(despair,kind,vitals.missingLimbs);
  if(!event)return;
  if(isFreezing()){
    recordRunHighlight(event==='entered'?'despair':'recovered');
    if(event==='entered')scheduleDespairMeal(toilet,elapsed);
    else toilet.despairMealReadyAt=null;
    return;
  }
  const urgentToilet=bunaToiletUrgent();
  if(!toiletTrip?.rough&&!urgentToilet&&!limbLossSpeechActive())clearSpeechTiming();
  if(event==='entered'){
    lastIdleObservation=null;
    afterglow=null;
    if(!toiletTrip?.rough&&!(urgentToilet&&toiletTrip?.assisted))toiletTrip=null;
    toiletProtestPending=false;
    toiletMeal=null;
    scheduleDespairMeal(toilet,elapsed);
    attention=0;
    stateTime=0;
    recordRunHighlight('despair');
    if(urgentToilet)record('反発する気力を失い、絶望した。');
    else if(toiletTrip?.rough)record(despairActivity);
    else presentDespair(true);
  }else if(event==='recovered'){
    if(!canEatToiletMarkFromHunger(vitals.hunger))toiletMeal=null;
    toilet.despairMealReadyAt=null;
    recordRunHighlight('recovered');
    if(toiletTrip?.rough||urgentToilet)return;
    if(weakenedByHunger()){
      if(!toiletMeal)presentHungerWeakness();
      return;
    }
    const step=despairRecoveryMoment(kind,individual);
    afterglow={action:'recovered',until:t+step.duration,steps:[step],index:0,age:0};
    stateTime=0;
    attention=0;
    distanceMode=currentDistanceBehavior().mode;
    showAfterglowStep();
  }
}
function startToiletMeal(){
  const ready=despair.active?isDespairMealReady(toilet,elapsed):canEatToiletMarkFromHunger(vitals.hunger);
  if(!ready||limbLossSpeechActive())return false;
  const mark=outdoor.active?outdoor.marks[0]:nearestToiletMark(toilet,x,y);
  if(!mark)return false;
  toiletMeal=outdoor.active
    ? {outdoorMark:mark,target:{x,y},eatUntil:null}
    : {spot:mark.spot,slot:mark.slot,target:loweredHeadPosition(mark.point,profile.baby,kind,profile.spriteScale),eatUntil:null};
  stateTime=0;
  showActivity(outdoor.active?'屋外で伏せたまま、ヤンパァへ口を寄せている。':'伏せたまま、ヤンパァの方へゆっくり体を寄せている。');
  return true;
}
function advanceToiletMeal(seconds){
  if(!toiletMeal)return startToiletMeal();
  const {target,eatUntil}=toiletMeal;
  if(eatUntil!==null){
    if(speechClock+1e-9<eatUntil)return true;
    const mark=toiletMeal;
    toiletMeal=null;
    if(!(mark.outdoorMark?finishOutdoorToiletMeal(outdoor,mark.outdoorMark):finishToiletMeal(toilet,mark)))return false;
    if(despair.active){
      scheduleDespairMeal(toilet,elapsed);
      recordRunHighlight('despairMeal');
    }
    observationBook.unlock(despair.active?'waste.despairMeal':'waste.hungerMeal');
    if(applyToiletMeal(vitals,elapsed))finishRun();
    else{
      presentActivity((outdoor.active?'屋外で':'')+'ヤンパァを食べ終え、空腹が和らいだが、身体ダメージを受けた。');
      if(outdoor.active)persist();
    }
    return true;
  }
  const frame=approachToiletMeal(target,x,y,seconds);
  ({x,y}=frame);
  if(frame.arrived){
    clearSpeechTiming();
    showActivity(outdoor.active?'屋外でヤンパァを食べている。':despair.active?'表情を変えずに、ヤンパァを食べている。':'ヤンパァを食べている。');
    const buna=kind==='buna';
    speak(buna?'ブニャ……ブニャ……':'クサウマ……クサウマ……',toiletMealTiming.chew,{
      tone:despair.active?'despair':'hunger',faceOverride:'despair',literal:buna,eatingToiletMark:true
    });
    toiletMeal.eatUntil=speechUntil;
  }
  return true;
}
function advanceReducedActivity(seconds,weakened){
  if(advanceToiletMeal(seconds))return;
  if(weakened)attention=Math.max(0,attention-seconds);
  stateTime+=seconds;
  const interval=weakened?hungerWeakness.interval:8;
  if(stateTime>=interval){
    stateTime=0;
    if(weakened)presentHungerWeakness();
    else presentDespair();
  }
}
function advanceItemMemory(d){
  if(paused)return;
  if(toyPresent&&!outdoor.active)itemAttachment.kumacha=Math.min(86400,itemAttachment.kumacha+d);
  if(sasumataPresent&&!outdoor.active)itemAttachment.sasumata=Math.min(86400,itemAttachment.sasumata+d);
  if(capePresent)itemAttachment.cape=Math.min(86400,itemAttachment.cape+d);
  if(pochettePresent&&(!outdoor.active||pochetteIsWorn(kind,profile.baby)))itemAttachment.pochette=Math.min(86400,itemAttachment.pochette+d);
  reliefMemory.cooldown=Math.max(0,reliefMemory.cooldown-d);
  if(reliefMemory.threatened&&emotions.fear<25){
    reliefMemory.calmTime+=d;
    if(reliefMemory.calmTime>30)reliefMemory.threatened=false;
  }
}
function attachmentReplies(action){
  return attachmentReplyCandidates(action,reaction,profile.baby);
}
function startItemMoment(){
  if(night||!(toyPresent||pochettePresent||capePresent||sasumataPresent))return false;
  const stage=poisonStage(vitals,elapsed);
  if(stage>=2)return false;
  if(vitals.dead||weakenedByHunger()||reaction||afterglow||paused||despair.active||emotions.fear>=35||emotions.hate>=45)return false;
  const plan=idleItemPlan({kind,baby:profile.baby,toyPresent,pochettePresent,capePresent,sasumataPresent,missingLimbs:vitals.missingLimbs,night,individual,itemAttachment,emotions,poisoned:stage>0});
  const candidates=plan.candidates.filter(({step})=>t>=(scoldedPrideUntil.get(step.type)??0));
  if(!candidates.length||Math.random()>plan.probability)return false;
  const choice=chooseWeighted(candidates).step;
  const hero=choice.type==='heroPlayPrepare',babyHero=choice.type==='babyHeroPrepare';
  let steps=[choice];
  if(choice.type==='toyTalkPrepare')steps=toyTalkSteps(choice,kind,individual);
  else if(babyHero)steps=babyHeroSteps(choice,kind,individual);
  else if(hero)steps=heroPlaySteps(choice);
  else if(choice.type==='sasumataPlayPrepare')steps=sasumataPlaySteps(choice);
  afterglow={action:'idleItem',steps,index:0,age:0};
  if(hero||babyHero){
    const context=characterMotionContext();
    const displacement=createCommandDisplacement({...context,width:context.width*(babyHero?1.2:1.8)},babyHero?48:72);
    afterglow.heroRoute={x,y,dx:displacement.x,needsSasumata:hero};
  }
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startNannareDance(){
  if(vitals.dead||paused||reaction||afterglow||despair.active||weakenedByHunger()
    ||isPoisonImmobile()||toiletTrip||toiletMeal||toiletProtestPending||attention>0
    ||states[current].key==='sleep')return false;
  if(speechClock<speechProtectedUntil||limbLossSpeechActive())return false;
  const step=nannareDanceStep(kind,despair,vitals.missingLimbs);
  if(!step)return false;
  despair.nannare.done=true;
  afterglow={action:'nannare',steps:[step],index:0,age:0};
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startIdleMoment(stateFinished){
  if(!stateFinished)return startNannareDance();
  // Roll for water once, before a hunger plea can claim the turn.
  if(vitals.hunger>=hungerRequestThreshold){
    return startWaterMoment()||startHungerMoment()||startNannareDance()||startItemMoment();
  }
  return startNannareDance()||startSatisfiedSong()||startWaterMoment()||startItemMoment();
}
function startWaterMoment(afterMeal=false){
  if(night||outdoor.active||paused||reaction||afterglow||toiletTrip||toiletMeal||t<nextDrinkAt||attention>0||vitals.dead||despair.active||weakenedByHunger()
    ||toilet.urge>=toiletUrgeLimit||poisonStage(vitals,elapsed)>0||emotions.fear>=35||emotions.hate>=45
    ||speechClock<speechProtectedUntil||limbLossSpeechActive())return false;
  if(!afterMeal&&states[current].key==='sleep')return false;
  const hungry=vitals.hunger>=hungerRequestThreshold;
  const probability=afterMeal ? .6 : hungry ? .25 : .12;
  if(Math.random()>=probability)return false;
  const target=drinkingPosition(waterDish,profile.baby,kind,profile.spriteScale);
  const travel=Math.max(.6,Math.hypot(target.x-x,target.y-y)/(kind==='buna'?115:175));
  const steps=drinkingSteps(kind,profile.baby,temperamentKeyFor(kind,individual)==='brazen',travel,hungry);
  // Leave time for the scheduled cleanup reminder, including any request after a drink.
  if(toilet.reminderAt!==null&&elapsed+steps.reduce((sum,step)=>sum+step.duration,0)>=toilet.reminderAt)return false;
  afterglow={action:'water',steps,index:0,age:0,waterRoute:{x,y,target:{...target,mode:'neutral'}}};
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startSatisfiedSong(){
  if(t<nextSongAt||vitals.hunger>=hungerRequestThreshold||attention>0||states[current].key==='sleep')return false;
  if(speechClock<speechProtectedUntil||limbLossSpeechActive())return false;
  const step=satisfiedSongStep(kind,emotions);
  if(!step)return false;
  if(profile.baby&&Math.random()<.5)return false;
  afterglow={action:'sing',realTime:true,steps:[step],index:0,age:0};
  nextSongAt=t+40;
  stateTime=0;
  showAfterglowStep();
  return true;
}
function settleEmotions(d){
  if(!reaction&&!toiletTrip?.rough)settledEmotionValues(emotions,d,blanketPresent,toiletDirtEffect(toilet),emotions);
}
function nextEmotionalState(previous=current){
  return chooseWeighted(idleStateCandidates(states,{kind,emotions,individual,current:previous,blanketPresent,distanceMode:currentDistanceBehavior().mode,night})).index;
}
// A remembered hand takes priority only for the initial reaction.
function usesToiletPraise(r,phase){
  return !!r?.toiletPraise&&(phase!==0||!r.memory);
}
function actionReply(action,phase){
  if((action==='sasumata'||action==='takeSasumata')&&!despair.active){
    const lines=sasumataReply(action,vitals.missingLimbs,temperamentKeyFor(kind,individual)==='modest');
    return chooseReply(lines.map(text=>({text,tone:action==='sasumata'?(sasumataHand(vitals.missingLimbs)?'happy':'sad'):'sad',weight:1})),{action,phase});
  }
  if(despair.active)return despairReply(reaction?.foodType==='disciplineFeed'?'disciplineFeed':action);
  if(action==='cape'||action==='takeCape'){
    const tone=action==='cape'?'happy':temperamentKeyFor(kind,individual)==='brazen'?'angry':'sad';
    return chooseReply(capeReply(action,kind,individual).map(text=>({text,tone,weight:1})),{action,phase});
  }
  const active=reaction?.action===action?reaction:null;
  if(usesToiletPraise(active,phase)){
    const lines=phase===0?active.toiletPraise.first:active.toiletPraise.later;
    return chooseReply(lines.map(text=>({text,tone:'happy',weight:1})));
  }
  if(action==='ballPlay'){
    const outcome=active?.ballPlay||ballPlayOutcome(emotions.fear,false);
    const remembered=active?.memory;
    const lines=remembered?(phase===0?remembered.lines:remembered.later):ballPlayReplyLines(outcome,phase,kind,individual);
    return chooseReply(lines.map(text=>({text,tone:outcome.tone,weight:1,reason:remembered?'memory':undefined})));
  }
  const scene=itemSceneDialogue(active?.itemScene,kind,individual);
  const voice=dialogueKind(kind,phase===2&&!scene?null:individual);
  const base=commandReplyLines(action,phase,voice,scene,attachmentReplies(action),active?.count);
  if(careIds.includes(action))return careReply(base,action,phase,scene,active?.memory);
  return chooseReply(adverseReplyCandidates({base,action,phase,kind,emotions,individual,scene,repeatCount:repeatStreak.action===action?repeatStreak.count:1}),{action,phase});
}
function idleReply(state,wokeUp=false,arriving=false){
  return chooseReply(idleReplyCandidates(state,kind,profile.baby,individual,wokeUp,arriving));
}
function simulationPaused(){
  return paused || !$('details-scrim').hidden;
}
function simulationBlocked(){
  return frontScreen!=='game'||simulationPaused()||!$('picker').hidden||!$('reset-dialog').hidden;
}
function commandsBlocked({allowCareReaction=false,allowOutdoor=false}={}){
  const reactionBlocks=reaction&&!reactionInputReady(reaction)&&!(allowCareReaction&&careIds.includes(reaction.action));
  return outdoor.active&&!allowOutdoor||vitals.dead||Boolean(reactionBlocks)||Boolean(toiletTrip)||toiletProtestPending||isFutonWaking()||isEatingToiletMark()&&!outdoor.active||simulationBlocked();
}
function isFutonWaking(){return afterglow?.step.type==='futonWake';}
function isEatingToiletMark(){return toiletMeal?.eatUntil!=null;}
function incrementActionCount(action){
  const count=(Number(actionCounts[action])||0)+1;
  actionCounts[action]=count;
  return count;
}
function canPerformAction(action) {
  return !commandsBlocked({allowOutdoor:action==='bringInside'})&&actionAvailable(action);
}
function contextualScoldAvailable(weakened=weakenedByHunger(),poisonImmobile=isPoisonImmobile()){
  return !vitals.dead&&!poisonImmobile&&!despair.active&&!weakened;
}
function commandScoldFace(action){
  if(action==='scold'&&contextualScoldAvailable())return scoldFace(temperamentKeyFor(kind,individual));
}
function actionAvailable(action){
  if(outdoor.active&&action!=='bringInside')return false;
  return Object.hasOwn(stateDependentActions,action)?stateDependentActions[action]():knownActionIds.has(action);
}
function renderCommandAvailability(blocked){
  if(vitals.dead!==renderedDeathState){
    for(const id of disabledAfterDeath)setDisabled(id,vitals.dead);
    renderedDeathState=vitals.dead;
  }
  setDisabled('light',vitals.dead||isEatingToiletMark());
  const ordinaryBlocked=blocked||outdoor.active;
  if(ordinaryBlocked!==renderedCommandBlock){
    for(const id of ordinaryActionIds)setDisabled(id,ordinaryBlocked);
    renderedCommandBlock=ordinaryBlocked;
  }
  for(const [id,action] of conditionalActionButtons)setDisabled(id,blocked||outdoor.active&&action!=='bringInside'||!stateDependentActions[action]());
}
function commandStatus(){
  if(lethalImpact||(vitals.dead&&toiletTrip?.rough))return '衝撃を受けています';
  if(vitals.dead)return '終了 · リザルトを表示します';
  if(paused)return '一時停止中';
  if(outdoor.active)return '屋外に放置中 · 部屋に入れられます';
  if(isFutonWaking())return '寝起き中';
  if(toiletTrip?.rough)return 'ポンヨチ(虐)中';
  if(reaction)return reactionInputReady(reaction)?'反応中 · 続けて操作できます':'反応中 · '+reaction.count+'回目';
  if(isEatingToiletMark())return 'ヤンパァを食べている';
  if(despair.active)return '絶望状態 · 操作できます';
  if(toiletProtestPending)return '反応中';
  if(toiletTrip)return 'トイレ中';
  if(afterglow)return '余韻中 · 続けて操作できます';
  return blanketPresent?'操作を選んでください':'布団を取り上げた状態';
}
function actionUI() {
  if(kind==='buna'){
    const source=$('mood').textContent||'';
    if(source!==lastBunaMood?.translated){
      if(source!==lastBunaMood?.source)lastBunaMood={source,translated:bunaNarration(source)};
      setText('mood',lastBunaMood.translated);
    }
  }
  vitalUI();
  const blocked=commandsBlocked({allowOutdoor:true});
  renderCommandAvailability(blocked);
  const hideAssist=kind!=='buna';
  setHidden('assistToilet',hideAssist);
  setHidden('roughToilet',hideAssist);
  const hints=commandHintContext(blocked);
  setDisabled('assistToilet',!hints.canAssist);
  setDisabled('cleanToilet',blocked||outdoor.active||!hasToiletMarks(toilet));
  setText('cape',capePresent?'マントを装着しています':'マントを渡す');
  const hideSasumata=!supportsSasumata();
  setHidden('sasumata',hideSasumata);
  setHidden('takeSasumata',hideSasumata);
  setText('sasumata',sasumataPresent?'さすまた所持中':'さすまたを渡す');
  setText('gift',toyPresent?'ぬいぐるみ所持中':hints.returnToy?'ぬいぐるみを返す':'ぬいぐるみを渡す');
  setText('toy',actionTitle('toy',toyPresent?'toyTaken':'toyShown'));
  setText('pochette',pochettePresent?(profile.baby||kind==='buna'?'ポシェットで遊んでいます':'ポシェットを装着しています'):
    hints.returnPochette?'ポシェットを返す':'ポシェットを渡す');
  renderCommandHints(hints);
  setText('interact-status',commandStatus());
}
function needsToiletHelp(){
  return kind==='buna'&&toilet.urge>=toiletUrgeLimit;
}
function canCountBunaToiletWait(weakened){
  return needsToiletHelp()&&!toiletTrip&&!(weakened??weakenedByHunger());
}
function toiletHelpAvailable(weakened){
  return canCountBunaToiletWait(weakened)&&!isPoisonImmobile()&&!limbLossSpeechActive()
    &&(!despair.active||bunaToiletUrgent());
}
function bunaToiletUrgent(){
  return needsToiletHelp()&&toilet.bunaWait+1e-9>=bunaToiletTiming.warning;
}
function canAssistToilet(helpAvailable=toiletHelpAvailable()){
  return helpAvailable&&!commandsBlocked({allowCareReaction:bunaToiletUrgent()});
}
function commandHintContext(blocked=commandsBlocked()){
  const {dead,damage}=vitals;
  const weakened=weakenedByHunger();
  const step=afterglow?.step.type;
  const poisonImmobile=isPoisonImmobile();
  const assistNeeded=!dead&&toiletHelpAvailable(weakened);
  const assistRequested=assistNeeded&&(nextToiletHelpCueAt>0||showingBunaToiletDistress);
  const scoldScene=!reaction&&!toiletTrip&&!toiletProtestPending&&contextualScoldAvailable(weakened,poisonImmobile)
    ?scoldSceneType(step,distanceMode):null;
  return {
    dead,damage,weakened,step,assistRequested,scoldScene,blocked,toilet,despair,toiletMeal,emotions,distanceMode,night,blanketPresent,
    poisonImmobile,
    assistUrgent:showingBunaToiletDistress,
    canAssist:canAssistToilet(assistNeeded),
    returnToy:!toyPresent&&itemSceneFor('gift',actionCounts,toyPresent)==='giftReturn',
    returnPochette:!pochettePresent&&itemSceneFor('pochette',actionCounts,toyPresent)==='pochetteReturn',
    reminderActive:speechClock<toiletReminderUntil
  };
}
let visibleRecommendations=[];
function renderCommandHints(hints){
  const recommended=outdoor.active?(vitals.dead||hints.blocked?[]:['bringInside']):recommendCommands(hints);
  if(recommended.length){
    if(recommended.includes('scold'))recommended.push('tab-harm');
    if(recommended.some(id=>id!=='scold'&&id!=='tab-harm'))recommended.push('tab-care');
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
function bunaToiletDistressed(weakened){
  return !vitals.dead&&!reaction&&bunaToiletUrgent()&&toiletHelpAvailable(weakened);
}
function waitForToiletHelp(seconds,distressed=false){
  attention=Math.max(0,attention-seconds);
  if(distressed){
    afterglow=null;
    distanceMode='neutral';
    showActivity('仰向けのまま体をよじり、ポンヨチを求めている。');
    setText('mood','ヤンパァが出せず、苦しんでいる。');
    if(!showingBunaToiletDistress){
      showingBunaToiletDistress=true;
      clearSpeechTiming();
      speak('ブ……ブニャァ……！',3,{faceOverride:'hurt',literal:true});
    }
    return;
  }
  showActivity('そわそわしながら、こちらを見てポンヨチを待っている。');
  setText('mood','ヤンパァが出そうだ。');
  if(t>=nextToiletHelpCueAt){
    nextToiletHelpCueAt=t+8;
    const face=temperamentKeyFor(kind,individual)==='brazen'?'smug':'plead';
    speak('ブゥ……',3,{faceOverride:face,literal:true});
  }
}
function assistToilet(){
  if(!canAssistToilet())return;
  reaction=null;
  afterglow=null;
  nextToiletHelpCueAt=0;
  startToiletTrip({assisted:true});
  actionUI();
}
function startToiletTrip({assisted=false,protest=false,rough=false}={}){
  if(kind==='buna'&&!assisted)return;
  resumeIdle=false;
  lastIdleObservation=null;
  toiletTrip=createToiletTrip(toilet,kind,individual,x,y,emotions.hate,{protest,rough});
  if(toiletTrip.assisted&&toiletTrip.spot)toiletTrip.target=bunaToiletPosition(toiletTrip.target,profile.baby,profile.spriteScale);
  distanceMode='neutral';
  attention=0;
  stateTime=0;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  const action=rough?'ブナを抱き上げ、仰向けにしようとしている。':
    protest?'こちらを見ながら、わざとペットシートを避けている。':
    toiletTrip.assisted?'ポンヨチのためにブナを抱き上げた。ペットシートへ移している。':'そわそわしながら、ペットシートの方へ向かっている。';
  if(assisted&&!rough)presentCommandActivity('assistToilet',undefined,action);
  else if(rough&&isPoisonImmobile())presentActivity(action);
  else showActivity(action);
}
function advanceRoughToilet(trip,frame){
  const terminal=isPoisonImmobile();
  if(frame.arrived&&!frame.pressed){
    const text='仰向けのブナのお腹の上で、拳を構えた。';
    if(terminal)presentActivity(text);
    else showActivity(text);
  }
  if(frame.pressed){
    const action='roughToilet';
    const count=incrementActionCount(action);
    const alreadySevere=isSevereDespair(emotions);
    changeEmotions(action,1);
    if(frame.deposited){depositToiletMark(toilet,trip,elapsed);observationBook.unlock('waste.rough');}
    const text='お腹を拳で叩かれ、痛がって鳴いた。'+(frame.deposited?'同時に、ペットシートにヤンパァが出た。':'');
    clearSpeechTiming();
    speak('ブニャァッ！',roughToiletTiming.end-roughToiletTiming.contact,{tone:'pain',faceOverride:'hurt',literal:true,impact:true});
    if(applyVitalAction(vitals,action,{baby:profile.baby,kind,elapsed})){
      observationBook.unlock('death.'+vitals.cause);
      finalScene=captureFinalScene(x,y);
    }
    if(!vitals.dead&&alreadySevere)advanceDespair(0,action);
    presentCommandActivity(action,count,text);
  }
  if(!frame.finished)return;
  if(vitals.dead){finishRun();return;}
  toiletTrip=null;
  if(terminal){presentActivity(poisonSymptoms[3].text);setText('mood',poisonSymptoms[3].text);}
  else enter(nextEmotionalState());
}
function advanceToiletTrip(seconds){
  const trip=toiletTrip;
  const frame=advanceToiletTripMotion(trip,seconds);
  ({x,y}=frame);
  if(trip.rough){advanceRoughToilet(trip,frame);return;}
  if(frame.arrived&&trip.assisted&&!frame.deposited){
    showActivity('仰向けのブナのお腹を、手のひらでそっと押している。');
    setText('mood','ポンヨチをしてもらっている。');
  }
  if(frame.deposited){
    depositToiletMark(toilet,trip,elapsed);
    const highlight=trip.protest?'toiletProtest':trip.assisted?'assistedToilet':trip.spot==='sheet'?'toiletSuccess':'toiletMiss';
    recordRunHighlight(highlight);
    const text=trip.protest?'抗議するように、わざと床にヤンパァをした。':
      trip.assisted?'ポンヨチをしてもらい、ペットシートにヤンパァをした。':
      trip.spot==='sheet'?'ペットシートにヤンパァをした。':'ペットシートを外し、床にヤンパァをした。';
    if(trip.brazen&&!despair.active)speak(trip.assisted?'ブニャッ！':'ヤンパァ！',2.5,{face:'smug',literal:true});
    if(trip.assisted)presentCommandActivity('assistToilet',incrementActionCount('assistToilet'),text);
    else presentActivity(text);
  }
  if(frame.finished){
    toiletTrip=null;
    if(trip.spot==='floor')presentToiletAfterglow(trip.protest?'toiletProtest':'toiletMiss',trip.brazen);
    else if(!trip.assisted&&poisonStage(vitals,elapsed)===0)presentToiletAfterglow('toiletSuccess',trip.brazen);
    else enter(nextEmotionalState());
  }
}
function presentToiletAfterglow(action,brazen){
  const buna=kind==='buna';
  const step=toiletAfterglowStep(action,brazen,profile.baby,buna);
  afterglow={action,realTime:true,steps:[step],index:0,age:0};
  if(action==='dirtySheet'){
    clearSpeechTiming();
    afterglow.onComplete=buna?()=>waitForToiletHelp(0):startToiletTrip;
  }
  showAfterglowStep();
}
function presentToiletReminder(){
  stateTime=0;
  toiletReminderUntil=speechClock+6;
  const buna=kind==='buna';
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const text=brazen?'トイレの汚れを見て、こちらに掃除を要求している。':'トイレの汚れを見て、そっと離れた。';
  setText('mood',brazen?'掃除を要求している。':'汚れを気にしている。');
  const presentation={tone:brazen?'angry':'plead',literal:buna};
  if(buna)speak(brazen?'ブニャッ！ ブニャッ！':'ブ……ブニャ……？',3,presentation);
  else speakSceneLines(toiletSceneLines('reminder',brazen),'toilet:reminder',3,presentation);
  presentActivity(text);
}
function cleanToilet(){
  if(commandsBlocked()||!hasToiletMarks(toilet))return;
  const {action,text:cleanupText}=toiletCleanupFor(toilet);
  const count=incrementActionCount(action);
  let text=cleanupText;
  clearToiletMarks(toilet);
  toiletReminderUntil=0;
  toiletMeal=null;
  if(isToiletScoldContext(afterglow?.action)||afterglow?.step.praise)afterglow=null;
  if(!isPoisonImmobile()&&!despair.active&&!weakenedByHunger()&&!limbLossSpeechActive()){
    if(afterglow?.action==='dirtySheet')afterglow.age=0;
    clearSpeechTiming();
    const buna=kind==='buna';
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    stateTime=0;
    text+=brazen?'きれいになったのを見て、得意そうな顔をした。':'きれいになったのを見て、ほっとしたようだ。';
    setText('mood',brazen?'きれいで当然だと思っているようだ。':'きれいになって安心したようだ。');
    const presentation={face:brazen?'smug':'smile',literal:buna};
    if(buna)speak(brazen?'ブニャーッ！':'ブニャ♪',3,presentation);
    else speakSceneLines(toiletSceneLines('cleanup',brazen),'toilet:cleanup',3,presentation);
  }
  recordRunHighlight('toiletCleanup');
  presentCommandActivity(action,count,text);
  actionUI();
}
const commandLogNotes={
  timidity:'撫でてもらうと分かっても、手が近づくと身構えてしまう。',
  appetite:'まだ食べ足りず、おかわりが欲しくなった。',
  recovery:'さっきまで怖かったが、今は大丈夫そうだと感じて、ほっとした。'
};
function speakCommandReply(seconds){
  if(limbLossSpeechActive())return;
  const {action,phase,lossScale}=reaction;
  const weak=weakenedByHunger()&&action!=='sasumata'&&action!=='takeSasumata';
  if(reaction.foodType==='disciplineFeed'&&!weak&&!despair.active){
    if(phase===0)speak('……？',seconds,{faceOverride:'surprise',interruptible:true});
    else speakSceneLines(disciplineFoodLines(kind,temperamentKeyFor(kind,individual)),'disciplineFeed',seconds,
      {tone:'sad',faceOverride:Math.random()<.5?'cry':'worried',prevoiced:true,literal:kind!=='buna'});
    return;
  }
  speak(weak?undefined:actionReply(action,phase),seconds,{
    faceOverride:commandScoldFace(action),
    // A longer baby pronunciation must not block the praise follow-up at double speed.
    interruptible:!weak&&!despair.active&&phase===0&&usesToiletPraise(reaction,phase)
  });
  const entry=reactionLogEntries.get(reaction);
  const note=lossScale>1?'大事にしていたものがなくなり、こたえた。':commandLogNotes[lastReply?.reason];
  // The active reaction owns this entry; the full timeline no longer evicts it.
  if(note&&entry&&!entry.note){
    entry.note=note;
    journalView.renderLogText(entry);
    if(lossScale>1&&!despair.active&&!weakenedByHunger()&&!isPoisonImmobile())observationBook.unlock('reaction.attachmentLoss');
  }
}
function applyProfileFormChange({deferReport=false}={}){
  if(!selected||kind===profileFormKind(selected,vitals))return;
  ({kind,profile,individual}=resolveProfileForm(selected,vitals,individual));
  observationBook.observeIndividual(kind,selected);
  const previousNames=new Map(states.map(state=>[state.key,state.observationName]));
  const currentKey=states[current].key;
  states=makeStates();
  current=behaviorIndex[currentKey]??0;
  for(const state of states){
    if(state.observationName!==previousNames.get(state.key))seen.delete(state.key);
  }
  lastIdleObservation=null;
  // The current command still uses its opening reply to describe the reaction.
  recentUtterances=[];
  sceneUtterances.clear();
  approachHistory.length=0;
  approachGreeted=approachWalked=false;
  commandReplyHistory.length=0;
  updateProfile();
  recordRunHighlight('becameBuna');
  const text=profile.originalName+'が手足、耳、尻尾をすべて失い、ブナになった。';
  if(!deferReport)presentActivity(text);
  return text;
}

function currentCharacterDimensions(pose=null){
  return characterDimensions(profile.baby,kind,pose,profile.spriteScale);
}
function characterMotionContext(pose=null){
  return {x,y,kind,pose,...currentCharacterDimensions(pose),view:sceneViewport(canvas.width,canvas.height),canvasWidth:canvas.width};
}
function applyCommandItems(action){
  if(action==='cape')capePresent=true;
  if(action==='takeCape')capePresent=false;
  if(action==='sasumata')sasumataPresent=true;
  if(action==='takeSasumata')sasumataPresent=false;
  if(action==='pochette'){
    pochettePresent=true;
    if(!actionCounts.pochette)recordRunHighlight('pochetteGift');
  }
  if(action==='takePochette')pochettePresent=false;
  if(action==='restore')blanketPresent=true;
  if(action==='gift'){
    toyPresent=true;
    if(!actionCounts.gift)recordRunHighlight('bearGift');
  }
  if(action==='toy'){toyPresent=false;bedCompanion=false;}
  if(action==='blanket')blanketPresent=false;
}
function reactWhilePoisoned(command,action,itemScene){
  const {text,lines}=immobileCommandResponses[action];
  applyCommandItems(action);
  if(action==='shift')bedOffset=bedOffset>0?-65:65;
  if(action==='treat')applyVitalAction(vitals,action,{baby:profile.baby,kind});
  const ballMotion=action==='ballPlay'?createBallMotion({...characterMotionContext(),action,ballX}):null;
  if(ballMotion)ballX=ballMotion.end;
  const count=incrementActionCount(command);
  reaction={action,age:0,phase:0,count,poisonImmobile:true,ballMotion,face:'hurt',...(itemScene?{itemScene}:{})};
  if(action==='feed'){
    if(command!==action)reaction.foodType=command;
    uneatenFood=feedingFrame(reaction);
  }
  attention=0;
  afterglow=null;
  clearSpeechTiming();
  speakFinalPoison(3,lines);
  presentCommandActivity(command,count,text,itemScene);
  persist();
  actionUI();
}
function interfere(command){
  if(!canPerformAction(command))return;
  resumeIdle=false;
  if(command==='leaveOutside'||command==='bringInside'){changeOutdoorLocation(command);return;}
  rememberScoldedPride(reaction);
  const terminal=isPoisonImmobile();
  // All bowls share the feeding motion. Keep the actual command for effects and rendering.
  const disciplineFeed=command==='disciplineFeed';
  const action=command==='poisonFeed'||disciplineFeed?'feed':command;
  const itemScene=itemSceneFor(action,actionCounts,toyPresent);
  nextToiletHelpCueAt=0;
  pendingFutonSleepSpeech=false;
  lastIdleObservation=null;
  toiletMeal=null;
  if(terminal&&immobileCommandResponses[action]){
    reactWhilePoisoned(command,action,itemScene);
    return;
  }
  if(action==='feed')uneatenFood=null;
  if(action==='roughToilet'){
    afterglow=null;
    startToiletTrip({assisted:true,rough:true});
    actionUI();
    return;
  }
  const toiletPraise=action==='pet'?afterglow?.step.praise:null;
  const scoldResponse=action==='scold'&&contextualScoldAvailable()
    ?scoldReactionFor(afterglow?.step.type,distanceMode,kind,individual):null;
  if(scoldResponse&&learnToiletFromScold(toilet,kind,individual,afterglow?.step.type)){
    scoldResponse.text+=' 叱られ、次はシートでするよう覚えた。';
  }
  const hitAt=attackTiming[action]?.contact;
  if(hitAt!==undefined)persist();
  clearSpeechTiming();
  afterglow=null;
  const remembered=despair.active||action==='ballPlay'&&emotions.fear>=60?null:
    recallEvent(eventMemory,action,kind,profile.baby,individual,itemScene);
  const feeding=action==='feed'?createFeedingApproach({fear:emotions.fear,remembered:Boolean(remembered),low:despair.active||weakenedByHunger()||poisonStage(vitals,elapsed)>=2,individual}):null;
  const ballPlay=action==='ballPlay'?ballPlayOutcome(despair.active||weakenedByHunger()?100:emotions.fear,Boolean(remembered)):null;
  const ballMotion=action==='ballPlay'||action==='ballHit'?createBallMotion({
    ...characterMotionContext(),action,ballX,low:kind==='buna'||despair.active||weakenedByHunger()
  }):null;
  if(ballMotion)ballX=ballMotion.end;
  rememberEvent(eventMemory,action,individual);
  const lossScale=lossAttachmentScale(action,itemAttachment,toyPresent,pochettePresent,individual,sasumataPresent,capePresent);
  applyCommandItems(action);
  const count=incrementActionCount(command);
  const bracesForClap=action==='clap'&&repeatStreak.action==='clap'
    &&elapsed-repeatStreak.lastAt<=clapTiming.recognitionWindow
    &&!despair.active&&!weakenedByHunger();
  repeatStreak=nextRepeatStreak(repeatStreak,disciplineFeed?command:action,elapsed);
  const alreadySevere=isSevereDespair(emotions);
  if(ballPlay){
    emotions.satisfaction=Math.min(100,emotions.satisfaction+ballPlay.satisfaction);
    emotions.hate=Math.max(0,emotions.hate-ballPlay.hateRelief);
    emotions.fear=Math.max(0,emotions.fear-ballPlay.fearRelief);
  }else if(!disciplineFeed)changeEmotions(action,repeatStreak.count,lossScale);
  const hitContext={baby:profile.baby,despairActive:despair.active,kind};
  if(hitAt===undefined&&action!=='feed'){
    const oldDamage=vitals.damage;
    applyVitalAction(vitals,action,hitContext);
    toilet.urge=addToiletUrge(toilet.urge,action);
    if(action==='treat'&&oldDamage>vitals.damage)emotions.hate=hateAfterTreatment(emotions.hate,oldDamage-vitals.damage);
  }
  const kickPose=despair.active||weakenedByHunger()?'collapsed':kind==='buna'?'rise':'open';
  const kickFlight=action==='kick'?createKickFlight(characterMotionContext(kickPose)):null;
  const pushed=attackTiming[action]?.distance??(action==='shoo'?-42:null);
  const displacement=pushed!==null?createCommandDisplacement(characterMotionContext(),pushed):
    remembered?.key==='hand'?createCommandDisplacement(characterMotionContext(),-14,-8):
    action==='ignore'?createCommandDisplacement(characterMotionContext(),0,20):null;
  if(!careIds.includes(action)&&emotions.fear>=35){reliefMemory.threatened=true;reliefMemory.calmTime=0;}
  reaction={
    ...(feeding?{feeding}:{}),
    ...(command!==action?{foodType:command}:{}),
    ...(kickFlight?{kickFlight}:{}),
    ...(displacement?{displacement}:{}),
    ...(hitAt===undefined?{}:{
      pendingHit:{...hitContext,at:hitAt,alreadySevere},
      realTime:vitals.damage+physicalActionDamage(action,hitContext)>=vitalLimits.damage
    }),
    ...(ballMotion?{ballMotion,ballPlay}:{}),
    ...(remembered?{memory:remembered}:{}),
    ...(itemScene?{itemScene}:{}),
    ...(scoldResponse?{scoldResponse}:{}),
    ...(toiletPraise?{toiletPraise}:{}),
    ...(bracesForClap?{bracesForClap}:{}),
    ...(despair.active?{startedInDespair:true}:{}),
    action,
    age:0,
    phase:0,
    count,
    lossScale,
    face:action==='sasumata'&&!sasumataHand(vitals.missingLimbs)?'cry':extraActions[action]?.startFace||(action==='tease'||action==='restore'?'smile':'surprise'),
    originX:x,
    originY:y,
    bedFrom:bedOffset,
    bedTo:bedOffset>0?-65:65
  };
  attention=0;
  const openingText=ballPlay?(remembered?.first||ballPlay.first):
    (scoldResponse?.text??remembered?.first??toiletPraise?.opening??itemSceneDialogue(itemScene)?.openingText??reactionOpeningText(action));
  const actionText=(action==='sasumata'||action==='takeSasumata')&&!despair.active&&!weakenedByHunger()?sasumataActionText(action,vitals.missingLimbs):feeding?feedingApproachText(reaction):
    bracesForClap?'近づく両手に気づき、音がする前に身を縮めた。':
    commandWindupText[action]??(weakenedByHunger()||despair.active
      ?reducedReactionText(action,weakenedByHunger()?hungerWeakness.text:'伏せたまま、力なく反応している。')
      :openingText);
  reactionLogEntries.set(reaction,presentCommandActivity(command,count,actionText,itemScene));
  if(!terminal&&!despair.active&&!weakenedByHunger()){
    if(action==='ballPlay'&&remembered?.key==='ball')observationBook.unlock('reaction.ballMemory');
    if(action==='pet'&&remembered?.key==='hand')observationBook.unlock('reaction.handMemory');
    if(bracesForClap)observationBook.unlock('reaction.clapAnticipation');
  }
  if(!terminal){
    if(scoldResponse){
      const presentation={faceOverride:scoldResponse.face};
      if(kind==='buna')speak(scoldResponse.line,defaultOpeningDuration,presentation);
      else speakSceneLines(scoldResponse.lines,'scold:'+scoldResponse.type,defaultOpeningDuration,presentation);
    }
    else if(bracesForClap)speakClapAnticipation(defaultOpeningDuration);
    else speakCommandReply(defaultOpeningDuration);
  }
  persist();
  actionUI();
}
function feedingApproachText(r){
  const {style}=r.feeding;
  if(style==='crawl')return '低い姿勢のまま、餌皿へゆっくり近づいている。';
  if(style==='cautious')return (r.memory?'以前の出来事を思い出し、':'')
    +'こちらの様子を確かめながら、餌皿へ近づいている。';
  return kind==='buna'?'腹を床につけたまま、餌皿へすばやく近づいている。':'餌皿へ小走りで近づいている。';
}
function speakClapAnticipation(seconds,afterSound=false){
  const {lines,tone,face}=clapAnticipationReply(emotions,kind,individual,afterSound);
  const reply=lines.length===1?lines[0]:chooseReply(lines.map(text=>({text,tone,weight:1})),{action:'clap',phase:afterSound?1:0});
  speak(reply,seconds,{tone,faceOverride:face});
}
const equippedItemActions=new Set(['cape','takeCape','sasumata','takeSasumata']);
function presentReactionActivity(r) {
  if(equippedItemActions.has(r.action)){
    const low=despair.active||weakenedByHunger();
    const cape=r.action==='cape'||r.action==='takeCape';
    const text=isPoisonImmobile()?immobileCommandResponses[r.action].text:
      low?extraActions[r.action].reducedText:
      cape?capeActionText(r.action,kind,individual):sasumataActionText(r.action,vitals.missingLimbs);
    presentActivity(text,undefined,true);return;
  }
  if(weakenedByHunger()&&r.action!=='feed'){describeHungerWeakness(true);return;}
  if(despair.active){presentActivity(r.action==='feed'?'伏せたまま、少しずつ食べている。':reducedReactionText(r.action,despairActivity));return;}
  if(r.foodType==='disciplineFeed'){
    const text=r.face==='cry'?'大泣きしながら、しつけ用フードを食べている。':'涙をこらえながら、しつけ用フードを食べている。';
    presentActivity(text,undefined,true);
    setText('mood',text);
    return;
  }
  if(r.action==='gift')observationBook.unlock('item.cuddle');
  if(r.bracesForClap){
    presentActivity('身を縮めたまま、次の音を警戒して手元を見ている。',undefined,true);
    setText('mood','さっきの音を覚えていて、警戒している。');
    return;
  }
  const {tone='neutral',reason}=lastReply||{};
  const description = r.action!=='feed'&&r.memory&&tone==='cautious'?{text:r.memory.second,mood:'以前の出来事を覚えており、まだ手放しでは喜べない。'}:
    r.toiletPraise?{text:r.toiletPraise.text}:
    r.ballPlay?{text:r.ballPlay.second}:reactionDescription(r.action,tone,kind,profile.baby,r.face,reason);
  presentActivity(description.text,undefined,true);
  setText('mood',description.mood??$('action').textContent);
}
function presentCommandContact(r){
  const description=isPoisonImmobile()&&attackTiming[r.action]
    ?'衝撃を受け、苦しそうに声を漏らした。':r.bracesForClap?'身を縮めたまま、手が合わさる音にびくっとした。':reactionOpeningText(r.action);
  const text=showActivity(description);
  const entry=reactionLogEntries.get(r);
  if(entry){
    entry.text=commandLogText(r.action,r.count,text,r.itemScene);
    journalView.renderLogText(entry);
  }
  return text;
}
function presentPendingLossReport(){
  if(!pendingLossReport)return;
  const {entry,text,entryText,formEntry}=pendingLossReport;
  pendingLossReport=null;
  if(entry){
    entry.text=entryText;
    journalView.renderLogText(entry);
  }
  showActivity(text);
  if(formEntry){
    presentActivity(formEntry.text);
  }else persist();
}
function applyReactionImpact(r){
  const hit=r.pendingHit;
  r.pendingHit=null;
  const previouslyMissing=vitals.missingLimbs||0;
  const fatal=applyVitalAction(vitals,r.action,{...hit,elapsed});
  const newlyMissing=(vitals.missingLimbs||0)&~previouslyMissing;
  const contactText=presentCommandContact(r);
  if(!previouslyMissing&&newlyMissing)recordRunHighlight('firstLoss');
  const formText=applyProfileFormChange({deferReport:true});
  if(newlyMissing){
    if(!formText)updateProfile();
    r.newlyMissing=newlyMissing;
    const text=contactText+limbLossDescription(newlyMissing);
    pendingLossReport={entry:reactionLogEntries.get(r),text,entryText:commandLogText(r.action,r.count,text,r.itemScene),
      at:attackTiming[r.action].motionEnd??attackTiming[r.action].travelEnd,
      formEntry:formText?{time:elapsed,text:formText}:null};
  }
  if(fatal){
    observationBook.unlock('death.'+vitals.cause);
    lethalImpact=createLethalImpact(r.action,{
      x:r.originX,y:r.originY,despairActive:hit.despairActive||weakenedByHunger(),kickFlight:r.kickFlight,ballMotion:r.ballMotion,displacement:r.displacement
    });
    const landing=attackMotionFrame({...lethalImpact,age:lethalImpact.duration},true);
    // Save the landing frame even if the player leaves during the animation.
    finalScene=captureFinalScene(landing.x,landing.y??y);
    reaction=null;afterglow=null;attention=0;
    clearSpeechTiming();
    $('speech').classList.remove('show');
  }else{
    if(hit.alreadySevere)advanceDespair(0,r.action);
  }
  persist();
  if(fatal)advanceEndSequence(r.age);
  return fatal;
}
function finishPoisonReaction(){
  reaction=null;
  setText('mood',poisonSymptoms[3].text);
}
function advanceReaction(d){
  if(!reaction)return;
  const r=reaction;
  const previousAge=r.age;
  const terminal=isPoisonImmobile();
  r.age+=d;
  if(r.poisonImmobile){
    if(r.age>=3)finishPoisonReaction();
    return;
  }
  if(r.pendingHit&&r.age+1e-9>=r.pendingHit.at){
    if(applyReactionImpact(r))return;
    if(terminal){
      clearSpeechTiming();
      if(!r.newlyMissing)speakFinalPoison();
    }
  }
  const timing=attackTiming[r.action];
  if(terminal&&timing){
    ({x,y}=attackMotionFrame(r));
    const {motionEnd,travelEnd}=timing;
    if(pendingLossReport&&r.age+1e-9>=pendingLossReport.at){
      presentPendingLossReport();
      speak(limbLossLine(r.newlyMissing,temperamentKeyFor(kind,individual)),4,{tone:'sad',limbLoss:true});
    }
    if(r.age>=Math.max(3,motionEnd??travelEnd))finishPoisonReaction();
    return;
  }
  if(r.action==='clap'&&previousAge<clapTiming.contact&&r.age>=clapTiming.contact)presentCommandContact(r);
  const weakened=weakenedByHunger();
  const canMove=!weakened&&!terminal;
  const celebrating=afterglow?.action==='recovered'&&t<afterglow.until;
  if(canMove&&r.memory?.key==='hand'&&r.phase===0){
    const recoil=Math.min(r.age/.7,1);
    x=r.originX+(r.displacement?.x??-14)*recoil;
    y=r.originY+(r.displacement?.y??-8)*recoil;
  }
  if(r.action==='shift'){
    bedOffset=r.bedFrom+(r.bedTo-r.bedFrom)*Math.min(r.age/1.2, 1);
    if(canMove&&r.age>2.3)x+=(485+bedOffset-x)*Math.min(d*.7, 1);
  }
  if(canMove&&r.action==='ignore'&&r.age<2.3)y=r.originY+Math.min(r.age/2.3, 1)*(r.displacement?.y??20);
  if(canMove&&r.action==='shoo')x=r.originX+Math.min(r.age/commandInputDelays.shoo, 1)*(r.displacement?.x??-42);
  if(r.action==='feed'){
    const frame=feedingFrame(r);
    const progress=frame.progress;
    x=r.originX+(feedingBowl.x+85-r.originX)*progress;
    y=r.originY+(feedingBowl.y+20-r.originY)*progress;
    if(!frame.approaching&&!r.fed){
      r.fed=true;
      applyVitalAction(vitals,'feed',{baby:profile.baby,despairActive:despair.active,kind});
      if(r.foodType==='disciplineFeed'){
        changeEmotions('disciplineFeed',repeatStreak.count);
      }
      if(r.foodType==='poisonFeed')startPoisonCountdown(vitals,elapsed);
      toilet.urge=addToiletUrge(toilet.urge,'feed');
      clearSpeechTiming();
      persist();
    }
  }
  if(timing)({x,y}=attackMotionFrame(r));
  if(r.displacement&&!timing)({x,y}=boundedCommandFrame(x,y,r.displacement));
  if(!weakened&&r.ballPlay?.chases){
    const progress=Math.min(r.age/1.18,1);
    x=r.originX+(r.ballMotion.turn-r.originX)*.75*progress;
    y=r.originY+(ballFloorY-2*ballRadius-16-r.originY)*progress;
  }
  const openingDuration=r.feeding?.arrival??timing?.motionEnd??defaultOpeningDuration;
  if(r.age>=openingDuration&&r.phase===0){
    r.phase=1;
    if(!weakened&&r.ballPlay?.chases)recordRunHighlight('ballChase');
    if(r.ballPlay&&r.memory?.key==='ball')recordRunHighlight('ballMemory');
    if(r.foodType!=='disciplineFeed'&&r.ballPlay?.tone!=='afraid')softenEventMemory(eventMemory,r.action);
    if(r.newlyMissing)speak(limbLossLine(r.newlyMissing,temperamentKeyFor(kind,individual)),4,{tone:'sad',limbLoss:true});
    if(!celebrating&&!r.scoldResponse){
      if(!r.newlyMissing){
        if(r.bracesForClap&&!weakened&&!despair.active)speakClapAnticipation(5,true);
        else speakCommandReply(5);
      }
      presentReactionActivity(r);
    }
  }
  if(r.age>=5&&r.phase===1&&!careIds.includes(r.action)){
    r.phase=2;
    if(!celebrating&&!r.scoldResponse&&(!r.bracesForClap||weakened||despair.active)){
      speakCommandReply(4);
      presentReactionActivity(r);
    }
  }
  const mealEnd=r.feeding?r.feeding.arrival+feedingEatSeconds:r.action==='snack'?defaultOpeningDuration+feedingEatSeconds:0;
  if(previousAge<mealEnd&&r.age>=mealEnd){
    if(r.foodType==='poisonFeed')presentActivity('ちいコロリを食べ終えた。');
    else if(r.foodType==='disciplineFeed')presentActivity('しつけ用フードを残さず食べた。');
    else showActivity(r.action==='snack'?'シュークリームを食べ終えた。':'餌を食べ終えた。');
  }
  if(r.age>=Math.max(8+(r.lossScale-1)*5,mealEnd)){
    reaction=null;
    startAfterglow(r);
  }
  if(pendingLossReport&&r.age+1e-9>=pendingLossReport.at)presentPendingLossReport();
}
function showAfterglowStep(){
  const step=afterglow.steps[afterglow.index];
  afterglow.step=step;
  pendingFutonSleepSpeech=false;
  presentAfterglowStep(step);
}
const afterglowMoods={
  pochettePride:'お気に入りを見せびらかし、得意になっている。',
  relax:'怖さが和らぎ、ほっとしている。'
};
const variedAfterglowTypes=new Set(['sniff','watch','cuddle','relax','settle','toiletSuccess','toiletMiss','dirtySheet','toyPride','pochettePride','capePride','sasumataPride']);
// Register at the start of the visible step, never when the sequence is planned.
const afterglowRecords={
  sing:{highlight:'song'},
  drinkWater:{observation:'behavior.drinkWater'},
  nannare:{highlight:'nannare',observation:'behavior.nannare'},
  heroPatrol:{highlight:'heroPlay',observation:'item.heroPlay'},
  babyHeroPatrol:{highlight:'babyHeroPlay',observation:'item.babyHeroPlay'},
  sasumataPlay:{highlight:'sasumataPlay',observation:'item.sasumataPlay'},
  capePride:{highlight:'capePride',observation:'item.capePride'},
  cuddle:{observation:'item.cuddle'},
  toyPride:{observation:'item.toyPride'},
  pochettePride:{observation:'item.pochettePride'},
  sasumataPride:{observation:'item.sasumataPride'}
};
function presentAfterglowStep(step,text=step.text){
  const tone=step.type==='watch'?'cautious':step.type==='sniff'?'sad':faceTones[step.face]||'neutral';
  const seconds=afterglow.realTime||step.type==='revive'?step.duration:3;
  const presentation={tone,face:step.face,literal:step.literal,prevoiced:step.prevoiced,faceOverride:step.fixedFace?step.face:undefined};
  if(step.type==='toyTalk'){
    step.face=speakSceneLines(step.lines,'toyTalk',seconds,{...presentation,observation:'item.toyTalk'},toyTalkFace);
  }else if(step.lines.length){
    step.face=kind!=='buna'&&variedAfterglowTypes.has(step.type)
      ?speakSceneLines(step.lines,step.speechKey??'afterglow:'+step.type,seconds,presentation)
      :speakLine(step.lines,seconds,presentation);
  }else{clearSpeechTiming();$('speech').classList.remove('show');}
  const record=afterglowRecords[step.type];
  if(record?.highlight)recordRunHighlight(record.highlight);
  if(step.type==='drinkWater')nextDrinkAt=t+40;
  if(step.hungryDrink)nextHungerAt=t+hungerRequestInterval;
  if(record?.observation)observationBook.unlock(record.observation);
  presentActivity(text,undefined,['sniff','watch','cuddle','relax','settle','scoldFear'].includes(step.type));
  setText('mood',step.mood??afterglowMoods[step.type]??$('action').textContent);
}
function rememberScoldedPride(previous){
  const scolded=previous?.scoldResponse?.type;
  if(isScoldedPride(scolded))scoldedPrideUntil.set(scolded,t+15);
}
function startAfterglow(previous){
  rememberScoldedPride(previous);
  if(weakenedByHunger()){afterglow=null;stateTime=0;describeHungerWeakness();return;}
  if(despair.active){afterglow=null;stateTime=0;presentDespair();return;}
  if(!previous.startedInDespair&&!careIds.includes(previous.action)&&shouldProtestToilet(toilet,kind,individual,emotions.hate,elapsed)){
    afterglow=null;
    toiletProtestPending=true;
    return;
  }
  const revival=afterglow?.action==='recovered'&&afterglow.until>t?{...afterglow.step,duration:afterglow.until-t}:null;
  const steps=planAfterglow(previous.action,previous.face,emotions,toyPresent,commandScoldFace(previous.action)==='scared',kind,individual);
  // planAfterglow returns fresh steps. Only the initial sniff can be prolonged by loss.
  if(previous.lossScale>1&&steps[0].type==='sniff')steps[0].duration*=previous.lossScale;
  afterglow={action:previous.action,steps,index:0,age:0};
  if(previous.memory&&!afterglow.steps.some(step=>step.type==='watch'))afterglow.steps.unshift({type:'watch',duration:4.5,pose:'fists',face:dialogueFace('cautious',emotions),text:previous.memory.afterglow,lines:kind==='buna'?[previous.memory.later[0]]:previous.memory.later,speechKey:'memory:'+previous.memory.key});
  if(revival)afterglow.steps.unshift(revival);
  stateTime=0;
  attention=0;
  showAfterglowStep();
}
function advanceAfterglow(d){
  if(!afterglow||paused)return;
  if(afterglow.step.toyTalk&&(night||!toyPresent||toilet.urge>=toiletUrgeLimit)){
    afterglow=null;
    stateTime=0;
    return;
  }
  const {waterRoute,heroRoute}=afterglow;
  if(waterRoute||heroRoute){
    const missingGear=heroRoute&&(!capePresent||heroRoute.needsSasumata&&!sasumataPresent);
    if(night||toilet.urge>=toiletUrgeLimit||missingGear){
      afterglow=null;
      stateTime=0;
      return;
    }
    if(heroRoute){
      x=heroRoute.x+heroRoute.dx*heroPatrolProgress(afterglow,d);
      y=heroRoute.y;
    }else if(afterglow.step.type==='waterApproach'){
      const progress=Math.min(1,(afterglow.age+d)/afterglow.step.duration);
      x=waterRoute.x+(waterRoute.target.x-waterRoute.x)*progress;
      y=waterRoute.y+(waterRoute.target.y-waterRoute.y)*progress;
    }
  }
  afterglow.age+=d;
  while(afterglow&&afterglow.age>=afterglow.step.duration){
    afterglow.age-=afterglow.step.duration;
    afterglow.index++;
    if(afterglow.index>=afterglow.steps.length){
      const {onComplete,step,action}=afterglow;
      if(step.type==='toyTalk')finishToyTalk(emotions,kind);
      afterglow=null;
      if(onComplete){onComplete();return;}
      if((action==='feed'||action==='snack')&&startWaterMoment(true))return;
      enter(nextEmotionalState());
    }else showAfterglowStep();
  }
}
function currentDistanceBehavior(){
  return idleDistanceBehavior({emotions,baby:profile.baby,individual,night});
}
function atFutonTarget(target){
  return target.mode==='neutral'&&Math.hypot(target.x-x,target.y-y)<=8;
}
function distanceTarget(){
  if(afterglow?.waterRoute)return afterglow.waterRoute.target;
  if(afterglow?.heroRoute){
    const route=afterglow.heroRoute;
    return {x:isHeroPatrol(afterglow.step.type)?route.x+route.dx:x,y,mode:'neutral'};
  }
  if(resumeIdle||weakenedByHunger()||afterglow?.step.praise)return {x,y,mode:'neutral'};
  if(!afterglow&&isFloorSleep())return {x,y,mode:'neutral'};
  const behavior=currentDistanceBehavior();
  const s=states[current];
  if(behavior.mode!=='neutral')return behavior;
  const tx=s.key==='sleep'?futonCenter.x+bedOffset:s.tx+(s.key==='blanket'?bedOffset:0);
  return {mode:'neutral',x:tx,y:s.ty};
}
function automaticThreatActive(mode=distanceMode){
  return !reaction&&!afterglow&&!toiletTrip&&!toiletMeal
    &&!despair.active&&!weakenedByHunger()&&!isPoisonImmobile()
    &&isThreatening(kind,individual,emotions,mode,vitals.missingLimbs);
}
function presentDistance(behavior){
  $('mood').textContent=emotionMood(emotions,kind,individual);
  const tone=behavior.tone||(behavior.mode==='protest'?'angry':behavior.mode==='hide'?'afraid':'happy');
  const threatening=automaticThreatActive(behavior.mode);
  if(behavior.mode==='approach'&&kind!=='buna'){
    const line=chooseApproachLine({kind,individual,missingLimbs:vitals.missingLimbs,original:behavior.lines,
      first:!approachGreeted,key:states[current].key,walked:approachWalked,recent:approachHistory});
    speak(line.text,4,{tone,prevoiced:true,literal:true,interruptible:true,approachLine:line});
  }else speakLine(threatening?(sasumataPresent?sasumataThreatLines:threatLines):behavior.lines,4,{tone,faceOverride:threatening?'worried':undefined});
  if(threatening&&sasumataPresent)observationBook.unlock('item.sasumataThreat');
  const text=threatening?(behavior.mode==='hide'?'段ボールの陰で、':'少し離れた場所で、')
    +(sasumataPresent?'涙目でこらえながら、さすまたを構えて威嚇している。':'涙目でこらえながら、腕を震わせて威嚇している。'):behavior.text;
  presentActivity(text,(threatening?'threat:':'distance:')+behavior.mode,true);
}
function advanceDistance(d){
  if(paused||vitals.dead)return;
  if(afterglow?.waterRoute||afterglow?.heroRoute||afterglow?.step.type==='nannare'){threatObservedInEpisode=false;return;}
  if(weakenedByHunger()||despair.active){threatObservedInEpisode=false;return;}
  const target=distanceTarget();
  if(target.mode!==distanceMode)approachGreeted=approachWalked=false;
  if(target.mode==='approach'&&!afterglow&&d>0&&!isFingerSucking(kind,states[current].key)){
    if(!highlights.friendlyApproach)recordRunHighlight('friendlyApproach');
    if(Math.hypot(target.x-x,target.y-y)>5)approachWalked=true;
  }
  if(target.mode!==distanceMode){
    distanceMode=target.mode;
    if(distanceMode!=='neutral'){
      if(!afterglow&&!(distanceMode==='approach'&&isFingerSucking(kind,states[current].key))){
        const narration=distanceNarration(target,kind,individual,emotions.fear);
        presentDistance(narration);
      }
    }else{
      if(lastIdleObservation?.startsWith('distance:'))lastIdleObservation=null;
      if(!afterglow)enter(current);
    }
  }
  // Follow-through gestures continue while the creature changes its distance.
  if(!afterglow||target.mode!=='neutral'){
    const stage=hungerStage(vitals.hunger);
    const fatigue=stage===3?.35:stage===2?.6:1;
    const poisonSlowdown=poisonStage(vitals,elapsed)>=2?.45:1;
    const rate=Math.min(d*(target.mode==='hide'?1.5:.85)*fatigue*(kind==='buna'?.65:1)*poisonSlowdown,1);
    x+=(target.x-x)*rate;
    y+=(target.y-y)*rate;
  }
  const threatening=automaticThreatActive();
  if(threatening&&!threatObservedInEpisode){
    if(lastIdleObservation!=='threat:'+distanceMode)presentDistance(distanceNarration(target,kind,individual,emotions.fear));
    observationBook.unlock('behavior.threaten');
    recordRunHighlight('threaten');
  }
  threatObservedInEpisode=threatening;
}
function shelterOccludes(){
  return !vitals.dead&&!reaction&&distanceMode==='hide'&&x>500&&x<680&&y<490;
}
function displayedFace(k,key,roughPress=roughToiletPressFrame(toiletTrip),distressed=bunaToiletDistressed()){
  if(lethalImpact)return 'hurt';
  if(toiletTrip?.rough){
    if(roughPress?.pain||isPoisonImmobile()||bunaToiletUrgent())return 'hurt';
    if(despair.active)return 'despair';
  }
  if(vitals.dead)return 'despair';
  if(isPoisonImmobile())return 'hurt';
  if(limbLossSpeechActive())return speechFace;
  if(toiletMeal)return 'despair';
  if(k==='buna'&&(distressed||toiletTrip?.assisted&&bunaToiletUrgent()))return 'hurt';
  const hungerFace=weakenedByHunger()?hungerWeaknessFace(vitals.hunger):null;
  if(!reaction&&!despair.active&&!hungerFace){
    if(toiletTrip?.spot==='floor'&&!toiletTrip.brazen&&!toiletTrip.protest&&!isToiletTripApproaching(toiletTrip))return modestToiletMissFace;
    if(afterglow?.step.type==='nannare')return automaticPoseFaces.nannare;
    const threatPose=!toiletTrip&&isThreatening(k,individual,emotions,distanceMode,vitals.missingLimbs);
    if(!afterglow&&threatPose)return automaticPoseFaces.threat;
  }
  return resolveDisplayedFace({kind:k,key,emotions,reaction,despairActive:despair.active,hungerFace,speechIsRedCry,t:speechClock,speechUntil,speechFace,speechHeld:pendingSpeech!==null,attention,afterglow,distanceMode,canRelieve:t<reliefMemory.until,dead:vitals.dead});
}
function autoFace(k,key){
  return resolveIdleFace(k,key,emotions,t<reliefMemory.until);
}
function currentPose(k,key,approaching=toiletTrip&&isToiletTripApproaching(toiletTrip),distressed=bunaToiletDistressed()){
  if(outdoor.active)return currentOutdoorPresentation().pose;
  if(vitals.dead&&!lethalImpact&&!toiletTrip)return kind==='buna'&&finalScene?.pose==='supine'?'supine':'collapsed';
  if(toiletMeal)return 'collapsed';
  if(k==='buna'&&(distressed||toiletTrip?.assisted&&!approaching))return 'supine';
  if(!lethalImpact&&!toiletTrip){
    const stage=poisonStage(vitals,elapsed);
    const timing=attackTiming[reaction?.action];
    const inImpactMotion=timing&&reaction.age<(timing.motionEnd??timing.travelEnd);
    if(stage===3&&!inImpactMotion)return k==='buna'?'crawl':'collapsed';

  }
  if(key==='sleep'&&isFloorSleep()&&!reaction&&!afterglow&&!toiletTrip&&!despair.active&&!weakenedByHunger())return k==='buna'?'curl':'crouch';
  const toiletPose=toiletTrip&&(approaching?'stand':'sit');
  const pose=lethalImpact?.pose||toiletPose||resolvePose({kind:k,key,emotions,reaction,lastReply,despairActive:despair.active,hungerWeakened:weakenedByHunger(),afterglow,distanceMode,baby:profile.baby,individual,missingLimbs:vitals.missingLimbs,dead:vitals.dead});
  return k==='buna'?bunaPose(pose):pose;
}
function updateProfile(){
  renderSubjectProfile($,{kind,originalKind:selected||kind,profile,individual,vitals});
  $('mobile-profile').textContent=profile.name;
  canvas.setAttribute('aria-label', profile.name+'を閉じ込めた部屋')
}
function selectProfile(k, fresh=false, pickedIndividual=null, initialHunger=0, initialUrge){
  if(selected)persist();
  setFrontScreen('game');
  gameSessionStarted=true;
  viewingPreviousResult=false;
  if(fresh)setNight(false);
  $('end-screen').hidden=true;
  $('game-main').inert=false;
  lastLivingPose=null;
  deathAge=0;nextHungerAt=0;nextSongAt=0;nextDrinkAt=0;nextToiletHelpCueAt=0;lethalImpact=null;
  scoldedPrideUntil.clear();
  showingBunaToiletDistress=false;
  const saved=fresh?{vitals:{hunger:initialHunger,initialHunger},toilet:{initialUrge}}:readSave(k);
  const resuming=!fresh&&Object.keys(saved).length>0;
  resetIdleState();
  $('speech').classList.remove('show');
  if(fresh&&pickedIndividual){saved.individual=pickedIndividual;saved.emotions=individualInitialEmotions(k,pickedIndividual);}
  reaction=null;
  uneatenFood=null;
  pendingLossReport=null;
  afterglow=null;
  pendingFutonSleepSpeech=false;
  toiletTrip=null;
  toiletReminderUntil=0;
  toiletProtestPending=false;
  toiletMeal=null;
  speechClock=0;
  outdoorToiletNoticeUntil=0;
  freezePresented=false;shiverUntil=0;
  outdoorToiletTrip=null;
  poisonSpeechUntil=0;
  clearSpeechTiming();
  lastReply=null;
  recentUtterances=[];
  sceneUtterances.clear();
  approachHistory.length=0;
  approachGreeted=approachWalked=false;
  commandReplyHistory.length=0;
  lastBunaUtterance='';
  distanceMode='neutral';
  lastIdleObservation=null;
  threatObservedInEpisode=false;
  ({
    kind,profile,individual,vitals,elapsed,logs,seen,toyPresent,ballX,pochettePresent,capePresent,sasumataPresent,blanketPresent,
    bedOffset,actionCounts,repeatStreak,emotions,despair,toilet,outdoor,itemAttachment,eventMemory,highlights,finalScene
  }=readProfileSnapshot(saved,k));
  reliefMemory=createReliefMemory();
  states=makeStates();
  current=0;
  stateTime=0;
  t=0;
  attention=0;
  x=states[0].tx;
  y=states[0].ty;
  selected=k;
  if(!resuming&&!vitals.dead)observationBook.observeIndividual(kind,k);
  writeSelected(k);
  $('picker').hidden=true;
  showPickupChoices();
  setPaused(saved.resumeScene?.paused===true);
  setSpeed(saved.resumeScene?.speed===2?2:1);
  updateProfile();
  journalView.renderHighlights(highlights);
  if(resuming){
    $('speech').replaceChildren();
    journalView.renderLog(logs);
    if(vitals.dead)restoreEndedRun();
    else restoreScene(saved.resumeScene);
  }else{
    logs=[{time:0,text:profile.name+'を、空き部屋へ連れてきた。'}];
    if(!enter(0,false,fresh))journalView.renderLog(logs);
  }
  last=performance.now();
  requestGameFrame();
  if(!vitals.dead)$('choose').focus()
}
const pickupPanels=['picker-choices','custom-pickup','pickup-preview'];
function showPickupPanel(activePanel,titleId){
  for(const panel of pickupPanels)setHidden(panel,panel!==activePanel);
  $('picker').setAttribute('aria-labelledby',titleId);
}
function showPickupChoices(){
  pendingPickup=null;
  showPickupPanel('picker-choices','picker-title');
}
function openPicker(){
  viewingPreviousResult=false;
  showPickupChoices();
  $('game-main').inert=true;
  $('picker').hidden=false;
  $('picker-close').hidden=!hasCurrentIndividual();
  setText('picker-close',vitals.dead?'前の個体の結果を見る':'現在の個体に戻る');
  $('options').querySelector('button').focus();
  requestGameFrame();
}
function hasCurrentIndividual(){
  return Boolean(selected&&(gameSessionStarted||Object.keys(readSave(selected)).length));
}
function resumeCurrentGame(){
  if(!hasCurrentIndividual())return;
  if(!gameSessionStarted){selectProfile(selected);return;}
  showPickupChoices();
  $('picker').hidden=true;
  $('game-main').inert=false;
  setFrontScreen('game');
  if(vitals.dead){
    // Opening a result directly completes an interrupted fatal presentation once.
    if(lethalImpact||toiletTrip?.rough)finishRun();
    restoreEndedRun();
    return;
  }
  $('end-screen').hidden=true;
  if(outdoor.active)showOutdoorCommands(document);
  last=performance.now();
  requestGameFrame();
  $('choose').focus();
}
function setFrontScreen(screen){
  frontScreen=screen;
  setHidden('title-screen',screen!=='title');
  setHidden('observation-screen',screen!=='records');
  setHidden('game-main',screen!=='game');
  setHidden('game-header',screen!=='game');
  if(screen==='game')resize();
  last=performance.now();requestGameFrame();
}
function openTitle(){
  if(frontScreen==='game'&&selected)persist();
  setHidden('picker',true);setHidden('end-screen',true);setHidden('reset-dialog',true);
  setHidden('details-scrim',true);
  $('secondary-panel').classList.remove('is-open');
  $('play-panel').inert=false;
  $('open-details').setAttribute('aria-expanded','false');
  $('game-main').inert=true;
  viewingPreviousResult=false;
  const hasSavedIndividual=hasCurrentIndividual();
  const canContinue=hasSavedIndividual&&!vitals.dead;
  setDisabled('title-continue',!canContinue);
  setDisabled('title-result',!lastResult);
  setFrontScreen('title');
  $(canContinue?'title-continue':'title-start').focus({preventScroll:true});
}
const customPickupTraits=['defiance','appetite','timidity','attachment'];
const customPickupFields=['type','temperament','length',...customPickupTraits,'hunger','urge'];
function customPickupSettings(){
  return Object.fromEntries(customPickupFields.map(field=>[field,$('custom-pickup-'+field).value]));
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
function updateCustomPickupOptions(){
  const type=$('custom-pickup-type').value;
  const automatic=['','お任せ'];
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
  $('picker-card').scrollTop=0;
  $('custom-pickup-back').focus();
}
function openCustomPickup(){
  const saved=readCustomPickupSettings();
  const type=pickupTypes.some(choice=>choice.type===saved.type)?saved.type:'adult';
  $('custom-pickup-type').value=type;
  updateCustomPickupOptions();
  const choices={
    temperament:pickupTemperaments(type).map(([key])=>key),
    length:pickupLengthBands(type).map(band=>band.key),
    hunger:Object.keys(customInitialHunger),
    urge:Object.keys(customInitialUrge)
  };
  for(const field of ['temperament','length',...customPickupTraits,'hunger','urge']){
    const allowed=choices[field]||['low','normal','high'];
    const fallback=field==='temperament'&&choices.temperament.length===1?choices.temperament[0]:'';
    $('custom-pickup-'+field).value=allowed.includes(saved[field])?saved[field]:fallback;
  }
  showCustomPickup();
}
function leaveCustomPickup(){
  showPickupChoices();
  $('custom-pickup-open').focus();
}
function submitCustomPickup(event){
  event.preventDefault();
  const custom={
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
function pickupIndividual(type,trigger,custom){
  pendingPickup={...createIndividual(type,Math.random,Date.now,custom),trigger,initialHunger:custom?.initialHunger,initialUrge:custom?.initialUrge};
  const {kind:pickupKind,individual:pickup}=pendingPickup;
  const preview=individualProfile(profiles[pickupKind],pickupKind,pickup);
  renderPortrait($('pickup-portrait'),pickupKind,{spriteScale:preview.spriteScale});
  $('pickup-name').textContent=preview.name;
  $('pickup-sub').textContent=preview.sub;
  $('pickup-temperament').textContent=temperamentLabelFor(pickupKind,pickup);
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
function confirmPickup(){
  if(!pendingPickup)return;
  const {kind:pickupKind,individual:pickup,initialHunger,initialUrge,customSettings}=pendingPickup;
  if(customSettings)writeCustomPickupSettings(customSettings);
  selectProfile(pickupKind,true,pickup,initialHunger??drawInitialHunger(),initialUrge??drawInitialToiletUrge());
}
function stamp(v){
  let s=Math.floor(v);
  return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`
}
function recordRunHighlight(key){
  observationBook.observeHighlight(key);
  if(addRunHighlight(highlights,key,elapsed))journalView.renderHighlights(highlights);
}
function commandLogText(action,count,text,scene){
  const suffix=count===undefined?'':' / '+count+'回目';
  return '【'+actionTitle(action,scene)+suffix+'】'+text;
}
function showActivity(text){
  if(lastActivity?.source!==text||lastActivity.kind!==kind){
    const narration=(kind==='buna'?bunaNarration(text):text).replace(/毛布|寝床/g,'布団');
    lastActivity={source:text,kind,narration};
  }
  setText('action',lastActivity.narration);
  if((reaction||toiletTrip||toiletMeal)&&!vitals.dead)setText('mood',lastActivity.narration);
  return lastActivity.narration;
}
function presentActivity(text,key,repeatable=false){
  return record(showActivity(text),key,repeatable);
}
function presentCommandActivity(action,count,text,scene){
  return record(commandLogText(action,count,showActivity(text),scene));
}
function record(text, key, repeatable=false){
  if(key&&key===lastIdleObservation)return;
  const newObservation=key&&!seen.has(key)&&Object.hasOwn(behaviorIndex,key);
  if(key)lastIdleObservation=key;
  if(newObservation)seen.add(key);
  const entry={time:elapsed,text,...(repeatable?{repeatable:true}:{})};
  logs.unshift(entry);
  journalView.renderLog(logs);
  persist()
  return entry;
}
function sleepLocation(stage,weakened){
  if(stage>=2||afterglow||toiletTrip||toiletProtestPending||weakened||states[current].key!=='sleep'
    ||distanceMode!=='neutral'||attention!==0||bunaToiletDistressed(weakened))return null;
  if(isFloorSleep())return 'floor';
  return blanketPresent&&atFutonTarget(distanceTarget())?'bed':null;
}
function saveResumeScene(){
  // Do not strand a character in midair when skipping a completed hit's animation.
  const timing=attackTiming[reaction?.action];
  const position=timing&&!reaction.poisonImmobile
    ?attackMotionFrame({...reaction,age:timing.motionEnd??timing.travelEnd}):{x,y};
  const scene={x:position.x,y:position.y,paused,speed};
  if(!outdoor.active&&!reaction&&!despair.active&&!pendingFutonSleepSpeech&&sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger())){
    scene.sleep={stateTime,bedCompanion,motherCalled:sleepMotherCalled,started:!!sleepEpisode?.started,delay:sleepEpisode?.delay};
  }
  return scene;
}
function restoreSleep(sleep,stage){
  if(!Number.isFinite(sleep?.stateTime)||sleep.stateTime<0)return false;
  current=behaviorIndex.sleep;
  const location=sleepLocation(stage,false);
  if(!location){
    current=behaviorIndex.look;
    return false;
  }
  stateTime=Math.min(sleep.stateTime,currentStateDuration());
  bedCompanion=toyPresent&&sleep.bedCompanion===true;
  sleepMotherCalled=sleep.motherCalled===true;
  // A completed dream opportunity must not roll again after a reload.
  if(sleep.started===true||Number.isFinite(sleep.delay)){
    sleepEpisode={started:sleep.started===true,delay:sleep.delay,moment:null};
  }
  showActivity(location==='floor'?floorSleepText():futonActionTexts[bedCompanion?'toySleep':'sleep']);
  return true;
}
function outdoorObservationKey(presentation){
  return 'outdoor:'+presentation.pose+':'+presentation.face+':'+night;
}
// Hydrate the display without entering an action, speaking, logging or unlocking records.
function restoreScene(scene){
  const position=scene??outdoor.indoorPosition;
  if(Number.isFinite(position?.x)&&position.x>0&&position.x<900&&Number.isFinite(position.y)&&position.y>0&&position.y<=620){
    ({x,y}=position);
  }
  current=behaviorIndex.look;
  const stage=poisonStage(vitals,elapsed);
  if(outdoor.active){
    showOutdoorCommands(document);
    freezePresented=isFreezing();
    const presentation=currentOutdoorPresentation();
    lastIdleObservation=freezePresented?'outdoor:freezing':outdoorObservationKey(presentation);
    showActivity(presentation.text);
    setText('mood',presentation.text);
    return;
  }
  if(stage===3)return describeReducedActivity(poisonSymptoms[3].text,poisonSymptoms[3].text,false);
  if(bunaToiletDistressed()){
    showingBunaToiletDistress=true;
    return waitForToiletHelp(0,true);
  }
  if(weakenedByHunger())return describeHungerWeakness();
  if(despair.active)return describeReducedActivity(despairActivity,despairMood,false);
  setText('mood',emotionMood(emotions,kind,individual));
  if(restoreSleep(scene?.sleep,stage))return;
  if(toiletHelpAvailable()){
    nextToiletHelpCueAt=resumeQuietSeconds;
    return waitForToiletHelp(0);
  }
  resumeIdle=true;
  showActivity(poisonSymptoms[stage]?.text??'静かに様子をうかがっている。');
}
function persist(){
  // A reload during windup restores the state before the unlanded attack.
  if(!selected||!gameSessionStarted||reaction?.pendingHit)return;
  // Reload skips the remaining motion, so save its established facts without revealing them in the live log yet.
  let savedLogs=logs;
  if(pendingLossReport){
    const {entry,entryText,formEntry}=pendingLossReport;
    savedLogs=logs.map(item=>item===entry?{...item,text:entryText}:item);
    if(formEntry)savedLogs=[formEntry,...savedLogs];
  }
  const snapshot={
    resumeScene:vitals.dead?undefined:saveResumeScene(),
    vitals, elapsed, logs:savedLogs, seen:[...seen], blanket:blanketPresent, bedOffset, actionCounts, repeatStreak, emotions, toyPresent, ballX, pochettePresent, capePresent, sasumataPresent, itemAttachment, despair, toilet, outdoor, eventMemory, individual,
    highlights, finalScene
  };
  writeSave(selected,snapshot);
  if(vitals.dead){
    lastResult={originalKind:selected,save:JSON.parse(JSON.stringify(snapshot))};
    writeLastResult(lastResult);
  }
}
function resetIdleState(continuingNap=false){
  resumeIdle=false;
  if(!continuingNap)sleepMotherCalled=false;
  bedCompanion=false;
  sleepEpisode=null;
}
function enter(i,wokeUp=false,arriving=false,sleepCompanion=null){
  // Continuing the same nap carries a boolean companion choice, even when sleeping alone.
  resetIdleState(sleepCompanion!==null);
  if(vitals.dead||isPoisonImmobile())return false;
  pendingFutonSleepSpeech=false;
  if(i===behaviorIndex.sleep&&poisonStage(vitals,elapsed)>=2)i=behaviorIndex.look;
  if(!blanketPresent&&(i===behaviorIndex.blanket||i===behaviorIndex.sleep&&!night))i=behaviorIndex.look;
  current=i;
  stateTime=0;
  if(weakenedByHunger()){presentHungerWeakness();return false;}
  if(despair.active){presentDespair();return false;}
  const s=states[i];
  const behavior=currentDistanceBehavior();
  if(behavior.mode!=='neutral'&&!(behavior.mode==='approach'&&isFingerSucking(kind,s.key))){
    // enter() can run before the movement tick. Announce this approach only once.
    if(behavior.mode==='approach'&&kind!=='buna'&&distanceMode!=='approach'){
      distanceMode='approach';
      approachGreeted=approachWalked=false;
    }
    const narration=distanceNarration(behavior,kind,individual,emotions.fear);
    presentDistance(narration);
    return true;
  }
  const wakingStretch=wokeUp&&s.key==='stretch';
  if(s.key==='sleep'){
    bedCompanion=sleepCompanion;
    if(!blanketPresent){
      distanceMode='neutral';
      chooseBedCompanion();
      observationBook.unlock('behavior.floorSleep');
      if(bedCompanion)recordRunHighlight('toySleep');
      speak('……スゥ……',1.5,{faceOverride:'sleep',tone:'sleep',interruptible:true});
      presentActivity(floorSleepText(),'floorSleep');
      return true;
    }
    deferFutonSleepSpeech();
    if(!atFutonTarget(distanceTarget())){
      presentActivity(futonActionTexts.walk,'futon:walk');
    }
  }else{
    presentActivity(wakingStretch?'目を覚まし、体を伸ばしている。':s.text,s.key,!wakingStretch);
    observationBook.observeBehavior(kind,s.key);
    speak(idleReply(s,wakingStretch,arriving),4,{interruptible:arriving,face:autoFace(kind,s.key),faceOverride:kind==='evil'&&s.key==='wash'?'content':undefined});
  }
  $('mood').textContent=emotionMood(emotions,kind,individual);
  return true;
}
function limbLossSpeechActive(){
  return speechIsLimbLoss&&speechClock<speechUntil;
}
function speakLine(lines,seconds,presentation){
  const {text}=chooseWeighted(lines.map(line=>({text:line,weight:1})));
  return speak(text,seconds,presentation);
}
// Short-lived, scene-local voice history; never persisted or applied to Buna.
function speakSceneLines(lines,scene,seconds,presentation,faceForLine){
  const candidates=[],seen=new Set();
  for(const line of lines){
    const text=line.text??characterVoice(line,kind,presentation.tone||'neutral',individual);
    if(seen.has(text))continue;
    seen.add(text);
    candidates.push({text,weight:line.weight??1});
  }
  const recent=sceneUtterances.get(scene)||[];
  const {text}=chooseWeighted(candidates,Math.random,recent);
  if(faceForLine)presentation.faceOverride=faceForLine(text,kind,individual);
  sceneUtterances.set(scene,[...recent,text].slice(-4));
  return speak(text,seconds,presentation);
}
function speak(reply,seconds=3,presentation={}){
  if(vitals.dead)return;
  if(speechClock<poisonSpeechUntil&&!presentation.impact&&!presentation.poisonSymptom&&!presentation.limbLoss)return;
  if(limbLossSpeechActive())return presentation.face;
  const ordinarySpeech=!presentation.eatingToiletMark&&!presentation.impact&&!presentation.poisonSymptom;
  if(presentation.limbLoss)clearSpeechTiming();
  else if(ordinarySpeech&&isPoisonImmobile()){
    reply=finalPoisonReply();
    presentation={tone:'pain',faceOverride:'hurt'};
  }else if(ordinarySpeech&&weakenedByHunger()&&!presentation.outdoorCold){
    reply=chooseReply(hungerWeakness.lines.map(text=>({text,tone:'hunger',weight:1,reason:'hunger'})));
    presentation={tone:'hunger'};
    seconds=hungerWeakness.interval-1;
  }
  const result=resolveSpeechPresentation({reply,kind,individual,emotions,presentation,reaction,idleFace:autoFace(kind,states[current].key),previousBunaUtterance:lastBunaUtterance});
  if(reaction)reaction.face=result.face;
  const speech={...result,...speechTiming(result.utterance,seconds),limbLoss:!!presentation.limbLoss,approachLine:presentation.approachLine,
    observation:presentation.observation??(reply?.tone==='relieved'?'reaction.relieved':null)};
  // An arrival greeting may be long after baby pronunciation, but never delays the next reaction.
  if(presentation.interruptible)speech.hold=0;
  if(presentation.protectDuration)speech.hold=speech.duration;
  // Once the current line has been read, show the most recent automatic reply.
  if(speechClock<speechProtectedUntil)pendingSpeech=speech;
  else presentSpeech(speech);
  return result.face;
}
function presentSpeech(speech){
  if(speech.approachLine){
    approachGreeted=true;
    if(speech.approachLine.topic==='walk')approachWalked=false;
    approachHistory.push(speech.approachLine);
    if(approachHistory.length>5)approachHistory.shift();
  }
  if(speech.observation)observationBook.unlock(speech.observation);
  speechIsRedCry=speech.redCry;
  speechIsLimbLoss=speech.limbLoss;
  speechFace=speech.face;
  if(kind==='buna')lastBunaUtterance=speech.utterance;
  renderSpeechBubble(document,$('speech'),softenModestRequests(speech.utterance,kind,individual));
  speechUntil=speechClock+speech.duration;
  speechProtectedUntil=speechClock+speech.hold;
  $('speech').classList.add('show');
}
function clearSpeechTiming(){
  if(!vitals.dead&&speechClock<poisonSpeechUntil)return;
  speechUntil=speechProtectedUntil=speechClock;
  speechFace=null;
  speechIsRedCry=false;
  speechIsLimbLoss=false;
  pendingSpeech=null;
}
function advanceSpeechClock(seconds){
  speechClock+=seconds;
  if(pendingSpeech&&speechClock>=speechProtectedUntil){
    const next=pendingSpeech;
    pendingSpeech=null;
    presentSpeech(next);
  }else if(speechClock>=speechUntil)$('speech').classList.remove('show');
}

function waterInFront(){
  return afterglow?.step.type==='drinkWater'||afterglow?.step.type==='waterRequest';
}
function room(foodFrame=feedingFrame(reaction)){
  foodFrame??=uneatenFood;
  drawRoom({night,waterInFront:waterInFront(),blanketPresent,bedOffset,crumbsEaten:crumbsEaten(),toiletMarks:toilet.marks,
    hiddenToiletMark:isEatingToiletMark()?toiletMeal:null,
    toiletScale:profile.baby?.65:profile.spriteScale,foodServed:foodFrame?.food??0,foodType:foodFrame?.foodType});
  if(outdoor.active)drawIndoorOutdoorItems(ctx,painter,{position:outdoor.indoorPosition||{x,y},originalKind:selected||kind,kind,baby:profile.baby,spriteScale:profile.spriteScale,toyPresent,sasumataPresent,pochettePresent});
}
function roomBallFrame(view){
  if(ballX===null)return null;
  const active=lethalImpact||reaction;
  if(active?.action==='ballHit')return {...ballMotionFrame(active.ballMotion,active.action,active.age),inFlight:true};
  const roll=active?.action==='ballPlay'?ballMotionFrame(active.ballMotion,active.action,active.age,active.ballPlay?.chases):{x:ballX,y:ballFloorY};
  return {x:visibleBallX(roll.x,view,canvas.width),y:roll.y,inFlight:false};
}
function resetCurrent(){
  if(!selected||vitals.dead)return;
  $('reset-dialog').hidden=false;
  $('reset-cancel').focus();
}
function savePlayback(){
  if(!reaction?.pendingHit){persist();return;}
  // Preserve the checkpoint before contact, even if playback changes during windup.
  const saved=readSave(selected);
  if(saved.resumeScene)writeSave(selected,{...saved,resumeScene:{...saved.resumeScene,paused,speed}});
}
function setPaused(value){
  paused=value;
  setText('pause',paused?'▶ 再開':'Ⅱ 一時停止');
  $('pause').setAttribute('aria-pressed',paused);
  setText('live',paused?'Ⅱ 一時停止中':'● 稼働中');
}
function setSpeed(value){
  speed=value;
  setText('speed','速度 ×'+speed);
  $('speed').setAttribute('aria-pressed',speed===2);
}
function setNight(value){
  if(night!==value){
    night=value;
    writeRoomNight(night);
  }
  setText('light',night?'☀ 昼にする':'☾ 夜にする');
  $('light').setAttribute('aria-pressed',night);
}
function performReset(){
  if(!selected)return;
  const k=selected;
  removeSave(k);
  selected=null;
  reaction=null;
  saveClock=0;
  selectProfile(k,true,individual,vitals.initialHunger,toilet.initialUrge);
  $('reset-dialog').hidden=true;
  $('timer').textContent='00:00';
  $('compact-timer').textContent='00:00';
  actionUI();
}
function isFloorSleep(){
  return night&&!blanketPresent&&states[current]?.key==='sleep';
}
function currentStateDuration(){
  return states[current].duration*(isFloorSleep()?.5:1);
}
function chooseBedCompanion(){
  // null means this nap has not rolled yet. A solo nap keeps false across intervals.
  bedCompanion??=toyPresent&&Math.random()<toySleepChance(individual,profile.baby);
}
function floorSleepText(){
  return bedCompanion?'クマチャをそばに寄せ、床で眠っている。':'床で小さくなって眠っている。';
}
const futonActionTexts={
  walk:'布団へ向かっている。',
  sleep:'布団にくるまって、すやすや眠っている。',
  waking:'目を覚まし、布団の中でぼんやりしている。',
  toySleep:'クマチャをそばに寄せて、布団で眠っている。',
  reacting:'布団の中で、こちらに反応した。'
};
const futonActionLabels=new Set(Object.values(futonActionTexts));
function deferFutonSleepSpeech(){
  pendingFutonSleepSpeech=true;
  clearSpeechTiming();
  $('speech').classList.remove('show');
}
const bearSleepLines={
  white:[{text:'クマチャ！ チャリュト、ネンネ！'},{text:'クマチャ……チャリュ、ミャモリェ……'}],
  red:[{text:'クマチャ、イッチョ、ネンネ、チュリュ？'},{text:'クマチャ、ギュッ、チテ……'}]
};
function presentFutonSleepSpeech(mode){
  if(!pendingFutonSleepSpeech||mode!=='sleep')return;
  pendingFutonSleepSpeech=false;
  const roll=kind==='red'||(kind==='white'&&bedCompanion)?Math.random():1;
  if(bedCompanion&&roll<.65){
    speakSceneLines(bearSleepLines[kind],'sleep:bear',4,{tone:'sleep',faceOverride:'sleep',prevoiced:true});
  }else if(kind==='red'){
    const [mother,...ordinary]=idleReplyCandidates(states[current],kind,true,individual);
    const callMother=!sleepMotherCalled&&roll<(bedCompanion?.72:.2);
    if(callMother)sleepMotherCalled=true;
    speakSceneLines(callMother?[mother]:ordinary,'sleep:opening',4,{tone:'sleep',faceOverride:'sleep',prevoiced:true});
  }else speak(idleReply(states[current]),4,{face:'sleep'});
  observationBook.observeBehavior(kind,'sleep');
  if(bedCompanion)recordRunHighlight('toySleep');
  const key=bedCompanion?'toySleep':'sleep';
  presentActivity(futonActionTexts[key],key);
}
function advanceSleepMoment(asleep,d){
  if(!asleep||attention>0||pendingFutonSleepSpeech){
    sleepEpisode=null;
    return;
  }
  sleepEpisode??={delay:isFloorSleep()?2+Math.random():5+Math.random()*3,started:false,moment:null};
  const episode=sleepEpisode;
  if(episode.started){
    if(episode.moment&&t-episode.start>=sleepMomentDuration){
      episode.moment=null;
      if(isFloorSleep())showActivity(floorSleepText());
    }
    return;
  }
  episode.delay-=d;
  if(episode.delay>0||speechClock<speechUntil||pendingSpeech)return;
  episode.started=true;
  const remaining=currentStateDuration()-stateTime;
  const voiceSeconds=isFloorSleep()?2:3;
  if(remaining<Math.max(sleepMomentDuration,(voiceSeconds+.5)*speed)+d)return;
  const recentScare=repeatStreak.action!==null&&elapsed-repeatStreak.lastAt<=60;
  const moment=chooseSleepMoment({kind,missingLimbs:vitals.missingLimbs,
    inFuton:blanketPresent,recentScare,capePresent,motherCalled:sleepMotherCalled});
  if(moment?.motherCall)sleepMotherCalled=true;
  if(!moment)return;
  if(moment.type==='turn')moment.direction=Math.random()<.5?-1:1;
  episode.start=t;
  episode.moment=moment;
  presentActivity(moment.text);
  const voice={tone:'sleep',faceOverride:'sleep',interruptible:true,prevoiced:profile.baby&&moment.type==='talk'};
  if(kind==='buna'){
    speak('ブニャ……',voiceSeconds,voice);
  }else if(moment.lines){
    speakSceneLines(moment.lines,'sleep:'+moment.type,voiceSeconds,voice);
  }
}
function sleepingInFuton(){
  if(bunaToiletDistressed())return null;
  return futonDisplayMode(afterglow?'look':states[current].key,distanceTarget())==='sleep'?'sleep':null;
}
function leaveSleepOrEnter(next,sleepMode){
  if(!sleepMode){
    enter(next);
    return;
  }
  // A new sleep interval is still the same nap.
  if(states[next].key==='sleep'){
    enter(next,false,false,bedCompanion);
    return;
  }
  if(sleepMode==='floor'){
    enter(next,true);
    return;
  }
  const step={type:'futonWake',duration:3,text:futonActionTexts.waking};
  afterglow={steps:[step],step,index:0,age:0,realTime:true,toyInFuton:bedCompanion,onComplete:()=>enter(next,true)};
  pendingFutonSleepSpeech=false;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  showActivity(step.text);
  setText('mood',emotionMood(emotions,kind,individual));
}
function futonDisplayMode(key,target){
  const cuddle=afterglow?.step.type==='cuddle'&&states[current].key==='sleep';
  const waking=isFutonWaking();
  if(key!=='sleep'&&!cuddle&&!waking)return null;
  if(vitals.dead||toiletTrip||reaction||despair.active||weakenedByHunger()||toiletProtestPending
    ||!blanketPresent||poisonStage(vitals,elapsed)>=2)return null;
  if(waking)return 'waking';
  if(target.mode!=='neutral')return null;
  if(!atFutonTarget(target))return key==='sleep'?'walk':null;
  if(attention>0)return 'reacting';
  if(cuddle)return 'cuddle';
  return 'sleep';
}
function sideEffectX(view,anchorX,distance,margin){
  const {left,right}=visibleSceneBounds(view,canvas.width);
  const preferred=anchorX-distance>=left+margin?anchorX-distance:anchorX+distance;
  return Math.max(left+margin,Math.min(right-margin,preferred));
}
let isDetailsVisible;
function drawOutdoorCharacter(view){
  const presentation=currentOutdoorPresentation();
  const stage=poisonStage(vitals,elapsed);
  if(isDetailsVisible())renderSubjectState($,{pose:presentation.pose,face:presentation.face,missingLimbs:vitals.missingLimbs});
  const anchor=drawOutdoorScene(ctx,drawCharacter,{
    ...presentation,kind,originalKind:selected||kind,baby:profile.baby,spriteScale:profile.spriteScale,t,
    dead:vitals.dead,damage:vitals.damage,missingLimbs:vitals.missingLimbs,
    toyPresent,pochettePresent,capePresent,sasumataPresent,despairActive:despair.active||weakenedByHunger(),
    poisonedWobble:!presentation.freezing&&!vitals.dead&&stage>=2,eatingToiletMark:isEatingToiletMark(),
    afterglow:presentation.pose==='nannare'?afterglow:null
  });
  positionSpeechBubble(anchor,view,vitals.dead);
}
function mouse(view=sceneViewport(canvas.width,canvas.height),foodFrame=feedingFrame(reaction)){
  if(outdoor.active){drawOutdoorCharacter(view);return;}
  const approachingToilet=toiletTrip&&isToiletTripApproaching(toiletTrip);
  const toiletDistress=bunaToiletDistressed();
  const approachingFood=foodFrame?.approaching;
  const walkingToFood=approachingFood&&!foodFrame.waiting;
  const stage=poisonStage(vitals,elapsed);
  const idleKey=states[current].key;
  const distanceOverridesIdle=distanceMode!=='neutral'&&!(distanceMode==='approach'&&isFingerSucking(kind,idleKey));
  const key=isHeroPatrol(afterglow?.step.type)||afterglow?.step.type==='waterApproach'?'walk':stage===3&&!toiletTrip?'look':walkingToFood?'walk':toiletTrip?(approachingToilet?'walk':'look'):
    vitals.dead||reaction||afterglow||despair.active||weakenedByHunger()||toiletProtestPending||nextToiletHelpCueAt>0||distanceOverridesIdle?'look':idleKey;
  const dead=vitals.dead&&!lethalImpact&&!toiletTrip;
  const target=toiletTrip?.target||toiletMeal?.target||(stage===3?{x,y,mode:'neutral'}:distanceTarget());
  const futonMode=toiletDistress?null:futonDisplayMode(key,target);
  const walkingToFuton=futonMode==='walk';
  const futonX=futonMode&&!walkingToFuton?futonCenter.x+bedOffset:null;
  const onFloor=key==='sleep'&&isFloorSleep()&&!toiletDistress&&attention===0;
  const useSleepFace=futonMode==='sleep'||onFloor;
  const sleepingMoment=useSleepFace?sleepEpisode?.moment:null;
  const roughPress=roughToiletPressFrame(toiletTrip);
  const waking=futonMode==='waking';
  const face=!vitals.dead&&stage===3&&!reaction&&!toiletTrip?'hurt':waking?'waking':walkingToFuton&&attention===0?autoFace(kind,'walk'):
    useSleepFace?'sleep':displayedFace(kind,walkingToFuton?'walk':key,roughPress,toiletDistress);
  const walking=walkingToFuton||walkingToFood;
  const pose=approachingFood&&foodFrame.style==='crawl'?(kind==='buna'?'crawl':'collapsed'):approachingFood&&foodFrame.waiting?(kind==='buna'?'crawl':'stand'):walking?(kind==='buna'?'crawl':'stand'):currentPose(kind,key,approachingToilet,toiletDistress);
  if(isDetailsVisible())renderSubjectState($,{pose,face,missingLimbs:vitals.missingLimbs});
  if(futonMode==='sleep')chooseBedCompanion();
  const tuckedWithBear=futonMode==='sleep'&&bedCompanion;
  const anchor=drawCharacter({
    kind,originalKind:selected||kind,baby:profile.baby,spriteScale:profile.spriteScale,
    key:walkingToFuton?'walk':key,x:x+(!dead&&t<shiverUntil?shiverOffset(t):onFloor&&stateTime%4<.7?1.6*Math.sin(t*35):0),y,t,target,face,pose,reaction:lethalImpact||reaction,afterglow,
    despairActive:despair.active||weakenedByHunger(),eatingToiletMark:isEatingToiletMark(),
    toiletPress:toiletPressPhase(toiletTrip),roughPress,toiletDistress,futonX,
    sleepMotion:sleepingMoment?sleepMotionFrame(sleepingMoment,t-sleepEpisode.start):null,
    wakeAge:waking?afterglow.age:null,
    toyInFuton:(onFloor&&bedCompanion)||tuckedWithBear||(waking&&afterglow.toyInFuton)||(futonX!==null&&afterglow?.step.type==='cuddle'),
    toyPresent,pochettePresent,capePresent,sasumataPresent,dead,damage:vitals.damage,missingLimbs:vitals.missingLimbs,
    poisonedWobble:!vitals.dead&&stage>=2&&!reaction&&!toiletTrip
  });
  if(waterInFront())drawWaterDish(ctx,painter,night,afterglow.step.type==='drinkWater'?afterglow.age:null);
  if(reaction?.action==='scold'&&reaction.age<commandInputDelays.scold){
    painter.drawShout(sideEffectX(view,anchor.x,135,76),anchor.y+110,reaction.age);
  }
  if(reaction?.action==='clap'&&reaction.age<clapTiming.end){
    painter.drawClap(sideEffectX(view,anchor.x,145,80),Math.max(64,anchor.y+88),reaction.age);
  }
  if(anchor.inFuton)presentFutonSleepSpeech(futonMode);
  const futonAction=sleepingMoment?.text??(onFloor?floorSleepText():futonActionTexts[tuckedWithBear?'toySleep':futonMode]);
  if(futonAction)showActivity(futonAction);
  else if(futonActionLabels.has($('action').textContent))showActivity(afterglow?.step.text??states[current].text);
  positionSpeechBubble(anchor,view,dead);
}
// Cache CSS pixels so following a moving character never forces a layout read per frame.
const speechBounds={width:0,height:0,roomWidth:0,roomHeight:0};
function positionSpeechBubble(anchor,view,dead){
  const x=(anchor.x*view.scale+view.offsetX)/canvas.width;
  const y=(anchor.y*view.scale+view.offsetY)/canvas.height;
  // Resize observers refit the bubble independently, even when the anchor stays still.
  if(x===speechBounds.x&&y===speechBounds.y&&dead===speechBounds.dead)return;
  const style=$('speech').style;
  if(x!==speechBounds.x)style.left=x*100+'%';
  if(y!==speechBounds.y||dead!==speechBounds.dead){
    const top=y*100+'%';
    style.top=dead?'calc('+top+' - 10px)':top;
  }
  speechBounds.x=x;
  speechBounds.y=y;
  speechBounds.dead=dead;
  fitSpeechBubble();
}
function fitSpeechBubble(){
  const {width,height,roomWidth,roomHeight}=speechBounds;
  if(!width||!height||!roomWidth||!roomHeight||speechBounds.x===undefined)return;
  const style=$('speech').style;
  const x=speechBounds.x*roomWidth;
  const y=speechBounds.y*roomHeight-(speechBounds.dead?10:0);
  const inset=6,half=width/2;
  const dx=Math.max(inset+half-x,Math.min(0,roomWidth-inset-half-x));
  const dy=Math.max(inset+height-y,Math.min(0,roomHeight-inset-7-y));
  if(speechBounds.dx!==dx){
    speechBounds.dx=dx;
    style.setProperty('--bubble-shift',dx+'px');
  }
  if(speechBounds.dy!==dy){
    speechBounds.dy=dy;
    style.marginTop=dy+'px';
  }
}
function finalPoisonReply(lines=finalPoisonLines){
  return chooseReply(lines.map(text=>({text,tone:'pain',weight:1})));
}
function speakFinalPoison(seconds=3,lines){
  speak(finalPoisonReply(lines),seconds,{tone:'pain',faceOverride:'hurt',poisonSymptom:true});
}
function presentPoisonStage(stage){
  const symptom=poisonSymptoms[stage];
  if(!symptom||limbLossSpeechActive()||toiletTrip||toiletMeal||reaction||stage<=(vitals.poisonStageSeen??0))return false;
  vitals.poisonStageSeen=stage;
  if(stage>=2||afterglow?.waterRoute||sasumataPlayFrame(afterglow)!==null||babyHeroFrame(afterglow)!==null){
    afterglow=null;
    pendingFutonSleepSpeech=false;
    if(states[current].key==='sleep'){
      current=behaviorIndex.look;
      stateTime=0;
    }
  }
  poisonSpeechUntil=0;
  clearSpeechTiming();
  if(stage===3)speakFinalPoison(4);
  else if(stage===1&&despair.active)speak(despairReply(),4,{tone:'despair',poisonSymptom:true});
  else speak(symptom.line,4,{tone:'pain',faceOverride:symptom.face,poisonSymptom:true});
  poisonSpeechUntil=speechUntil;
  presentActivity(symptom.text);
  return true;
}
function stopActivityForPoison(){
  afterglow=null;
  toiletProtestPending=false;
  if(!toiletTrip?.rough)toiletTrip=null;
  toiletMeal=null;
  attention=0;
  if(!reaction||reaction.poisonImmobile||attackTiming[reaction.action])return null;
  const interrupted=reaction;
  reaction=null;
  if(interrupted.ballMotion)ballX=ballMotionFrame(interrupted.ballMotion,'ballPlay',interrupted.age,interrupted.ballPlay?.chases).x;
  if(interrupted.action==='ballPlay')return '体に力が入らず、ボール遊びを中断した。';
  if(interrupted.action==='feed'){
    const {food,foodType}=feedingFrame(interrupted);
    uneatenFood={food,foodType};
    if(interrupted.fed&&food===0)return null;
  }
  if(interrupted.action==='feed'||interrupted.action==='snack')return '体に力が入らず、'+(interrupted.action==='snack'?'おやつ':'餌')+'を残した。';
  return null;
}
function isFreezing(){
  return outdoor.active&&!vitals.dead&&vitals.damage>=freezingDamage&&!isPoisonImmobile()&&!bunaToiletUrgent();
}
function presentFreezing(){
  afterglow=null;
  toiletMeal=null;
  outdoorToiletTrip=null;
  outdoorToiletNoticeUntil=0;
  poisonSpeechUntil=0;
  clearSpeechTiming();
  freezePresented=true;
  const {text}=currentOutdoorPresentation();
  observationBook.unlock('reaction.freezing');
  presentActivity(text,'outdoor:freezing');
  setText('mood',text);
  speakOutdoorState();
}
function currentOutdoorPresentation(){
  if(isFreezing())return {freezing:true,pose:kind==='buna'?'crawl':'collapsed',face:'despair',
    text:'寒さで動けなくなり、伏せたまま小刻みに震えている。'};
  const stage=poisonStage(vitals,elapsed),weakened=weakenedByHunger();
  const presentation=outdoorPresentation({kind,dead:vitals.dead,despairActive:despair.active,stage,weakened,toiletUrgent:bunaToiletUrgent(),night,age:elapsed-outdoor.enteredAt,individual,missingLimbs:vitals.missingLimbs});
  if(toiletMeal&&!vitals.dead&&stage!==3&&!presentation.toiletDistress){
    return {pose:'collapsed',face:'despair',text:isEatingToiletMark()?'屋外でヤンパァを食べている。':'屋外で伏せたまま、ヤンパァへ口を寄せている。'};
  }
  if(!vitals.dead&&stage===0&&!presentation.toiletDistress&&!despair.active&&!weakened){
    if(outdoorToiletTrip){
      const deposited=outdoorToiletTrip.age+1e-9>=toiletTripTiming.arrival;
      return {pose:deposited?'sit':'stand',face:deposited?(outdoorToiletTrip.brazen?'smug':'smile'):'pout',text:deposited?'屋外でヤンパァを出し、座ったまま一息ついている。':'屋外でそわそわしながら、ヤンパァを出そうとしている。'};
    }
    if(afterglow?.step.type==='nannare')return {pose:'nannare',face:'surprise',text:afterglow.step.text};
    if(automaticThreatActive(currentDistanceBehavior().mode))return {pose:'threat',face:'worried',tone:'angry',text:'窓の外で、涙目でこらえながら腕を震わせて威嚇している。'};
  }
  return presentation;
}
function speakOutdoorState(lightingChanged=false){
  const stage=poisonStage(vitals,elapsed);
  if(stage===3){speakFinalPoison(4);return;}
  if(bunaToiletUrgent()){speak('ブニャ……！',4,{tone:'pain',faceOverride:'hurt',literal:true,outdoorCold:true});return;}
  if(isFreezing()){
    const voice={tone:'sad',faceOverride:'despair',outdoorCold:true};
    if(kind==='buna')speakLine(['ブ……','ブニャ……'],4,{...voice,literal:true});
    else speakSceneLines(freezingLines(kind,individual),'outdoor:freezing',4,{...voice,prevoiced:true});
    return;
  }
  if(despair.active){speak(despairReply(),4,{tone:'despair',outdoorCold:true});return;}
  if(stage>0&&!lightingChanged&&Math.random()<.5){const symptom=poisonSymptoms[stage];speak(symptom.line,4,{tone:'pain',faceOverride:symptom.face,poisonSymptom:true});return;}
  const presentation=currentOutdoorPresentation();
  const hunger=weakenedByHunger()?hungerWeakness:hungerMoment(vitals.hunger);
  if(!lightingChanged&&hunger&&Math.random()<1/3){
    speakSceneLines(hunger.lines,'outdoor:hunger',4,{tone:'hunger',faceOverride:weakenedByHunger()?hungerWeaknessFace(vitals.hunger):'plead',outdoorCold:true});return;
  }
  if(!lightingChanged&&presentation.pose==='threat'&&Math.random()<.5){
    speakSceneLines(threatLines,'outdoor:threat',4,{tone:'angry',faceOverride:'worried',outdoorCold:true});return;
  }
  speakSceneLines(outdoorColdLines(kind,individual,{night,lightingChanged}),'outdoor:cold:'+(night?'night':'day'),4,{tone:presentation.tone||'afraid',faceOverride:presentation.face,outdoorCold:true});
}
function changeOutdoorLocation(command){
  presentPendingLossReport();
  const leaving=command==='leaveOutside';
  if(leaving){outdoor.indoorPosition={x,y};outdoor.enteredAt=elapsed;}
  else if(outdoor.indoorPosition)({x,y}=outdoor.indoorPosition);
  shiverUntil=!leaving&&isFreezing()?t+thawSeconds:0;
  freezePresented=false;
  outdoor.active=leaving;
  outdoorToiletNoticeUntil=0;
  outdoorToiletTrip=null;
  reaction=null;afterglow=null;toiletTrip=null;toiletMeal=null;toiletProtestPending=false;
  nextToiletHelpCueAt=0;pendingFutonSleepSpeech=false;attention=0;stateTime=0;
  distanceMode='neutral';current=behaviorIndex.look??0;lastIdleObservation=null;
  clearSpeechTiming();
  const count=incrementActionCount(command);
  const text=leaving?'屋外へ出し、窓の向こうに放置した。':'屋外にいた個体を部屋へ入れた。';
  presentCommandActivity(command,count,text);
  if(!leaving)recordRunHighlight('returnedInside');
  if(leaving&&isFreezing())presentFreezing();
  else if(leaving)speakOutdoorState();
  else if(isPoisonImmobile())speakFinalPoison(4);
  else if(despair.active)speak(despairReply(),4,{tone:'despair'});
  else if(poisonStage(vitals,elapsed)>0){const symptom=poisonSymptoms[poisonStage(vitals,elapsed)];speak(symptom.line,4,{tone:'pain',faceOverride:symptom.face,poisonSymptom:true});}
  else speakSceneLines(outdoorReturnLines(kind,individual),'outdoor:return',4,{tone:'happy',protectDuration:true});
  persist();actionUI();
  if(leaving)showOutdoorCommands(document);
}
function advanceOutdoor(seconds){
  const result=advanceOutdoorState({outdoor,vitals,emotions,toilet,kind,seconds,elapsed,night});
  if(isFreezing()){
    if(!freezePresented)presentFreezing();
    advanceItemMemory(result.spent);
    advanceDespair(result.spent);
    if(kind!=='buna'&&depositOutdoorToilet(outdoor,toilet,elapsed)){
      record('寒さで体を動かせず、その場でヤンパァを漏らした。');
      observationBook.unlock('waste.outdoors');
    }
    if(!pendingSpeech&&speechClock>=speechUntil+3)speakOutdoorState();
    return;
  }
  let deposited=false;
  if(!vitals.dead){
    if(!outdoorToiletTrip&&kind!=='buna'&&toilet.urge>=toiletUrgeLimit){
      afterglow=null;
      outdoorToiletTrip={x:0,y:0,target:{x:0,y:0},spot:'floor',age:0,assisted:false,rough:false,brazen:temperamentKeyFor(kind,individual)==='brazen'};
    }
    if(outdoorToiletTrip){
      const frame=advanceToiletTripMotion(outdoorToiletTrip,result.spent);
      if(frame.deposited)deposited=depositOutdoorToilet(outdoor,toilet,elapsed);
      if(frame.finished)outdoorToiletTrip=null;
    }
  }
  if(deposited){
    presentActivity('屋外でヤンパァをした。排泄物は屋外に残っている。');
    outdoorToiletNoticeUntil=speechClock+3;
    observationBook.unlock('waste.outdoors');
  }
  if(vitals.dead){finishRun();return;}
  advanceItemMemory(result.spent);
  advanceDespair(result.spent);
  const stage=poisonStage(vitals,elapsed);
  if(afterglow?.action==='nannare'){
    if(stage>0||despair.active||weakenedByHunger()||bunaToiletUrgent())afterglow=null;
    else{
      afterglow.age+=result.spent;
      if(afterglow.age>=afterglow.step.duration)afterglow=null;
    }
  }
  // The same physical priorities as indoors interrupt eating before it can finish.
  const mealBlocked=stage===3||bunaToiletUrgent();
  const mealInterrupted=mealBlocked&&toiletMeal;
  if(mealBlocked)toiletMeal=null;
  const newNotice=presentPoisonStage(stage);
  if((mealInterrupted||freezePresented)&&!newNotice){clearSpeechTiming();speakOutdoorState();}
  freezePresented=false;
  if(!newNotice&&!mealBlocked&&!outdoorToiletTrip&&speechClock>=outdoorToiletNoticeUntil
    &&(toiletMeal||despair.active||weakenedByHunger())&&advanceToiletMeal(result.spent)){
    if(isFreezing())presentFreezing();
    else setText('mood',$('action').textContent);
    return;
  }
  if(deposited&&!newNotice&&stage===0&&!despair.active){
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    clearSpeechTiming();
    speak(brazen?'ヤンパァ！':'ヤンパァ、ガマン、デキナ……',3,{tone:brazen?'neutral':'afraid',literal:brazen,outdoorCold:true,protectDuration:true});
  }
  if(!newNotice&&stage===0&&!outdoorToiletTrip&&!toiletMeal){
    startNannareDance();
  }
  const presentation=currentOutdoorPresentation();
  if(presentation.pose==='threat'){
    observationBook.unlock('behavior.threaten');
    if(!highlights.threaten)recordRunHighlight('threaten');
  }
  if(presentation.cold)observationBook.unlock('behavior.outdoorCold');
  if(newNotice)outdoorToiletNoticeUntil=0;
  if(presentation.pose==='nannare')showActivity(presentation.text);
  else if(speechClock>=outdoorToiletNoticeUntil)presentActivity(presentation.text,outdoorObservationKey(presentation),true);
  setText('mood',presentation.text);
  if(!newNotice&&!outdoorToiletTrip&&afterglow?.action!=='nannare'&&!pendingSpeech&&speechClock>=speechUntil+3)speakOutdoorState();
}

function advanceSimulation(d){
  if(vitals.dead)return;
  // Only Buna can retain a supine pose for the final scene.
  if(kind==='buna')lastLivingPose=currentPose(kind,states[current].key);
  // The bubble has the same reading time at either simulation speed.
  advanceSpeechClock(d/speed);
  t+=d;
  elapsed+=d;
  if(outdoor.active){advanceOutdoor(d);advanceSaveClock(d);return;}
  const recovering=!reaction&&!despair.active&&!toiletTrip?.rough;
  const wasWeakened=weakenedByHunger();
  const beforePoisonStage=poisonStage(vitals,elapsed-d);
  const sleepPlace=sleepLocation(beforePoisonStage,wasWeakened);
  const bedAsleep=sleepPlace==='bed';
  const asleep=recovering&&sleepPlace!==null;
  const resting=recovering&&bedAsleep;
  if(advanceVitals(vitals,d,{elapsed,resting,recovering,sleeping:asleep})){finishRun();return;}
  if(!asleep&&canCountBunaToiletWait(wasWeakened)&&advanceBunaToiletWait(toilet,d)){
    applyBunaToiletDeath(vitals,elapsed);
    finishRun();
    return;
  }
  const stage=poisonStage(vitals,elapsed);
  const interruptedByPoison=stage===3?stopActivityForPoison():null;
  if(!wasWeakened&&weakenedByHunger()){
    lastIdleObservation=null;
    afterglow=null;attention=0;stateTime=0;
    if(!toiletTrip?.rough)toiletTrip=null;
    toiletProtestPending=false;
    if(stage<3&&!toiletMeal&&!toiletTrip?.rough){
      if(!limbLossSpeechActive())clearSpeechTiming();
      presentHungerWeakness(true);
    }else record(hungerWeakness.text);
  }
  settleEmotions(d);
  advanceItemMemory(d);
  fadeEventMemory(eventMemory,d,!reaction&&emotions.fear<35&&emotions.hate<45);
  advanceDespair(d);
  const weakened=weakenedByHunger();
  if(afterglow?.step.praise&&(stage>0||toilet.urge>=toiletUrgeLimit))afterglow=null;
  const newPoisonNotice=presentPoisonStage(stage);
  advanceSleepMoment(asleep&&stage===0&&!weakened&&!despair.active,d);
  if(interruptedByPoison)presentActivity(interruptedByPoison);
  const helpAvailable=!asleep&&toiletHelpAvailable(weakened);
  const urgentHelp=helpAvailable&&bunaToiletUrgent();
  const toiletDistress=urgentHelp&&!reaction;
  const urgentDuringCare=urgentHelp&&reaction&&careIds.includes(reaction.action);
  if(toiletDistress)toiletMeal=null;
  if(!toiletDistress&&!urgentDuringCare)showingBunaToiletDistress=false;
  if(!helpAvailable)nextToiletHelpCueAt=0;
  if(reaction){
    advanceReaction(reaction.realTime?d/speed:d);
    if(urgentDuringCare&&!showingBunaToiletDistress&&!vitals.dead&&toiletHelpAvailable(weakened))waitForToiletHelp(0,true);
  }else if(toiletTrip?.rough)advanceToiletTrip(d/speed);
  else if(stage===3){
    if(!newPoisonNotice&&!pendingSpeech&&speechClock>=speechUntil+3)speakFinalPoison();
    return;
  }else if(newPoisonNotice){
    return;
  }else if(toiletTrip?.assisted){
    advanceToiletTrip(d);
  }else if(toiletDistress&&!isFutonWaking()){
    waitForToiletHelp(d,true);
  }else if(weakened||despair.active)advanceReducedActivity(d,weakened);
  else if(toiletTrip){
    advanceToiletTrip(d);
  }else if(toiletProtestPending){
    if(!pendingSpeech&&speechClock>=speechUntil){
      toiletProtestPending=false;
      startToiletTrip({protest:true});
    }
  }else if(afterglow){
    if(!isFutonWaking()&&!afterglow.step.toyTalk)advanceDistance(d);
    advanceAfterglow(afterglow.realTime?d/speed:d);
  }else if(!asleep&&toilet.urge>=toiletUrgeLimit&&!limbLossSpeechActive()){
    if(consumeDirtySheetCue(toilet))presentToiletAfterglow('dirtySheet',temperamentKeyFor(kind,individual)==='brazen');
    else if(needsToiletHelp())waitForToiletHelp(d);
    else startToiletTrip();
  }else if(!asleep&&!limbLossSpeechActive()&&speechClock>=speechProtectedUntil&&consumeToiletReminder(toilet,elapsed)){
    presentToiletReminder();
  }else if(resumeIdle){
    if(t>=resumeQuietSeconds){
      // Start the chosen distance response once, without replaying it on the next tick.
      distanceMode=currentDistanceBehavior().mode;
      enter(nextEmotionalState(behaviorIndex.guard));
    }
  }else{
    // Walking to bed consumes game time, but none of the sleep interval.
    const walkingToBed=states[current].key==='sleep'&&blanketPresent&&distanceMode==='neutral'
      &&beforePoisonStage<2&&!bedAsleep;
    if(!walkingToBed)stateTime+=d;
    attention=Math.max(0,attention-d);
    advanceDistance(d);
    const stateFinished=stateTime>currentStateDuration();
    const startedMoment=!asleep&&startIdleMoment(stateFinished);
    if(stateFinished&&!startedMoment)leaveSleepOrEnter(nextEmotionalState(),asleep?(bedAsleep?'sleep':'floor'):null);
  }
  advanceSaveClock(d);
}
function advanceSaveClock(seconds){
  if(vitals.dead)return;
  saveClock+=seconds;
  if(saveClock>5){saveClock=0;persist();}
}
function advanceEndSequence(seconds){
  if(toiletTrip?.rough)advanceToiletTrip(seconds);
  else if(lethalImpact){
    const impact=advanceLethalImpact(lethalImpact,seconds);
    x=impact.x;
    if(impact.y!==undefined)y=impact.y;
    if(impact.complete)finishRun();
  }else{
    deathAge+=seconds;
    if(deathAge>=vitalLimits.deathDisplaySeconds)showResults();
  }
}
function requestGameFrame(){
  if(frameQueued||document.hidden||frontScreen==='records'||frontScreen==='game'&&!$('end-screen').hidden)return;
  frameQueued=true;
  requestAnimationFrame(tick);
}
function tick(now){
  frameQueued=false;
  const dt=Math.max(0,Math.min((now-last)/1000,.1));
  last=now;
  const result=$('end-screen');
  if(document.hidden)return;
  if(frontScreen==='title'){titleArt?.advance(dt);requestGameFrame();return;}
  if(frontScreen!=='game'||!result.hidden)return;
  if(vitals.dead){
    if($('picker').hidden)advanceEndSequence(dt);
  }else if(!simulationBlocked())advanceSimulation(dt*speed);
  const view=sceneViewport(canvas.width,canvas.height);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#e6e3d5';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.setTransform(view.scale,0,0,view.scale,view.offsetX,view.offsetY);
  const foodFrame=feedingFrame(reaction);
  room(foodFrame);
  const ball=roomBallFrame(view);
  if(ball&&!ball.inFlight&&ball.y<y)painter.drawBall(ball.x,ball.y);
  mouse(view,foodFrame);
  if(ball&&(ball.inFlight||ball.y>=y))painter.drawBall(ball.x,ball.y);
  if(shelterOccludes())drawShelter();
  actionUI();
  const elapsedSecond=Math.floor(elapsed);
  if(displayedElapsedSecond!==elapsedSecond){
    displayedElapsedSecond=elapsedSecond;
    const elapsedText=stamp(elapsedSecond);
    setText('timer',elapsedText);
    setText('compact-timer',elapsedText);
  }
  requestGameFrame();
}
function resize(){
  const {width,height}=canvas.getBoundingClientRect();
  Object.assign(speechBounds,{roomWidth:width,roomHeight:height});
  fitSpeechBubble();
  const density=Math.min(devicePixelRatio||1,2);
  const pixelWidth=Math.round(width*density);
  const pixelHeight=Math.round(height*density);
  if(canvas.width!==pixelWidth)canvas.width=pixelWidth;
  if(canvas.height!==pixelHeight)canvas.height=pixelHeight;
}
function initialize() {
  titleArt=drawTitleArt($('title-art'));
  $('title-continue').onclick=()=>{
    if(hasCurrentIndividual()&&!vitals.dead)resumeCurrentGame();
  };
  $('title-result').onclick=openPreviousResult;
  $('title-start').onclick=()=>{
    setFrontScreen('game');
    openPicker();
  };
  $('title-records').onclick=()=>{
    setFrontScreen('records');observationView.open();$('observation-back').focus();
  };
  $('observation-back').onclick=openTitle;
  $('return-title').onclick=openTitle;
  $('end-title-back').onclick=openTitle;
  $('picker-title-back').onclick=openTitle;
  setNight(night);
  $('end-screen').hidden=true;
  $('end-retry').onclick=()=>{if(!viewingPreviousResult)performReset();};
  $('end-pick').onclick=()=>{
    $('end-screen').hidden=true;
    openPicker();
  };
  bindDialogKeyboard($('end-screen'),document,()=>[$('end-retry'),$('end-pick'),$('end-title-back')].filter(button=>!button.hidden),()=>{});
  isDetailsVisible=setupCompactUI(document,window,()=>{last=performance.now();});
  for(const a of knownActionIds)$(a).onclick=()=>interfere(a);
  $('returnBlanket').onclick=()=>interfere('restore');
  $('assistToilet').onclick=assistToilet;
  $('roughToilet').onclick=()=>interfere('roughToilet');
  $('cleanToilet').onclick=cleanToilet;
  for(const choice of pickupTypes){
    const b=document.createElement('button');
    b.className='option';
    b.setAttribute('data-pickup-type',choice.type);
    b.innerHTML=portraitSVG(choice.art)+`<strong>${choice.name}</strong><small>${choice.sub}</small><p>${choice.description}</p>`;
    b.onclick=()=>pickupIndividual(choice.type,b);
    $('options').append(b);
  }
  $('choose').onclick=()=>{
    if(vitals.dead)return;
    persist();
    openPicker();
  };
  $('picker-close').onclick=resumeCurrentGame;
  setPickupOptions($('custom-pickup-type'),pickupTypes.map(({type,name})=>[type,name]));
  for(const key of customPickupTraits){
    setPickupOptions($('custom-pickup-'+key),[['','お任せ'],['low','控えめ'],['normal','普通'],['high','強め']]);
  }
  $('custom-pickup-open').onclick=openCustomPickup;
  $('custom-pickup-back').onclick=leaveCustomPickup;
  $('custom-pickup-type').onchange=updateCustomPickupOptions;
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
  $('reset-cancel').onclick=()=>{
    $('reset-dialog').hidden=true;
    $('reset').focus();
  };
  $('reset-confirm').onclick=()=>performReset();
  bindDialogKeyboard($('reset-dialog'),document,()=>[$('reset-cancel'),$('reset-confirm')],()=>$('reset-cancel').onclick());
  $('reset').onclick=resetCurrent;
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(()=>{
    const {width,height}=$('speech').getBoundingClientRect();
    Object.assign(speechBounds,{width,height});
    fitSpeechBubble();
  }).observe($('speech'));
  $('pause').onclick=()=>{
    if(vitals.dead)return;
    setPaused(!paused);
    savePlayback();
  };
  $('speed').onclick=()=>{
    if(vitals.dead)return;
    setSpeed(speed===1?2:1);
    savePlayback();
  };
  $('light').onclick=()=>{
    if(vitals.dead||isEatingToiletMark())return;
    const sleepMode=isFloorSleep()&&!afterglow&&!reaction&&!despair.active&&!outdoor.active?'floor':sleepingInFuton();
    resumeIdle=false;
    setNight(!night);
    if(outdoor.active){
      const presentation=currentOutdoorPresentation();
      if(!paused){clearSpeechTiming();speakOutdoorState(true);}
      if(speechClock>=outdoorToiletNoticeUntil)presentActivity(presentation.text,outdoorObservationKey(presentation),true);
      persist();return;
    }
    if(isPoisonImmobile()){presentActivity(night?'部屋が暗くなった。':'部屋が明るくなった。');return;}
    if(isFutonWaking()||weakenedByHunger()||toiletTrip)return;
    if(night&&sleepMode)return;
    if(sleepMode){
      leaveSleepOrEnter(behaviorIndex.stretch,sleepMode);
      return;
    }
    const sleepTransition=nightSleepTransition({night,blanketPresent,reaction,afterglow,despairActive:despair.active,distanceMode:currentDistanceBehavior().mode,key:states[current].key,stateTime,duration:states[current].duration});
    if(sleepTransition.ready){
      distanceMode='neutral';
      stateTime=sleepTransition.stateTime;
    }
    if(!paused){
      if(despair.active){presentDespair(true);return;}
      if(afterglow){afterglow=null;enter(current);}
      speak(kind==='red'?(night?'クリャイ！ ミャンミャ、イナイ……シャミシ……':'ア……アカリュイ！'):night?'……クラ……ネンネ？':'ア……アカルイ……');
      presentActivity(night?'部屋が暗くなった。':'部屋が明るくなった。');
    }
  };
  canvas.onclick=e=>{
    if(commandsBlocked()||attention>0)return;
    const r=canvas.getBoundingClientRect(),
    view=sceneViewport(r.width,r.height),
    mx=(e.clientX-r.left-view.offsetX)/view.scale,
    my=(e.clientY-r.top-view.offsetY)/view.scale;
    const { width, height } = currentCharacterDimensions(currentPose(kind,states[current].key));
    if(Math.abs(mx-x)<width/2+8&&my>y-height-8&&my<y+12){
      if(isPoisonImmobile()){
        speakFinalPoison();
        presentActivity(poisonSymptoms[3].text);
        return;
      }
      if(weakenedByHunger()){attention=6;presentHungerWeakness();return;}
      if(despair.active){presentDespair();return;}
      if(afterglow){
        afterglow=null;
        enter(current);
      }
      resumeIdle=false;
      attention=6;
      const key=states[current].key;
      const tapKey=key==='sleep'&&blanketPresent&&!atFutonTarget(distanceTarget())?'walk':key;
      speak(chooseReply(tapReplyCandidates(tapKey,kind,individual)));
      presentActivity('こちらの気配に反応して声を出した。');
    }
  };
  document.addEventListener('visibilitychange', ()=>{
    last=performance.now();
    persist();
    requestGameFrame();
  });
  window.addEventListener('pagehide', persist);
  if(!logs.length){
    logs=[{
      time:0,
      text:'路地裏で拾った白鼠種を、空き部屋に連れてきた。'
    }]
  }
  updateProfile();
  $('picker').hidden=true;
  journalView.renderLog(logs);
  journalView.renderHighlights(highlights);
  openTitle();
}
initialize();
