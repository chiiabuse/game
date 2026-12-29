import { yanpaaLine } from './yanpaa-dialogue.js';
import { startYanpaaFeed, yanpaaFrame, drawYanpaaSubject, drawYanpaaBowl, yanpaaQuantity } from './yanpaa-feed.js';
import { isWhiteInfant } from './infant-kind.js';
import { ageCommandPosture, ageingCareFace, ageingCommandText } from './ageing-care.js';
import { ageRestPose, lifePresentation, lifeSpeechOpacity } from './life-motion.js';
import { ageingStage, lifespanSeconds, lifeMinute, lifeSignDuration, lifeSignText, lifeSignLine, lifeEnding, lastLifeLine, recordLifeEvent, recordExposure, lyingStillAt, lastBreathAt, lifespanResultAt } from './lifespan.js';
import { createWindowVisits } from './window-visits.js';
import { $, setText, setDisabled, setHidden } from './ui-elements.js';
import { commandGesture, furnitureFrame } from './command-gestures.js';
import { usesCarryTransfer, carryTransfer, heldForCare, beginTransfer, beforeDeparture, siblingApproach, mealPosition, advanceTransfer } from './gentle-carry.js';
import { arrivalMotion } from './daily-motion.js';
import { mildLines, mildVisitStage, outdoorDistress, seasonLine, windowReaction, windowScenery, weatherLines, readOutsideMemory } from './season-dialogue.js';
import { heatPresentation } from './summer-heat.js';
import { advanceSeasonVisit, newSeasonVisit, seasonDurations, petalDelightAt, nutFoundAt, nutBiteAt, nutFinishedAt } from './season-activity.js';
import { seasonActionFrame, mildSpeechFrame, mildIdleFrame } from './season-motion.js';
import { spokenText } from './speech-text.js';
import { eventSchedule, eventForSeason, readEventActivity, readEventGift, giftReaction } from './events/event-manager.js';
import { calendarSeason, savedSeason, outdoorRulesFor } from './season.js';
import { createSeasonPicker } from './season-picker.js';
import { profileActivity } from './profile-activity.js';
import { profileWalker, walkingProfile } from './profile-walk.js';
import { searchDistanceFraction } from './search-motion.js';
import { quietRebuff, roomExpression } from './expression-scenes.js';
import { gestureAvailable } from './expression-catalog.js';
import { inNewbornPeriod, youngestDependent, besideNewborn, newbornDestination, advanceCradle, cradleLayout, cradleMotion, supportingSide, setNewbornDown } from './newborn-carry.js';
import { washingLayout } from './washing-art.js';
import { isApologyLine, walkStopDistance, reachingForCrumb } from './ordinary-motion.js';
import { roomActivityKey, resolveRoomMotion, roomStride } from './room-motion.js';
import { bunaUtterance, dialogueKind, bunaPose } from './buna-species.js';
import { startStillbirth, stillbirthStep, stillbirthHold, farewellLayout, grievingPose, lossPauseTime } from './stillbirth.js';
import { applyBirthOutcome, birthFarewell } from './birth-outcome.js';
import { planWelcome, welcomeStage } from './white-buna.js';
import { deliveryMotionAge, changedCareNames, applyInfantImpact, birthReleaseAt, removeChild, birthGroup, newbornNames, pregnancyRules, deliveryAge, pregnancyStageAt, pregnancyHungerFactor, birthTiming, beginDelivery, registerBirth, canConceiveAgain, endPregnancyTrip, deliveryPhase } from './family.js';
import { despairTripLines, tripAwayLines, tripReturnLines, bunaSecretReturnLines, pregnancyLines, birthRemark, deliveryLine } from './family-dialogue.js';
import { takeCryCue, newbornSound, babyVoices, queueLastCall, queueBabySound, tickBabySounds } from './infant.js';
import { planGuard, guardContact, advanceGuardPreparation, guardDrop, guardLossStep, guardCue } from './baby-guard.js';
import { shieldLook, guardMotion, paintGuardChild, prepareGuardImages } from './guard-painter.js';
import { crushPlan, crushDuration, crushHitAt, crushMother } from './infant-crush.js';
import { showBabyChoices, formulaActivity } from './baby-picker.js';
import { removalLine, missedHugByVoice } from './parenting-lines.js';
import { startFormula, paintFormula, formulaReplyAt, formulaEnd } from './formula.js';
import { canDrinkFormula, formulaControls, applyChildLoss, removalLines, careRules, careEligible, dueChild, updateInfants, finishMilk, chooseCare, careWords, neglectWords, noticeDeaths } from './parenting.js';
import { followMother, planRebuff, rejectedChild, rebuffTarget, rebuffContact, strikeFlight, tossTiming, rebuffDuration, rebuffWords } from './neglect.js';
import { bunaDeliveryLayout, standardBirthOrigin, bunaBirthOrigin, idleFloorY, routeAroundStillbirths, indoorDeliveryX, readFloorBear, familyBearSpot, childPropPenalty, prepareRejection, rejectionMotion, prepareStillbirthCast, stillbirthCast, cotFor, rebuffMotion, settleRejection, advanceChildPositions, childLocation, familyLayout } from './family-layout.js';
import { canStartle, prepareCrushImages, paintCrush, removalGripAt, removalReleaseAt, removalVanishAt, removalFinishAt, paintRemoval, paintFamily, drawChildren, drawEmerging, positionInfantBubble } from './family-scene.js';
import { selectCommandTab, resetCommandScroll, setupCompactUI, showOutdoorCommands } from './compact-ui.js';
import { idleJikuTopic, jikuSpeech } from './jiku-dialogue.js';
import { canStartJikuCommand, jikuContact, jikuLaunch, jikuLanding, jikuLandingReply, jikuCommandDuration, jikuDuration, tryStartJiku, interruptJiku, updateJikuAction, saveJiku } from './jiku-action.js';
import { chooseSleepMoment, sleepingMotion, sleepMomentDuration } from './sleep-moment.js';
import { babyHeroSteps, babyHeroFrame, heroPlaySteps, heroPatrolProgress, isHeroPatrol } from './hero-play.js';
import { renderSubjectState } from './subject-state-view.js';
import { temperatureCollapseDamage, severeTemperatureDamage, collapseLines, shiverOffset, advanceOutdoorState, outdoorPresentation, outdoorColdLines, outdoorRequests, outdoorReturnReaction, finishOutdoorToiletMeal, depositOutdoorToilet } from './outdoor-state.js';
import { outdoorWindow, outdoorDelivery, outdoorDeliveryY, drawOutdoorScene, drawIndoorOutdoorItems } from './outdoor-scene.js';
import { disciplineFoodLines, createFeedingApproach, feedingFrame, feedingEatSeconds } from './feeding.js';
import { adverseReplyCandidates, idleReplyCandidates, attachmentReplyCandidates, careReplyCandidates, commandReplyLines, tapReplyCandidates } from './reply-candidates.js';
import { itemSceneFor, itemSceneDialogue } from './item-dialogue.js';
import { clapAnticipationReply } from './temperament-dialogue.js';
import { renderSpeechBubble, resolveSpeechPresentation, speechTiming } from './speech-presentation.js';
import { createDeathPresentation } from './death-presentation.js';
import { ballFloorY, ballRadius, ballPlayOutcome, ballPlayReplyLines, visibleBallX, rollBallClear, createBallMotion, ballMotionFrame } from './ball-play.js';
import { createKickFlight } from './kick-motion.js';
import { capeReply, capeActionText } from './cape.js';
import { sasumataDrawScale, sasumataHand, sasumataReply, sasumataActionText, sasumataThreatLines, sasumataPlaySteps, sasumataPlayFrame } from './sasumata.js';
import { isThreatening, threatLines } from './threat-pose.js';
import { updateNannareDancePlan, nannareDanceStep, makeNannareStep } from './nannare-dance.js';
import { initialCharacterPosition, createCommandDisplacement, boundedCommandFrame } from './command-movement.js';
import { attackTiming, attackMotionFrame, clapTiming, defaultOpeningDuration, commandInputDelays, reactionInputReady } from './impact-timing.js';
import { finishChoking, finishNaturalDeath, finishChildbirthDeath, vitalLimits, drawInitialHunger, physicalActionDamage, applyVitalAction, advanceVitals, startPoisonCountdown, poisonStage, applyToiletMeal, applyBunaToiletDeath, deathCauseInfo, hungerMoment, hungerStage, hungerRequestThreshold, hungerWeakness, isHungerWeakened, canEatToiletMarkFromHunger, hungerWeaknessFace } from './vital-state.js';
import { poisonSymptoms, finalPoisonLines, immobileCommandResponses } from './poison-dialogue.js';
import { hasUsableArm, limbs, curlPart, limbName, pickRemainingPart, supportsLimbLoss, allBodyParts, limbLossLine, limbLossDescription } from './limb-loss.js';
import { createLethalImpact, advanceLethalImpact } from './death-sequence.js';
import { addRunHighlight, jikuLossText } from './run-highlights.js';
import { createSpeechEvents } from './speech-events.js';
import { waitsForContact } from './sound-effects.js';
import { bindGameVoice } from './voice-player.js';
import { createSpeechHistory } from './speech-history.js';
import { createJournalView } from './journal-view.js';
import { createEndScreen } from './end-screen.js';
import { renderSubjectProfile } from './subject-profile.js';
import { createObservationBook } from './observation-book.js';
import { createObservationView } from './observation-view.js';
import { drawTitleArt } from './title-art.js';
import { bindNoticeReview, requireNoticeConsent } from './start-notice.js';
import { bindReleaseHistory } from './release-history.js';
import { nextRepeatStreak } from './action-repeat.js';
import { individualInitialEmotions } from './individuality.js';
import { memoryCareCandidates, rememberEvent, softenEventMemory, fadeEventMemory, recallEvent } from './event-memory.js';
import { bindDialogKeyboard } from './dialog-keyboard.js';
import { readJiku, advanceJiku, readProfileSnapshot, profileFormKind, resolveProfileForm, createBehaviorStates, createReliefMemory } from './profile-state.js';
import { resolveDisplayedFace, resolveIdleFace, resolvePose, automaticPoseFaces } from './display-policy.js';
import { createRoomPainter, feedingBowl, waterDish, drawWaterDish } from './room-painter.js';
import { sceneViewport, visibleSceneBounds, createRoomCamera, familyFocus } from './scene-viewport.js';
import { createBalanceValuesView } from './balance-values-view.js';
import { enterDespair, advanceDespairState, isSevereDespair, despairLines, despairCareLines, despairRecoveryMoment } from './despair-state.js';
import { chooseApproachLine } from './approach-dialogue.js';
import { chooseWeighted } from './random-choice.js';
import { commandReplyCandidates, rememberCommandReply } from './command-reply-variety.js';
import { dialogueFace, faceTones, characterVoice, softenModestRequests } from './dialogue-policy.js';
import { favoriteReunion, favoriteExchange, favoriteReaction, favoriteSearchChance, favoriteSearchStep, withBabyPrefix, favoriteDebut, favoriteLine, advanceAttachment, groomingStep, femaleMomentAllowed, toySleepChance, toyTalkFace, toyTalkSteps, finishToyTalk, lossAttachmentScale, pochetteIsWorn } from './item-attachment.js';
import { windowSteps, windowViewStep, drinkingSteps, planAfterglow, satisfiedSongStep, toiletAfterglowStep, toiletSceneLines, modestToiletMissFace } from './afterglow-plan.js';
import { reactionDescription, reactionOpeningText, reducedReactionText, commandWindupText, actionTitle } from './reaction-description.js';
import { profiles, careIds, actionIds, extraActions } from './game-data.js';
import { readSave, writeSave, removeSave, readSelected, writeSelected, readRoomNight, writeRoomNight, writeCustomPickupSettings, readLastResult, writeLastResult } from './storage.js';
import { actionEmotionValues, hateAfterTreatment, settledEmotionValues } from './emotion-core.js';
import { eatsCrumb } from './crumb-motion.js';
import { isFingerSucking, isCrumbActivity } from './profile-data.js';
import { createCanvasPainter } from './canvas-painter.js';
import { drawWindowVisitor, createCharacterPainter, characterDimensions, bunaToiletPosition, loweredHeadPosition, drinkingPosition } from './character-painter.js';
import { futonCenter } from './futon-sleep-art.js';
import { idleStateCandidates, idleDistanceBehavior, distanceNarration, idleItemPlan, recentItemWeights, nightSleepTransition } from './behavior-policy.js';
import { temperamentKeyFor } from './temperament.js';
import { scoldFace, scoldReactionFor, scoldSceneType, isScoldedPride, isToiletScoldContext } from './scold-reaction.js';
import { createToiletTrip, advanceToiletTripMotion, toiletDepositTime, toiletStrainFrame, isToiletTripApproaching, toiletPressPhase, roughToiletPressFrame, roughToiletTiming, learnToiletFromScold, addToiletUrge, drawInitialToiletUrge, toiletUrgeLimit, bunaToiletTiming, advanceBunaToiletWait, shouldProtestToilet, depositToiletMark, consumeDirtySheetCue, consumeToiletReminder, hasToiletMarks, toiletDirtEffect, toiletCleanupFor, clearToiletMarks, toiletMealTiming, scheduleDespairMeal, isDespairMealReady, nearestToiletMark, approachToiletMeal, finishToiletMeal } from './toilet-state.js';
import { pendingPickup, showPickupChoices, installPickupPicker } from './pickup-view.js';
import { positionSpeechBubble, setSpeechRoomSize, observeSpeechSize } from './speech-layout.js';
import { createCommandView, allowedOutside } from './command-view.js';
import { currentActivityText, resizeActivity, renderActivityText, renderVitalLabels, renderElapsedTime } from './room-status-view.js';

// Single simulation instance. Pure calculations and drawing live in their own modules.
const canvas = $('room');
const ctx = canvas.getContext('2d');
const painter = createCanvasPainter(ctx);
const drawCharacter=createCharacterPainter(ctx,painter,null,false,currentOutfit);
const renderEndScreen=createEndScreen(document);
const journalView=createJournalView(document,stamp);
const speechHistory=createSpeechHistory(document,stamp);
const speechEvents=createSpeechEvents(speechHistory);
const gameVoice=bindGameVoice(document,speechEvents,()=>simulationBlocked()||!$('end-screen').hidden,
  event=>({reaction,afterglow,lethal:lethalImpact,reply:lastReply,speaking:speechClock<speechUntil,
    actionOwner:event&&event.childId==null?voiceActionOwner(event):null}),()=>speed);
const effects=gameVoice.effects;
let restoringSpeech=false;
const deathPresentation=createDeathPresentation(document);
const observationBook=createObservationBook({getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)},window);
const observationView=createObservationView(document,observationBook);
let frontScreen='title';
let titleArt=null;
let gameSessionStarted=false;
const { drawShelter, drawMovingShelter, drawRoom } = createRoomPainter(ctx,painter,()=>document.createElement('canvas'),drawWindowVisitor);
let windowVisits=createWindowVisits();
const knownActionIds=new Set([...actionIds,'poisonFeed','disciplineFeed','cape','takeCape','sasumata','takeSasumata','leaveOutside','bringInside','takeBox','returnBox','discardBaby','pluck']);
// A profile may omit a retired behavior, so resolve slots from its actual state list.
let behaviorIndex;
function supportsSasumata(){
  const original=selected||kind;
  return original==='evil'||original==='normal';
}
const stateDependentActions={
  cape:()=>!capePresent&&!currentOutfit(),
  takeCape:()=>capePresent&&!currentOutfit(),
  pluck:()=>supportsLimbLoss(kind)&&(vitals.missingLimbs&allBodyParts)!==allBodyParts,
  leaveOutside:()=>!outdoor.active,
  bringInside:()=>outdoor.active&&!pregnancy?.trip,
  sasumata:()=>supportsSasumata()&&!sasumataPresent,
  takeSasumata:()=>supportsSasumata()&&sasumataPresent,
  assistJiku:jikuCommandAvailable,
  roughJiku:()=>jikuCommandAvailable(true),
  roughToilet:()=>kind==='buna',
  yanpaaFeed:()=>!isPoisonImmobile()&&hasToiletMarks(toilet),
  formulaMilk:()=>!!pregnancy?.children.some(c=>canDrinkFormula(pregnancy,c)),
  discardBaby:()=>!!pregnancy?.children.some(c=>!c.away),
  takeBox:()=>boxPresent,
  returnBox:()=>!boxPresent,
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
const {renderCommands,bindCommandActions}=createCommandView(ordinaryActionIds,stateDependentActions,actionAvailable);
let selected = readSelected(profiles);
const initialSlot=selected||'evil';
const initialSave=readSave(initialSlot);
observationBook.restoreDiscoveries(selected?initialSave.discoveries:null);
let {
  kind,profile,individual,vitals,elapsed,clockOffset,logs,seen,toyPresent,ballX,pochettePresent,capePresent,sasumataPresent,boxPresent,blanketPresent,
  bedOffset,actionCounts,repeatStreak,emotions,despair,toilet,jiku,pregnancy,outdoor,itemAttachment,eventMemory,highlights,finalScene,lifespan
}=readProfileSnapshot(initialSave,initialSlot);
let receivedGift=readEventGift(initialSave.eventGift);
let eventActivity=readEventActivity(initialSave.eventActivity,elapsed);
let lifeSpeaking=false;
let lastResult=readLastResult(profiles);
if(!lastResult&&selected&&vitals.dead){
  lastResult={originalKind:selected,save:readSave(selected)};
  writeLastResult(lastResult);
}
let viewingPreviousResult=false;
const renderBalanceValues=createBalanceValuesView(document,()=>({emotions,despair,toilet,jiku}));
let paused = false;
const playbackSpeeds=[1,2,4];
let speed = 1;
let night = readRoomNight();
let season=savedSeason(initialSave.season);
// The title and fresh starts share the same lighting. Resuming keeps the saved room.
function initialRoom(){
  const now=new Date();
  const localSeason=calendarSeason(now);
  const roomEvent=currentRoomEvent(localSeason,{now:now.getTime(),initial:true});
  return {
    season:roomEvent?.season??localSeason,
    night:roomEvent?.initialNight??false,
    roomEvent
  };
}
function currentRoomEvent(roomSeason=season,{now,initial}={}){
  return eventForSeason(roomSeason,now,initial);
}
function currentOutfit(){
  if(!receivedGift?.worn)return;
  const gift=currentRoomEvent()?.gift;
  if(gift?.id===receivedGift.id)return gift.outfit;
}
function availableGift(roomEvent){
  return outdoor.active?undefined:roomEvent?.gift;
}
function giftBlocked(){
  // A stillbirth hold only exists during pregnancy.loss.
  return isPoisonImmobile()||!!pregnancy?.loss||!!pregnancy?.lossPause;
}
let changingLighting=false;
const seasonPicker=createSeasonPicker(document,{
  state:()=>({season,night,outside:outdoor.active,locked:seasonLocked()||otherDialogOpen()||!$('details-scrim').hidden||$('despair-help').open===true}),
  choose(nextSeason,nextNight){
    stopLifeSign();
    // Only the final lighting should wake a sleeper or trigger an outdoor reply.
    season=nextSeason;
    if(night!==nextNight){
      changingLighting=true;
      try{changeLighting(nextNight);}
      finally{changingLighting=false;}
    }else seasonPicker.render(season,night);
    persist();
  }
});
seasonPicker.render(season,night);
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
const roomCamera=createRoomCamera(canvas,$('window-zoom'),$('window-zoom-label'),outdoorWindow,requestGameFrame);
function subjectFocus(){
  return outdoor.active?{x:outdoorWindow.characterX,y:outdoorWindow.characterY-60}:
    {x,y:y-currentCharacterDimensions().height/2};
}
function initialFocus(){
  if(outdoor.active)return roomCamera.windowCenter();
  if(!pregnancy?.children.length||pregnancy.delivery||vitals.dead)return subjectFocus();
  const layout=liveFamilyLayout()??null;
  return familyFocus(subjectFocus(),pregnancy.children,layout,child=>currentChildPosition(child,layout));
}
function focusChild(pos,onlyOutside=false){
  roomCamera.focus({x:pos.x,y:pos.y-38*(pos.scale??1)},onlyOutside);
}
let speechClock=0;
let outdoorNoticeUntil=0;
let collapsePresented=false,shiverUntil=0;
let outdoorToiletTrip=null;
let speechUntil=0;
let apologyStarted=null;
let speechProtectedUntil=0;
let pendingSpeech=null;
let speechFace=null;
let eventSpeechOwner=null;
let scoldChildId=null;
let outdoorSpeechMotion=null;
let nursingSpeechSource=null;
let speechIsRedCry=false;
let speechIsLimbLoss=false;
let lastBunaUtterance='';
let lastReply=null;
let recentUtterances=[];
let saveClock = 0;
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
let pendingIdleArrival=null;
let afterglow=null;
let pendingFutonSleepSpeech=false;
let sleepEpisode=null;
let sleepMotherCalled=false;
let bedCompanion=false;
let poisonSpeechUntil=0;
let reaction=null;
// Brief feedback for operations without a reaction or an afterglow. Never saved.
let quietCommand=null;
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
const windowCooldown=60,windowPriorityDelay=180;
let nextWindowAt=0,nextGroomAt=0;
const recentItemTypes=[];
const scoldedPrideUntil=new Map();
let nextToiletHelpCueAt=0;
let showingBunaToiletDistress=false;
function showResults(){
  gameVoice.stop();
  viewingPreviousResult=false;
  deathPresentation.hideSpeech();
  $('game-main').inert=true;
  const scene=finalScene||{x,y,night:false,crumbsEaten:false};
  renderEndScreen({
    profile,individual,elapsed,clockOffset,emotions,vitals,jiku,pregnancy,itemAttachment,actionCounts,highlights,logs,despair,kind,originalKind:selected||kind,
    finalScene:scene,season,eventGift:receivedGift,toyPresent,pochettePresent,capePresent,sasumataPresent,boxPresent,blanketPresent,bedOffset,ballX,toiletMarks:toilet.marks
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
  renderEndScreen({...snapshot,eventGift:readEventGift(lastResult.save.eventGift),season:savedSeason(lastResult.save.season),originalKind:lastResult.originalKind,previousResult:true,
    finalScene:snapshot.finalScene||{x:origin.tx,y:origin.ty,night:false,crumbsEaten:false,pose:'collapsed'},
    toiletMarks:snapshot.toilet.marks},stamp);
}
function captureFinalScene(x,y){
  // In an ended run, worn records what was visible at death, even if the event
  // ends before the results open. Lifespan captures just before marking death.
  if(receivedGift?.worn&&!currentOutfit())receivedGift={...receivedGift,worn:false};
  return {...(outdoor.active?{outdoors:true}:{}),x,y,night,crumbsEaten:crumbsEaten(),pose:kind==='buna'&&(lastLivingPose==='supine'||vitals.cause==='toiletBlocked'||vitals.cause==='childbirth')?'supine':'collapsed'};
}
function crumbsEaten(){
  return isCrumbActivity(kind,states[current].key)&&stateTime>=6;
}
function finishRun(){
  if(roomCamera.zoomed)roomCamera.focus(subjectFocus(),true);
  formula=null;
  removal=null;
  if(pregnancy){
    if(pregnancy.loss?.cot!=null)stopStillbirth();
    // Only natural death in bed preserves the shared quilt.
    stoppedLayout=liveFamilyLayout();
    if(finalScene?.sleep!=='bed')stoppedLayout?.forEach(pos=>pos.bed=false);
    delete pregnancy.guardLoss;
    delete pregnancy.lossPause;
    pregnancy.delivery=null;pregnancy.loss=undefined;pregnancy.care=undefined;
  }
  voices=babyVoices();
  setHidden('baby-speech',true);
  interruptJiku(jiku,elapsed);
  // Lethal state has already been latched by vital-state; never schedule another reaction.
  presentPendingLossReport();
  elapsed=vitals.diedAt;
  updateElapsedClock();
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
  if(vitals.cause==='lifespan'){
    const line=lifeSpeech(60);
    presentLastBreath(line);
    speechEvents.lastWords(journalTime(),kind,line);
    persist();
  }else{
    const line=deathPresentation.showDeath(false,kind);
    speechEvents.death(journalTime(),kind,line);
    presentActivity(deathCauseInfo(vitals.cause).log);
  }
  actionUI();
}
function restoreEndedRun(){
  lethalImpact=null;
  if(vitals.cause==='lifespan'&&lifespan?.age<lifespanResultAt){
    finalScene??=captureFinalScene(x,y);
    x=finalScene.x;y=finalScene.y;
    if(finalScene.sleep)current=behaviorIndex.sleep;
    stoppedLayout=taskFamilyLayout();
    // Reuse the original words even for a saved farewell from an earlier release.
    const latest=speechHistory.save()[0];
    presentLastBreath(latest&&!latest.childKind?latest.text:lifeSpeech(60));
    if(lifespan.age>=lastBreathAt)showActivity(deathCauseInfo('lifespan').log);
    actionUI();
    return;
  }
  deathAge=vitalLimits.deathDisplaySeconds;
  reaction=null;afterglow=null;attention=0;
  deathPresentation.showDeath(true);
  showActivity(deathCauseInfo(vitals.cause).log);
  showResults();
  actionUI();
}
function vitalUI(){
  renderVitalLabels(vitals);
  renderBalanceValues();
}
function weakenedByHunger(){
  // Hunger still accumulates in despair, but its weakness behavior takes over only after recovery.
  return !despair.active&&isHungerWeakened(vitals.hunger);
}
function describeReducedActivity(fallback,recordEntry){
  const text=reducedReactionText(reaction?.action,fallback);
  if(recordEntry)presentActivity(text);
  else showActivity(text);
}
function describeHungerWeakness(recordEntry=false){
  describeReducedActivity(hungerWeakness.text,recordEntry);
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
  const candidates=careReplyCandidates({base,action,phase,kind,emotions,baby:profile.baby,individual,canRelieve,remembered,scene});
  const meal=reaction?.action===action?reaction.meal:null;
  const reply=chooseReply(meal?candidates.map(item=>({
    ...item,text:item.tone==='happy'&&phase===meal.happyPhase?meal.line:meal.voice(item.text)
  })):candidates);
  if(reply.tone==='relieved'){
    reliefMemory.threatened=false;
    reliefMemory.cooldown=60;
    reliefMemory.until=t+12;
    recordRunHighlight('relieved');
  }
  return reply;
}
function changeEmotions(action,count,lossScale=1,favorite=false,meal=null){
  Object.assign(emotions,actionEmotionValues(emotions,action,count,kind,individual,lossScale,profile.baby,favorite,meal));
}
function despairReply(action){
  const lines=careIds.includes(action)?despairCareLines(action):despairLines(profile.baby);
  const meal=reaction?.action===action?reaction?.meal:null;
  return chooseReply(lines.map(text=>({text:meal?meal.voice(text):text,tone:'despair',weight:1})));
}
const despairActivity='伏せたまま、涙目でかすかに笑い、力なく声を漏らしている。';

function presentDespair(recordEntry=false){
  if(bunaToiletDistressed()){waitForToiletHelp(0,true);return;}
  describeReducedActivity(despairActivity,recordEntry);
  speak(despairReply(),4,{tone:'despair'});
}
function isPoisonImmobile(){
  return poisonStage(vitals,elapsed)===3;
}
function advanceDespair(d,followUpAction){
  if(isPoisonImmobile())return;
  if(paused||vitals.dead||isEatingToiletMark())return;
  if(pendingLossDespair())return;
  handleDespairEvent(advanceDespairState(despair,emotions,d,followUpAction));
}
function handleDespairEvent(event){
  updateNannareDancePlan(despair,kind,vitals.missingLimbs);
  // A countdown that begins during the loss dance has already had its dance.
  if(afterglow?.lossDance&&despair.nannare)despair.nannare.done=true;
  if(!event)return;
  // These sequences keep their own speech while emotional state still changes.
  if(isTemperatureImmobile()||isPoisonImmobile()||pregnancy?.guardLoss||reaction?.action==='yanpaaFeed'||reaction?.trick){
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
  advanceAttachment(itemAttachment,individual,d,toyPresent&&!outdoor.active,
    pochettePresent&&(!outdoor.active||pochetteIsWorn(kind,profile.baby)),
    sasumataPresent&&!outdoor.active,capePresent);
  reliefMemory.cooldown=Math.max(0,reliefMemory.cooldown-d);
  if(reliefMemory.threatened&&emotions.fear<25){
    reliefMemory.calmTime+=d;
    if(reliefMemory.calmTime>30)reliefMemory.threatened=false;
  }
}
function attachmentReplies(action){
  return attachmentReplyCandidates(action,reaction,profile.baby);
}
// Shared physical constraints only. Each activity keeps its own mood and time rules.
function indoorMomentAllowed(){
  return !outdoor.active&&!despair.active&&!weakenedByHunger()&&vitals.poisonDeadline===undefined
    &&!toiletTrip&&!toiletMeal&&!toiletProtestPending&&toilet.urge<toiletUrgeLimit&&!limbLossSpeechActive();
}
function femaleMomentReady(){
  return individual.sex==='female'&&!profile.baby&&!night&&indoorMomentAllowed();
}
function favoriteHeld(){
  switch(itemAttachment.favorite){
    case 'kumacha':return toyPresent;
    case 'pochette':return pochettePresent;
    case 'sasumata':return sasumataPresent;
    case 'cape':return capePresent;
    default:return false;
  }
}
function canStartFavoriteMoment(){
  return !night&&!paused&&!reaction&&!afterglow&&attention<=0&&!vitals.dead
    &&states[current].key!=='sleep'&&speechClock>=speechProtectedUntil&&indoorMomentAllowed();
}
function startFavoriteSearch(){
  const item=itemAttachment.favorite;
  if(!itemAttachment.announced||favoriteHeld()||elapsed<itemAttachment.nextSearchAt)return false;
  if(!canStartFavoriteMoment())return false;
  if(!itemAttachment.searchPending&&Math.random()>=favoriteSearchChance(eventMemory[item].strength))return false;
  const step=favoriteSearchStep(item,kind,individual,vitals.missingLimbs);
  itemAttachment.searchPending=false;
  itemAttachment.nextSearchAt=elapsed+20;
  const context=characterMotionContext(step.pose);
  const range=kind==='buna'?90:profile.baby?140:180;
  const delta=createCommandDisplacement(context,x>450?-range:range,y>490?-45:45);
  const target={x:x+delta.x,y:y+delta.y,mode:'neutral'};
  afterglow={action:'favoriteSearch',steps:[step],index:0,age:0,approachRoute:{x,y,target}};
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startFavoriteDebut(){
  const item=itemAttachment.favorite;
  if(!item||itemAttachment.announced||!favoriteHeld()||!canStartFavoriteMoment())return false;
  // Searching after a loss is allowed even when the individual is upset.
  if(emotions.fear>=35||emotions.hate>=45)return false;
  const step=favoriteDebut(item,kind,individual,vitals.missingLimbs);
  itemAttachment.announced=true;
  updateProfile();
  recordRunHighlight('favoriteDebut');
  emotions.satisfaction=Math.min(100,emotions.satisfaction+10);
  emotions.hate=Math.max(0,emotions.hate-5);
  emotions.fear=Math.max(0,emotions.fear-5);
  afterglow={action:'favoriteDebut',steps:[step],index:0,age:0};
  stateTime=0;
  showAfterglowStep();
  persist();
  return true;
}
function startGroomMoment(){
  if(t<nextGroomAt||paused||vitals.dead||reaction||afterglow||emotions.hate>=45||emotions.fear>=35
    ||!femaleMomentReady()||!femaleMomentAllowed('groom',{kind,missingLimbs:vitals.missingLimbs})||Math.random()>=.1)return false;
  nextGroomAt=t+60;
  afterglow={action:'groom',steps:[groomingStep(!brazenParent())],index:0,age:0};
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startItemMoment(){
  if(night||outdoor.active)return false;
  const allowFemaleMoments=femaleMomentReady();
  if(!(toyPresent||pochettePresent||capePresent||sasumataPresent))return false;
  const stage=poisonStage(vitals,elapsed);
  if(stage>=2)return false;
  if(vitals.dead||weakenedByHunger()||reaction||afterglow||paused||despair.active||emotions.hate>=45)return false;
  const plan=idleItemPlan({allowFemaleMoments,kind,baby:profile.baby,toyPresent,pochettePresent,capePresent:capePresent&&!currentOutfit(),sasumataPresent,missingLimbs:vitals.missingLimbs,night,individual,itemAttachment,emotions,poisoned:stage>0});
  const candidates=plan.candidates.filter(({step})=>t>=(scoldedPrideUntil.get(step.type)??0));
  if(!candidates.length||Math.random()>plan.probability)return false;
  recentItemWeights(candidates,recentItemTypes);
  const {step:choice,favoriteItem}=chooseWeighted(candidates);
  recentItemTypes.unshift(choice.type);
  if(recentItemTypes.length>2)recentItemTypes.pop();
  const hero=choice.type==='heroPlayPrepare',babyHero=choice.type==='babyHeroPrepare';
  let steps=[choice];
  if(choice.type==='toyTalkPrepare')steps=toyTalkSteps(choice,kind,individual);
  else if(babyHero)steps=babyHeroSteps(choice,kind,individual);
  else if(hero)steps=heroPlaySteps(choice);
  else if(choice.type==='sasumataPlayPrepare')steps=sasumataPlaySteps(choice);
  if(favoriteItem){
    const target=choice.type==='sasumataPlayPrepare'?steps.at(-1):steps.find(step=>step.lines.length);
    if(target)target.favoriteItem=favoriteItem;
    steps.at(-1).favoriteCompletion=true;
  }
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
  playNannareStep(step);
  return true;
}
function playNannareStep(step,lossDance,saved){
  if(despair.nannare)despair.nannare.done=true;
  afterglow={action:'nannare',steps:[step],index:0,age:saved?.age??0,lossDance};
  stateTime=0;
  if(!saved){showAfterglowStep();return;}
  // Restore the visible step without drawing another line or recording a second event.
  afterglow.step=step;
  showActivity(step.text);
  const utterance=Number.isInteger(saved.line)&&step.lines[saved.line];
  if(utterance&&Number.isFinite(saved.left)&&saved.left>0){
    presentSpeech({utterance,face:step.face,duration:Math.min(speechTiming(utterance,3).duration,saved.left),hold:0});
  }
}
function jikuActionContext(){
  return {
    kind,individual,vitals,outdoor,despair,toilet,reaction,elapsed,paused,night,
    asleep:sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger())!==null,
    busy:!!(afterglow||toiletTrip||toiletMeal||toiletProtestPending||attention>0||limbLossSpeechActive()),
    hungerRequest:vitals.hunger>=hungerRequestThreshold&&t>=nextHungerAt
  };
}
const jikuActivity='座って、ソロジクをしている。';
function jikuCommandRunning(){return afterglow?.step.type==='jikuCommand';}
function jikuPresentation(){return afterglow?.action==='jikuDone'||jikuCommandRunning();}
function jikuCommandAvailable(rough=false){
  return !!jiku&&!adultAgeStage()&&!toiletMeal&&!limbLossSpeechActive()&&canStartJikuCommand(jiku,jikuActionContext(),rough);
}
function startJikuCommand(command){
  const rough=command==='roughJiku';
  const initialFace=rough?displayedFace(kind,states[current].key):'plead';
  resetIdleState();
  pendingFutonSleepSpeech=false;
  current=behaviorIndex.look;
  stateTime=attention=0;
  distanceMode='neutral';
  lastIdleObservation=null;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  const step={type:'jikuCommand',pose:kind==='buna'?'supine':'sit',face:initialFace};
  afterglow={action:command,step,rough,age:0};
  const text=rough?'警戒して、体をこわばらせている。':'期待した様子で、じっとしている。';
  presentCommandActivity(command,incrementActionCount(command),text);
  actionUI();
}
function speakJikuTopic(topic,seconds,observation){
  const line=jikuSpeech(topic,kind,individual,sceneUtterances);
  speak(line,seconds,{literal:kind!=='buna',faceOverride:line.face,interruptible:true,observation,
    voiceSource:topic==='roughJiku'?'roughJikuReply':undefined});
}
function tryIdleJikuSpeech(){
  if(!jiku||adultAgeStage()||afterglow||toiletTrip||toiletMeal||toiletProtestPending||limbLossSpeechActive()
    ||speechClock<speechProtectedUntil||pendingSpeech||speechClock<poisonSpeechUntil)return false;
  const topic=idleJikuTopic(jiku,jikuActionContext(),emotions);
  if(!topic)return false;
  speakJikuTopic(topic,4,'reaction.jikuRequest');
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const text=kind==='buna'
    ?(brazen?'ジク欲が高まり、こちらに向かって強く鳴いている。':'ジク欲が高まり、落ち着かない様子で小さく鳴いている。')
    :(brazen?'こちらを見て、チンヨチをせがんでいる。':'そわそわしながら、遠慮がちにこちらに助けを求めている。');
  presentActivity(text,'idle:jiku',true);
  return true;
}
function speakJikuProgress(face){
  if(kind==='buna'){
    speak({text:'',tone:'happy'},2,{faceOverride:face,interruptible:true});
    return;
  }
  speakSceneLines([{text:'ハァ……ハァ……'},{text:'チャル……キモチイッ！'}],
    'jikuProgress',2,{literal:true,interruptible:true,faceOverride:face});
}
const jikuStillSeconds=3;
function finishJikuCommand(){
  const {action,rough}=afterglow;
  jiku.value=0;
  changeEmotions(action,1);
  if(rough){
    recordLifeEvent(lifespan,action);
    jiku.lost=true;
    recordRunHighlight('jikuLoss');
    updateProfile();
    if(applyVitalAction(vitals,action,{kind,elapsed})){
      finishRun();
      return;
    }
  }
  const pose=kind==='buna'?(rough?'flat':'supine'):(rough?'prone':'sit');
  const step={type:'jikuResult',duration:rough?3:jikuStillSeconds+4,pose,face:rough?'hurt':'waking'};
  afterglow={action:'jikuDone',steps:[step],step,index:0,age:0,realTime:true};
  if(rough){
    // Finish reading the landing line, then leave a brief pause before the next one.
    afterglow.replyAt=Math.max(0,speechUntil-speechClock)+.45;
    afterglow.rough=true;
    step.duration+=afterglow.replyAt;
  }else{
    afterglow.replyAt=jikuStillSeconds;
    speak(kind==='buna'?'ブッ……！':'ウッ……',afterglow.replyAt,{literal:true,interruptible:true,faceOverride:step.face});
  }
  if(rough)presentActivity('伏せたまま動けずにいる。'+jikuLossText);
  else{
    showActivity('ぼんやりとした表情で、じっとしている。');
    persist();
  }
  actionUI();
}
function startJikuMoment(napEnded=false){
  if(!night||!jiku||adultAgeStage())return false;
  // A completed nap gets one turn before the next sleep choice.
  const context=jikuActionContext();
  if(napEnded)context.asleep=false;
  const started=tryStartJiku(jiku,context,elapsed);
  if(!started)return false;
  resetIdleState();
  pendingFutonSleepSpeech=false;
  current=behaviorIndex.look;
  stateTime=0;
  distanceMode='neutral';
  lastIdleObservation=null;
  clearSpeechTiming();
  if(started==='noArms'){
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    const step={type:'jikuNoArms',duration:3,pose:'crouch',face:brazen?'cry':'worried',fixedFace:true,
      lines:brazen?['オテテ、ナイッ！ ソロジク、デキナッ！']:['オテテ、ナイカラ……チャル、デキナ……'],
      text:'手がないことに気づき、しょんぼりとうずくまった。'};
    afterglow={action:step.type,steps:[step],index:0,age:0};
    showAfterglowStep();
    persist();
    return true;
  }
  speak('……',3,{literal:true,interruptible:true,faceOverride:'neutral'});
  observationBook.unlock('behavior.soloJiku');
  presentActivity(jikuActivity);
  return true;
}
function finishJikuMoment(){
  // Allow the last line to be read even at double speed, without another log.
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const step={type:'jikuDone',duration:jikuStillSeconds,pose:'backSit',face:'neutral'};
  const turn={type:'jikuTurn',duration:2,pose:'sit',face:brazen?'smile':'worried',lines:[],
    text:brazen?'にっこり笑って振り向いた。':'申し訳なさそうに振り向いた。'};
  afterglow={action:'jikuDone',steps:[step,turn],step,index:0,age:0,realTime:true};
  showActivity('背を向けたまま、静かに座っている。');
  speakSceneLines([{text:'……ウッ！'},{text:'……デタッ……'}],'jikuDone',step.duration,
    {literal:true,interruptible:true,faceOverride:step.face});
}
function stopJikuMoment(){
  if(!interruptJiku(jiku,elapsed))return;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  showActivity('静かに様子をうかがっている。');
}
let voices=babyVoices(),stoppedLayout;
let roomBear=null;
function brazenParent(){return temperamentKeyFor(kind,individual)==='brazen';}
function isWashing(){
  return reaction?.action==='washBody'&&!vitals.dead;
}
const bathPlans=new WeakMap();
function activeBath(){
  if(!isWashing())return null;
  let plan=bathPlans.get(reaction);
  if(!plan){
    const pose=currentPose(kind,states[current].key);
    plan=washingLayout(x,currentCharacterDimensions(pose).width,caredChildren(),{
      toyPresent,pochettePresent,capePresent:capePresent&&!currentOutfit(),sasumataPresent,ballX
    });
    bathPlans.set(reaction,plan);
  }
  // Keep the same side of the tray for the whole bath. Draw and speak at the
  // current floor position, even if the action ends partway to the destination.
  if(!plan.children.size)return plan;
  const positions=new Map();
  for(const child of pregnancy.children){
    if(!careEligible(child))continue;
    const target=plan.children.get(child.id);
    if(target)positions.set(child.id,{...(child.floor??target),scale:1,target});
  }
  return {items:plan.items,children:positions};
}
function focusedNewborn(now=elapsed){
  if(outdoor.active||!pregnancy?.children.length)return;
  const child=youngestDependent(pregnancy,now);
  if(inNewbornPeriod(child,now))return child;
}
function newbornRestText(child){
  const name=newbornNames[child.kind];
  if(!hasUsableArm(kind,vitals.missingLimbs))return name+'のそばに寄り添っている。';
  return child.cradled?name+'を静かに抱いている。':name+'を迎えに行く。';
}
function restingActivity(){
  const child=focusedNewborn();
  if(child)return newbornRestText(child);
  const state=states[current];
  return state===pendingIdleArrival?idleApproachText(state):state.text;
}
function gentleChild(){
  if(!pregnancy?.children.length||brazenParent()||!hasUsableArm(kind,vitals.missingLimbs)||
    despair.active||weakenedByHunger()||poisonStage(vitals,elapsed)>=2||pregnancy.delivery||pregnancy.loss)return;
  const active=carryTransfer(transferOwner());
  if(active?.frame?.layout)return active.child;
  return heldForCare(pregnancy);
}
function transferOwner(){
  return reaction??toiletTrip??pregnancy?.care??afterglow;
}
function handsFreeForNewborn(){
  if(outdoor.active||vitals.dead||removal||reaction||pregnancy?.guardLoss||pregnancy?.lossPause||toiletTrip||toiletMeal||toiletProtestPending||
    despair.active||weakenedByHunger()||isPoisonImmobile()||automaticThreatActive())return false;
  if(pregnancy?.care){
    const child=pregnancy.children.at(-1);
    return child?.cradled&&pregnancy.care.id===child.id&&!pregnancy.care.arrived;
  }
  if(afterglow)return afterglow.step.type==='sing'||!!afterglow.keepCradle;
  return distanceMode!=='protest'&&!['wash','crumb','stretch'].includes(states[current].key);
}
function liveFamilyLayout(bath=activeBath()){
  if(pregnancy?.loss&&!outdoor.active){
    const cast=currentStillbirthCast();
    if(cast)return new Map([[cast.child.id,cast.pos]]);
    return farewellLayout(currentHold(),x,y,profile.spriteScale,supportingSide(vitals.missingLimbs));
  }
  const transfer=carryTransfer(transferOwner());
  if(transfer?.frame)return transfer.frame.layout;
  const layout=taskFamilyLayout(bath);
  if(layout||!pregnancy?.children.length||!handsFreeForNewborn())return layout;
  return cradleLayout(youngestDependent(pregnancy,elapsed),elapsed,t);
}
function taskFamilyLayout(bath=activeBath()){
  if(bath)return bath.children;
  if(!pregnancy?.children.length)return;
  const sleepSpot=!outdoor.active&&!reaction&&!despair.active&&!pregnancy?.delivery&&!pregnancy?.loss
    &&sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger());
  const inBed=sleepSpot==='bed';
  return familyLayout(pregnancy,elapsed,sleepSpot,inBed?futonCenter.x+bedOffset:x,inBed?futonCenter.y:y,kind,profile.spriteScale,hasUsableArm(kind,vitals.missingLimbs),vitals.missingLimbs);
}
function beginFamilySleep(){
  observationBook.unlock('family.sleep');
  const child=pregnancy.children.find(c=>careEligible(c)&&c.kind==='whiteBuna');
  parentSpeech(careWords(isFloorSleep()?'floorSleep':'sleep',brazenParent(),child,Math.random,kind),'sleep');
}
function hasCaredChild(){
  return !!pregnancy?.children.some(careEligible);
}
function caredChildren(){
  return pregnancy?.children.filter(careEligible)??[];
}
function careUtterance(text,face){
  return kind==='buna'?bunaUtterance({face,tone:face,previous:lastBunaUtterance}):text;
}
function parentSpeech(text,face,duration=3,scoldChildId=null){
  if(!text)return;
  clearSpeechTiming();
  presentSpeech({utterance:careUtterance(text,face),face,duration,hold:duration,scoldChildId});
}
function resetForCare(keepSpeech=false){
  resumeIdle=false;
  pendingFutonSleepSpeech=false;
  sleepEpisode=null;bedCompanion=null;
  afterglow=null;attention=0;stateTime=0;
  current=behaviorIndex.look;distanceMode='neutral';
  if(!keepSpeech){
    clearSpeechTiming();
    $('speech').classList.remove('show');
  }
}
function cancelCare({keepPresentation=false,reserved}={}){
  if(!pregnancy?.care)return;
  settleInterruptedRebuff(reserved);
  pregnancy.care=undefined;
  advanceInfants(reserved);
  resetForCare(keepPresentation);
  if(keepPresentation)return;
  showActivity(restingActivity());
}
function presentCareStage(care,index,restoring=false){
  care.index=index;
  const step=care.steps[index];
  if(!restoring)step.voice=careUtterance(step.text,step.face);
  clearSpeechTiming();
  const duration=careRules.grief*(index+1)-(elapsed-care.start);
  presentSpeech({utterance:step.voice||step.text,face:step.face,duration,hold:duration});
}
function recordFamilyGrief(){
  observationBook.unlock('family.grief');
}
function discoverLoss(returning=false){
  if(!pregnancy?.children.length)return false;
  const lost=pregnancy.children.filter(c=>c.unnoticed);
  if(!lost.length)return false;
  const steps=noticeDeaths(pregnancy.children,emotions,brazenParent(),returning,Math.random,kind);
  if(!steps)return false;
  settleInterruptedRebuff();
  if(lost.some(c=>!c.abandoned&&!c.stillborn))recordFamilyGrief();
  resetForCare();
  const text=starvationText(lost);
  pregnancy.care={type:'grief',steps,start:elapsed,text};
  presentCareStage(pregnancy.care,0);
  showActivity(text);
  persist();
  return true;
}
function detachChild(child){
  silenceChild(child.id);
  delete child.cradled;
  delete child.lowerTo;
  delete child.trail;
}
function silenceChild(id){
  if(voices.current?.id===id)voices.current=null;
  voices.queue=voices.queue.filter(q=>q.id!==id);
}
function beginCare(type,child){
  const held=gentleChild();
  const pos=childLocation(child,pregnancy.children.indexOf(child),pregnancy,elapsed);
  // Meet the child where it is. Do not walk back to the old nursery row.
  const newborn=child===youngestDependent(pregnancy,elapsed);
  const bySide=newborn&&!hasUsableArm(kind,vitals.missingLimbs)&&['talk','nuzzle'].includes(type);
  const destination=bySide?besideNewborn(pos,x,kind,profile.spriteScale,type==='nuzzle'):
    child.cradled?{x,y}:{
      x:Math.max(140,Math.min(760,newborn?pos.x:x+Math.max(-42,Math.min(42,(pos.x-x)*.32)))),
      y:Math.max(390,Math.min(515,newborn?pos.y:y))
    };
  // Arrival and birth lines keep their reading time without delaying nursing.
  resetForCare(lifeSpeaking||type==='nurse'&&nursingSpeechActive());
  const care=pregnancy.care={type,id:child.id,start:elapsed,fromX:x,fromY:y,
    ...destination,bySide,arrived:false,
    // Preserve the child's side throughout the short interpolation into the talking pose.
    watchPose:type==='talk'&&!child.cradled&&!pochettePresent&&!capePresent&&kind!=='buna'&&profileWalker(kind,vitals.missingLimbs)
      ?(pos.x>destination.x?'watchRight':'watchLeft'):undefined,
    text:newbornNames[child.kind]+(child.cradled?'を抱いている。':'のそばへ向かっている。')};
  if(held&&held!==child)beginTransfer(care,held,x,y,pregnancy.children);
  presentActivity(care.text);
  return true;
}
function startSocialCare(){
  if(!pregnancy?.children.length||night||!indoorMomentAllowed()||attention>0||speechClock<speechProtectedUntil)return false;
  const plan=chooseCare(pregnancy,brazenParent(),kind,vitals.missingLimbs);
  return plan&&plan.child!==formula?.child?beginCare(plan.type,plan.child):false;
}
const careLabels={nurse:'に授乳している。',talk:'に話しかけている。',rock:'を抱いてあやしている。',nuzzle:'に頬ずりしている。',pride:'を得意そうに見せている。'};
function carePose(care){
  if(care.type==='rebuff')return kind==='buna'?'rise':'sit';
  if(care.type==='grief')return kind==='buna'?'rise':'crouch';
  if(!care.arrived)return kind==='buna'?'crawl':'stand';
  if(care.type==='nurse'&&!hasUsableArm(kind,vitals.missingLimbs))return kind==='buna'?'flat':'collapsed';
  if(kind==='buna')return 'rise';
  if(care.type==='nuzzle')return hasUsableArm(kind,vitals.missingLimbs)?'reach':'crouch';
  return care.type==='pride'?'fists':'sit';
}
function nursingSpeechActive(){
  return nursingSpeechSource!==null&&speechClock<speechUntil;
}
function returnLineActive(){
  return nursingSpeechSource==='return'&&nursingSpeechActive();
}
function careFace(care,voice=care.voice){
  if(care.type==='rebuff')return 'angry';
  if(care.type==='nurse'&&nursingSpeechActive())return speechFace;
  if(care.type==='grief')return care.steps[care.index].face;
  if(!care.arrived)return 'neutral';
  if(care.type==='pride'&&brazenParent())return 'smug';
  if(care.type==='nuzzle')return missedHugByVoice.get(voice)?.face??'content';
  return care.type==='nurse'?'content':'smile';
}
function careSpeechLeft(care){
  if(care.type==='rebuff')return rebuffDuration-(elapsed-care.start);
  const talk=care.type==='talk';
  const nuzzle=care.type==='nuzzle'?missedHugByVoice.get(care.voice):null;
  const duration=talk?careRules.duration.talk-careRules.prepare:nuzzle?.seconds??3;
  return duration-(elapsed-care.start-careRules.approach-(talk?careRules.prepare:0));
}
function advanceCareAction(care){
  const age=elapsed-care.start;
  if(care.type==='grief'){
    const index=Math.floor((age+1e-8)/careRules.grief);
    if(index>=care.steps.length)cancelCare();
    else if(index!==care.index)presentCareStage(care,index);
    return;
  }
  const child=pregnancy.children.find(c=>c.id===care.id);
  if(!child||!careEligible(child)){cancelCare();return;}
  const arriving=!care.arrived;
  if(arriving){
    const p=siblingApproach(care,age);
    x=care.fromX+(care.x-care.fromX)*p;y=care.fromY+(care.y-care.fromY)*p;
    if(p<1)return;
    care.pickup=childLocation(child,pregnancy.children.indexOf(child),pregnancy,elapsed);
    care.arrived=true;
    if(care.type==='nurse')silenceChild(child.id);
    else pregnancy.lastCare=care.type;
    care.text=newbornNames[child.kind]+careLabels[care.type];
  }
  const held=age-careRules.approach;
  if(!care.voice&&!nursingSpeechActive()&&held+1e-8>=(care.type==='talk'?careRules.prepare:0)){
    if(care.type!=='nurse')observationBook.unlock('family.'+care.type);
    const words=careWords(care.type,brazenParent(),child,Math.random,kind,{missing:vitals.missingLimbs,night});
    const face=careFace(care,words);
    care.voice=careUtterance(words,face);
    // The care action and its observation still progress during an ageing line.
    if(!lifeSpeaking){
      clearSpeechTiming();
      const duration=Math.max(3,careSpeechLeft(care));
      presentSpeech({utterance:care.voice,face,duration,hold:duration});
    }
  }
  if(arriving)presentActivity(care.text);
  if(held+1e-8<careRules.duration[care.type])return;
  pregnancy.care=undefined;
  stateTime=0;
  if(care.type==='nurse'){
    finishMilk(child,elapsed);
    recordRunHighlight('firstNurse');
    observationBook.unlock('family.nurse');
    const before=weakenedByHunger();
    vitals.hunger=Math.min(vitalLimits.hungerSeconds,vitals.hunger+vitalLimits.hungerSeconds*careRules.hunger/100);
    if(!lifeSpeaking)parentSpeech(careWords('fed',brazenParent(),child,Math.random,kind),'smile',careRules.reply);
    silenceChild(child.id);
    queueBabySound(voices,child,elapsed,1);
    pregnancy.nextFeed=elapsed+careRules.reply;
    presentActivity(newbornNames[child.kind]+'への授乳を終えた。');
    if(!before&&weakenedByHunger())record(hungerWeakness.text);
  }else{
    if(care.type==='talk'){
      if(!lifeSpeaking){
        clearSpeechTiming();
        $('speech').classList.remove('show');
      }
      silenceChild(child.id);
      queueBabySound(voices,child,elapsed,2);
    }
    showActivity(restingActivity());
  }
}
function beginRebuff(child){
  const care=planRebuff(child,elapsed,x,y,kind,profile.spriteScale,vitals.missingLimbs,cotFor(pregnancy,child));
  resetForCare();
  pregnancy.care=care;
  pregnancy.nextComment=elapsed+careRules.commentGap;
  care.text='後をついてきた'+newbornNames[child.kind]+'に悪態をついた。';
  care.voice=careUtterance(rebuffWords(child,care.action),'angry');
  presentActivity(care.text);
  presentSpeech({utterance:care.voice,face:'angry',scoldChildId:child.id,duration:rebuffDuration,hold:rebuffDuration});
  return true;
}
// Interrupting either flight puts the child on its floor projection.
function settleInterruptedRebuff(reserved){
  const care=pregnancy.care;
  if(care?.type!=='rebuff'||!care.released||care.hit)return;
  const child=pregnancy.children.find(c=>c.id===care.id);
  if(child!==reserved&&rejectedChild(child))maternalImpact(child,care.action,care.armed);
}
function maternalImpact(child,action,armed){
  if(action==='toss')effects.rebuff(action,armed);
  applyInfantImpact(child,1,elapsed,'mother');
  if(!child.maternalDeath)return;
  if(formula?.child===child)formula=null;
  recordRunHighlight('infantDeath');
  silenceChild(child.id);
  lastInfantCall(child);
  record(newbornNames[child.kind]+'が死亡した（母親による虐死）。');
}
function advanceRebuff(care){
  const child=pregnancy.children.find(c=>c.id===care.id);
  if(!rebuffTarget(care,child)||!brazenParent()){cancelCare();return;}
  const age=elapsed-care.start;
  const contact=rebuffContact(care);
  if(!care.hit&&!care.released&&age+1e-8>=contact){
    care.released=true;
    if(care.action==='strike')effects.rebuff(care.action,care.armed);
    observationBook.unlock('family.rebuff');
    const text=care.action==='toss'?(care.armed?'を放り投げた。':'を体で押し戻した。'):
      (care.armed?'を叩いた。':'に体当たりした。');
    care.text=newbornNames[child.kind]+text;
    presentActivity(care.text);
  }
  const landing=contact+(care.action==='toss'?tossTiming.flight:strikeFlight);
  if(!care.hit&&age+1e-8>=landing){
    care.hit=true;
    maternalImpact(child,care.action,care.armed);
    if(!child.dead){
      silenceChild(child.id);
      queueBabySound(voices,child,elapsed,4);
    }
  }
  if(age+1e-8>=rebuffDuration){
    child.floor={x:care.tx,y:care.ty};
    pregnancy.care=undefined;
    stateTime=0;
    showActivity(restingActivity());
  }
}
function commandAfterglow(){
  return afterglow&&(knownActionIds.has(afterglow.action)||afterglow.action==='favoriteReunion');
}
// The same action keeps its identity across bubbles. Command follow-ups
// are continuations, not new automatic interruptions.
function voiceActionOwner(event){
  if(event.poisonSymptom)return 'poison';
  if(event.temperatureCollapse)return 'collapse';
  if(event.source==='lifespan'||event.source==='threat')return event.source;
  if(event.delivery)return pregnancy?.delivery??pregnancy?.loss??pregnancy?.guardLoss;
  if(afterglow&&!commandAfterglow())return afterglow;
  if(bunaToiletDistressed())return 'toiletHelp';
  if(event.despair)return 'despair';
  if(weakenedByHunger())return 'weakness';
  if(reaction||afterglow)return null;
  return pregnancy?.guardLoss??pregnancy?.loss??toiletTrip??toiletMeal??outdoorToiletTrip??
    pregnancy?.care??outdoor.visit?.action??eventSpeechOwner;
}
function careInterrupted(stage){
  return reaction||commandAfterglow()||toiletTrip||toiletMeal||toiletProtestPending||limbLossSpeechActive()||stage===3;
}
function parentCanSpeak(){
  return speechClock>=speechProtectedUntil&&!pendingSpeech;
}
// Keep the speaker's target even if the shared infant bubble moves to a sibling.
function scoldingPose(){
  if(scoldChildId==null||speechClock>=speechUntil||outdoor.active||reaction||afterglow)return;
  const care=pregnancy?.care;
  if(care){
    if(care.type!=='rebuff'||care.id!==scoldChildId)return;
    // The original front-facing contact animation owns the windup and release.
    const age=elapsed-care.start;
    if(age>=(care.action==='toss'?.54:.62)&&age<rebuffContact(care)+.84)return;
  }
  const child=pregnancy?.children.find(c=>c.id===scoldChildId);
  if(!rejectedChild(child)||!child.floor)return;
  const dx=child.floor.x-x;
  if(Math.abs(dx)<Math.max(30,Math.abs(child.floor.y-y)*.42))return;
  return dx<0?'watchLeft':'watchRight';
}
function answerAbandonedCry(){
  // Taking the cue consumes it. Wait for the existing line to finish first.
  if(!(elapsed>=pregnancy.nextComment)||!parentCanSpeak()||!takeCryCue(voices.current,elapsed))return;
  const crying=pregnancy.children.find(c=>c.id===voices.current.id);
  if(!rejectedChild(crying)||Math.random()>=careRules.neglect)return;
  pregnancy.nextComment=elapsed+careRules.commentGap;
  parentSpeech(neglectWords(pregnancy.children,crying),'angry',3,crying.id);
  observationBook.unlock('family.scoldCry');
}
function neglectTick(asleep,dt){
  if(asleep||!brazenParent()||afterglow||removal||!indoorMomentAllowed())return false;
  // A cry can elicit a reply at night. Only tracking is restricted to daytime.
  answerAbandonedCry();
  if(night||youngestDependent(pregnancy,elapsed)||attention||jikuPresentation()||
    jiku?.endsAt!=null)return false;
  // A mother's distance from the player does not determine whether her child follows.
  const child=followMother(pregnancy,elapsed,dt,x,y,kind,profile.spriteScale,vitals.missingLimbs,c=>cotFor(pregnancy,c),formula?.child);
  if(dt>0&&pregnancy.children.some(c=>c.trail?.steppedAt===elapsed)){
    observationBook.unlock('family.follow');
    if(!highlights.abandonedFollow)recordRunHighlight('abandonedFollow');
  }
  return !!child&&parentCanSpeak()&&beginRebuff(child);
}
function parentingTick(asleep,stage,dt){
  if(!pregnancy?.children.length)return false;
  const care=pregnancy.care;
  if(lifespanDue()&&!care)return false;
  const unavailable=despair.active||weakenedByHunger();
  if(careInterrupted(stage)||(care&&care.type!=='grief'&&unavailable)){
    // Hunger and despair have already presented their own status this tick.
    if(care)cancelCare({keepPresentation:unavailable});
    return false;
  }

  // Discovery can interrupt the approach, but never a feed in progress.
  if(care?.type==='grief'){advanceCareAction(care);return true;}
  const nursing=care?.type==='nurse';
  if(!(nursing&&care.arrived)&&discoverLoss())return true;
  if(unavailable)return false;
  if(nursing){advanceCareAction(care);return true;}

  const urgent=isFutonWaking()||bunaToiletUrgent()||(!asleep&&toiletNeedsAttention());
  if(urgent){
    if(care)cancelCare();
    return false;
  }
  if(care?.type==='rebuff'){advanceRebuff(care);return true;}

  // New feeds take precedence over ordinary care and voluntary contact.
  if(lifespanDue()&&care){advanceCareAction(care);return true;}
  if(elapsed<pregnancy.nextFeed)return !asleep&&!afterglow&&attention===0;
  const due=dueChild(pregnancy.children,elapsed,asleep);
  if(due)return beginCare('nurse',due);
  if(care){advanceCareAction(care);return true;}
  return neglectTick(asleep,dt);
}
function childReaction(nearby=null){
  if(!pregnancy?.children.length||night||pregnancy.care||reaction?.guard||pregnancy.guardLoss)return;
  const candidates=pregnancy.children.filter(c=>c!==formula?.child&&!c.dead&&elapsed-c.bornAt>=10&&(!nearby||nearby===c));
  if(candidates.length&&Math.random()<.35)queueBabySound(voices,candidates[Math.floor(Math.random()*candidates.length)],elapsed,2);
}
function starvationText(children){
  return children.map(c=>newbornNames[c.kind]).join('、')+'が餓死した。';
}
// Death and discovery can be separated by a command, a trip outdoors or a reload.
function recordStarvations(){
  const lost=pregnancy.children.filter(c=>c.dead&&c.unnoticed&&!c.stillborn&&!c.starvationLogged);
  if(!lost.length)return;
  for(const child of lost)child.starvationLogged=true;
  recordRunHighlight('infantDeath');
  record(starvationText(lost));
}
function lastInfantCall(child){
  if(roomCamera.zoomed)focusChild(currentChildPosition(child),true);
  queueLastCall(voices,child,elapsed);
}
function advanceInfants(reserved){
  if(updateInfants(pregnancy,elapsed,lastInfantCall,reserved))recordStarvations();
}
function advanceFamilyVoices(){
  advanceInfants(removal?.crush?.child);
  if(formula)advanceFormula();
  if(reaction?.guard?.child.dead&&!reaction.guard.hit)delete reaction.guard;
  if(removal?.crush||reaction?.guard||pregnancy.guardLoss)return;
  if(!outdoor.active&&!pregnancy.delivery&&!pregnancy.loss){
    const nearby=pregnancy.children.find((child,i)=>{
      if(child.dead)return false;
      const pos=childLocation(child,i,pregnancy,elapsed);
      return Math.hypot(x-pos.x,y-pos.y)<90;
    });
    if(nearby&&!voices.nearby)childReaction(nearby);
    voices.nearby=!!nearby;
  }
  tickBabySounds(voices,pregnancy.children,elapsed,night,speechClock<speechUntil,Math.random,pregnancy.care,
    !outdoor.active&&!!sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger()));
  if(!removal&&!pregnancy.loss&&!pregnancy.care&&pregnancy.changedAt!=null&&elapsed>=pregnancy.changedAt&&!reaction&&!outdoor.active){
    pregnancy.changedAt=null;
    sayBirthLine(birthRemark('change'),'smug');
  }
}
function deliveryMessage(event,phase){
  if(phase==='approach')return outdoor.active?'窓の外で身を縮めている。':'出産に備え、部屋の中央へ向かっている。';
  if(phase==='born'||phase==='done')return newbornNames[event.child.kind]+(event.child.dead?'を死産した。':'を産んだ。');
  return kind==='buna'?'仰向けのブナにポンヨチをして、出産を手伝っている。':'体を震わせながら、ベビを産もうとしている。';
}
function sayBirthLine(line,face){
  if(!line)return;
  clearSpeechTiming();
  speak(line,3,{literal:kind!=='buna',faceOverride:face,protectDuration:true,impact:true,delivery:true});
}
function currentHold(){
  return stillbirthHold(pregnancy,elapsed,hasUsableArm(kind,vitals.missingLimbs));
}
function pendingLossDespair(){
  return removal?.forceDespair||afterglow?.lossDance?.forceDespair;
}
function lossDanceBlocked(){
  return vitals.dead||despair.active||weakenedByHunger()||isPoisonImmobile()||isTemperatureImmobile()||adultAgeStage()>=55;
}
function canMournChild(child){
  return child?.dead&&!child.abandoned&&!child.rejectedAtBirth;
}
function startLossDance(child,forceDespair=false,saved){
  if(!canMournChild(child)||!(child.stillborn||child.crushed)||
      !!child.away!==outdoor.active||lossDanceBlocked())return false;
  const step=makeNannareStep(kind,vitals.missingLimbs);
  if(!step||saved&&(!Number.isFinite(saved.age)||saved.age<0||saved.age>=step.duration))return false;
  resumeIdle=false;
  clearSpeechTiming();
  playNannareStep(step,{id:child.id,forceDespair},saved);
  return true;
}
// An accepted command may shorten the dance, never undo the loss at contact.
function finishLossDance(){
  const loss=afterglow?.lossDance;
  if(!loss)return;
  afterglow=null;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  if(loss.forceDespair)commitLossDespair();
  else showActivity(restingActivity());
  return loss.forceDespair;
}
function advanceLossDance(d){
  if(!afterglow?.lossDance)return false;
  afterglow.age+=d;
  if(afterglow.age+1e-8<afterglow.step.duration)return true;
  finishLossDance();
  return false;
}
function lossPauseDescription(loss){
  return loss.crushed&&restingAgeStage()?'伏せたまま、涙を流している。':'ベビのそばで、涙を流している。';
}
// Only a fresh loss may fall back to a pause. Restore skips invalid dances.
function beginLossAftermath(child,forceDespair=false){
  if(startLossDance(child,forceDespair))return true;
  if(forceDespair||!canMournChild(child)||vitals.dead)return false;
  pregnancy.lossPause={id:child.id,start:elapsed,crushed:!!child.crushed};
  showActivity(lossPauseDescription(child));
  return false;
}
function waitingAfterLoss(){
  const pause=pregnancy?.lossPause;
  if(!pause)return false;
  if(elapsed-pause.start+1e-8>=lossPauseTime||reaction||removal||despair.active||weakenedByHunger()||
    vitals.poisonDeadline!==undefined||toiletNeedsAttention()||outdoor.active&&isTemperatureImmobile()){
    delete pregnancy.lossPause;
    return false;
  }
  return true;
}
function currentStillbirthCast(){
  if(pregnancy?.loss&&!outdoor.active)return stillbirthCast(pregnancy,elapsed,kind,vitals.missingLimbs,profile.spriteScale);
}
function stopStillbirth(){
  if(pregnancy)delete pregnancy.lossPause;
  if(!pregnancy?.loss)return;
  const cast=currentStillbirthCast();
  if(cast?.released)cast.child.restPoint=[...cast.destination];
  pregnancy.loss=undefined;
  clearSpeechTiming();
  $('speech').classList.remove('show');
}
function advanceStillbirth(restoring=false){
  const loss=pregnancy.loss;
  const step=stillbirthStep(loss,elapsed,outdoor.active);
  if(!step){
    stopStillbirth();
    if(loss.group!=='rejected'&&loss.group!=='buna'){
      return beginLossAftermath(pregnancy.children.at(-1));
    }
    return false;
  }
  if(!restoring&&loss.index===step.index)return true;
  loss.index=step.index;
  if(step.index===1&&!outdoor.active)prepareStillbirthCast(pregnancy);
  clearSpeechTiming();
  const utterance=kind==='buna'?loss.voices?.[step.index]:step.text;
  const duration=step.until-elapsed;
  // These lines are already voiced. The simulation controls each stage's end.
  if(typeof utterance==='string'&&utterance)presentSpeech({utterance,delivery:true,face:step.face,duration,hold:duration});
  return true;
}
function showBirthFarewell(event){
  const line=birthFarewell(birthGroup(event,pregnancy.children),event.child.dead,event.farewell);
  const duration=birthTiming.fatalEnd-deliveryAge(event,elapsed);
  clearSpeechTiming();
  presentSpeech({...line,delivery:true,duration,hold:duration});
}
function advanceBirthFarewell(event){
  const age=deliveryAge(event,elapsed);
  if(age>=birthTiming.fatalEnd){
    finishChildbirthDeath(vitals,event.start+birthTiming.fatalEnd);
    finishRun();
    persist();
  }else if(age>=birthTiming.done&&event.phase!=='farewell'){
    event.phase='farewell';
    showBirthFarewell(event);
    persist();
  }
}
function showWelcome(event,restoring=false){
  const stage=welcomeStage(event,deliveryAge(event,elapsed)-birthTiming.born,restoring);
  if(!stage)return;
  event.welcome.index=stage.index;
  clearSpeechTiming();
  presentSpeech({...stage,hold:stage.duration});
}
function deliveryTick(delta=0){
  if(!pregnancy)return false;
  if(pregnancy.loss)return advanceStillbirth();
  if(!pregnancy.delivery){
    if(babyCommandBusy()||!pregnancy.active||pregnancy.elapsed<pregnancyRules.duration||reaction||toiletTrip||outdoorToiletTrip||toiletMeal||isFutonWaking())return false;
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    finishLossDance();
    cancelCare();
    removal=null;
    formula=null;
    beginDelivery(pregnancy,selected||kind,brazen,elapsed,x,y);
    resumeIdle=false;
    afterglow=null;
    attention=0;
    distanceMode='neutral';
    current=behaviorIndex.look;
    stateTime=0;
    poisonSpeechUntil=0;
    clearSpeechTiming();
  }
  const event=pregnancy.delivery;
  const age=deliveryMotionAge(event,elapsed);
  effects.birth(age,delta);
  const phase=deliveryPhase(age);
  if(event.welcome)showWelcome(event);
  if(!outdoor.active){
    const p=Math.min(1,Math.max(0,1+age/birthTiming.approach));
    const deliveryX=event.deliveryX??=indoorDeliveryX(kind==='buna',profile.spriteScale,pregnancy.children);
    x=event.x+(deliveryX-event.x)*p;
    y=event.y+(420-event.y)*p;
  }
  // Several older siblings can be released at staggered times in the same phase.
  if(event.releases)for(const [index,release] of event.releases.entries()){
    if(release.hit||age+1e-8<birthReleaseAt(index)+tossTiming.flight)continue;
    release.hit=true;
    const child=pregnancy.children.find(c=>c.id===release.id);
    if(child?.abandoned&&!child.dead)maternalImpact(child,'toss');
  }
  if(event.phase===phase)return true;
  event.phase=phase;
  if(roomCamera.zoomed&&(phase==='approach'||phase==='start'))roomCamera.focus(subjectFocus(),true);
  const text=deliveryMessage(event,phase);
  if(phase==='born'||phase==='done'){
    const previous=new Set(pregnancy.children.filter(c=>c.abandoned).map(c=>c.id));
    const child=registerBirth(pregnancy,event.start+birthTiming.born,outdoor.active,kind);
    if(child){
      const origin=deliveryChildOrigin();
      const [bx,by]=origin;
      if(roomCamera.zoomed)focusChild({x:bx,y:by},true);
      if(child.stillborn){
        observationBook.unlock('family.stillbirth');
        recordRunHighlight('stillbirth');
      }else{
        observationBook.unlock('family.birth.'+child.kind);
        recordRunHighlight('firstBirth');
        if(event.changed||child.abandoned)observationBook.unlock('family.neglect');
        if(child.abandoned)recordRunHighlight('neglect');
        if(event.changed){
          observationBook.unlock('family.changed');
          recordRunHighlight('changedCare',event);
        }
      }
      if(child.away)observationBook.unlock('family.birth.outdoors');
      // Registration is the one-shot boundary, including on a resumed delivery.
      event.farewell=applyBirthOutcome(birthGroup(event,pregnancy.children),child.dead,kind==='buna',vitals,emotions);
      planWelcome(event);
      prepareRejection(pregnancy,origin,outdoor.active,kind,vitals.missingLimbs,profile.spriteScale,previous);
      if(child.stillborn)child.restPoint=origin;
      else if(!child.away&&(!child.abandoned||event.farewell))child.floor={x:bx,y:by};
      clearSpeechTiming();
      $('speech').classList.remove('show');
      presentActivity(text);
      if(!child.dead){
        queueBabySound(voices,child,elapsed,'first');
        childReaction();
      }
    }
  }else if(phase==='approach'||phase==='start')presentActivity(text);
  if(phase==='done'){
    settleRejection(pregnancy);
    pregnancy.delivery=null;
    stateTime=0;
    if(event.child.dead){
      const group=birthGroup(event,pregnancy.children);
      // A Buna mourning its own cared-for child uses the caring vocal sequence.
      const caredBuna=group==='buna'&&kind==='buna'&&!pregnancy.children.at(-1).rejectedAtBirth;
      pregnancy.loss=startStillbirth(caredBuna?'red':group,elapsed,{buna:kind==='buna',outdoors:outdoor.active});
      advanceStillbirth();
    }
    if(event.changed){
      record(newbornNames[event.child.kind]+'が生まれ、'+changedCareNames(event)+'の世話をしなくなった。');
      if(!event.welcome)pregnancy.changedAt=elapsed+4;
    }
  }
  if(!event.welcome)sayBirthLine(deliveryLine(event,phase),deliveryFace(event,phase));
  if(phase==='done'&&!event.child.dead&&speechClock<speechUntil)nursingSpeechSource='birth';
  persist();
  return true;
}
function deliveryFace(event,phase){
  if(phase==='approach')return 'worried';
  if(phase==='born')return event.child.dead?'cry':'waking';
  if(phase==='done')return event.abandoned?'surprise':'smile';
  return 'clenched';
}
function placeSubjectSpeech(anchor,view,dead){
  if(view.room){
    const scale=outdoor.active?outdoorWindow.scale:1;
    anchor.height=currentCharacterDimensions().height*scale;
  }
  positionSpeechBubble(anchor,view,dead,waitsForContact(reaction));
}
function drawGrievingMother(view,hold){
  const grief=grievingPose(hold,pregnancy.lossPause,elapsed,kind==='buna');
  const {pose,face,dy,ordinary}=floorCommandActive()
    ?{pose:ageRestPose(kind),face:grief.face,dy:0}:grief;
  renderPoseDetails(pose,face,false,false);
  const frame={kind,sex:individual.sex,originalKind:selected||kind,baby:false,spriteScale:profile.spriteScale,
    t,face,pose,ordinary,damage:vitals.damage,missingLimbs:vitals.missingLimbs};
  const paint=options=>drawCharacter({...options,y:options.y+dy});
  const anchor=outdoor.active?drawOutdoorFarewell(frame,paint,hold):
    paint({...frame,x,y,key:'look',target:{x,y}});
  placeSubjectSpeech(anchor,view,false);
  return anchor;
}
function drawDelivery(view){
  const event=pregnancy.delivery;
  const age=event?deliveryMotionAge(event,elapsed):birthTiming.done;
  const cast=currentStillbirthCast();
  const averted=!cast&&pregnancy.loss?.group==='rejected'&&pregnancy.loss.index===1&&gestureAvailable('turnAway',kind,vitals.missingLimbs);
  const pose=age<0?'stand':kind==='buna'?'supine':averted?'turnAway':'sit';
  const bunaLayout=pose==='supine'?bunaDeliveryLayout(profile.spriteScale,outdoor.active):null;
  const rejection=rejectionMotion(event,age,kind);
  const welcoming=event?.welcome?.index!=null;
  const face=rejection?'angry':pregnancy.loss||event?.phase==='farewell'||welcoming?speechFace:deliveryFace(event,deliveryPhase(age));
  renderPoseDetails(pose,face,false,false);
  const shake=welcoming&&face==='worried'?Math.sin(elapsed*24)*1.3:
    age>=0&&age<birthTiming.born?Math.sin(age*32)*1.5:0;
  const scale=profile.spriteScale;
  const frame={kind,sex:individual.sex,originalKind:selected||kind,baby:false,spriteScale:scale,
    t,face,pose,gestureAge:averted?elapsed-pregnancy.loss.start-3:undefined,damage:vitals.damage,missingLimbs:vitals.missingLimbs,belly:age<birthTiming.upright?2:age<birthTiming.born?1:0,
    toiletPress:bunaLayout&&age<birthTiming.born?age/(birthTiming.born/2):null,
    capePresent,pochettePresent,toyPresent,sasumataPresent,
    deliveryBounds:!outdoor.active&&sasumataPresent?{
      ...visibleSceneBounds(view.room??view,canvas.width),
      siblings:pregnancy.children.some(c=>!c.away&&c.id!==(event?.child??pregnancy.children.at(-1))?.id)
    }:null};
  const paint=options=>{
    const cx=options.x+shake+(bunaLayout?.dx??0);
    if(event){
      const childX=event.child.stillborn?options.x+(bunaLayout?.dx??0):cx;
      drawEmerging(ctx,event,age,childX,options.y,scale,bunaLayout,outdoor.active);
    }
    if(event?.phase!=='farewell')return drawCharacter({...options,x:cx,ordinary:cast?.motion??rejection});
    // Only the mother trembles. Keep the bubble anchor and child in scene coordinates.
    ctx.save();
    ctx.translate(2.5*Math.sin((age-birthTiming.done)*8*Math.PI),0);
    const anchor=drawCharacter({...options,x:cx});
    ctx.restore();
    return anchor;
  };
  const anchor=outdoor.active
    ?drawOutdoorScene(ctx,paint,{...frame,delivery:true,drawChildren:drawOutsideBabies})
    :paint({...frame,x,y,key:age<0?'walk':'look',target:{x,y}});
  // Leave the mother's face and the newborn visible above the final line.
  if(outdoor.active&&event?.phase==='farewell')anchor.belowY=outdoorWindow.y+outdoorWindow.height+16;
  placeSubjectSpeech(anchor,view,false);
  return anchor;
}
function deliveryChildOrigin(){
  if(!pregnancy?.delivery)return null;
  if(kind==='buna')return bunaBirthOrigin(profile.spriteScale,outdoor.active,x,y);
  return standardBirthOrigin(outdoor.active,x,y);
}
// The window draws its own child layers inside the clip. Convert the floor point to
// the seated mother's local coordinates so the hands remain on top of the infant.
function drawOutdoorFarewell(frame,paint,hold){
  if(!hold?.lifting)return drawOutdoorScene(ctx,paint,{...frame,delivery:true,drawChildren:drawOutsideBabies});
  const {x:cx,scale}=outdoorDelivery.seated;
  const layout=farewellLayout(hold,cx,outdoorDeliveryY,profile.spriteScale*scale,supportingSide(vitals.missingLimbs));
  const pos=layout.get(hold.child.id);
  pos.x=(pos.x-cx)/scale;
  pos.y=(pos.y-outdoorDeliveryY)/scale;
  pos.scale=outdoorDelivery.newbornScale/scale;
  return drawOutdoorScene(ctx,options=>{
    const anchor=paint(options);
    paintFamily(ctx,layout,pregnancy,elapsed,voices.current);
    anchor.drawHands?.();
    return anchor;
  },{...frame,delivery:true,drawChildren:front=>drawChildren(ctx,pregnancy,elapsed,night,true,null,voices.current,layout,front)});
}
function drawOutsideBabies(foreground){drawChildren(ctx,pregnancy,elapsed,night,true,deliveryChildOrigin(),voices.current,null,foreground);}
function pregnancyStage(){
  return pregnancyStageAt(pregnancy);
}
function pregnancyMomentAllowed(){
  return pregnancy?.active&&!vitals.dead&&!reaction&&indoorMomentAllowed();
}
function startPregnancyMoment(random=Math.random){
  if(!pregnancyMomentAllowed()||afterglow||elapsed<pregnancy.nextRub||speechClock<speechProtectedUntil
    ||states[current].key==='sleep'||attention>0)return false;
  const stage=pregnancyStage(),duration=stage?6:3;
  if(toilet.reminderAt!=null&&elapsed+duration>=toilet.reminderAt)return false;
  if(random()>=pregnancyRules.momentChance[stage])return false;
  const brazen=temperamentKeyFor(kind,individual)==='brazen';
  const worried=!stage||emotions.fear>=60;
  const rub=stage>0&&hasUsableArm(kind,vitals.missingLimbs);
  const step={type:'pregnancy',duration,rub,pose:kind==='buna'?'rise':stage?'sit':'stand',
    face:worried?'worried':brazen?'smug':'smile',fixedFace:true,
    text:!stage?'体の変化に戸惑っている。':rub?'膨らんだお腹を優しく撫でている。':'お腹を気にして、小さく体を揺らしている。',
    lines:pregnancyLines[stage&&worried?3:stage][brazen?1:0]};
  if(rub)observationBook.unlock('family.rub');
  pregnancy.nextRub=elapsed+duration+10;
  afterglow={action:'pregnancy',steps:[step],index:0,age:0};
  stateTime=0;
  showAfterglowStep();
  return true;
}
// Only the outdoor encounter changes. Care decisions still use the mother's temperament.
function isSecretTrip(){
  return !pregnancy.despairTrip&&brazenParent();
}
function tripActivity(){
  return isSecretTrip()?'窓の向こうで一時的に姿が見えなくなった。':'窓の外で野良に襲われた。ムリジクをされたようだ。';
}
function speakFromOutside(index){
  const secret=isSecretTrip();
  const lines=(pregnancy.despairTrip?despairTripLines.away:tripAwayLines[secret?1:0])[index];
  const line=lines[kind==='buna'?0:Math.floor(Math.random()*lines.length)];
  const face=secret?'smug':index===0?'neutral':'scared';
  parentSpeech(line,pregnancy.despairTrip?'despair':face,3);
}
function advanceTripSpeech(previousTripAge){
  if(pregnancy.elapsed<pregnancyRules.tripTime){
    // The opening line is spoken on departure. Cross each later cue once, even after reload.
    for(let i=1;i<pregnancyRules.tripCues.length;i++){
      const at=pregnancyRules.tripCues[i];
      if(previousTripAge<at&&pregnancy.elapsed>=at)speakFromOutside(i);
    }
    return;
  }
  const {despairTrip}=pregnancy;
  endPregnancyTrip(pregnancy);
  if(despairTrip){
    presentActivity('窓辺に戻ってきた。');
    parentSpeech(despairTripLines.back,'despair',3);
    outdoorNoticeUntil=speechUntil;
    return;
  }
  clearSpeechTiming();
  const brazen=brazenParent();
  presentActivity(brazen?'窓辺に戻ってきた。コソジクをしていたようだ。':'おびえた様子で窓辺に戻ってきた。');
  const lines=brazen&&kind==='buna'?bunaSecretReturnLines:tripReturnLines[brazen?1:0];
  speakLine(lines,3,{tone:brazen?'neutral':'afraid',outdoorCold:true,protectDuration:true});
}
function advancePregnancy(seconds,random=Math.random){
  if(!pregnancy||vitals.dead)return;
  if(pregnancy.active){
    pregnancy.elapsed=Math.min(pregnancyRules.duration,Math.round((pregnancy.elapsed+seconds)*1e9)/1e9);
    return;
  }
  if(!outdoor.active||lifespanDue())return;
  const age=elapsed-outdoor.enteredAt;
  // Despair masks weakness in the animation, not the physical hunger limit.
  if(Math.floor((age+1e-8)/30)<=Math.floor((age-seconds+1e-8)/30)
    ||!canConceiveAgain(pregnancy,elapsed)||vitals.damage>=temperatureCollapseDamage||vitals.poisonDeadline!==undefined||isHungerWeakened(vitals.hunger)
    ||toiletMeal||outdoorToiletTrip||bunaToiletUrgent()||afterglow||random()>=outdoorRulesFor(season).conception)return;
  pregnancy.active=true;
  pregnancy.elapsed=0;
  cancelSeasonVisitAction();
  pregnancy.trip=true;
  pregnancy.despairTrip=despair.active;
  recordRunHighlight('pregnancy');
  observationBook.unlock(isSecretTrip()?'behavior.secretTrip':'reaction.forcedTrip');
  presentActivity(tripActivity());
  speakFromOutside(0);
}
// Seasonal activities share the normal interruption and presentation clocks.
// In particular, a nighttime event does not enable ordinary daytime walks.
function eventMomentAllowed(fromSleep=false){
  return !vitals.dead&&adultAgeStage()<55&&!focusedNewborn()&&!pregnancy?.care&&!pregnancy?.delivery
    &&!reaction&&!removal&&indoorMomentAllowed()&&vitals.hunger<hungerRequestThreshold
    &&emotions.fear<35&&emotions.hate<45&&(fromSleep||states[current].key!=='sleep');
}
function advanceSleepingEvent(d){
  if(!night)return false;
  const activity=currentRoomEvent()?.activity;
  if(!activity?.advanceSleep)return false;
  if(eventActivity?.id!==activity.id)eventActivity=activity.restore({id:activity.id},elapsed);
  return activity.advanceSleep(eventActivity,d)&&startEventMoment(Math.random,true);
}
function startEventMoment(random=Math.random,fromSleep=false){
  const activity=currentRoomEvent()?.activity;
  if(!activity||afterglow||paused||attention>0||!parentCanSpeak()||!eventMomentAllowed(fromSleep))return false;
  const moment=activity.plan({history:eventActivity?.id===activity.id?eventActivity:null,
    elapsed,night,fromSleep,worn:!!currentOutfit(),visitor:windowVisits.active,kind,missing:vitals.missingLimbs,brazen:brazenParent(),x,y},random);
  if(!moment||overlapsToiletReminder([{duration:moment.duration*speed}]))return false;
  const step={type:'eventMoment',pose:'stand',face:'neutral',lines:[],text:moment.text,duration:moment.duration};
  afterglow={action:step.type,steps:[step],index:0,age:0,realTime:true,activity,moment};
  if(fromSleep){
    const companion=bedCompanion;
    current=behaviorIndex.look;
    sleepEpisode=null;
    afterglow.onComplete=()=>enter(behaviorIndex.sleep,false,false,companion);
  }
  eventActivity=moment.history;
  stateTime=0;
  showAfterglowStep();
  persist();
  return true;
}
function eventStillActive({activity,moment}){
  return currentRoomEvent()?.activity===activity&&(!moment.window||night)&&(!moment.outfit||!!currentOutfit());
}
function startIdleMoment(stateFinished){
  if(adultAgeStage()>=55)return stateFinished&&(startSocialCare()||!focusedNewborn()&&startHungerMoment());
  if(focusedNewborn())return stateFinished&&startSocialCare();
  if(!stateFinished)return (itemAttachment.searchPending&&startFavoriteSearch())||startNannareDance();
  if(startSocialCare()||startFavoriteDebut()||startFavoriteSearch()||startJikuMoment()||startPregnancyMoment())return true;
  // Roll for water once, before a hunger plea can claim the turn.
  if(vitals.hunger>=hungerRequestThreshold){
    return startWaterMoment()||startHungerMoment()||startNannareDance()||startGroomMoment()||startItemMoment();
  }
  if(startEventMoment()||startNannareDance()||startSatisfiedSong()||startWaterMoment()||startGroomMoment())return true;
  const lastWindowAt=nextWindowAt?nextWindowAt-windowCooldown:0;
  return t-lastWindowAt>=windowPriorityDelay
    ?startWindowMoment()||startItemMoment()
    :startItemMoment()||startWindowMoment();
}
function canStartIndoorWalk(){
  if(night||outdoor.active||paused||reaction||afterglow||toiletTrip||toiletMeal||attention>0||vitals.dead||despair.active||weakenedByHunger()
    ||toilet.urge>=toiletUrgeLimit||poisonStage(vitals,elapsed)>0||emotions.fear>=35||emotions.hate>=45
    ||speechClock<speechProtectedUntil||limbLossSpeechActive())return false;
  return true;
}
function indoorWalkTime(target){
  return Math.max(.6,Math.hypot(target.x-x,target.y-y)/(kind==='buna'?115:175));
}
function overlapsToiletReminder(steps){
  return toilet.reminderAt!==null&&elapsed+steps.reduce((sum,step)=>sum+step.duration,0)>=toilet.reminderAt;
}
function startWindowMoment(){
  if(t<nextWindowAt||!canStartIndoorWalk()||states[current].key==='sleep'||(distanceMode!=='neutral'&&distanceMode!=='approach')
    ||vitals.hunger>=hungerRequestThreshold||Math.random()>=.15)return false;
  const view=windowReaction({season,kind,individual,memory:outdoor.memory,
    experienced:actionCounts.leaveOutside>0,missing:vitals.missingLimbs});
  const target={x:228,y:394,mode:'neutral'};
  const travel=indoorWalkTime(target);
  const steps=windowSteps(kind,individual,view.hesitant,travel,view);
  if(overlapsToiletReminder(steps))return false;
  afterglow={action:'window',steps,index:0,age:0,approachRoute:{x,y,target}};
  nextWindowAt=t+windowCooldown;
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startWaterMoment(afterMeal=false){
  if(adultAgeStage()>=55)return false;
  if(focusedNewborn()||t<nextDrinkAt||!canStartIndoorWalk())return false;
  if(!afterMeal&&states[current].key==='sleep')return false;
  const hungry=vitals.hunger>=hungerRequestThreshold;
  const probability=afterMeal ? .6 : hungry ? .25 : .12;
  if(Math.random()>=probability)return false;
  const target=drinkingPosition(waterDish,profile.baby,kind,profile.spriteScale);
  const travel=indoorWalkTime(target);
  const steps=drinkingSteps(kind,profile.baby,temperamentKeyFor(kind,individual)==='brazen',travel,hungry);
  // Leave time for the scheduled cleanup reminder, including any request after a drink.
  if(overlapsToiletReminder(steps))return false;
  afterglow={action:'water',steps,index:0,age:0,approachRoute:{x,y,target:{...target,mode:'neutral'}}};
  stateTime=0;
  showAfterglowStep();
  return true;
}
function startSatisfiedSong(){
  if(t<nextSongAt||vitals.hunger>=hungerRequestThreshold||attention>0||states[current].key==='sleep')return false;
  if(speechClock<speechProtectedUntil||limbLossSpeechActive())return false;
  const step=satisfiedSongStep(kind,emotions);
  if(!step)return false;
  const chance=profile.baby ? .35 : .5;
  if(Math.random()<1-chance)return false;
  afterglow={action:'sing',realTime:true,steps:[step],index:0,age:0};
  nextSongAt=t+60;
  stateTime=0;
  showAfterglowStep();
  return true;
}
function settleEmotions(d){
  if(!reaction&&!toiletTrip?.rough)settledEmotionValues(emotions,d,blanketPresent,toiletDirtEffect(toilet),emotions);
}
function nextEmotionalState(previous=current){
  const stage=adultAgeStage();
  if(stage>=55&&!focusedNewborn())return behaviorIndex.look;
  const choices=idleStateCandidates(states,{kind,emotions,individual,current:previous,blanketPresent,distanceMode:currentDistanceBehavior().mode,night});
  if(stage>=55){
    const quiet=choices.filter(({index})=>['look','guard','walk','sleep'].includes(states[index].key));
    return quiet.length?chooseWeighted(quiet).index:behaviorIndex.look;
  }
  return chooseWeighted(choices).index;
}
// A remembered hand takes priority only for the initial reaction.
function usesToiletPraise(r,phase){
  return !!r?.toiletPraise&&(phase!==0||!r.memory);
}
function equipmentReply(action,phase,lines,tone){
  const candidates=lines.map(text=>({text,tone,weight:1}));
  const memory=reaction?.action===action?reaction.memory:null;
  return chooseReply(memoryCareCandidates(candidates,memory,phase),{action,phase});
}
function actionReply(action,phase){
  if((action==='sasumata'||action==='takeSasumata')&&!despair.active){
    const lines=sasumataReply(action,vitals.missingLimbs,temperamentKeyFor(kind,individual)==='modest');
    return equipmentReply(action,phase,lines,action==='sasumata'&&sasumataHand(vitals.missingLimbs)?'happy':'sad');
  }
  if(despair.active)return despairReply(reaction?.foodType==='disciplineFeed'?'disciplineFeed':action);
  if(action==='cape'||action==='takeCape'){
    const tone=action==='cape'?'happy':temperamentKeyFor(kind,individual)==='brazen'?'angry':'sad';
    return equipmentReply(action,phase,capeReply(action,kind,individual),tone);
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
  return paused||!$('details-scrim').hidden||$('despair-help').open===true||$('season-view').open===true;
}
function otherDialogOpen(){
  return !$('picker').hidden||
    !$('reset-dialog').hidden||!$('pluck-dialog').hidden||!$('baby-dialog').hidden;
}
function seasonLocked(){
  return frontScreen!=='game'||viewingPreviousResult||vitals.dead||lifespanDue()||babyCommandBusy()||
    !!pregnancy?.delivery||isEatingToiletMark()||!!reaction?.pendingHit||!!reaction?.gift;
}
function simulationBlocked(){
  return frontScreen!=='game'||simulationPaused()||otherDialogOpen();
}
// Punitive bowls share the feeding action but must keep their input lock.
function ordinaryMealInProgress(){
  return reaction&&!reaction.dishState?.choking&&!reaction.foodType&&!reaction.poisonImmobile&&(reaction.action==='feed'||reaction.action==='snack');
}
function commandsBlocked({allowCareReaction=false,allowOutdoor=false,allowMeal=false}={}){
  const reactionBlocks=reaction&&!reactionInputReady(reaction)
    &&!(allowCareReaction&&!reaction.dishState&&careIds.includes(reaction.action))
    &&!(allowMeal&&ordinaryMealInProgress());
  return lifespanDue()||babyCommandBusy()||!!pregnancy?.delivery||jikuCommandRunning()||outdoor.active&&!allowOutdoor||vitals.dead||Boolean(reactionBlocks)||Boolean(toiletTrip)||toiletProtestPending||isFutonWaking()||isEatingToiletMark()&&!outdoor.active||simulationBlocked();
}
function isFutonWaking(){return afterglow?.step.type==='futonWake';}
function isEatingToiletMark(){return toiletMeal?.eatUntil!=null;}
function incrementActionCount(action){
  const count=(Number(actionCounts[action])||0)+1;
  actionCounts[action]=count;
  return count;
}
function canPerformAction(action,meal=null) {
  // A button may outlive the event between the last paint and the tap.
  if(meal&&(action!==meal.action||!currentRoomEvent()?.meals?.includes(meal)))return false;
  return !commandsBlocked({allowOutdoor:true,allowMeal:action==='formulaMilk'})&&actionAvailable(action);
}
function contextualScoldAvailable(weakened=weakenedByHunger(),poisonImmobile=isPoisonImmobile()){
  return !vitals.dead&&!poisonImmobile&&!despair.active&&!weakened;
}
function commandScoldFace(action){
  if(action==='scold'&&contextualScoldAvailable())return scoldFace(temperamentKeyFor(kind,individual));
}
function actionAvailable(action){
  if(outdoor.active&&!allowedOutside(action))return false;
  if(action==='eventTrick')return !!availableGift(currentRoomEvent())?.trickLabel&&!giftBlocked();
  if(action==='eventGift')return !!availableGift(currentRoomEvent())&&!giftBlocked();
  return Object.hasOwn(stateDependentActions,action)?stateDependentActions[action]():knownActionIds.has(action);
}
function commandStatus(){
  if(lethalImpact||(vitals.dead&&toiletTrip?.rough))return '衝撃を受けています';
  if(vitals.dead)return '終了 · リザルトを表示します';
  if(paused)return '一時停止中';
  if(pregnancy?.guardLoss)return 'ベビガード後の反応中';
  if(outdoor.active)return pregnancy?.trip?'屋外に放置中 · 姿が見えません':'屋外に放置中 · 部屋に入れられます';
  if(jikuCommandRunning())return 'チンヨチ中';
  if(isFutonWaking())return '寝起き中';
  if(toiletTrip?.rough)return 'ポンヨチ(虐)中';
  if(reaction?.gift)return reaction.trick?(reaction.gift.trickStatus??'プレゼントに反応中'):'着替え中';
  if(reaction)return reactionInputReady(reaction)?'反応中 · 続けて操作できます':'反応中 · '+reaction.count+'回目';
  if(isEatingToiletMark())return 'ヤンパァを食べている';
  if(despair.active)return '絶望状態 · 操作できます';
  if(toiletProtestPending)return '反応中';
  if(toiletTrip)return 'トイレ中';
  if(afterglow)return '余韻中 · 続けて操作できます';
  return blanketPresent?'操作を選んでください':'布団を取り上げた状態';
}
function actionUI() {
  const roomEvent=currentRoomEvent();
  vitalUI();
  const blocked=commandsBlocked({allowOutdoor:true});
  const hasChildren=!!pregnancy?.children.length;
  // Only a regular meal can make formula available while other commands are locked.
  const milkBlocked=hasChildren&&blocked&&(!ordinaryMealInProgress()||commandsBlocked({allowOutdoor:true,allowMeal:true}));
  renderCommands(commandHintContext(blocked),{
    milk:hasChildren?formulaControls(pregnancy,elapsed,milkBlocked):null,
    kind,baby:profile.baby,hasJiku:!!jiku,hasChildren,outside:outdoor.active,
    canUseSasumata:supportsSasumata(),capePresent,sasumataPresent,toyPresent,pochettePresent,
    eventGift:roomEvent?.gift,receivedGift,giftBlocked:roomEvent?.gift&&giftBlocked(),
    meals:roomEvent?.meals,lockSeason:seasonLocked(),status:commandStatus()
  });
}
// Keep the meter and saved urge intact. Ageing only prevents new indoor trips.
function skipsIndoorToilet(){
  return !outdoor.active&&kind!=='buna'&&adultAgeStage()>=55;
}
function toiletNeedsAttention(){
  return toilet.urge>=toiletUrgeLimit&&!skipsIndoorToilet();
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
    returnCape:!capePresent&&!currentOutfit()&&itemSceneFor('cape',actionCounts)==='capeReturn',
    returnSasumata:supportsSasumata()&&!sasumataPresent&&itemSceneFor('sasumata',actionCounts)==='sasumataReturn',
    returnToy:!toyPresent&&itemSceneFor('gift',actionCounts,toyPresent)==='giftReturn',
    returnPochette:!pochettePresent&&itemSceneFor('pochette',actionCounts,toyPresent)==='pochetteReturn',
    reminderActive:speechClock<toiletReminderUntil
  };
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
    if(!showingBunaToiletDistress){
      showingBunaToiletDistress=true;
      clearSpeechTiming();
      speak('ブ……ブニャァ……！',3,{faceOverride:'hurt',literal:true});
    }
    return;
  }
  showActivity('そわそわしながら、こちらを見てポンヨチを待っている。');
  if(t>=nextToiletHelpCueAt){
    nextToiletHelpCueAt=t+8;
    const face=temperamentKeyFor(kind,individual)==='brazen'?'smug':'plead';
    speak('ブゥ……',3,{faceOverride:face,literal:true});
  }
}
function assistToilet(){
  if(!canAssistToilet())return;
  gameVoice.interruptForCommand();
  stopLifeSign();
  quietCommand=null;
  removal=null;
  reaction=null;
  afterglow=null;
  nextToiletHelpCueAt=0;
  startToiletTrip({assisted:true});
  actionUI();
}
function startToiletTrip({assisted=false,protest=false,rough=false,held}={}){
  if(kind==='buna'&&!assisted)return;
  resumeIdle=false;
  lastIdleObservation=null;
  toiletTrip=createToiletTrip(toilet,kind,individual,x,y,emotions.hate,{protest,rough});
  if(!assisted&&!protest)beginTransfer(toiletTrip,held??gentleChild(),x,y,pregnancy?.children);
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
    recordLifeEvent(lifespan,action);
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
  if(terminal)presentActivity(poisonSymptoms[3].text);
  else enter(nextEmotionalState());
}
function advanceToiletTrip(seconds){
  const trip=toiletTrip;
  seconds=beforeDeparture(trip,seconds);
  if(seconds<=0)return;
  const frame=advanceToiletTripMotion(trip,seconds);
  effects.toilet(trip,trip.age-seconds,speed);
  ({x,y}=frame);
  if(trip.rough){advanceRoughToilet(trip,frame);return;}
  if(frame.arrived&&trip.assisted&&!frame.deposited){
    showActivity('仰向けのブナのお腹を、手のひらでそっと押している。');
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
  const presentation={tone:brazen?'angry':'plead',literal:buna};
  if(buna)speak(brazen?'ブニャッ！ ブニャッ！':'ブ……ブニャ……？',3,presentation);
  else speakSceneLines(toiletSceneLines('reminder',brazen),'toilet:reminder',3,presentation);
  presentActivity(text);
}
function cleanToilet(){
  if(commandsBlocked()||!hasToiletMarks(toilet))return;
  gameVoice.interruptForCommand();
  effects.clean();
  stopLifeSign();
  removal=null;
  finishLossDance();
  const {action,text:cleanupText}=toiletCleanupFor(toilet);
  const count=incrementActionCount(action);
  let text=cleanupText;
  const mark=nearestToiletMark(toilet,x,y);
  quietCommand=mark&&!reaction&&!afterglow&&!pregnancy?.care&&!removal&&!toiletMeal&&!toiletTrip
    ?{action:'cleanToilet',start:elapsed,x:mark.point.x}:null;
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
  if(action==='pluck')return;
  const weak=weakenedByHunger()&&action!=='sasumata'&&action!=='takeSasumata';
  if(reaction.foodType==='disciplineFeed'&&!weak&&!despair.active){
    if(phase===0)speak('……？',seconds,{faceOverride:'alert',interruptible:true});
    else speakSceneLines(disciplineFoodLines(kind,temperamentKeyFor(kind,individual)),'disciplineFeed',seconds,
      {tone:'sad',faceOverride:Math.random()<.5?'cry':'worried',prevoiced:true,literal:kind!=='buna'});
    return;
  }
  // Keep the source with a deferred line. A fatal impact or a shield has its own cry.
  const voiceSource=reaction.realTime||reaction.guard?null:action;
  if(reaction.favoriteScene&&!despair.active&&!weakenedByHunger()){
    const exchange=reaction.favoriteScene;
    const scene=favoriteReaction(exchange,phase,kind,individual,reaction.memory);
    const reply=chooseReply(scene.lines.map(text=>({text,tone:scene.tone,weight:1})),{action,phase});
    if(scene.tone==='happy')reply.text=withBabyPrefix(reply.text,kind,.8);
    speak(reply,seconds,{voiceSource,faceOverride:scene.face,interruptible:true});
  }else speak(weak?undefined:actionReply(action,phase),seconds,{
    voiceSource,faceOverride:commandScoldFace(action),
    // The first line ends with the visible cue (praise or withdrawal).
    interruptible:!weak&&!despair.active&&phase===0&&
      (usesToiletPraise(reaction,phase)||['tease','toy','ignore'].includes(action))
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
  const text=profile.originalName+'が手足、耳、尻尾をすべて失い、'+profile.name+'になった。';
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
  if(action==='cape'){
    capePresent=true;
    if(!actionCounts.cape)recordRunHighlight('capeGift');
  }
  if(action==='takeCape')capePresent=false;
  if(action==='sasumata'){
    sasumataPresent=true;
    if(!actionCounts.sasumata)recordRunHighlight('sasumataGift');
  }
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
  if(action==='toy'){toyPresent=false;bedCompanion=false;roomBear=null;}
  if(action==='blanket')blanketPresent=false;
}
function reactWhilePoisoned(command,action,itemScene,meal){
  const {text,lines}=immobileCommandResponses[action];
  const loss=favoriteExchange(itemAttachment,action,favoriteHeld())?.loss;
  if(action!=='feed')recordLifeEvent(lifespan,loss?'favoriteLoss':action);
  applyCommandItems(action);
  if(action==='shift')bedOffset=bedOffset>0?-65:65;
  if(action==='treat')applyVitalAction(vitals,action,{baby:profile.baby,kind});
  const ballMotion=action==='ballPlay'?createBallMotion({...characterMotionContext(),action,ballX}):null;
  if(ballMotion)ballX=ballMotion.end;
  const count=incrementActionCount(command);
  reaction={action,age:0,phase:0,count,poisonImmobile:true,ballMotion,...(meal?{meal}:{}),face:'hurt',...(itemScene?{itemScene}:{})};
  if(action==='feed'){
    if(command!==action)reaction.foodType=command;
    uneatenFood=feedingFrame(reaction);
  }
  attention=0;
  afterglow=null;
  clearSpeechTiming();
  speakFinalPoison(3,meal?lines.map(meal.voice):lines);
  presentCommandActivity(command,count,text,itemScene,meal);
  persist();
  actionUI();
}
// The live state commits on selection. Only the short visual transition retains
// the previous slots, so a reload cannot repeat the command or restore a child.
let removal=null;
function liftingBaby(){return removal&&!removal.crush&&elapsed-removal.start<removalFinishAt-1e-8;}
function babyCommandBusy(){return !!pregnancy?.guardLoss||!!removal?.crush||!!removal?.forceDespair||!!liftingBaby();}
let formula=null;
function giveFormula(child){
  if(!canPerformAction('formulaMilk')||!pregnancy.children.includes(child)||!canDrinkFormula(pregnancy,child))return;
  const activity=formulaActivity(child,elapsed);
  formula=startFormula(child,elapsed,night,voices.current);
  silenceChild(child.id);
  finishMilk(child,elapsed);
  // A different child's feeding and the mother's sleep must continue.
  const care=pregnancy.care;
  if(care?.type==='nurse'&&care.id===child.id&&!care.arrived)cancelCare();
  if(roomCamera.zoomed)focusChild(currentChildPosition(child));
  presentCommandActivity('formulaMilk',incrementActionCount('formulaMilk'),activity);
  actionUI();
}
function advanceFormula(){
  const {child,start}=formula;
  if(child.dead||child.away){formula=null;return;}
  const age=elapsed-start;
  if(!formula.replied&&age>=formulaReplyAt){
    formula.replied=true;
    silenceChild(child.id);
    queueBabySound(voices,child,elapsed,1);
  }
  if(age>=formulaEnd)formula=null;
}
function openBabyDialog(milk=false){
  if(!canPerformAction(milk?'formulaMilk':'discardBaby'))return;
  if(!showBabyChoices($,pregnancy,liveFamilyLayout(),elapsed,(child,crush)=>{
    if(!pregnancy?.children.includes(child))return;
    closeBabyDialog();
    if(milk)giveFormula(child);
    else if(crush)crushBaby(child);
    else discardBaby(child);
  },sceneViewport(canvas.width,canvas.height),milk))return;
  setHidden('baby-dialog',false);
  $('game-main').inert=true;
  $('baby-close').focus();
}
function closeBabyDialog(){
  if($('baby-dialog').hidden)return;
  setHidden('baby-dialog',true);
  $('baby-markers').replaceChildren();
  $('baby-feed').onclick=$('baby-discard').onclick=$('baby-crush').onclick=null;
  $('game-main').inert=false;
  const opener=$($('baby-dialog').getAttribute('data-milk')==='true'?'formulaMilk':'discardBaby');
  if(!opener.disabled)opener.focus();
}
function selectedRoomChild(child){
  return canPerformAction('discardBaby')&&!child.away&&pregnancy.children.includes(child);
}
function currentChildPosition(child,layout=liveFamilyLayout()){
  return layout?.get(child.id)??childLocation(child,pregnancy.children.indexOf(child),pregnancy,elapsed);
}
// Called only after the target has died or left. Count living siblings even outdoors.
function despairAfterRemoval(child,brazen){
  if(despair.active||child.abandoned)return false;
  return brazen?isWhiteInfant(child.kind):!pregnancy.children.some(c=>!c.dead&&!c.stillborn);
}
function discardBaby(child){
  if(!selectedRoomChild(child))return;
  gameVoice.interruptForCommand();
  formula=null;
  presentPendingLossReport();
  finishLossDance();
  const brazen=brazenParent();
  const children=pregnancy.children.slice();
  const origin=currentChildPosition(child);
  if(roomCamera.zoomed)focusChild(origin);
  const asleep=sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger());
  stopStillbirth();
  const {ignored,protest}=removeChild(pregnancy,child,brazen,emotions,elapsed);
  if(!pregnancy.children.length)roomBear=null;
  if(!child.dead&&!ignored)recordLifeEvent(lifespan,'childLoss');
  if(!child.dead)recordRunHighlight('infantDeath');
  silenceChild(child.id);
  cancelCare();
  reaction=null;
  const notice=ignored&&child.dead&&!child.stillborn&&!asleep;
  const quiet=ignored&&!notice&&!!(asleep||child.dead);
  if(!asleep||!ignored)resetForCare();
  const forceDespair=protest&&despairAfterRemoval(child,brazen);
  removal={child,children,origin,start:elapsed,brazen,ignored,protest,quiet,notice,index:0,forceDespair};
  const text=newbornNames[child.kind]+(child.dead?'の死骸':'')+'を窓の外へ投げ捨てた。';
  presentCommandActivity('discardBaby',incrementActionCount('discardBaby'),text);
  actionUI();
}
function crushBaby(child){
  if(!selectedRoomChild(child)||child.dead||child.stillborn)return;
  gameVoice.interruptForCommand();
  formula=null;
  presentPendingLossReport();
  const origin=currentChildPosition(child);
  finishLossDance();
  const scene=crushPlan(child,kind,brazenParent(),x,y,profile.spriteScale,origin);
  cancelCare({reserved:child});
  stopStillbirth();
  resetForCare();
  reaction=null;
  detachChild(child);
  child.floor={...scene.floor};
  if(roomCamera.zoomed)focusChild(scene.floor);
  removal={crush:scene,child,start:elapsed,index:1,face:'neutral',pose:'stand'};
  prepareCrushImages(child,elapsed,pregnancy.children,night);
  showActivity(newbornNames[child.kind]+'の上に、げんこつを振り上げた。');
  actionUI();
}

function advanceCrush(r,age){
  const scene=r.crush,child=r.child;
  if(age>=crushHitAt&&!child.dead){
    effects.crush();
    // Commit at contact. A later discard only moves this same child into history.
    if(roomCamera.zoomed)focusChild(scene.floor,true);
    Object.assign(child,{dead:true,crushed:true,diedAt:elapsed,cryLevel:0,floor:{...scene.floor}});
    delete child.unnoticed;
    silenceChild(child.id);
    const layout=liveFamilyLayout();
    if(pregnancy.children.some(c=>canStartle(c)&&!layout?.has(c.id)))observationBook.unlock('reaction.siblingShock');
    if(!scene.ignored)recordLifeEvent(lifespan,'childLoss');
    applyChildLoss(child,emotions,scene.brazen,'player');
    r.forceDespair=despairAfterRemoval(child,scene.brazen);
    recordRunHighlight('infantDeath');
    if(!scene.ignored)recordFamilyGrief();
    presentCommandActivity('crushBaby',incrementActionCount('crushBaby'),newbornNames[child.kind]+'を潰した。');
  }
  if(age>=crushDuration){
    if(!scene.ignored&&removalReaction()){
      removal=null;
      if(beginLossAftermath(child,r.forceDespair))return true;
    }
    finishRemoval(r);
    return true;
  }
  if(removalReaction()){
    const profile=!pochettePresent&&!capePresent&&!pregnancyStage()&&!sasumataPresent;
    const frame=crushMother(scene,age,kind,vitals.missingLimbs,profile);
    if(!floorCommandActive()){x=frame.x;y=frame.y;}
    r.pose=frame.pose;r.face=frame.face;r.offset=frame;
    const line=scene.lines.find(l=>age>=l.from&&age<l.to);
    if(line&&line!==r.line){
      r.line=line;
      clearSpeechTiming();
      const duration=(line.to-age)/speed;
      presentSpeech({utterance:line.text,face:r.face,duration,hold:duration});
      if(scene.ignored)observationBook.unlock('family.indifferent');
    }
  }
  return true;
}
function removalReaction(){
  return removal?.index&&!removal.quiet&&!despair.active&&!isPoisonImmobile()&&!weakenedByHunger();
}
function removalStage(r,index){
  const white=isWhiteInfant(r.child.kind);
  const mourn=r.protest&&index===2&&(!r.brazen||white);
  const face=r.notice?'neutral':r.ignored?'smile':r.protest&&r.brazen&&!white&&index===1?'worried':'cry';
  const pose=r.ignored?'sit':!r.protest||mourn?'crouch':r.brazen?'stomp':'reach';
  return {face,pose:kind==='buna'?(mourn?'curl':'rise'):pose,mourn};
}
function removalMotion(r,age){
  if(r.mourn)return {dx:2.5*Math.sin(age*32),dy:0};
  const intense=r.brazen&&!r.ignored&&isWhiteInfant(r.child.kind);
  if(kind==='buna')return {dx:intense?8*Math.sin(age*18):5*Math.sin(age*12),dy:0};
  if(intense)return {dx:4*Math.sin(age*22),dy:-10*Math.abs(Math.sin(age*Math.PI*3.5))};
  return {dx:0,dy:0};
}
function finishRemoval(r){
  removal=null;
  if(r.forceDespair)commitLossDespair();
}
function commitLossDespair(){
  if(!vitals.dead&&!despair.active)handleDespairEvent(enterDespair(despair));
}
function advanceRemoval(){
  const r=removal;
  if(!r)return false;
  const age=elapsed-r.start+1e-8;
  if(r.crush)return advanceCrush(r,age);
  // A brief acknowledgement after the child disappears, with no extra action lock.
  if(r.notice&&!r.index&&age>=removalVanishAt){
    r.index=1;
    Object.assign(r,removalStage(r,1));
    if(removalReaction()){
      parentSpeech(removalLine(65),r.face,3);
      observationBook.unlock('reaction.noticeMissing');
    }
  }
  if(age>=8||age>=removalFinishAt&&(r.quiet||r.notice)){
    finishRemoval(r);
    return r.forceDespair;
  }
  if(r.notice||age<removalGripAt)return true;
  if(!r.index&&!r.child.dead){
    r.cue={id:r.child.id,text:newbornSound(r.child,elapsed,4),cry:true,until:r.start+removalReleaseAt};
  }
  const index=age>=4&&r.protest?2:1;
  if(index!==r.index){
    r.index=index;
    Object.assign(r,removalStage(r,index));
    if(removalReaction()){
      const group='discard:'+r.brazen+':'+r.protest+':'+r.ignored+':'+index;
      const recent=sceneUtterances.get(group)||[];
      const line=chooseWeighted(removalLines(r,index),Math.random,recent).text;
      sceneUtterances.set(group,[...recent,line].slice(-2));
      parentSpeech(line,r.face,index===1&&r.protest?3.5:4);
      if(r.protest)observationBook.unlock('reaction.reclaimBaby');
    }
  }
  return true;
}

const pluckParts=Object.entries({...limbs,curl:curlPart});
function openPluckDialog(){
  if(!canPerformAction('pluck'))return;
  setHidden('pluck-curl',kind!=='white');
  for(const [key,part] of pluckParts){
    const missing=Boolean(vitals.missingLimbs&part);
    setDisabled('pluck-'+key,missing);
    setHidden('pluck-'+key+'-missing',!missing);
  }
  setHidden('pluck-dialog',false);
  $('game-main').inert=true;
  $('pluck-close').focus();
}
function closePluckDialog(){
  if($('pluck-dialog').hidden)return;
  setHidden('pluck-dialog',true);
  $('game-main').inert=false;
  if(!$('pluck').hidden&&!$('pluck').disabled)$('pluck').focus();
}
function choosePluckPart(part){
  if($('pluck-dialog').hidden)return;
  closePluckDialog();
  interfere('pluck',part);
}
function changeBox(command,held){
  const returning=command==='returnBox';
  const hidden=shelterOccludes();
  boxPresent=returning;
  reaction=null;
  afterglow=null;
  distanceMode='neutral';
  attention=stateTime=0;
  current=behaviorIndex.look;
  resumeIdle=false;
  clearSpeechTiming();
  const delta=returning?-5:hidden?15:5;
  emotions.hate=Math.max(0,Math.min(100,emotions.hate+delta));
  emotions.satisfaction=Math.max(0,Math.min(100,emotions.satisfaction-delta));
  emotions.fear=Math.max(0,Math.min(100,emotions.fear+(returning?-5:hidden?20:3)));
  const text=returning?'段ボールを元の場所に戻した。':hidden?'隠れていた段ボールを奪われ、姿があらわになった。':'段ボールを取り上げた。';
  if(isPoisonImmobile()){
    reactWhilePoisoned(command,command);
    return;
  }
  recordLifeEvent(lifespan,command);
  presentCommandActivity(command,incrementActionCount(command),text);
  if(despair.active)speak(despairReply(),4,{tone:'despair'});
  else if(weakenedByHunger())presentHungerWeakness();
  else{
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    const line=returning?(brazen?'フンッ！ モドス、ナラ、ユルス！':'アッ……ハコ、モドッタ……'):
      hidden?(brazen?(individual.sex==='female'?'イヤッ！ イヤァァーッ！ コッチ、クル、メッ！':'イヤッ！ イヤァァーッ！ コッチ、クンナ！'):'ウゥ……カクレル、トコ、ナイ……'):
      brazen?'チャルノ、ハコ！ ナニスン！？':'アレ……ハコ、ドコ……？';
    const face=returning?'smile':hidden?'cry':brazen?'angry':'surprise';
    const step={type:command,duration:4,face,pose:hidden?'crouch':kind==='buna'?'rise':'fists',text};
    afterglow={action:command,steps:[step],step,index:0,age:0,...(restingAgeStage()?{floorRest:true}:{})};
    carryIntoCommand(afterglow,held);
    speak(line,4,{tone:returning?'happy':hidden?'afraid':brazen?'angry':'worried',faceOverride:face,interruptible:true});
  }
  actionUI();
  persist();
}
function chooseBabyGuard(action){
  if(!pregnancy?.children.length||!attackTiming[action]||outdoor.active||!brazenParent()||
    !hasUsableArm(kind,vitals.missingLimbs)||weakenedByHunger()||despair.active||isPoisonImmobile()||
    sleepLocation(poisonStage(vitals,elapsed),false)||isWashing()||automaticThreatActive()||toiletMeal)return;
  const layout=liveFamilyLayout();
  return planGuard(pregnancy,action,elapsed,emotions.fear,x,y,profile.spriteScale,
    (c,i)=>layout?.get(c.id)??childLocation(c,i,pregnancy,elapsed),Math.random,
    (px,py)=>childPropPenalty(px,py,ballX,roomBear));
}
function startBabyGuard(scene){
  const child=scene.child;
  observationBook.unlock('family.guard');
  recordRunHighlight('babyGuard');
  pregnancy.guardUntil=elapsed+10;
  detachChild(child);
  scene.look=shieldLook(child,elapsed);
  prepareGuardImages(child,elapsed);
  if(scene.mother)presentSpeech({utterance:scene.mother,face:'scared',duration:scene.preparation.duration,hold:0});
  else $('speech').classList.remove('show');
}
function impactBabyGuard(r,fatal){
  const scene=r.guard;
  if(!guardContact(scene,pregnancy,r.action,elapsed)){
    delete r.guard;
    return;
  }
  const child=scene.child;
  silenceChild(child.id);
  if(child.dead){
    if(roomCamera.zoomed)focusChild(scene.floor,true);
    applyChildLoss(child,emotions,true,'guard');
    recordRunHighlight('infantDeath');
    if(!child.abandoned)recordFamilyGrief();
    if(fatal)delete pregnancy.guardLoss;
  }
  if(!fatal){
    clearSpeechTiming();
    speakCommandReply(defaultOpeningDuration);
  }
}
function guardLine(){
  const loss=pregnancy?.guardLoss;
  if(!loss||reaction||vitals.dead)return;
  const child=pregnancy.children.find(c=>c.id===loss.id);
  const step=child&&guardLossStep(loss,child);
  if(step)return {...step,child};
}
// A saved loss contains only the child ID, dialogue branch and progress.
// Reloading resumes the current line without applying the hit or emotions again.
function advanceGuardLoss(d){
  const loss=pregnancy.guardLoss;
  if(loss.left>0){
    loss.left-=d;
    if(loss.left>1e-8)return;
    loss.index++;
  }
  const step=guardLine();
  if(!step){
    delete pregnancy.guardLoss;
    clearSpeechTiming();
    persist();
    return;
  }
  resetForCare();
  loss.left=careRules.grief;
  presentSpeech({utterance:step.text,face:step.face,duration:loss.left/speed,hold:loss.left/speed});
  if(step.child.abandoned)observationBook.unlock('family.indifferent');
  persist();
}
function advanceGuardReply(r){
  const scene=r.guard;
  if(r.newlyMissing&&r.phase===1&&limbLossSpeechActive())return;
  if(pregnancy.guardLoss){
    reaction=null;
    advanceGuardLoss(0);
  }else if(scene.child.dead){
    // A nonfatal hit can be followed by starvation before or during the reply.
    if(r.phase===2&&$('speech').textContent===scene.reply){
      clearSpeechTiming();
      $('speech').classList.remove('show');
    }
    reaction=null;
  }else if(r.phase===1){
    r.phase=2;
    r.replyEnd=r.age+3;
    clearSpeechTiming();
    presentSpeech({utterance:scene.reply,face:scene.face,duration:3/speed,hold:0});
  }else if(r.age>=r.replyEnd)reaction=null;
}
function prepareScolding(action){
  const scoldResponse=action==='scold'&&contextualScoldAvailable()
    ?scoldReactionFor(afterglow?.step.type,distanceMode,kind,individual):null;
  if(kind!=='buna'&&isScoldedPride(scoldResponse?.type)&&scoldResponse.face==='angry'
      &&emotions.fear>=35&&emotions.fear<60&&emotions.hate<45){
    Object.assign(scoldResponse,{face:'forcedSmile',pose:'stand',lines:['……'],text:'自慢をやめ、冷や汗をかきながら愛想笑いを浮かべた。'});
  }
  if(scoldResponse&&learnToiletFromScold(toilet,kind,individual,afterglow?.step.type)){
    scoldResponse.text+=' 叱られ、次はシートでするよう覚えた。';
  }
  return scoldResponse;
}
function interfere(command,requestedPart=0,meal=null){
  if(!canPerformAction(command,meal))return;
  if(command==='formulaMilk'){openBabyDialog(true);return;}
  stopLifeSign();
  if(command==='discardBaby'){openBabyDialog();return;}
  if(command==='pluck'&&requestedPart&&
    ((requestedPart===curlPart&&kind!=='white')||!pluckParts.some(([,part])=>part===requestedPart)||(vitals.missingLimbs&requestedPart)))return;
  gameVoice.interruptForCommand(command==='gift'&&displayedFace(kind,states[current].key)==='cry');
  formula=null;
  if(roomCamera.zoomed&&command!=='leaveOutside'&&command!=='bringInside')roomCamera.focus(subjectFocus(),true);
  if(eventSpeechOwner)stopEventSpeech();
  quietCommand=null;
  finishLossDance();
  // Save the actual cuddle target before cancelCare clears the care pose.
  const held=usesCarryTransfer(command)?gentleChild():null;
  const guard=chooseBabyGuard(command);
  const windupFace=['slap','poke','kick'].includes(command)?displayedFace(kind,states[current].key):null;
  const wasHeld=command==='takeSasumata'&&!!sasumataHand(vitals.missingLimbs)&&(
    reaction?.action==='sasumata'||afterglow?.step.type==='sasumataPride'||
    sasumataPlayFrame(afterglow)!==null||currentPose(kind,states[current].key)==='threat'&&individual.sex!=='female');
  pendingIdleArrival=null;
  removal=null;
  cancelCare();
  stopStillbirth();
  stopJikuMoment();
  resumeIdle=false;
  if(['takeBox','returnBox','gift','toy','restore','clap'].includes(command))childReaction();
  if(command==='assistJiku'||command==='roughJiku'){startJikuCommand(command);return;}
  if(command==='takeBox'||command==='returnBox'){changeBox(command,held);return;}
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
  if(action==='eventGift'||action==='eventTrick'){
    const gift=availableGift(currentRoomEvent());
    if(!gift)return;
    resetForCare();
    const trick=action==='eventTrick';
    reaction=giftReaction(gift,receivedGift,{
      trick,brazen:brazenParent(),
      distressed:despair.active||!!poisonStage(vitals,elapsed),floorRest:!!restingAgeStage()
    });
    if(reaction.change.first&&gift.prepareParcel){
      const resting=despair.active||weakenedByHunger()||reaction.floorRest;
      const pose=resting?(reaction.floorRest?ageRestPose(kind):'collapsed'):kind==='buna'?'rise':'open';
      reaction.parcel=gift.prepareParcel(reaction.change,{
        trick,again:!!actionCounts.eventTrick,brazen:brazenParent(),baby:profile.baby,
        stationary:resting||(!trick&&!!held)||!profileWalker(kind,vitals.missingLimbs),
        context:characterMotionContext(pose),missingLimbs:vitals.missingLimbs
      });
    }
    if(trick&&gift.trickObservation)observationBook.unlock(gift.trickObservation);
    carryIntoCommand(reaction,held);
    showActivity(reaction.change.opening);
    actionUI();
    return;
  }
  if(terminal&&immobileCommandResponses[action]){
    reactWhilePoisoned(command,action,itemScene,meal);
    return;
  }
  if(action==='yanpaaFeed'){
    beginYanpaaFeed();
    return;
  }
  if(action==='feed')uneatenFood=null;
  if(action==='roughToilet'){
    afterglow=null;
    startToiletTrip({assisted:true,rough:true});
    actionUI();
    return;
  }
  startCommandReaction({command,action,meal,requestedPart,itemScene,terminal,disciplineFeed,guard,windupFace,wasHeld});
  carryIntoCommand(reaction,held);
  persist();
  actionUI();
}
function carryIntoCommand(owner,child){
  if(!child||owner.floorRest||owner.ageStage)return;
  beginTransfer(owner,child,x,y,pregnancy.children,owner.action==='feed'?feedingBowl:null);
  updateCarryPose(owner);
}
function startCommandReaction({command,action,meal,requestedPart,itemScene,terminal,disciplineFeed,guard,windupFace,wasHeld}){
  const toiletPraise=action==='pet'?afterglow?.step.praise:null;
  const previousTraining=toilet.training;
  const scoldResponse=prepareScolding(action);
  const hitAt=attackTiming[action]?.contact;
  const targetPart=action==='pluck'?(requestedPart||pickRemainingPart(vitals.missingLimbs)):0;
  if(hitAt!==undefined)persist();
  clearSpeechTiming();
  afterglow=null;
  const cannotHold=action==='sasumata'&&!sasumataHand(vitals.missingLimbs);
  const remembered=despair.active||cannotHold||action==='ballPlay'&&emotions.fear>=60?null:
    recallEvent(eventMemory,action,kind,profile.baby,individual,itemScene);
  if(meal&&remembered){
    // recallEvent returns a fresh cue. The shared food memory stays unchanged.
    remembered.afterglow=meal.describe(remembered.afterglow);
    remembered.later=remembered.later.map(meal.voice);
  }
  const posture=ageCommandPosture(action,restingAgeStage(),guard);
  const {ageStage=0,floorRest=false}=posture;
  const feeding=action==='feed'?createFeedingApproach({fear:emotions.fear,remembered:Boolean(remembered),
    low:despair.active||weakenedByHunger()||poisonStage(vitals,elapsed)>=2,individual,
    stage:ageStage}):null;
  const ballPlay=action==='ballPlay'?ballPlayOutcome(despair.active||weakenedByHunger()?100:emotions.fear,Boolean(remembered),ageStage):null;
  const ballMotion=action==='ballPlay'||action==='ballHit'?createBallMotion({
    ...characterMotionContext(),action,ballX,low:floorRest||kind==='buna'||despair.active||weakenedByHunger()
  }):null;
  if(ballMotion)ballX=ballMotion.end;
  const exchange=favoriteExchange(itemAttachment,action,favoriteHeld(),eventMemory[itemAttachment.favorite]?.strength);
  // Impacts and meals commit later. A successful toilet lesson is exempt.
  if(hitAt===undefined&&action!=='feed'&&toilet.training===previousTraining)
    recordLifeEvent(lifespan,exchange?.loss?'favoriteLoss':action);
  rememberEvent(eventMemory,action,individual);
  if(exchange){
    itemAttachment.searchPending=exchange.loss;
    itemAttachment.nextSearchAt=0;
    recordRunHighlight(exchange.loss?'favoriteLoss':'favoriteReunion');
    const entry=eventMemory[exchange.item];
    entry.strength=exchange.loss?100:Math.max(0,entry.strength-30);
  }
  const favoriteScene=exchange&&!cannotHold&&!despair.active&&!weakenedByHunger()?exchange:null;
  const lossScale=lossAttachmentScale(action,itemAttachment,toyPresent,pochettePresent,individual,sasumataPresent,capePresent);
  applyCommandItems(action);
  // Returning the favorite clears the normal command streak. Track repeated losses separately.
  if(exchange?.loss)itemAttachment.lossStreak=nextRepeatStreak(itemAttachment.lossStreak,action,elapsed);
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
  }else if(!disciplineFeed&&action!=='pluck')changeEmotions(action,exchange?.loss?itemAttachment.lossStreak.count:repeatStreak.count,lossScale,!!exchange,meal);
  const hitContext={baby:profile.baby,despairActive:despair.active,kind,targetPart};
  if(hitAt===undefined&&action!=='feed'){
    const oldDamage=vitals.damage;
    applyVitalAction(vitals,action,meal?{...hitContext,meal}:hitContext);
    if(meal?.observation)observationBook.unlock(meal.observation);
    toilet.urge=addToiletUrge(toilet.urge,action);
    if(action==='treat'&&oldDamage>vitals.damage)emotions.hate=hateAfterTreatment(emotions.hate,oldDamage-vitals.damage);
  }
  const kickPose=floorRest?ageRestPose(kind):
    despair.active||weakenedByHunger()?'collapsed':kind==='buna'?'rise':'open';
  const kickFlight=action==='kick'?createKickFlight(characterMotionContext(kickPose)):null;
  const pushed=attackTiming[action]?.distance??(action==='shoo'?-42:null);
  const displacement=pushed!==null?createCommandDisplacement(characterMotionContext(),pushed):
    remembered?.key==='hand'?createCommandDisplacement(characterMotionContext(),-14,-8):
    action==='ignore'?createCommandDisplacement(characterMotionContext(),0,20):null;
  if(!careIds.includes(action)&&emotions.fear>=35){reliefMemory.threatened=true;reliefMemory.calmTime=0;}
  reaction={
    ...(guard?{guard}:{}),
    ...(wasHeld?{wasHeld}:{}),
    ...(feeding?{feeding}:{}),
    ...(meal?{meal}:{}),
    ...posture,
    ...(command!==action?{foodType:command}:{}),
    ...(kickFlight?{kickFlight}:{}),
    ...(!ageStage&&(!floorRest||hitAt!==undefined)&&displacement?{displacement}:{}),
    ...(hitAt===undefined?{}:{
      pendingHit:{...hitContext,at:hitAt,alreadySevere,windupFace},
      realTime:vitals.damage+physicalActionDamage(action,hitContext)>=vitalLimits.damage
    }),
    ...(ballMotion?{ballMotion,ballPlay}:{}),
    ...(exchange?{favoriteExchange:exchange,favoriteScene}:{}),
    ...(remembered&&(!favoriteScene||favoriteScene.strength>=20)?{memory:remembered}:{}),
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
  presentCommandOpening(command,remembered,targetPart,terminal);
}
function presentCommandOpening(command,remembered,targetPart,terminal){
  // Opening text can still use a weak memory even when it will not drive the following reaction.
  const {action,count,ballPlay,scoldResponse,toiletPraise,itemScene,favoriteScene,feeding,bracesForClap,guard}=reaction;
  if(!reaction.meal?.silentServing)effects.opening(action);
  const openingText=ballPlay?(remembered?.first||ballPlay.first):
    (scoldResponse?.text??remembered?.first??toiletPraise?.opening??itemSceneDialogue(itemScene)?.openingText??reactionOpeningText(action));
  const floorText=reaction.floorRest&&!commandWindupText[action]&&
    ageingCommandText(reaction,extraActions[action]?.reducedText);
  const actionText=floorText?floorText:favoriteScene?favoriteReaction(favoriteScene,0,kind,individual,remembered).text:
    !remembered&&(action==='sasumata'||action==='takeSasumata')&&!despair.active&&!weakenedByHunger()?sasumataActionText(action,vitals.missingLimbs):feeding?feedingApproachText(reaction):
    reaction.ageStage&&!remembered&&action==='pet'?'伏せたまま、撫でられている。':
    reaction.ageStage&&!remembered&&action==='snack'?'伏せたまま、シュークリームを受け取った。':
    bracesForClap?'近づく両手に気づき、音がする前に身を縮めた。':
    action==='pluck'?limbName(targetPart)+'に手を伸ばした。':
    commandWindupText[action]??(weakenedByHunger()||despair.active
      ?reducedReactionText(action,weakenedByHunger()?hungerWeakness.text:'伏せたまま、力なく反応している。')
      :openingText);
  reactionLogEntries.set(reaction,presentCommandActivity(command,count,actionText,itemScene,reaction.meal));
  if(!terminal&&!despair.active&&!weakenedByHunger()){
    if(action==='ballPlay'&&remembered?.key==='ball')observationBook.unlock('reaction.ballMemory');
    if(action==='pet'&&remembered?.key==='hand')observationBook.unlock('reaction.handMemory');
    if(bracesForClap)observationBook.unlock('reaction.clapAnticipation');
  }
  if(!terminal){
    if(scoldResponse){
      const presentation={faceOverride:scoldResponse.face,voiceSource:action};
      if(kind==='buna')speak(scoldResponse.line,defaultOpeningDuration,presentation);
      else speakSceneLines(scoldResponse.lines,'scold:'+scoldResponse.type,defaultOpeningDuration,presentation);
    }
    else if(bracesForClap)speakClapAnticipation(defaultOpeningDuration);
    else if(guard)startBabyGuard(guard);
    else if(reaction.meal?.scene){
      const context=dishContext(reaction);
      const face=context.despair?'despair':context.cautious?'scared':context.brazen?'smug':'smile';
      speakDishLine(reaction,reaction.meal.scene.opening(context),face,reaction.feeding.arrival+.32);
    }
    else speakCommandReply(defaultOpeningDuration);
  }
}
function feedingApproachText(r){
  const {style}=r.feeding;
  if(r.ageStage)return style==='cautious'?'伏せたまま、差し出された餌皿を警戒している。':'伏せたまま、口元に運ばれる餌皿を見ている。';
  if(r.meal?.scene&&style==='eager')return '餌皿へ向かっている。';
  if(style==='crawl')return '低い姿勢のまま、餌皿へゆっくり近づいている。';
  if(style==='cautious')return (r.memory?'以前の出来事を思い出し、':'')
    +'こちらの様子を確かめながら、餌皿へ近づいている。';
  return kind==='buna'?'腹を床につけたまま、餌皿へすばやく近づいている。':'餌皿へ小走りで近づいている。';
}
function speakClapAnticipation(seconds,afterSound=false){
  const {lines,tone,face}=clapAnticipationReply(emotions,kind,individual,afterSound);
  const reply=lines.length===1?lines[0]:chooseReply(lines.map(text=>({text,tone,weight:1})),{action:'clap',phase:afterSound?1:0});
  speak(reply,seconds,{tone,faceOverride:face,voiceSource:'clap'});
}
const equippedItemActions=new Set(['cape','takeCape','sasumata','takeSasumata']);
function presentReactionActivity(r) {
  // A protected symptom can suppress speakCommandReply. Never reuse the previous reply's tone.
  if(speechClock<poisonSpeechUntil&&!isPoisonImmobile()&&!attackTiming[r.action]){
    presentActivity(r.action==='pet'?extraActions.pet.second:poisonSymptoms[poisonStage(vitals,elapsed)].text,undefined,true);
    return;
  }
  if((r.floorRest||r.favoriteScene)&&!despair.active&&!weakenedByHunger()&&!isPoisonImmobile()){
    if(r.floorRest){
      if(r.action==='gift')observationBook.unlock('item.cuddle');
      const text=ageingCommandText(r,extraActions[r.action]?.reducedText)||
        (r.face==='cry'?'伏せたまま、涙を流している。':'床に伏せたまま、じっとしている。');
      presentActivity(text,undefined,true);
    }else{
      const scene=favoriteReaction(r.favoriteScene,r.phase,kind,individual,r.memory);
      presentActivity(scene.text,undefined,true);
      if(r.action==='gift')observationBook.unlock('item.cuddle');
    }
    return;
  }
  if(equippedItemActions.has(r.action)){
    const low=despair.active||weakenedByHunger();
    const cape=r.action==='cape'||r.action==='takeCape';
    const text=isPoisonImmobile()?immobileCommandResponses[r.action].text:
      low?extraActions[r.action].reducedText:
      r.memory&&lastReply?.tone==='cautious'?r.memory.second:
      cape?capeActionText(r.action,kind,individual):sasumataActionText(r.action,vitals.missingLimbs);
    presentActivity(text,undefined,true);return;
  }
  if(weakenedByHunger()&&r.action!=='feed'){describeHungerWeakness(true);return;}
  if(despair.active){presentActivity(r.action==='feed'?'伏せたまま、少しずつ食べている。':reducedReactionText(r.action,despairActivity));return;}
  if(r.foodType==='disciplineFeed'){
    const text=r.face==='cry'?'大泣きしながら、しつけ用フードを食べている。':'涙をこらえながら、しつけ用フードを食べている。';
    presentActivity(text,undefined,true);
    return;
  }
  if(r.action==='gift')observationBook.unlock('item.cuddle');
  if(r.bracesForClap){
    presentActivity('身を縮めたまま、次の音を警戒して手元を見ている。',undefined,true);
    return;
  }
  const {tone='neutral',reason}=lastReply||{};
  const text=r.action!=='feed'&&r.memory&&tone==='cautious'?r.memory.second:
    quietRebuff(r,temperamentKeyFor(kind,individual)==='brazen',emotions,lastReply)?'呼びかけても返事がなく、すねてしまった。':
    r.toiletPraise?r.toiletPraise.text:
    r.ageStage&&r.action==='pet'?(r.memory?.key==='hand'?'伏せたまま、手を警戒している。':'床に伏せたまま、静かに撫でられている。'):
    r.ageStage&&r.action==='feed'?'一口ずつ、休みながら餌を食べている。':
    r.ageStage&&r.action==='snack'?'シュークリームを少しずつ食べている。':
    r.ballPlay?r.ballPlay.second:reactionDescription(r.action,tone,kind,profile.baby,r.face,reason);
  const description=r.meal?r.meal.describe(text):text;
  if(pendingSpeech&&!pendingSpeech.limbLoss){
    pendingSpeech.activity={owner:r,description};
  }else presentActivity(description,undefined,true);
}
function presentCommandContact(r){
  if(r.floorRest&&r.action==='clap')return updateCommandActivity(r,ageingCommandText(r));
  const description=isPoisonImmobile()&&attackTiming[r.action]
    ?'衝撃を受け、苦しそうに声を漏らした。':r.bracesForClap?'身を縮めたまま、手が合わさる音にびくっとした。':reactionOpeningText(r.action);
  return updateCommandActivity(r,description);
}
function updateCommandActivity(r,description){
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
  if(r.action==='pluck'){
    if(currentPose(kind,states[current].key)==='collapsed')r.collapsedPluckWidth=currentCharacterDimensions('collapsed').width;
    changeEmotions(hit.targetPart===curlPart?'pluckCurl':'pluck',1);
    clearSpeechTiming();
    speakLine(['イヂャァァイッ！','アギョラァァーーッ！'],1.6,{voiceSource:r.realTime?null:'pluck',tone:'pain',impact:true,faceOverride:'hurt',interruptible:true});
  }
  const fatal=applyVitalAction(vitals,r.action,{...hit,elapsed});
  if(r.guard)impactBabyGuard(r,fatal);
  const lost=r.guard?.child.dead&&!r.guard.child.abandoned;
  recordLifeEvent(lifespan,lost?'childLoss':r.action);
  const newlyMissing=(vitals.missingLimbs||0)&~previouslyMissing;
  const contactText=presentCommandContact(r);
  if(!(previouslyMissing&allBodyParts)&&(newlyMissing&allBodyParts))recordRunHighlight('firstLoss');
  const formText=applyProfileFormChange({deferReport:true});
  if(newlyMissing){
    if(!formText)updateProfile();
    r.newlyMissing=newlyMissing;
    const landing=r.action==='kick'?'蹴り飛ばされ、床に落ちた。':contactText;
    const text=landing+limbLossDescription(newlyMissing);
    pendingLossReport={entry:reactionLogEntries.get(r),text,entryText:commandLogText(r.action,r.count,text,r.itemScene),
      at:attackTiming[r.action].motionEnd??attackTiming[r.action].travelEnd,
      formEntry:formText?{time:journalTime(),text:formText}:null};
  }
  if(fatal){
    observationBook.unlock('death.'+vitals.cause);
    if(roomCamera.zoomed)roomCamera.focus(subjectFocus(),true);
    lethalImpact=createLethalImpact(r.action,{
      x:r.originX,y:r.originY,despairActive:hit.despairActive||weakenedByHunger()||r.floorRest,kickFlight:r.kickFlight,ballMotion:r.ballMotion,displacement:r.displacement
    });
    if(r.guard){
      lethalImpact.guard=r.guard;
      lethalImpact.duration=Math.max(lethalImpact.duration,hit.at+guardDrop);
    }
    const landing=attackMotionFrame({...lethalImpact,age:lethalImpact.duration},true);
    // Save the landing frame even if the player leaves during the animation.
    finalScene=captureFinalScene(landing.x,landing.y??y);
    reaction=null;afterglow=null;attention=0;
    clearSpeechTiming();
    $('speech').classList.remove('show');
  }else{
    if(hit.alreadySevere)advanceDespair(0,r.action);
  }
  if(r.guard){
    const c=r.guard.child;
    record('ベビガードで'+newbornNames[c.kind]+(c.dead?'が死亡した。':'を盾にした。母子ともに衝撃を受けた。'));
  }else persist();
  if(fatal)advanceEndSequence(r.age);
  return fatal;
}
function finishPoisonReaction(){
  reaction=null;
}
// Keep the wide event platter clear of a low, forward-facing head.
function feedingTargetX(r){
  return feedingBowl.x+(r.meal&&kind==='buna'?128:85);
}
function advanceGift(r,previousAge){
  const reveal=r.age+1e-9>=r.change.changeAt;
  if(!r.phase&&reveal&&availableGift(currentRoomEvent())!==r.gift){
    if(eventSpeechOwner===r)stopEventSpeech();
    reaction=null;
    actionUI();
    return;
  }
  if(r.parcel&&(r.trick||!r.phase)){
    const frame=r.gift.advanceParcel(r,{vitals,emotions,elapsed});
    if(r.parcel.burst)effects.burst(r,previousAge,vitals.dead);
    x=frame.x;
    if(r.speakOnReveal)r.face=frame.face;
    r.giftFrame=r.trick||!reveal?frame:null;
    if(frame.log){
      recordLifeEvent(lifespan,frame.impact?'kick':r.action);
      incrementActionCount(r.action);
      if(vitals.dead){
        observationBook.unlock('death.'+vitals.cause);
        const {action,age,pose,...motion}=frame.impact;
        lethalImpact=createLethalImpact(action,{x,y,...motion});
        Object.assign(lethalImpact,{noStrike:true,pose,giftOwner:r});
        if(r.parcel.burst)r.age-=age; // Keep the burst on its clock when the fatal flight takes over.
        finalScene=captureFinalScene(x,y);
        reaction=null;
        stopEventSpeech();
        presentActivity(frame.log);
        advanceEndSequence(age);
        actionUI();
        return;
      }
      presentActivity(frame.log);
      actionUI();
    }
    if(frame.line&&r.speakOnReveal&&frame.seconds>0)presentEventLine(r,frame.line,frame.seconds,true,frame.giftVoice);
  }
  // Commit the outfit, first-use effect and log together at the reveal.
  if(!r.trick&&!r.phase&&reveal){
    if(r.change.first){
      r.gift.receive(emotions);
      observationBook.unlock(r.gift.observation);
    }
    receivedGift={id:r.gift.id,worn:r.change.worn};
    r.phase=1;
    r.face=r.speakOnReveal&&!r.change.worn&&r.gift.undressFace
      ?r.gift.undressFace(kind==='buna',brazenParent()):r.revealFace;
    presentActivity(r.change.result);
    if(r.speakOnReveal&&r.gift.line&&r.age<r.change.duration){
      presentEventLine(r,r.gift.line(r.change,kind==='buna',brazenParent()),r.change.duration-r.age);
    }
    actionUI();
  }
  if(!r.trick&&r.phase&&r.speakOnReveal&&r.gift.outfitFrame&&!weakenedByHunger()){
    r.giftFrame=r.gift.outfitFrame(r,kind==='buna',brazenParent());
  }
  if(r.age+1e-9>=r.change.duration){
    if(eventSpeechOwner===r)r.readingOnly=true;
    reaction=null;
    actionUI();
  }
}
function beginYanpaaFeed(){
  const r=startYanpaaFeed(toilet,{x,y,kind,brazen:temperamentKeyFor(kind,individual)==='brazen',
    weak:weakenedByHunger(),desperate:despair.active,rest:!!restingAgeStage()});
  if(!r)return;
  resetForCare();
  uneatenFood=null;
  reaction=r;
  r.frame=yanpaaFrame(r);
  r.count=incrementActionCount(r.action);
  repeatStreak=nextRepeatStreak(repeatStreak,r.action,elapsed);
  reactionLogEntries.set(r,presentCommandActivity(r.action,r.count,'餌皿にヤンパァを載せた。'));
  persist();
  actionUI();
}
function advanceYanpaaFeed(r){
  const frame=r.frame=yanpaaFrame(r);
  ({x,y}=frame);
  r.face=frame.face;
  const changed=r.phase!==frame.phase;
  r.phase=frame.phase;
  if(changed&&r.phase==='finish'){
    updateCommandActivity(r,'餌皿のヤンパァを残さず食べた。');
    recordLifeEvent(lifespan,r.action);
    observationBook.unlock('waste.yanpaaFeed');
    if(despair.active)scheduleDespairMeal(toilet,elapsed);
    changeEmotions(r.action,1);
    if(applyToiletMeal(vitals,elapsed)){finishRun();return;}
    persist();
  }
  if(r.age+1e-9>=r.end){
    if(eventSpeechOwner===r)stopEventSpeech();
    reaction=null;
    resetForCare();
    actionUI();
    return;
  }
  if(changed&&r.phase==='chew')showActivity('餌皿のヤンパァを食べている。');
  // Let the last line of protest continue through the first bite.
  const cue=r.phase==='chew'&&!r.desperate&&!r.rest&&r.age<r.feeding.arrival+.85?'yield':r.phase;
  if(cue!==r.cue){
    r.cue=cue;
    const line=yanpaaLine(r,cue);
    if(line){
      const until={smell:r.refuse,refuse:r.back,yield:r.feeding.arrival+.85,chew:r.finish,finish:r.end};
      presentEventLine(r,line,until[cue]-r.age,true);
    }
  }
}
function dishContext(r){
  return {buna:kind==='buna',despair:!!r.startedInDespair,cautious:r.feeding.style==='cautious',
    brazen:temperamentKeyFor(kind,individual)==='brazen',rest:!!r.ageStage};
}
function speakDishLine(r,line,face,duration){
  r.face=face;
  if(!line||duration<=0||speechClock<poisonSpeechUntil)return;
  const words=r.meal.scene.lines[line]??line;
  presentSpeech({utterance:spokenText(words,kind),face,duration,hold:0,voiceSource:r.meal.id+line});
}
function advanceDish(r){
  const scene=r.meal.scene,state=r.dishState;
  const step=scene.step(state,r.age-r.feeding.arrival,kind==='buna');
  if(r.dishPhase===step.phase)return;
  if(step.phase==='done'&&r.age<carryTransfer(r)?.end)return;
  r.dishPhase=step.phase;
  if(step.phase==='bite')return;
  clearSpeechTiming();
  if(step.phase==='choking'){
    if(finishChoking(vitals,elapsed)){
      ({x,y}=scene.landing({x,y,kind,baby:profile.baby}));
      lastLivingPose='collapsed';
      finishRun();
    }
    return;
  }
  if(step.phase==='done'){
    reaction=null;
    startAfterglow(r);
    persist();
    return;
  }
  if(step.record&&!restoringSpeech)observationBook.unlock(step.record,r.meal);
  state.choking=state.choked&&step.phase!=='stretch';
  if(step.log&&!restoringSpeech)presentActivity(step.log);
  else if(restoringSpeech)showActivity(step.log??logs[0]?.text??'');
  const face=state.choking?'scared':r.startedInDespair?'despair':step.phase==='stretch'?'surprise':'content';
  speakDishLine(r,step.line,face,step.duration);
}
function restoreDish(saved){
  if(!saved||outdoor.active)return false;
  const meal=eventSchedule.flatMap(event=>event.meals??[]).find(item=>item.id===saved.id);
  const dishState=meal?.scene?.read(saved,kind==='buna');
  if(!dishState)return false;
  reaction={action:'feed',meal,dishState,count:actionCounts.feed||1,fed:true,age:saved.seconds,phase:1,originX:x,originY:y,
    feeding:{arrival:0,pause:0,travel:0,style:'eager'},ageStage:dishState.rest?restingAgeStage():0,
    startedInDespair:dishState.stretch===0,face:'content',lossScale:1};
  advanceDish(reaction);
  return true;
}
function advanceReaction(d){
  if(!reaction)return;
  const r=reaction;
  if(r.guard&&r.pendingHit){
    d=advanceGuardPreparation(r.guard,d);
    if(d<=1e-9)return;
  }
  const transfer=carryTransfer(r);
  if(transfer?.releaseOnly){
    d=beforeDeparture(r,d);
    if(d<=0)return;
  }
  const previousAge=r.age;
  const terminal=isPoisonImmobile();
  r.age+=d;
  if(r.action==='yanpaaFeed')return advanceYanpaaFeed(r);
  if(r.gift)return advanceGift(r,previousAge);
  if(r.poisonImmobile){
    if(r.age>=3)finishPoisonReaction();
    return;
  }
  effects.motion(r,previousAge);
  if(r.pendingHit&&r.action==='pluck'&&r.age>=attackTiming.pluck.grip&&r.age-d<attackTiming.pluck.grip&&r.age<r.pendingHit.at){
    updateCommandActivity(r,limbName(r.pendingHit.targetPart)+'を掴んだ。');
  }
  if(r.pendingHit&&r.age+1e-9>=r.pendingHit.at){
    if(applyReactionImpact(r))return;
    if(terminal&&!r.guard){
      clearSpeechTiming();
      if(!r.newlyMissing)speakFinalPoison();
    }
  }
  const timing=attackTiming[r.action];
  if(terminal&&timing&&!r.guard){
    ({x,y}=attackMotionFrame(r));
    const {motionEnd,travelEnd}=timing;
    if(pendingLossReport&&r.age+1e-9>=pendingLossReport.at){
      presentPendingLossReport();
      speakLimbLoss(r);
    }
    if(r.age>=Math.max(3,motionEnd??travelEnd))finishPoisonReaction();
    return;
  }
  if(r.action==='clap'&&previousAge<clapTiming.contact&&r.age>=clapTiming.contact)presentCommandContact(r);
  const weakened=weakenedByHunger();
  const canMove=!r.floorRest&&!weakened&&!terminal;
  const celebrating=afterglow?.action==='recovered'&&t<afterglow.until;
  if(canMove&&!r.ageStage&&r.memory?.key==='hand'&&r.phase===0){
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
  if(transfer?.stop)({x,y}=mealPosition(transfer,r.age));
  if(r.action==='feed'){
    const frame=feedingFrame(r);
    if(!transfer){
      x=r.originX+(feedingTargetX(r)-r.originX)*frame.progress;
      y=r.originY+(feedingBowl.y+20-r.originY)*frame.progress;
    }
    if(!frame.approaching&&!r.fed){
      r.fed=true;
      if(r.meal?.scene){
        r.dishState=r.meal.scene.start(dishContext(r));
        r.phase=1;
      }
      if(r.meal?.observation&&currentRoomEvent()?.meals?.includes(r.meal))observationBook.unlock(r.meal.observation);
      applyVitalAction(vitals,'feed',{baby:profile.baby,despairActive:despair.active,kind,meal:r.meal});
      if(r.foodType)recordLifeEvent(lifespan,r.foodType);
      if(r.foodType==='disciplineFeed'){
        changeEmotions('disciplineFeed',repeatStreak.count);
      }
      if(r.foodType==='poisonFeed')startPoisonCountdown(vitals,elapsed);
      toilet.urge=addToiletUrge(toilet.urge,'feed');
      if(!r.dishState)clearSpeechTiming();
      persist();
    }
  }
  if(r.dishState)return advanceDish(r);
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
    if(!r.favoriteExchange&&r.foodType!=='disciplineFeed'&&r.ballPlay?.tone!=='afraid')softenEventMemory(eventMemory,r.action);
    if(r.newlyMissing)speakLimbLoss(r);
    if(!r.guard&&!r.newlyMissing&&!celebrating&&!r.scoldResponse){
      if(r.bracesForClap&&!weakened&&!despair.active)speakClapAnticipation(5,true);
      else speakCommandReply(5);
      presentReactionActivity(r);
    }
  }
  if(r.guard&&r.phase){
    if(pendingLossReport)presentPendingLossReport();
    advanceGuardReply(r);
    return;
  }
  if(r.age>=5&&r.phase===1&&!careIds.includes(r.action)){
    r.phase=2;
    if(!r.newlyMissing&&!celebrating&&!r.scoldResponse&&(!r.bracesForClap||weakened||despair.active)){
      // Favorite loss has two lines. Let the second finish instead of replaying the first.
      if(!r.favoriteScene?.loss||weakened||despair.active)speakCommandReply(4);
      presentReactionActivity(r);
    }
  }
  const mealEnd=r.feeding?r.feeding.arrival+feedingEatSeconds:r.action==='snack'?defaultOpeningDuration+feedingEatSeconds:0;
  if(previousAge<mealEnd&&r.age>=mealEnd){
    if(r.foodType==='poisonFeed')presentActivity('ちいコロリを食べ終えた。');
    else if(r.foodType==='disciplineFeed')presentActivity('しつけ用フードを残さず食べた。');
    else if(r.meal)showActivity(r.meal.name+'を食べ終えた。');
    else showActivity(r.action==='snack'?'シュークリームを食べ終えた。':'餌を食べ終えた。');
  }
  if(r.ageStage?r.age+1e-9>=9:r.age>=Math.max(8+(r.lossScale-1)*5,mealEnd,transfer?.end??0)){
    reaction=null;
    startAfterglow(r);
  }
  if(pendingLossReport&&r.age+1e-9>=pendingLossReport.at)presentPendingLossReport();
}
function showAfterglowStep(){
  let step=afterglow.steps[afterglow.index];
  if(step.type==='windowView'&&step.scenery&&step.scenery!==season){
    step=windowViewStep(kind,individual,false,windowScenery(season,kind,individual));
    afterglow.steps[afterglow.index]=step;
  }
  afterglow.step=step;
  pendingFutonSleepSpeech=false;
  presentAfterglowStep(step);
}
const variedAfterglowTypes=new Set(['windowView','sniff','watch','cuddle','relax','settle','toiletSuccess','toiletMiss','dirtySheet','toyPride','pochettePride','capePride','sasumataPride']);
// Register at the start of the visible step, never when the sequence is planned.
const afterglowRecords={
  favoriteSearch:{observation:'item.favoriteSearch'},
  groom:{observation:'behavior.groom'},
  toyRock:{observation:'item.toyRock'},
  toyNuzzle:{observation:'item.toyNuzzle'},
  dressUp:{observation:'item.dressUp'},
  sing:{highlight:'song'},
  windowView:{observation:'behavior.windowView'},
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
function presentAfterglowStep(step){
  const {text}=step;
  const tone=step.type==='watch'?'cautious':step.type==='sniff'?'sad':faceTones[step.face]||'neutral';
  const seconds=afterglow.realTime||step.type==='revive'?step.duration:3;
  const presentation={tone,face:step.face,literal:step.literal,prevoiced:step.prevoiced,faceOverride:step.fixedFace?step.face:undefined};
  if(step.recalling)presentation.observation='behavior.windowMemory';
  if(step.favoriteItem&&Math.random()<.3){
    const line=favoriteLine(step.favoriteItem,kind,individual,false);
    speak(line,seconds,{tone:'happy',faceOverride:step.face});
  }else if(step.type==='toyTalk'){
    step.face=speakSceneLines(step.lines,'toyTalk',seconds,{...presentation,observation:'item.toyTalk'},toyTalkFace);
  }else if(step.lines.length){
    step.face=kind!=='buna'&&variedAfterglowTypes.has(step.type)
      ?speakSceneLines(step.lines,step.speechKey??'afterglow:'+step.type,seconds,presentation)
      :speakLine(step.lines,seconds,presentation);
  }else{clearSpeechTiming();$('speech').classList.remove('show');}
  const record=afterglow.action==='favoriteDebut'||afterglow.action==='favoriteReunion'?null:afterglowRecords[step.type];
  if(record?.highlight)recordRunHighlight(record.highlight);
  if(step.type==='drinkWater')nextDrinkAt=t+40;
  if(step.hungryDrink)nextHungerAt=t+hungerRequestInterval;
  if(record?.observation)observationBook.unlock(record.observation);
  if(step.type==='jikuTurn')showActivity(text);
  else presentActivity(text,undefined,['sniff','watch','cuddle','relax','settle','scoldFear'].includes(step.type));
}
function rememberScoldedPride(previous){
  const scolded=previous?.scoldResponse?.type;
  if(isScoldedPride(scolded))scoldedPrideUntil.set(scolded,t+15);
}
function startAfterglow(previous){
  rememberScoldedPride(previous);
  if(weakenedByHunger()){afterglow=null;stateTime=0;describeHungerWeakness();return;}
  if(despair.active){afterglow=null;stateTime=0;presentDespair();return;}
  if(!previous.startedInDespair&&!careIds.includes(previous.action)&&!skipsIndoorToilet()
    &&shouldProtestToilet(toilet,kind,individual,emotions.hate,elapsed)){
    afterglow=null;
    toiletProtestPending=true;
    return;
  }
  if(restingAgeStage()&&!previous.guard){
    afterglow=null;
    attention=stateTime=0;
    current=behaviorIndex.look;
    distanceMode='neutral';
    showActivity(ageRestDescription);
    return;
  }
  const revival=afterglow?.action==='recovered'&&afterglow.until>t?{...afterglow.step,duration:afterglow.until-t}:null;
  if(previous.favoriteScene?.loss&&!focusedNewborn()&&startFavoriteSearch())return;
  const reunion=previous.favoriteScene&&!previous.favoriteScene.loss;
  const cuddleAllowed=toyPresent&&(previous.action==='gift'||!focusedNewborn());
  const steps=reunion?[favoriteReunion(previous.favoriteScene.item,kind,vitals.missingLimbs)]:planAfterglow(previous.action,previous.face,emotions,cuddleAllowed,commandScoldFace(previous.action)==='scared',kind,individual,Math.random,
    itemAttachment.announced&&itemAttachment.favorite==='kumacha');
  // planAfterglow returns fresh steps. Only the initial sniff can be prolonged by loss.
  if(previous.lossScale>1&&steps[0].type==='sniff')steps[0].duration*=previous.lossScale;
  afterglow={action:reunion?'favoriteReunion':previous.action,steps,index:0,age:0};
  if(carryTransfer(previous)?.child.cradled)afterglow.keepCradle=true;
  if(previous.memory&&!previous.favoriteExchange&&!afterglow.steps.some(step=>step.type==='watch'))afterglow.steps.unshift({type:'watch',duration:4.5,pose:'fists',face:dialogueFace('cautious',emotions),text:previous.memory.afterglow,lines:kind==='buna'?[previous.memory.later[0]]:previous.memory.later,speechKey:'memory:'+previous.memory.key});
  if(revival)afterglow.steps.unshift(revival);
  stateTime=0;
  attention=0;
  showAfterglowStep();
}
function advanceAfterglow(d){
  if(!afterglow||paused)return;
  // A paused light switch defers interruption until the first simulation tick.
  if(night&&(afterglow.approachRoute||afterglow.heroRoute||afterglow.step.femaleMoment||afterglow.step.toyTalk)){
    afterglow=null;
    stateTime=0;
    clearSpeechTiming();
    $('speech').classList.remove('show');
    showActivity(restingActivity());
    return;
  }
  if(afterglow.action==='pregnancy'&&!pregnancyMomentAllowed()){afterglow=null;stateTime=0;return;}
  if(afterglow.step.femaleMoment&&(!femaleMomentReady()||!femaleMomentAllowed(afterglow.step.type,
    {kind,missingLimbs:vitals.missingLimbs,toyPresent,pochettePresent}))){
    afterglow=null;
    stateTime=0;
    return;
  }
  if(afterglow.step.toyTalk&&(!toyPresent||toilet.urge>=toiletUrgeLimit)){
    afterglow=null;
    stateTime=0;
    return;
  }
  if(afterglow.moment){
    const {activity,moment,age}=afterglow;
    // Reaching the scene counts even if a higher priority line suppresses speech.
    if(age<moment.observeAt&&age+d>=moment.observeAt)observationBook.unlock(moment.observation);
    const cue=activity.speech?.(moment,age,age+d);
    if(cue)presentEventLine(afterglow,cue.text,cue.seconds,cue.fixed);
    const point=activity.move(moment,age+d);
    if(point){x=point.x;y=point.y;}
  }
  const {approachRoute,heroRoute}=afterglow;
  if(approachRoute||heroRoute){
    const missingGear=heroRoute&&(!capePresent||heroRoute.needsSasumata&&!sasumataPresent);
    if(toilet.urge>=toiletUrgeLimit||missingGear){
      afterglow=null;
      stateTime=0;
      return;
    }
    if(heroRoute){
      x=heroRoute.x+heroRoute.dx*heroPatrolProgress(afterglow,d);
      y=heroRoute.y;
    }else if(afterglow.action==='favoriteSearch'){
      // Walk out, briefly look around, then retrace the route.
      const fraction=searchDistanceFraction(afterglow.age+d,afterglow.step.duration);
      const {target}=approachRoute;
      x=approachRoute.x+(target.x-approachRoute.x)*fraction;
      y=approachRoute.y+(target.y-approachRoute.y)*fraction;
    }else if(afterglow.step.approachTarget){
      const progress=Math.min(1,(afterglow.age+d)/afterglow.step.duration);
      x=approachRoute.x+(approachRoute.target.x-approachRoute.x)*progress;
      y=approachRoute.y+(approachRoute.target.y-approachRoute.y)*progress;
    }
  }
  afterglow.age+=d;
  const {step,age}=afterglow;
  if(age<step.duration){
    if(step.type==='scoldFear'&&age-d<1.5&&age>=1.5)gameVoice.sniff(afterglow,kind);
    if(step.type==='cuddle'&&age-d<1.4&&age>=1.4&&toyPresent&&hasUsableArm(kind,vitals.missingLimbs)){
      gameVoice.cuddle(afterglow,kind);
    }
  }
  if(afterglow.replyAt!=null&&afterglow.age>=afterglow.replyAt&&afterglow.age<afterglow.step.duration){
    const remaining=afterglow.step.duration-afterglow.age;
    if(afterglow.rough){
      const brazen=temperamentKeyFor(kind,individual)==='brazen';
      const text=brazen?'チャルノ、エリートチンパァサン……モウ、ツカエナッ……':'チャルノ、チンパァサン……モウ、ツカエナッ……';
      speak({text:kind==='buna'?'':text,tone:'sad'},remaining,{literal:kind!=='buna',interruptible:true,faceOverride:afterglow.step.face});
    }else{
      afterglow.step.face='smile';
      showActivity('ほっとして、にっこり笑った。');
      speakJikuTopic('assistJiku',remaining);
    }
    delete afterglow.replyAt;
  }
  // Keep the farewell readable before resuming sleep. Interruptions discard onComplete.
  if(afterglow.moment?.fromSleep&&eventSpeechOwner===afterglow&&afterglow.age>=afterglow.step.duration){
    afterglow.age=afterglow.step.duration;
    return;
  }
  while(afterglow&&afterglow.age>=afterglow.step.duration){
    const completed=afterglow.step;
    if(completed.favoriteCompletion||(completed.type==='cuddle'&&completed.favoriteItem)){
      emotions.satisfaction=Math.min(100,emotions.satisfaction+2);
    }
    afterglow.age-=afterglow.step.duration;
    afterglow.index++;
    if(afterglow.index>=afterglow.steps.length){
      if(eventSpeechOwner===afterglow){
        // Finish the motion on time. Only routine idle chatter waits for the bubble.
        afterglow.readingOnly=true;
        resetForCare(true);
        showActivity(restingActivity());
        stateTime=currentStateDuration();
        return;
      }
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
  // Retrieve a baby left during a task, or stay alongside it without usable arms.
  const child=focusedNewborn();
  // A family nap which began before the cutoff can finish its current interval.
  if(states[current].key==='sleep'&&(child||focusedNewborn(elapsed-stateTime)))return {mode:'neutral'};
  if(child){
    const destination=!afterglow&&handsFreeForNewborn()&&newbornDestination(child,x,y,kind,profile.spriteScale,vitals.missingLimbs);
    return {...(destination||{x,y}),mode:'neutral',newborn:true};
  }
  if(adultAgeStage()>=55)return {mode:'neutral'};
  const behavior=idleDistanceBehavior({emotions,baby:profile.baby,individual,night});
  if(boxPresent||behavior.mode!=='hide')return behavior;
  return {...behavior,corner:true,x:740,y:407,text:'隠れる場所がなく、部屋の隅でうずくまっている。',
    lines:['カクレル、トコ……ナイ……？',
      temperamentKeyFor(kind,individual)==='brazen'?'チャル、ナンナラン……？':'チャル、モーイヤ……',
      '……コワイ……コナイデ……']};
}
function atFutonTarget(target){
  return target.mode==='neutral'&&Math.hypot(target.x-x,target.y-y)<=8;
}
function distanceTarget(){
  if(returnLineActive())return {x,y,mode:'neutral'};
  if(afterglow?.step.type==='takeBox'||afterglow?.step.type==='returnBox')return {x,y,mode:'neutral'};
  if(afterglow?.action==='favoriteSearch'&&afterglow.age>=afterglow.step.duration/2){
    const {x,y}=afterglow.approachRoute;
    return {x,y,mode:'neutral'};
  }
  if(afterglow?.approachRoute)return afterglow.approachRoute.target;
  if(afterglow?.heroRoute){
    const route=afterglow.heroRoute;
    return {x:isHeroPatrol(afterglow.step.type)?route.x+route.dx:x,y,mode:'neutral'};
  }
  if(jiku?.endsAt!=null||jikuPresentation()||resumeIdle||weakenedByHunger()||afterglow?.step.praise||afterglow?.action==='pregnancy'||afterglow?.step.femaleMoment)return {x,y,mode:'neutral'};
  if(!afterglow&&isFloorSleep())return {x,y,mode:'neutral'};
  const behavior=currentDistanceBehavior();
  const s=states[current];
  if(behavior.newborn)return behavior;
  if(behavior.mode!=='neutral'){
    if(!pregnancy?.children.length||outdoor.active)return behavior;
    return routeAroundStillbirths(pregnancy.children,x,y,behavior,currentCharacterDimensions().width,ballX);
  }
  const tx=s.key==='sleep'?futonCenter.x+bedOffset:s.tx+(s.key==='blanket'?bedOffset:0);
  const idle=pregnancy?.children.length&&['guard','sniff','walk','look','stretch'].includes(s.key);
  if(idle){
    const width=currentCharacterDimensions().width;
    const target={mode:'neutral',x:tx,y:idleFloorY(pregnancy.children,tx,s.ty,width)};
    return routeAroundStillbirths(pregnancy.children,x,y,target,width,ballX);
  }
  return {mode:'neutral',x:tx,y:s.ty};
}
function automaticThreatActive(mode=distanceMode){
  return !reaction&&!afterglow&&!toiletTrip&&!toiletMeal
    &&!despair.active&&!weakenedByHunger()&&!isPoisonImmobile()
    &&isThreatening(kind,individual,emotions,mode,vitals.missingLimbs);
}
function presentDistance(behavior,arriving=false){
  const tone=behavior.tone||(behavior.mode==='protest'?'angry':behavior.mode==='hide'?'afraid':'happy');
  const threatening=automaticThreatActive(behavior.mode);
  const armedThreat=threatening&&sasumataPresent&&individual.sex==='male';
  if(behavior.mode==='approach'&&!arriving&&tryIdleJikuSpeech())return;
  if(behavior.mode==='approach'&&kind!=='buna'){
    const line=chooseApproachLine({kind,individual,missingLimbs:vitals.missingLimbs,original:behavior.lines,
      first:!approachGreeted,key:states[current].key,walked:approachWalked,recent:approachHistory});
    speak(line.text,4,{tone,prevoiced:true,literal:true,interruptible:true,approachLine:line});
  }else speakLine(threatening?(armedThreat?sasumataThreatLines:threatLines):behavior.lines,4,{tone,voiceSource:threatening?'threat':null,faceOverride:threatening?'worried':undefined});
  if(armedThreat)observationBook.unlock('item.sasumataThreat');
  const text=threatening?(behavior.mode==='hide'?'段ボールの陰で、':'少し離れた場所で、')
    +(armedThreat?'涙目でこらえながら、さすまたを構えて威嚇している。':'涙目でこらえながら、腕を震わせて威嚇している。'):behavior.text;
  presentActivity(text,(threatening?'threat:':'distance:')+behavior.mode,true);
}
function advanceDistance(d){
  if(paused||vitals.dead)return;
  if(afterglow?.approachRoute||afterglow?.heroRoute||afterglow?.step.type==='nannare'){threatObservedInEpisode=false;return;}
  if(weakenedByHunger()||despair.active){threatObservedInEpisode=false;return;}
  const target=distanceTarget();
  if(target.mode!==distanceMode)approachGreeted=approachWalked=false;
  const friendly=target.mode==='approach'&&!afterglow&&d>0&&!isFingerSucking(kind,states[current].key);
  const approaching=friendly&&Math.hypot(target.x-x,target.y-y)>5;
  if(friendly&&!highlights.friendlyApproach)recordRunHighlight('friendlyApproach');
  if(approaching)approachWalked=true;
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
    const slowing=adultAgeStage()>=55&&!target.newborn&&!afterglow;
    const pace=slowing?(stateTime%4.6<3.1?.5:0):1;
    const rate=Math.min(d*pace*(target.mode==='hide'?1.5:.85)*fatigue*(kind==='buna'?.65:1)*poisonSlowdown,1);
    x+=(target.x-x)*rate;
    y+=(target.y-y)*rate;
    if(approaching&&rate>0)observationBook.unlock('behavior.approach');
    if(target.corner&&!reaction&&!afterglow&&Math.hypot(target.x-x,target.y-y)<=8){
      observationBook.unlock('behavior.cornerHide');
    }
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
  return boxPresent&&!vitals.dead&&!reaction&&distanceMode==='hide'&&x>500&&x<680&&y<490;
}
function displayedFace(k,key,roughPress=roughToiletPressFrame(toiletTrip),distressed=bunaToiletDistressed()){
  if(lethalImpact)return 'hurt';
  if(toiletTrip?.rough){
    if(roughPress?.pain||isPoisonImmobile()||bunaToiletUrgent())return 'hurt';
    if(despair.active)return 'despair';
  }
  if(vitals.dead)return 'despair';
  if(reaction?.action==='yanpaaFeed')return reaction.frame.face;
  if(reaction?.guard&&reaction.pendingHit)return reaction.guard.lift<.145?'surprise':'scared';
  if(reaction?.guard&&reaction.phase===2)return reaction.guard.face;
  if(pregnancy?.guardLoss&&!reaction)return guardLine()?.face??'worried';
  if(reaction?.pendingHit&&reaction.pendingHit.windupFace&&reaction.age<reaction.pendingHit.at)return reaction.pendingHit.windupFace;
  if(removalReaction())return removal.face;
  if(pregnancy?.care)return careFace(pregnancy.care);
  if(isPoisonImmobile())return 'hurt';
  if(limbLossSpeechActive())return speechFace;
  if(jiku?.endsAt!=null)return 'neutral';
  if(jikuPresentation())return afterglow.step.face;
  if(toiletMeal)return 'despair';
  if(k==='buna'&&(distressed||toiletTrip?.assisted&&bunaToiletUrgent())){
    return toiletPressPhase(toiletTrip)!==null&&bunaToiletUrgent()?'clenched':'hurt';
  }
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
  // Let the idle guard pose yield to commands, distress and manual posture overrides.
  if(returnLineActive())key='guard';
  if(reaction?.action==='yanpaaFeed')return reaction.frame.pose;
  if(!vitals.dead&&floorCommandActive())return ageRestPose(kind);
  if(removalReaction())return removal.pose;
  if(pregnancy?.care&&!vitals.dead)return carePose(pregnancy.care);
  if(outdoor.active)return currentOutdoorPresentation().pose;
  if(vitals.dead&&!lethalImpact&&!toiletTrip)return kind==='buna'&&finalScene?.pose==='supine'?'supine':'collapsed';
  if(jiku?.endsAt!=null)return 'backSit';
  if(jikuPresentation())return afterglow.step.pose;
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
  renderSubjectProfile($,{kind,originalKind:selected||kind,profile,individual,vitals,jiku,itemAttachment});
  $('mobile-profile').textContent=profile.name;
  canvas.setAttribute('aria-label', profile.name+'を閉じ込めた部屋')
}
function selectProfile(k, fresh=false, pickedIndividual=null, initialHunger=0, initialUrge, initialJiku, favoriteDraw, maternalCareRoll){
  if(selected)persist();
  drawCharacter.resetFallback();
  setFrontScreen('game');
  quietCommand=null;
  gameSessionStarted=true;
  roomCamera.reset();
  viewingPreviousResult=false;
  $('end-screen').hidden=true;
  $('game-main').inert=false;
  lastLivingPose=null;
  deathAge=0;nextHungerAt=0;nextSongAt=0;nextDrinkAt=0;nextWindowAt=0;nextToiletHelpCueAt=0;lethalImpact=null;
  nextGroomAt=0;recentItemTypes.length=0;
  scoldedPrideUntil.clear();
  showingBunaToiletDistress=false;
  const saved=fresh?{vitals:{hunger:initialHunger,initialHunger},toilet:{initialUrge}}:readSave(k);
  const resuming=!fresh&&Object.keys(saved).length>0;
  selectCommandTab(document,saved.resumeScene?.commandTab);
  if(resuming){
    season=savedSeason(saved.season);
    seasonPicker.render(season,night);
  }else{
    const initial=initialRoom();
    season=initial.season;
    setNight(initial.night);
  }
  speechHistory.reset(saved.speechHistory);
  resetIdleState();
  $('speech').classList.remove('show');
  if(fresh&&maternalCareRoll!=null)saved.pregnancy={maternalCareRoll};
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
  outdoorNoticeUntil=0;
  collapsePresented=false;shiverUntil=0;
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
    kind,profile,individual,vitals,elapsed,clockOffset,logs,seen,toyPresent,ballX,pochettePresent,capePresent,sasumataPresent,boxPresent,blanketPresent,
    bedOffset,actionCounts,repeatStreak,emotions,despair,toilet,jiku,pregnancy,outdoor,itemAttachment,eventMemory,highlights,finalScene,lifespan
  }=readProfileSnapshot(saved,k,favoriteDraw));
  receivedGift=readEventGift(saved.eventGift);
  eventActivity=readEventActivity(saved.eventActivity,elapsed);
  lifeSpeaking=false;
  $('speech').style.opacity='';
  windowVisits=createWindowVisits(saved.windowVisits);
  formula=null;
  removal=null;
  stoppedLayout=undefined;
  roomBear=toyPresent&&pregnancy?.children.length?readFloorBear(saved?.floorBear):null;
  if(!vitals.dead)ballX??=294; // Between the dish and the futon, preserving saved positions.
  voices=babyVoices();
  setHidden('baby-speech',true);
  if(fresh&&pregnancy){
    pregnancy.active=individual.initialPregnant===true;
    if(pregnancy.active)addRunHighlight(highlights,'pregnancy',0,null,true);
  }
  if(fresh&&jiku)jiku=readJiku({initial:initialJiku});
  reliefMemory=createReliefMemory();
  states=makeStates();
  current=0;
  stateTime=0;
  t=0;
  attention=0;
  x=states[0].tx;
  y=states[0].ty;
  selected=k;
  observationBook.restoreDiscoveries(saved.discoveries);
  if(!resuming&&!vitals.dead)observationBook.observeIndividual(kind,k);
  writeSelected(k);
  $('picker').hidden=true;
  showPickupChoices();
  setPaused(saved.resumeScene?.paused===true);
  setSpeed(saved.resumeScene?.speed);
  updateElapsedClock();
  updateProfile();
  journalView.renderHighlights(highlights,pregnancy,clockOffset,selected);
  if(resuming){
    $('speech').replaceChildren();
    journalView.renderLog(logs);
    if(vitals.dead)restoreEndedRun();
    else{
      restoringSpeech=true;
      try{restoreScene(saved.resumeScene);if(lifespan?.sign)showLifeSign(lifespan.sign);}
      finally{restoringSpeech=false;}
    }
  }else{
    logs=[{time:0,text:profile.name+'を、空き部屋へ連れてきた。'}];
    if(!enter(0,false,fresh))journalView.renderLog(logs);
  }
  if(resuming&&!vitals.dead){
    moveRoomChildren(0);
    // Older saves deferred the log until discovery. Handle them before the first command.
    if(pregnancy?.children.length)recordStarvations();
    if(lifespanReady())finishLifespan();
    else if(lifespan)advanceAgeRest(0);
  }
  last=performance.now();
  requestGameFrame();
  if(!vitals.dead){
    restoreCommandPanel();
    $('choose').focus();
  }
}
function openPicker(){
  gameVoice.stop();
  gameVoice.setMusicPaused(false);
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
function restoreCommandPanel(){
  resetCommandScroll(document);
  if(outdoor.active){
    // Render any conditional rows before measuring the return button.
    actionUI();
    showOutdoorCommands(document);
  }
}
function resumeCurrentGame(){
  if(!hasCurrentIndividual())return;
  if(!gameSessionStarted){selectProfile(selected);return;}
  showPickupChoices();
  $('picker').hidden=true;
  $('game-main').inert=false;
  setFrontScreen('game');
  gameVoice.setMusicPaused(paused&&!vitals.dead);
  if(vitals.dead){
    // Opening a result directly completes an interrupted fatal presentation once.
    if(lethalImpact||toiletTrip?.rough)finishRun();
    restoreEndedRun();
    return;
  }
  $('end-screen').hidden=true;
  restoreCommandPanel();
  last=performance.now();
  requestGameFrame();
  $('choose').focus();
}
function setFrontScreen(screen){
  if(screen==='game')gameVoice.enter();
  else{
    gameVoice.stop();
    gameVoice.setMusicPaused(false);
  }
  frontScreen=screen;
  setHidden('title-screen',screen!=='title');
  setHidden('notice-screen',screen!=='notice');
  setHidden('observation-screen',screen!=='records');
  setHidden('game-main',screen!=='game');
  setHidden('game-header',screen!=='game');
  if(screen==='game')resize();
  last=performance.now();requestGameFrame();
}
function openTitle(){
  roomCamera.reset();
  closeBabyDialog();
  closePluckDialog();
  if(frontScreen==='game'&&selected){
    stopJikuMoment();
    if(jikuCommandRunning()){
      afterglow=null;
      showActivity('静かに様子をうかがっている。');
      actionUI();
    }
    savePlayback();
  }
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
function confirmPickup(){
  if(!pendingPickup)return;
  const {kind:pickupKind,individual:pickup,initialHunger,initialUrge,customSettings}=pendingPickup;
  if(customSettings)writeCustomPickupSettings(customSettings);
  selectProfile(pickupKind,true,pickup,initialHunger??drawInitialHunger(),initialUrge??drawInitialToiletUrge(),
    customSettings?.jiku?Number(customSettings.jiku):pickup.sex==='male'?Math.floor(Math.random()*6):undefined);
}
function journalTime(){
  return elapsed;
}
function stamp(v){
  let s=Math.floor(v);
  return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`
}
function recordRunHighlight(key,item=itemAttachment.favorite){
  observationBook.observeHighlight(key);
  if(addRunHighlight(highlights,key,journalTime(),item)||key==='infantDeath'){
    journalView.renderHighlights(highlights,pregnancy,clockOffset,selected);
  }
}
function commandLogText(action,count,text,scene){
  const suffix=count===undefined?'':' / '+count+'回目';
  return '【'+actionTitle(action,scene)+suffix+'】'+text;
}
function showActivity(text){
  return renderActivityText(text,kind,vitals.missingLimbs);
}
function presentActivity(text,key,repeatable=false){
  return record(showActivity(text),key,repeatable);
}
function presentCommandActivity(action,count,text,scene,meal=null){
  // Count the underlying care command as usual, but name the dish in its log.
  if(meal)return record('【'+(meal.logLabel??meal.label)+'】'+showActivity(meal.describe(text)));
  return record(commandLogText(action,count,showActivity(text),scene));
}
function record(text, key, repeatable=false){
  if(key&&key===lastIdleObservation)return;
  const newObservation=key&&!seen.has(key)&&Object.hasOwn(behaviorIndex,key);
  if(key)lastIdleObservation=key;
  if(newObservation)seen.add(key);
  const entry={time:journalTime(),text,...(repeatable?{repeatable:true}:{})};
  logs.unshift(entry);
  journalView.renderLog(logs);
  // A lighting change saves the new settings and any resulting log entries together.
  if(!changingLighting)persist();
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
  const scene={x:position.x,y:position.y,...playbackSettings()};
  if(reaction?.dishState){
    const {choked,stretch,success,rest}=reaction.dishState;
    scene.dish={id:reaction.meal.id,choked,stretch,success,rest,seconds:Math.max(0,reaction.age-reaction.feeding.arrival)};
  }
  // Removal animations are skipped on reload. Only a committed loss can be pending.
  if(pendingLossDespair())scene.lossDespair=true;
  if(afterglow?.lossDance){
    const {lossDance,age,step}=afterglow;
    scene.lossDance={id:lossDance.id,age,line:step.lines.indexOf($('speech').textContent),left:Math.max(0,speechUntil-speechClock)};
  }
  const gathering=pendingFutonSleepSpeech&&hasCaredChild();
  if(!outdoor.active&&!reaction&&!despair.active&&(!pendingFutonSleepSpeech||gathering)&&sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger())){
    scene.sleep={stateTime,bedCompanion,motherCalled:sleepMotherCalled,started:!!sleepEpisode?.started,delay:sleepEpisode?.delay};
    if(gathering)scene.sleep.gathering=true;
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
  const familySleep=location==='bed'&&hasCaredChild();
  pendingFutonSleepSpeech=familySleep&&sleep.gathering===true;
  showActivity(pendingFutonSleepSpeech?futonActionTexts.gathering:
    sleepActivityText('sleep',null,familySleep,location==='floor',bedCompanion));
  return true;
}
function outdoorObservationKey(presentation){
  if(presentation.overheated)return collapseObservationKey()+(presentation.heat===3?':severe':'');
  if(presentation.freezing)return collapseObservationKey();
  if(presentation.heat!=null)return 'outdoor:heat:'+presentation.heat;
  if(presentation.mildCue)return 'outdoor:line:'+presentation.mildCue;
  if(presentation.seasonal)return 'outdoor:'+presentation.seasonal.mode;
  return 'outdoor:'+presentation.pose+':'+presentation.face+':'+night;
}
// Hydrate the display without entering an action, speaking, logging or unlocking records.
function restoreScene(scene){
  const position=scene??outdoor.indoorPosition;
  if(Number.isFinite(position?.x)&&position.x>0&&position.x<900&&Number.isFinite(position.y)&&position.y>0&&position.y<=620){
    ({x,y}=position);
  }
  current=behaviorIndex.look;
  if(restoreDish(scene?.dish))return;
  if(scene?.lossDance&&pregnancy&&!pregnancy.delivery&&!pregnancy.loss&&!pregnancy.guardLoss&&!pregnancy.care){
    const child=pregnancy.children.find(c=>c.id===scene.lossDance.id);
    if(startLossDance(child,child?.crushed&&scene.lossDespair===true,scene.lossDance))return;
  }
  if(scene?.lossDespair===true&&pregnancy&&!despair.active){
    commitLossDespair();
    return;
  }
  if(pregnancy?.guardLoss){
    resumeIdle=false;
    const step=guardLine();
    const duration=pregnancy.guardLoss.left/speed;
    if(step&&duration>0)presentSpeech({utterance:step.text,face:step.face,duration,hold:duration});
    return;
  }
  if(pregnancy?.care){
    const care=pregnancy.care;
    resumeIdle=false;
    showActivity(care.text);
    if(care.type==='grief')presentCareStage(care,Math.min(care.steps.length-1,Math.floor((elapsed-care.start)/careRules.grief)),true);
    else if(care.voice&&!lifespan?.sign){
      const left=careSpeechLeft(care);
      if(left>0)presentSpeech({utterance:care.voice,face:careFace(care),scoldChildId:care.type==='rebuff'?care.id:null,duration:left,hold:left});
    }
    return;
  }
  if(pregnancy?.lossPause){
    resumeIdle=false;
    showActivity(lossPauseDescription(pregnancy.lossPause));
    return;
  }
  if(pregnancy?.loss){
    const message=deliveryMessage({child:pregnancy.children.at(-1)},'done');
    showActivity(message);
    advanceStillbirth(true);
    return;
  }
  if(pregnancy?.delivery){
    const event=pregnancy.delivery;
    if(event.farewell&&event.phase==='farewell')showBirthFarewell(event);
    else if(event.welcome)showWelcome(event,true);
    const message=deliveryMessage(event,event.farewell?'born':event.phase);
    showActivity(message);
    return;
  }
  const stage=poisonStage(vitals,elapsed);
  if(outdoor.active){
    collapsePresented=isTemperatureImmobile();
    if(pregnancy?.trip){
      const text=tripActivity();
      showActivity(text);
      return;
    }
    const presentation=currentOutdoorPresentation();
    if(presentation.seasonal)showSeasonLine();
    lastIdleObservation=outdoorObservationKey(presentation);
    showActivity(presentation.text);
    return;
  }
  if(stage===3)return describeReducedActivity(poisonSymptoms[3].text,false);
  if(bunaToiletDistressed()){
    showingBunaToiletDistress=true;
    return waitForToiletHelp(0,true);
  }
  if(weakenedByHunger())return describeHungerWeakness();
  if(despair.active)return describeReducedActivity(despairActivity,false);
  if(restoreSleep(scene?.sleep,stage))return;
  if(toiletHelpAvailable()){
    nextToiletHelpCueAt=resumeQuietSeconds;
    return waitForToiletHelp(0);
  }
  resumeIdle=true;
  showActivity(poisonSymptoms[stage]?.text??(focusedNewborn()?restingActivity():'静かに様子をうかがっている。'));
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
    eventGift:receivedGift,eventActivity,lifespan:lifespan??undefined,season,discoveries:observationBook.saveDiscoveries(),windowVisits:windowVisits.save(),
    resumeScene:vitals.dead?undefined:saveResumeScene(),
    vitals, elapsed, clockOffset, logs:savedLogs, speechHistory:speechHistory.save(), seen:[...seen], boxPresent, blanket:blanketPresent, bedOffset, actionCounts, repeatStreak, emotions, toyPresent, floorBear:roomBear, ballX, pochettePresent, capePresent, sasumataPresent, itemAttachment, despair, toilet, jiku:saveJiku(jiku,elapsed), pregnancy, outdoor, eventMemory, individual,
    highlights, finalScene
  };
  writeSave(selected,snapshot);
  if(vitals.dead){
    lastResult={originalKind:selected,save:JSON.parse(JSON.stringify(snapshot))};
    writeLastResult(lastResult);
  }
}
function idleApproachText(state){
  if(state.key!=='walk')return '床の欠片へ近づいている。';
  return vitals.missingLimbs&(limbs.leftLeg|limbs.rightLeg)?'少しずつ前へ進んでいる。':'大股で歩いている。';
}

// Only a live, uninterrupted idle action can complete its approach. Preview
// frames and other actions using the same pose never count as a discovery.
function completeIdleArrival(){
  const state=pendingIdleArrival;
  if(!state||state!==states[current]||distanceMode!=='neutral'||attention||resumeIdle||afterglow||reaction
    ||returnLineActive()||jiku?.endsAt!=null
    ||removal||pregnancy?.care||focusedNewborn()||toiletTrip||toiletMeal||toiletProtestPending
    ||nextToiletHelpCueAt>0||limbLossSpeechActive()||poisonStage(vitals,elapsed))return;
  const target=distanceTarget();
  if(target.mode!=='neutral')return;
  const {key}=state;
  const distance=Math.hypot(target.x-x,target.y-y);
  const pose=currentPose(kind,key);
  if(key==='walk'){
    if(distance>walkStopDistance||pose!=='stomp')return;
  }else{
    if(!reachingForCrumb(distance,stateTime)||pose==='crouch'||pose==='threat'||pose==='collapsed')return;
    // Babies can still be walking in profile within the ordinary prop radius.
    if(profile.baby&&!capePresent&&!pochettePresent&&walkingProfile({
      kind,key,missing:vitals.missingLimbs,face:displayedFace(kind,key),x,y,target,free:true
    }))return;
  }
  pendingIdleArrival=null;
  observationBook.observeBehavior(kind,key);
  presentActivity(state.text,key,true);
}

function resetIdleState(continuingNap=false){
  pendingIdleArrival=null;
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
  if(adultAgeStage()>=55&&i!==behaviorIndex.sleep&&!focusedNewborn()&&!weakenedByHunger()&&!despair.active&&!poisonStage(vitals,elapsed)){
    current=behaviorIndex.look;
    distanceMode='neutral';
    stateTime=0;
    return true;
  }
  if(i===behaviorIndex.sleep&&poisonStage(vitals,elapsed)>=2)i=behaviorIndex.look;
  if(!blanketPresent&&(i===behaviorIndex.blanket||i===behaviorIndex.sleep&&!night))i=behaviorIndex.look;
  current=i;
  stateTime=0;
  if(weakenedByHunger()){presentHungerWeakness();return false;}
  if(despair.active){presentDespair();return false;}
  // Keep the original chance of co-sleeping. Other idle draws become quiet time with the baby.
  if(i!==behaviorIndex.sleep&&focusedNewborn()){
    current=behaviorIndex.look;
    distanceMode='neutral';
    showActivity(restingActivity());
    return true;
  }
  const s=states[i];
  const behavior=currentDistanceBehavior();
  if(behavior.mode!=='neutral'&&!(behavior.mode==='approach'&&isFingerSucking(kind,s.key))){
    // enter() can run before the movement tick. Announce this approach only once.
    if(behavior.mode==='approach'&&kind!=='buna'&&distanceMode!=='approach'){
      distanceMode='approach';
      approachGreeted=approachWalked=false;
    }
    const narration=distanceNarration(behavior,kind,individual,emotions.fear);
    presentDistance(narration,arriving);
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
      if(hasCaredChild())beginFamilySleep();
      else speak('……スゥ……',1.5,{faceOverride:'sleep',tone:'sleep',interruptible:true});
      presentActivity(floorSleepText(),'floorSleep');
      return true;
    }
    deferFutonSleepSpeech();
    if(!atFutonTarget(distanceTarget())){
      presentActivity(futonActionTexts.walk,'futon:walk');
    }
  }else{
    if((kind==='evil'&&s.key==='walk')||isCrumbActivity(kind,s.key))pendingIdleArrival=s;
    else observationBook.observeBehavior(kind,s.key);
    const ordinary=!arriving&&!wokeUp&&['guard','walk','look','stretch'].includes(s.key);
    if(ordinary&&tryIdleJikuSpeech())return true;
    const description=arriving&&kind==='evil'&&s.key==='guard'?'部屋を、値踏みしている。':
      wakingStretch?'目を覚まし、体を伸ばしている。':s.text;
    if(pendingIdleArrival){
      completeIdleArrival();
      // A movement log has no entry in the list of discovered behaviors.
      if(pendingIdleArrival)presentActivity(idleApproachText(s),'moving:'+s.key,true);
    }else presentActivity(boxPresent?description:description.replace('段ボールのそばで','部屋の中で'),s.key,!wakingStretch);
    const reply=idleReply(s,wakingStretch,arriving);
    const chewing=isCrumbActivity(kind,s.key)&&eatsCrumb(kind,!hasUsableArm(kind,vitals.missingLimbs))
      &&reply.text.startsWith('はんちゃっちゃ');
    speak(reply,4,{arriving,interruptible:arriving,face:autoFace(kind,s.key),voiceSource:chewing?'crumb':undefined,
      faceOverride:kind==='evil'&&s.key==='wash'?'scorn':undefined});
  }
  return true;
}
function speakLimbLoss(r){
  // Keep the entire pain line, then pause in real time even at double speed.
  const afterPain=r.action==='pluck'?speechUntil+.7:0;
  const voice=r.newlyMissing===curlPart?{literal:true,prevoiced:true,faceOverride:'cry'}:{};
  speak(limbLossLine(r.newlyMissing,temperamentKeyFor(kind,individual)),4,{tone:'sad',limbLoss:true,afterPain,...voice});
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
    const text=line.text??characterVoice(line.raw??line,kind,presentation.tone||'neutral',individual);
    if(seen.has(text))continue;
    seen.add(text);
    candidates.push({text,weight:line.weight??1,expression:line.raw?line:null,outdoorGesture:line.outdoorGesture});
  }
  const recent=sceneUtterances.get(scene)||[];
  const {text,expression,outdoorGesture}=chooseWeighted(candidates,Math.random,recent);
  if(typeof outdoorGesture==='number'){
    // The reviewed speech is already voiced. Keep the exact address in line 08.
    presentation.prevoiced=true;
    presentation.literal=kind!=='buna';
    presentation.tone=mildLines[outdoorGesture].tone;
    presentation.faceOverride=undefined;
  }
  if(expression?.tone)presentation.tone=expression.tone;
  if(expression?.face)presentation.faceOverride=expression.face;
  if(faceForLine)presentation.faceOverride=faceForLine(text,kind,individual);
  sceneUtterances.set(scene,[...recent,text].slice(-4));
  return speak(text,seconds,outdoorGesture?{...presentation,outdoorGesture}:presentation);
}
function speak(reply,seconds=3,presentation={}){
  if(vitals.dead)return;
  if(speechClock<poisonSpeechUntil&&!presentation.impact&&!presentation.poisonSymptom&&!presentation.limbLoss){
    if(reaction&&speechFace)reaction.face=speechFace;
    return;
  }
  if(limbLossSpeechActive()||pendingSpeech?.limbLoss)return presentation.face;
  const ordinarySpeech=!presentation.eatingToiletMark&&!presentation.impact&&!presentation.poisonSymptom;
  if(presentation.limbLoss){
    if(presentation.afterPain>speechClock){
      speechProtectedUntil=presentation.afterPain;
    }else clearSpeechTiming();
  }
  else if(ordinarySpeech&&isPoisonImmobile()){
    reply=finalPoisonReply();
    presentation={tone:'pain',faceOverride:'hurt',poisonSymptom:true};
  }else if(ordinarySpeech&&weakenedByHunger()&&!presentation.outdoorCold){
    const lines=reaction?.meal?hungerWeakness.lines.map(reaction.meal.voice):hungerWeakness.lines;
    reply=chooseReply(lines.map(text=>({text,tone:'hunger',weight:1,reason:'hunger'})));
    presentation={tone:'hunger'};
    seconds=hungerWeakness.interval-1;
  }
  const result=resolveSpeechPresentation({reply,kind,individual,emotions,presentation,reaction,idleFace:autoFace(kind,states[current].key),previousBunaUtterance:lastBunaUtterance});
  if(reaction)reaction.face=result.face;
  const speech={...result,...speechTiming(result.utterance,seconds),limbLoss:!!presentation.limbLoss,approachLine:presentation.approachLine,
    voiceSource:presentation.voiceSource,delivery:presentation.delivery,outdoorGesture:presentation.outdoorGesture,
    observation:presentation.observation??(reply?.tone==='relieved'?'reaction.relieved':null)};
  // An arrival greeting may be long after baby pronunciation, but never delays the next reaction.
  if(presentation.arriving)speech.arriving=true;
  // Preserve the origin of the actual line, including while it waits behind another bubble.
  if(presentation.poisonSymptom)speech.poisonSymptom=true;
  if(presentation.interruptible)speech.hold=0;
  if(presentation.protectDuration)speech.hold=speech.duration;
  // Once the current line has been read, show the most recent automatic reply.
  if(speechClock<speechProtectedUntil)pendingSpeech=speech;
  else presentSpeech(speech);
  return result.face;
}
// Use the displayed pronunciation for reading time. Timed cues leave the next beat silent.
function presentEventLine(owner,text,seconds,fixed=false,giftVoice){
  if(!parentCanSpeak()||lifeSpeaking||limbLossSpeechActive()||speechClock<poisonSpeechUntil)return;
  const utterance=spokenText(text,kind);
  const duration=fixed?seconds:speechTiming(utterance,Math.max(3,seconds)).duration;
  presentSpeech({utterance,face:owner.face??null,duration,hold:0,eventOwner:owner,voiceSource:owner.action,giftVoice});
}
function eventLineStillVisible(owner){
  if(owner===reaction||owner===afterglow)return true;
  if(!owner.readingOnly||reaction||afterglow||outdoor.active||vitals.dead)return false;
  return owner.gift?currentRoomEvent()?.gift===owner.gift:eventStillActive(owner);
}
function stopEventSpeech(){
  clearSpeechTiming();
  $('speech').classList.remove('show');
}
function presentSpeech(speech){
  eventSpeechOwner=speech.eventOwner??null;
  lifeSpeaking=!!speech.life;
  if(!lifeSpeaking&&lifespan?.sign)stopLifeSign();
  nursingSpeechSource=null;
  if(speech.approachLine){
    approachGreeted=true;
    if(speech.approachLine.topic==='walk')approachWalked=false;
    approachHistory.push(speech.approachLine);
    if(approachHistory.length>5)approachHistory.shift();
  }
  if(speech.observation)observationBook.unlock(speech.observation);
  if(!eventSpeechOwner&&!lifeSpeaking&&pregnancy?.children.length&&!pregnancy.delivery&&!pregnancy.loss&&!outdoor.active&&/[？]|[ァィゥェォー]{2,}ッ?！/.test(speech.utterance))childReaction();
  speechIsRedCry=speech.redCry;
  speechIsLimbLoss=speech.limbLoss;
  apologyStarted=isApologyLine(speech.utterance)?speechClock:null;
  speechFace=speech.face;
  scoldChildId=speech.scoldChildId??null;
  outdoorSpeechMotion=speech.outdoorGesture?{intent:speech.outdoorGesture,start:speechClock}:null;
  if(kind==='buna')lastBunaUtterance=speech.utterance;
  const displayed=softenModestRequests(speech.utterance,kind,individual);
  renderSpeechBubble(document,$('speech'),displayed);

  speechUntil=speechClock+speech.duration;
  speechProtectedUntil=speechClock+speech.hold;
  // Wait for the selected line, and require its gesture to win over higher-priority poses.
  if(outdoor.active&&speech.outdoorGesture===season&&(season==='spring'||season==='autumn')&&currentOutdoorPresentation().ordinary){
    observationBook.unlock(season==='spring'?'behavior.springWarmth':'behavior.autumnLeaves');
  }
  $('speech').classList.add('show');
  if(!restoringSpeech){
    if(speech.life)speechEvents.subject(journalTime(),kind,displayed,'lifespan');
    else speechEvents.subject(journalTime(),kind,displayed,speech.voiceSource,{
      ...(speech.arriving?{arriving:true}:{}),
      ...(speech.giftVoice?{giftVoice:speech.giftVoice}:{}),
      ...(speech.delivery?{delivery:true}:{}),
      ...(speech.poisonSymptom?{poisonSymptom:true}:{}),
      ...(speech.face==='despair'&&isTemperatureImmobile()?{temperatureCollapse:true}:{}),
      face:speech.face,despair:despair.active,quiet:!!(reaction?.realTime||reaction?.guard),
      activity:afterglow?.step?.type??states[current]?.key
    });
  }
}
function clearSpeechTiming(){
  if(!vitals.dead&&!pregnancy?.guardLoss&&speechClock<poisonSpeechUntil)return;
  nursingSpeechSource=null;
  lifeSpeaking=false;
  eventSpeechOwner=null;
  speechUntil=speechProtectedUntil=speechClock;
  speechFace=null;
  scoldChildId=null;
  outdoorSpeechMotion=null;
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
    if(next.activity&&next.activity.owner===reaction)presentActivity(next.activity.description,undefined,true);
  }else if(speechClock>=speechUntil){
    eventSpeechOwner=null;
    $('speech').classList.remove('show');
  }
}

function waterInFront(){
  return afterglow?.step.type==='drinkWater'||afterglow?.step.type==='waterRequest';
}
// During a crumb activity the actor painter owns the single loose piece,
// including the approach. The consumption check used by gameplay is unchanged.
function showLooseCrumb(){
  return isCrumbActivity(kind,states[current].key)&&stateTime<6&&!vitals.dead&&!outdoor.active
    &&!pregnancy?.delivery&&!pregnancy?.loss&&!reaction&&!afterglow&&!toiletTrip&&!pregnancy?.care
    &&distanceMode==='neutral';
}
function room(foodFrame=feedingFrame(reaction)){
  const forced=reaction?.action==='yanpaaFeed';
  if(forced)foodFrame={food:yanpaaQuantity(reaction),meal:{draw:(c,bx,by,k,amount)=>drawYanpaaBowl(c,painter,bx,by,k,amount)}};
  foodFrame??=uneatenFood;
  const visitor=outdoor.active||vitals.dead?null:windowVisits.active;
  drawRoom({night,season,roomEvent:currentRoomEvent(),weatherTime:elapsed,visitor,furniture:furnitureFrame(reaction,afterglow),boxPresent,waterInFront:waterInFront(),blanketPresent,bedOffset,crumbsEaten:crumbsEaten()||showLooseCrumb(),toiletMarks:toilet.marks,
    hideBowl:forced?reaction.rest:!!reaction?.ageStage&&!!reaction.feeding&&!!restingAgeStage(),
    hiddenToiletMark:isEatingToiletMark()?toiletMeal:null,
    toiletScale:profile.baby?.65:profile.spriteScale,foodServed:foodFrame?.food??0,foodType:foodFrame?.foodType,meal:foodFrame?.meal});
  if(afterglow?.moment&&eventStillActive(afterglow)){
    afterglow.activity.draw(ctx,afterglow.moment,afterglow.age,{x,y,baby:profile.baby});
  }
  if(outdoor.active)drawIndoorOutdoorItems(ctx,painter,{position:outdoor.indoorPosition||{x,y},originalKind:selected||kind,kind,baby:profile.baby,spriteScale:profile.spriteScale,toyPresent,sasumataPresent,pochettePresent,
    restingBear:roomBear?.held||roomBear?.drop?null:roomBear});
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
function playbackSettings(){
  return {paused,speed,commandTab:outdoor.active?'care':$('play-panel').getAttribute('data-command-tab')};
}
function savePlayback(){
  if(!reaction?.pendingHit){persist();return;}
  // Preserve the checkpoint before contact, even if playback changes during windup.
  const saved=readSave(selected);
  if(saved.resumeScene)writeSave(selected,{...saved,resumeScene:{...saved.resumeScene,...playbackSettings()}});
}
function setPaused(value){
  if(value)gameVoice.stop();
  paused=value;
  gameVoice.setMusicPaused(paused&&!vitals.dead);
  setText('pause',paused?'▶ 再開':'Ⅱ 一時停止');
  $('pause').setAttribute('aria-pressed',paused);
  setText('live',paused?'Ⅱ 一時停止中':'● 稼働中');
}
function setSpeed(value){
  speed=playbackSpeeds.includes(value)?value:1;
  if(removal?.crush&&removal.line&&speechClock<speechUntil&&removalReaction()){
    const left=removal.line.to-(elapsed-removal.start);
    if(left>0)speechUntil=speechProtectedUntil=speechClock+left/speed;
  }
  if(pregnancy?.guardLoss?.left>0)speechUntil=speechProtectedUntil=speechClock+pregnancy.guardLoss.left/speed;
  setText('speed','速度 ×'+speed);
  $('speed').setAttribute('aria-pressed',speed>1);
}
function setNight(value){
  if(night!==value){
    night=value;
    writeRoomNight(night);
  }
  seasonPicker.render(season,night);
}
function changeLighting(value){
  removal=null;
  stopStillbirth();
  const wasForced=finishLossDance();
  const sleepMode=isFloorSleep()&&!afterglow&&!reaction&&!despair.active&&!outdoor.active?'floor':sleepingInFuton();
  resumeIdle=false;
  setNight(value);
  if(wasForced||pregnancy?.care||pregnancy?.trip)return;
  if(jiku?.endsAt!=null||jikuPresentation())return;
  if(outdoor.active){
    if(!paused&&!outdoor.visit.action&&!outdoorToiletTrip&&!toiletMeal&&!pregnancy?.delivery&&!pregnancy?.loss&&!afterglow){clearSpeechTiming();speakOutdoorState(true);}
    if(speechClock>=outdoorNoticeUntil)showOutdoorActivity(currentOutdoorPresentation());
    return;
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
    speak(kind==='red'?(night?'クリャイ！ ミャンミャ、イナイ……シャミシ……':'ア……アカリュイ！'):night?'……クラ……ネンネ？':'ア……アカルイ……',3,kind==='red'&&night?{faceOverride:'worried'}:{});
    presentActivity(night?'部屋が暗くなった。':'部屋が明るくなった。');
  }
}
function performReset(){
  if(!selected)return;
  const k=selected;
  removeSave(k);
  selected=null;
  reaction=null;
  saveClock=0;
  // selectProfile emits the new greeting synchronously. An open dialog would mute it.
  $('reset-dialog').hidden=true;
  selectProfile(k,true,individual,vitals.initialHunger,toilet.initialUrge,jiku?.initial,Math.floor(Math.random()*100),pregnancy?.maternalCareRoll);
  updateElapsedClock(true);
  actionUI();
}
function isFloorSleep(){
  return night&&!blanketPresent&&states[current]?.key==='sleep';
}
function currentStateDuration(){
  return states[current].duration*(isFloorSleep()?.5:1);
}
function chooseBedCompanion(){
  if(hasCaredChild()){bedCompanion=false;return;}
  // null means this nap has not rolled yet. A solo nap keeps false across intervals.
  bedCompanion??=toyPresent&&(itemAttachment.favorite==='kumacha'||Math.random()<toySleepChance(individual,profile.baby));
}
function floorSleepText(){
  if(hasCaredChild())return 'ベビに寄り添い、床で眠っている。';
  return bedCompanion?'クマチャをそばに寄せ、床で眠っている。':'床で小さくなって眠っている。';
}
const futonActionTexts={
  walk:'布団へ向かっている。',
  gathering:'ベビが母親の眠る布団へ向かっている。',
  family:'ベビと同じ布団で眠っている。',
  sleep:'布団にくるまって、すやすや眠っている。',
  waking:'目を覚まし、布団の中でぼんやりしている。',
  toySleep:'クマチャをそばに寄せて、布団で眠っている。',
  reacting:'布団の中で、こちらに反応した。'
};
const futonActionLabels=new Set(Object.values(futonActionTexts));
function waitingForPillows(layout){
  if(!layout)return false;
  for(const position of layout.values())if(!position.bed)return true;
  return false;
}
function sleepActivityText(mode,moment,familySleep,onFloor,tuckedWithBear){
  if(moment?.text!=null)return moment.text;
  if(familySleep)return futonActionTexts.family;
  if(onFloor)return floorSleepText();
  return futonActionTexts[tuckedWithBear?'toySleep':mode];
}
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
  if(hasCaredChild())beginFamilySleep();
  else if(bedCompanion&&roll<.65){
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
  presentActivity(hasCaredChild()?futonActionTexts.family:futonActionTexts[key],key);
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
  const {left,right}=visibleSceneBounds(view.room??view,canvas.width);
  const preferred=anchorX-distance>=left+margin?anchorX-distance:anchorX+distance;
  return Math.max(left+margin,Math.min(right-margin,preferred));
}
let isDetailsVisible;
function renderPoseDetails(pose,face){
  if(isDetailsVisible())renderSubjectState($,{kind,pose,face,missingLimbs:vitals.missingLimbs});
}
function drawOutdoorCharacter(view){
  const presentation=currentOutdoorPresentation();
  const stage=poisonStage(vitals,elapsed);
  renderPoseDetails(presentation.pose,presentation.face,vitals.dead,false);
  const anchor=drawOutdoorScene(ctx,drawCharacter,{
    ...presentation,arrivalAge:elapsed-outdoor.enteredAt,stampAge:speechClock,kind,sex:individual.sex,originalKind:selected||kind,baby:profile.baby,spriteScale:profile.spriteScale,t,
    dead:vitals.dead,damage:vitals.damage,missingLimbs:vitals.missingLimbs,
    toyPresent,pochettePresent,capePresent,sasumataPresent,despairActive:despair.active||weakenedByHunger(),
    poisonedWobble:!presentation.freezing&&!presentation.overheated&&!vitals.dead&&stage>=2,eatingToiletMark:isEatingToiletMark(),
    belly:pregnancyStage(),away:pregnancy?.trip,drawChildren:drawOutsideBabies,
    stillbornOutside:pregnancy?.children.some(child=>child.away&&child.stillborn),
    afterglow:presentation.pose==='nannare'?afterglow:null
  });
  placeSubjectSpeech(anchor,view,vitals.dead);
  return anchor;
}
function mouse(view=sceneViewport(canvas.width,canvas.height),foodFrame=feedingFrame(reaction),layout=null,bath=activeBath()){
  if(reaction?.action==='yanpaaFeed'){
    renderPoseDetails(reaction.frame.pose,reaction.frame.face,false,false);
    const anchor=drawYanpaaSubject(ctx,painter,drawCharacter,reaction,{
      kind,originalKind:selected||kind,sex:individual.sex,baby:profile.baby,spriteScale:profile.spriteScale,
      x,y,t,stampAge:speechClock,belly:pregnancyStage(),damage:vitals.damage,missingLimbs:vitals.missingLimbs,
      toyPresent,restingBear:toyPresent?roomBear:null,pochettePresent,capePresent,sasumataPresent
    });
    placeSubjectSpeech(anchor,view,false);
    return anchor;
  }
  const returningToChild=reaction?.dishPhase==='satisfied'&&carryTransfer(reaction)?.stop;
  if(reaction?.dishState&&!returningToChild){
    const anchor=reaction.meal.scene.draw(ctx,drawCharacter,{
      kind,originalKind:selected||kind,sex:individual.sex,baby:profile.baby,spriteScale:profile.spriteScale,
      x,y,t,stampAge:speechClock,belly:pregnancyStage(),damage:vitals.damage,missingLimbs:vitals.missingLimbs??0,
      toyPresent,restingBear:toyPresent?roomBear:null,pochettePresent,capePresent,sasumataPresent
    },reaction.dishState,reaction.age-reaction.feeding.arrival);
    placeSubjectSpeech(anchor,view,false);
    return anchor;
  }
  if(vitals.cause==='lifespan')return drawLifeMoment(view,layout);
  if(!vitals.dead&&lifespan){
    const moment=restMoment();
    if(moment)return drawLifeMoment(view,layout,moment);
  }
  const hold=currentHold();
  if(pregnancy?.lossPause||hold)return drawGrievingMother(view,hold);
  if(pregnancy?.delivery||pregnancy?.loss)return drawDelivery(view);
  if(outdoor.active)return drawOutdoorCharacter(view);
  const approachingToilet=toiletTrip&&isToiletTripApproaching(toiletTrip);
  const toiletDistress=bunaToiletDistressed();
  const approachingFood=foodFrame?.approaching;
  const walkingToFood=approachingFood&&!foodFrame.waiting;
  const stage=poisonStage(vitals,elapsed);
  const idleKey=states[current].key;
  const distanceOverridesIdle=distanceMode!=='neutral'&&!(distanceMode==='approach'&&isFingerSucking(kind,idleKey));
  const step=afterglow?.step;
  const floorCommand=floorCommandActive();
  const incapacitated=despair.active||weakenedByHunger()||floorCommand;
  const waitingForToilet=toiletProtestPending||nextToiletHelpCueAt>0;
  const key=roomActivityKey(idleKey,{
    care:pregnancy?.care,walkingStep:isHeroPatrol(step?.type)||step?.approachTarget,
    immobile:stage===3,walkingToFood,toiletTrip,approachingToilet,
    busy:returnLineActive()||vitals.dead||reaction||afterglow||incapacitated||waitingForToilet||distanceOverridesIdle
  });
  const dead=vitals.dead&&!lethalImpact&&!toiletTrip;
  const target=pregnancy?.care?{x,y,mode:'neutral'}:toiletTrip?.target||toiletMeal?.target||(stage===3?{x,y,mode:'neutral'}:distanceTarget());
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
  const automaticMotion=true;
  // A command can still animate during early poisoning. Idle gestures yield to all symptoms.
  const plan=carryTransfer(transferOwner());
  const transfer=plan?.frame;
  // Ownership and effects are immediate. The prop appears only once her hands are free.
  const pendingHandoff=plan?.handoff;
  const carried=automaticMotion&&(transfer?.arms??layout?.get(pregnancy?.children.at(-1)?.id));
  const cradling=carried?.cradle;
  const basePose=cradling?'fists':pose;
  const canAnimate=automaticMotion&&!cradling&&!vitals.dead&&!incapacitated&&!toiletDistress&&!limbLossSpeechActive();
  const available=canAnimate&&!removal&&!reaction&&!pregnancy?.care&&(!focusedNewborn()||!!afterglow)&&!toiletTrip&&!toiletMeal&&!waitingForToilet
    &&!stage&&!attention&&!resumeIdle&&!jikuPresentation()&&jiku?.endsAt==null
    &&!futonMode&&key!=='sleep'&&pose!=='threat'&&pose!=='collapsed';
  const free=available&&(key!=='blanket'||blanketPresent)&&pose!=='crouch'
    &&(step?.type==='sing'||!afterglow&&!distanceOverridesIdle&&target.mode==='neutral');
  const responding=canAnimate&&reaction&&stage<2;
  const remaining=Math.hypot(target.x-x,target.y-y);
  const distance=available?remaining:0;
  const removalProtest=removalReaction()&&removal.protest;
  const protesting=canAnimate&&removalProtest&&pose==='stomp';
  // Use the existing grip without attaching a toy or starting a care action.
  const canExpress=!removal?.crush&&automaticMotion&&!vitals.dead&&!incapacitated&&!stage&&!toiletDistress&&!toiletTrip
    &&!toiletMeal&&!futonMode&&!onFloor&&!bath&&!limbLossSpeechActive()&&!lethalImpact&&!pendingSpeech;
  const cue=canExpress?roomExpression({
    kind,key,face,emotions,free,elapsed,stateTime,step,stationary:distance<8,
    reply:lastReply,
    speechConflict:speechClock<speechUntil&&(['hurt','scared','despair','worried'].includes(face)||speechIsRedCry),action:afterglow?.action,age:afterglow?.age,
    reaction,care:pregnancy?.care,removal:removalReaction()?removal:null,urge:toilet.urge,
    occupied:!!cradling,missing:vitals.missingLimbs,brazen:temperamentKeyFor(kind,individual)==='brazen'
  }):null;
  // A retreat ends visually as soon as the box covers the character.
  // Keep the normal crouch for the corner and the peek behind the box.
  const fleeing=available&&!afterglow&&boxPresent&&distanceMode==='hide'&&target.mode==='hide'&&!shelterOccludes();
  // Only self-directed travel may replace a room motion. Floor props stay in world space.
  const sideWalk=canAnimate&&!cue&&!reaction&&!removal&&!pregnancy?.care&&!pregnancyStage()
    &&!stage&&!attention&&!pochettePresent&&!capePresent&&!toiletMeal&&!lethalImpact
    &&walkingProfile({kind,missing:vitals.missingLimbs,face,x,y,target,key,free,fleeing,walkingToFuton,
      afterglow,trip:toiletTrip,approachingToilet});
  const allowProfile=canAnimate&&!cue?.pose&&!removal&&!pregnancyStage()&&!pochettePresent&&!capePresent
    &&!toiletTrip&&!toiletMeal&&!lethalImpact&&stage<2&&!futonMode&&profileWalker(kind,vitals.missingLimbs);
  const scolding=allowProfile&&!onFloor&&!bath&&scoldingPose();
  const lossLine=guardLine();
  const looking=lossLine?.turn?lossLine.child:reaction?.guard&&reaction.phase===2?reaction.guard.child:null;
  const facingChild=allowProfile&&looking?.floor?(looking.floor.x<x?'watchLeft':'watchRight'):null;
  const activityPose=facingChild||scolding||allowProfile&&profileActivity(reaction,step,pregnancy?.care,target,x,y,kind);
  const eventFrame=canAnimate&&afterglow?.moment&&eventStillActive(afterglow)
    ?afterglow.activity.frame(afterglow.moment,afterglow.age,{profile:allowProfile,x,bodyHeight:currentCharacterDimensions('stand').height}):null;
  const transferPose=(allowProfile&&transfer?.watch)||(!cradling&&transfer?.stepping?'stand':null);
  const giftFrame=reaction?.giftFrame;
  const giftPose=(giftFrame?.flight||canAnimate&&!transfer)?giftFrame?.pose:null;
  const roomPose=giftPose||transferPose||eventFrame?.pose||activityPose||sideWalk||cue?.pose||basePose;
  const daily=canAnimate&&!reaction&&!removal&&!stage&&!cue?.pose&&!pregnancy?.care&&!attention
    &&!toiletMeal&&!resumeIdle&&!waitingForToilet&&!lethalImpact;
  const stride=transfer?.stride??(daily?roomStride({kind,key,sideWalk,walkingToFuton,trip:toiletTrip,approachingToilet,
    step,available,free,mode:distanceMode,distance:remaining}):null);
  const arrival=daily&&!afterglow&&!toiletTrip?arrivalMotion(onFloor,stateTime,roomPose,target.corner,remaining):null;
  const motion=scolding?null:canAnimate&&pregnancy?.care?.type==='rebuff'?rebuffMotion(pregnancy.care,elapsed,kind):
    sideWalk||cue?.pose||activityPose&&activityPose!=='sideMeal'?null:cradling?{...cradleMotion(vitals.missingLimbs,carried.newborn||!!transfer),...carried.sway}:available||responding||protesting?resolveRoomMotion({
    kind,baby:profile.baby,pose:roomPose,face,key,missing:vitals.missingLimbs,brazen:temperamentKeyFor(kind,individual)==='brazen',
    reaction,step,mode:protesting?'protest':distanceMode,free,distance,hidden:distance<22&&shelterOccludes(),
    age:protesting?elapsed-removal.start:step?afterglow.age:distanceOverridesIdle?t:stateTime,
    apologyAge:apologyStarted!==null&&speechClock<speechUntil?speechClock-apologyStarted:null
  }):null;
  const quiet=quietCommand&&elapsed-quietCommand.start<1.16&&!afterglow&&!reaction&&!toiletTrip&&!toiletMeal&&
    !pregnancy?.care&&!removal&&!onFloor&&!futonMode&&!waitingForToilet&&!jikuPresentation()&&jiku?.endsAt==null?quietCommand:null;
  const boxResponse=step?.type==='takeBox'||step?.type==='returnBox';
  const gesture=canAnimate&&!stage&&!cue?.pose&&!bath&&!lethalImpact&&!futonMode&&!cradling&&
    (reaction||boxResponse||quiet)&&!motion?.clip?.startsWith('bow')
      ?commandGesture({kind,baby:profile.baby,missing:vitals.missingLimbs,pose:roomPose,reaction,step,quiet,
        elapsed,age:afterglow?.age,bedOffset,x,y,view:view.room??view,canvasWidth:canvas.width,...currentCharacterDimensions(roomPose)}):null;
  const guarding=reaction?.pendingHit&&reaction.guard;
  const strain=automaticMotion&&!dead&&!cradling&&stage!==3?toiletStrainFrame(toiletTrip):null;
  const ordinary=strain?.ordinary??giftFrame?.ordinary??(guarding?guardMotion(guarding):lossLine||looking?null:eventFrame?.ordinary??gesture??motion??arrival);
  const calmCradle=cradling&&!stage&&!toiletDistress&&!incapacitated&&!limbLossSpeechActive();
  const cradleFace=reaction?.gift||reaction?.ballPlay&&!reaction.ballPlay.chases?face:'content';
  const profileExpression=strain?.face?strain.face:eventFrame?eventFrame.face:calmCradle?cradleFace:scolding?'angry':roomPose==='sideSip'?'content':
    roomPose==='sideMeal'&&reaction.foodType!=='disciplineFeed'?'content':
    roomPose==='watchLeft'||roomPose==='watchRight'?(pregnancy?.care?.voice?'content':'neutral'):null;
  const dailyFace=ordinary?.face&&!(speechClock<speechUntil&&speechFace)&&['neutral','content','plead','smile'].includes(face)?ordinary.face:null;
  const automaticFace=guarding||looking||lossLine?face:gesture?.commandFace??profileExpression??(sideWalk&&fleeing?'scared':cue?.face)??dailyFace??(ordinary?.relaxed?'content':face);
  const shownFace=automaticFace;
  const spriteFace=shownFace;
  const visiblePose=guarding?'fists':ordinary?.paws?.base??(ordinary?.groundBite?'prone':roomPose);
  renderPoseDetails(visiblePose,shownFace,dead,futonX!==null);
  if(futonMode==='sleep')chooseBedCompanion();
  const removalOffset=floorCommand?null:removalProtest?removalMotion(removal,elapsed-removal.start):
    removal?.crush&&removalReaction()?removal.offset:null;
  const tuckedWithBear=futonMode==='sleep'&&bedCompanion;
  if(roomPose==='sideSip')drawWaterDish(ctx,painter,night);
  const giftOwner=lethalImpact?.giftOwner??reaction;
  giftOwner?.gift?.drawBehind?.(ctx,giftOwner);
  const anchor=drawCharacter({
    dishApproach:!transfer&&allowProfile&&(step?.type==='waterApproach'||foodFrame?.approaching&&foodFrame.style!=='crawl'),
    washingItems:bath?.items,
    restingBear:toyPresent&&!bath&&!roomBear?.held?roomBear:null,
    stride:eventFrame?null:stride,floorCrumb:showLooseCrumb()?{x:states[current].tx,y:states[current].ty}:null,
    gestureAge:cue?.age,stampAge:speechClock,ordinary,siblings:layout?.size&&useSleepFace?()=>paintFamily(ctx,layout,pregnancy,elapsed,voices.current,true):null,
    kind,sex:individual.sex,originalKind:selected||kind,baby:profile.baby,spriteScale:profile.spriteScale,
    key:walkingToFuton?'walk':key,x:giftFrame?.position?.x??x+(removalOffset?removalOffset.dx:!dead&&t<shiverUntil?shiverOffset(t):onFloor&&stateTime%4<.7?1.6*Math.sin(t*35):0),
    y:giftFrame?.position?.y??y+(removalOffset?.dy??0),t:eventFrame?afterglow.age:t,target:eventFrame||giftFrame?{x,y}:target,face:giftFrame?.flight?'hurt':spriteFace,pose:visiblePose,reaction:lethalImpact||giftFrame?.flight||(pendingHandoff?null:reaction),afterglow,
    despairActive:incapacitated,eatingToiletMark:isEatingToiletMark(),
    toiletPress:toiletPressPhase(toiletTrip),roughPress,toiletDistress,futonX,
    sleepMotion:useSleepFace?sleepingMotion(sleepEpisode,t,profile.baby):null,
    belly:pregnancyStage(),
    wakeAge:waking?afterglow.age:null,
    toyInFuton:(onFloor&&bedCompanion)||tuckedWithBear||(waking&&afterglow.toyInFuton)||(futonX!==null&&afterglow?.step.type==='cuddle'),
    toyPresent:toyPresent&&pendingHandoff!=='gift',pochettePresent,capePresent,
    sasumataPresent:sasumataPresent&&pendingHandoff!=='sasumata',dead,damage:vitals.damage,missingLimbs:vitals.missingLimbs,
    poisonedWobble:!vitals.dead&&stage>=2&&!reaction&&!toiletTrip
  });
  if(roomPose==='sideMeal'&&kind==='buna'&&!reaction?.meal)painter.drawBowlFront(feedingBowl.x,feedingBowl.y,feedingBowl.scale);
  if(waterInFront())drawWaterDish(ctx,painter,night,afterglow.step.type==='drinkWater'?afterglow.age:null,roomPose==='sideSip');
  if(giftOwner?.gift)giftOwner.gift.draw(ctx,giftOwner,x,y,profile.baby,painter);
  if(reaction?.action==='scold'&&reaction.age<commandInputDelays.scold){
    painter.drawShout(sideEffectX(view,anchor.x,135,76),anchor.y+110,reaction.age);
  }
  if(reaction?.action==='clap'&&reaction.age<clapTiming.end){
    painter.drawClap(sideEffectX(view,anchor.x,217,156),Math.max(140,anchor.y+88),reaction.age);
  }
  const familySleep=futonMode==='sleep'&&hasCaredChild();
  const gathering=familySleep&&waitingForPillows(layout??liveFamilyLayout());
  if(anchor.inFuton&&!gathering)presentFutonSleepSpeech(futonMode);
  const futonAction=gathering?futonActionTexts.gathering
    :sleepActivityText(futonMode,sleepingMoment,familySleep,onFloor,tuckedWithBear);
  if(futonAction)showActivity(futonAction);
  else if(futonActionLabels.has(currentActivityText()))showActivity(afterglow?.step.text??restingActivity());
  // Keep the window, tree star and overhead effects clear when there is room below.
  const eventMoment=eventSpeechOwner?.moment;
  if((liftingBaby()&&removal.index)||eventMoment&&(eventMoment.window||y<=450))anchor.belowY=y+18;
  placeSubjectSpeech(anchor,view,dead);
  return anchor;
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
  recordRunHighlight('poisoned');
  if(stage>=2||afterglow?.approachRoute||sasumataPlayFrame(afterglow)!==null||babyHeroFrame(afterglow)!==null){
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
  // Finish a command started before collapse, but skip its follow-up.
  if(!jikuCommandRunning())afterglow=null;
  toiletProtestPending=false;
  if(!toiletTrip?.rough)toiletTrip=null;
  toiletMeal=null;
  attention=0;
  if(!reaction||reaction.dishState||reaction.poisonImmobile||attackTiming[reaction.action])return null;
  const interrupted=reaction;
  reaction=null;
  if(interrupted.ballMotion)ballX=ballMotionFrame(interrupted.ballMotion,'ballPlay',interrupted.age,interrupted.ballPlay?.chases).x;
  if(interrupted.action==='ballPlay')return '体に力が入らず、ボール遊びを中断した。';
  if(interrupted.action==='yanpaaFeed'&&interrupted.phase!=='finish')return '体に力が入らず、ヤンパァを残した。';
  if(interrupted.action==='feed'){
    const frame=feedingFrame(interrupted);
    uneatenFood=interrupted.fed&&frame.food===0?null:frame;
    if(!uneatenFood)return null;
  }
  if(interrupted.action==='feed'||interrupted.action==='snack')return '体に力が入らず、'+(interrupted.meal?.name??(interrupted.action==='snack'?'おやつ':'餌'))+'を残した。';
  return null;
}
function isTemperatureImmobile(){
  return outdoor.active&&!vitals.dead&&vitals.damage>=temperatureCollapseDamage&&
    outdoorRulesFor(season).cause!==null&&!isPoisonImmobile()&&!bunaToiletUrgent()&&
    !(season==='summer'&&(despair.active||poisonStage(vitals,elapsed)>0||weakenedByHunger()));
}
function collapseObservationKey(){
  return season==='summer'?'outdoor:overheated':'outdoor:freezing';
}
function presentTemperatureCollapse(){
  afterglow=null;
  toiletMeal=null;
  outdoorToiletTrip=null;
  outdoorNoticeUntil=0;
  poisonSpeechUntil=0;
  clearSpeechTiming();
  collapsePresented=true;
  recordExposure(lifespan,false,true);
  const presentation=currentOutdoorPresentation();
  const {text}=presentation;
  observationBook.unlock(season==='winter'?'reaction.freezing':'reaction.overheated');
  recordRunHighlight(season==='winter'?'freezing':'overheated');
  presentActivity(text,outdoorObservationKey(presentation));
  speakOutdoorState();
}
const springLyrics=['ウ♪','ウワワ♪','ウワ〜♪'];
const bunaSpringLyrics=['ブ♪','ブニャニャ♪','ブニャ〜♪'];
const springLineDuration=seasonDurations.dance/springLyrics.length;
function springLine(action,now){
  if(!action)return null;
  const age=now-action.start+1e-8;
  if(age<0||age>=seasonDurations[action.mode])return null;
  const buna=kind==='buna';
  if(action.mode==='petal'&&action.variant&&!buna)return mildLines[2].text;
  if(action.mode==='petal'&&age>=petalDelightAt)return buna?'ブニャァ……！':'わァ……！';
  if(action.mode==='dance')return (buna?bunaSpringLyrics:springLyrics)[Math.floor(age/springLineDuration)];
  return null;
}
function nutLine(age){
  if(age>=nutFoundAt&&age<nutBiteAt)return 'found';
  if(age>=nutFinishedAt&&age<seasonDurations.nut)return 'finished';
  return null;
}
function showSeasonLine(){
  const current=outdoor.visit.action;
  if(current?.mode==='nut'){
    const cue=nutLine(elapsed-current.start+1e-8);
    if(!cue)return;
    const found=cue==='found';
    if(!found&&current.variant&&kind!=='buna'){
      const n=temperamentKeyFor(kind,individual)==='brazen'?10:9;
      presentSpeech({utterance:spokenText(mildLines[n].text,kind),face:n===9?'delighted':'smug',outdoorGesture:n,duration:4,hold:0});
      return;
    }
    const id=found?(current.babyLine&&kind==='white'?52:11):(current.babyLine&&kind==='red'?51:13);
    const utterance=kind==='buna'?(found?'ブニャッ？':'ブニャ……♪'):seasonLine(id,kind,individual);
    presentSpeech({utterance,face:found?'delighted':'content',duration:2,hold:0});
    return;
  }
  const action=outdoor.visit.action;
  const line=springLine(action,elapsed);
  if(!line)return;
  const petal=action.mode==='petal';
  presentSpeech({utterance:spokenText(line,kind),face:petal?'delighted':'smile',
    duration:petal?seasonDurations.petal-(action.variant?0:petalDelightAt):springLineDuration,hold:0});
}
function cancelSeasonVisitAction(){
  if(!outdoor.visit.action)return;
  clearSpeechTiming();
  $('speech').classList.remove('show');
  outdoor.visit.action=null;
}
function stepSeasonVisit(seconds,blocked){
  const visit=outdoor.visit;
  const previous=visit.action;
  const ate=visit.ate;
  const priorCue=previous?.mode==='nut'?nutLine(elapsed-seconds-previous.start+1e-8):null;
  advanceSeasonVisit({outdoor,season,elapsed,seconds,vitals,emotions,blocked,speed});
  const current=visit.action;
  // A normal finish leaves the final bubble on the real-time speech clock.
  if(previous!==current&&(current||!blocked)&&priorCue!=='finished'){
    clearSpeechTiming();
    $('speech').classList.remove('show');
    if(current?.mode==='nut'&&(kind==='white'||kind==='red'))current.babyLine=Math.random()<.5;
    // Keep the original reactions available and choose just once per action.
    if(current&&!outdoorDistress(emotions)&&kind!=='buna'&&
        (current.mode==='nut'&&!(kind==='red'&&current.babyLine)||
         current.mode==='petal'&&!night&&temperamentKeyFor(kind,individual)==='modest')&&Math.random()>=.5){
      current.variant=true;
    }
    if(current?.mode==='petal'){
      outdoor.memory.petal=true;
      observationBook.unlock('behavior.petal');
      recordRunHighlight('petal');
    }
    if(current?.mode==='dance')observationBook.unlock('behavior.springDance');
  }
  if(current?.mode==='nut'){
    const age=elapsed-current.start+1e-8;
    if(nutLine(age)!==priorCue){
      if(nutLine(age)==='found')recordRunHighlight('acorn');
      clearSpeechTiming();
      $('speech').classList.remove('show');
      showSeasonLine();
    }
  }else if(current&&(previous!==current||
      springLine(current,elapsed)!==springLine(current,elapsed-seconds)))showSeasonLine();
  if(!ate&&visit.ate){
    outdoor.memory.ate=true;
    observationBook.unlock('behavior.nut');
    persist();
  }
}
function outdoorDancePresentation(){
  const {pose,face,text}=afterglow.step;
  return {pose,face,text};
}
function currentMildStage(){
  const end=outdoor.visit.finishedAt;
  return mildVisitStage(elapsed-outdoor.enteredAt,Number.isFinite(end)&&elapsed-end<10);
}
function currentOutdoorPresentation(){
  if(vitals.dead){
    return outdoorPresentation({kind,dead:true,finalPose:finalScene?.pose});
  }
  if(isTemperatureImmobile()){
    const pose=kind==='buna'?'crawl':'collapsed';
    if(season==='summer')return heatPresentation(kind,vitals.missingLimbs,vitals.damage);
    return {freezing:true,pose,face:'cry',text:'寒さで動けなくなり、伏せたまま小刻みに震えている。'};
  }
  const stage=poisonStage(vitals,elapsed),weakened=weakenedByHunger();
  const presentation=outdoorPresentation({kind,season,damage:vitals.damage,dead:vitals.dead,despairActive:despair.active,stage,weakened,toiletUrgent:bunaToiletUrgent(),night,age:elapsed-outdoor.enteredAt,individual,missingLimbs:vitals.missingLimbs});
  if(toiletMeal&&stage!==3&&!presentation.toiletDistress){
    return {pose:'collapsed',face:'despair',text:isEatingToiletMark()?'屋外でヤンパァを食べている。':'屋外で伏せたまま、ヤンパァへ口を寄せている。'};
  }
  if(afterglow?.lossDance)return outdoorDancePresentation();
  if(stage===0&&!presentation.toiletDistress&&!despair.active&&!weakened){
    if(outdoorToiletTrip){
      const seated=!isToiletTripApproaching(outdoorToiletTrip);
      const deposited=outdoorToiletTrip.age+1e-9>=toiletDepositTime(outdoorToiletTrip);
      const strain=toiletStrainFrame(outdoorToiletTrip);
      return {
        pose:seated?'sit':gestureAvailable('crossLegs',kind,vitals.missingLimbs)?'crossLegs':'stand',
        face:strain?.face??(deposited?(outdoorToiletTrip.brazen?'smug':'smile'):'uneasy'),
        ordinary:strain?.ordinary,
        text:deposited?'屋外でヤンパァを出し、座ったまま一息ついている。':'屋外でそわそわしながら、ヤンパァを出そうとしている。'
      };
    }
    const action=outdoor.visit.action;
    if(action){
      const age=Math.max(0,elapsed-action.start);
      if(action.variant&&action.mode==='petal')return mildSpeechFrame(2,Math.min(age,3.999),kind,vitals.missingLimbs,false);
      if(action.variant&&action.mode==='nut'&&age+1e-8>=nutFinishedAt&&outdoorSpeechMotion){
        const {intent,start}=outdoorSpeechMotion;
        const frame=mildSpeechFrame(intent,speechClock-start,kind,vitals.missingLimbs);
        if(frame)return frame;
      }
      const seasonal=seasonActionFrame(action.mode,age,kind,vitals.missingLimbs);
      return {seasonal,pose:seasonal.pose,face:seasonal.face,text:seasonal.text};
    }
    if(afterglow?.step.type==='nannare')return outdoorDancePresentation();
    if(automaticThreatActive(currentDistanceBehavior().mode))return {pose:'threat',face:'worried',tone:'angry',text:'窓の外で、涙目でこらえながら腕を震わせて威嚇している。'};
    if((season==='spring'||season==='autumn')&&!pregnancy?.trip&&!pregnancy?.delivery&&!pregnancy?.loss&&
        !pregnancy?.children.some(c=>c.away&&c.stillborn)){
      const brazen=temperamentKeyFor(kind,individual)==='brazen';
      if(outdoorSpeechMotion&&speechClock<speechUntil){
        const {intent,start}=outdoorSpeechMotion;
        const frame=mildSpeechFrame(intent,Math.min(3.999,speechClock-start),kind,vitals.missingLimbs,brazen);
        if(frame)return {...presentation,...frame,mildCue:intent};
      }
      if(speechClock<speechUntil&&speechFace)return {...presentation,face:speechFace};
      if(!outdoorDistress(emotions))return mildIdleFrame(currentMildStage(),elapsed-outdoor.enteredAt,kind,vitals.missingLimbs,brazen);
    }
  }
  return presentation;
}
function speakOutdoorState(lightingChanged=false,entering=false){
  const stage=poisonStage(vitals,elapsed);
  if(stage===3){speakFinalPoison(4);return;}
  if(bunaToiletUrgent()){speak('ブニャ……！',4,{tone:'pain',faceOverride:'hurt',literal:true,outdoorCold:true});return;}
  if(isTemperatureImmobile()){
    const voice={tone:'sad',faceOverride:'despair',outdoorCold:true};
    const severe=vitals.damage>=severeTemperatureDamage;
    if(kind==='buna')speakLine(severe?['ブ……','ブ……ブ……']:['ブニャ……'],4,{...voice,literal:true});
    else speakSceneLines(collapseLines(kind,individual,vitals.damage,season),collapseObservationKey()+(severe?':severe':''),4,{...voice,prevoiced:true});
    return;
  }
  if(despair.active){speak(despairReply(),4,{tone:'despair',outdoorCold:true});return;}
  if(stage>0&&!lightingChanged&&Math.random()<.5){const symptom=poisonSymptoms[stage];speak(symptom.line,4,{tone:'pain',faceOverride:symptom.face,poisonSymptom:true});return;}
  const presentation=currentOutdoorPresentation();
  const hunger=weakenedByHunger()?hungerWeakness:hungerMoment(vitals.hunger);
  if(!lightingChanged&&hasCaredChild()&&Math.random()<careRules.concern){
    speak(careWords('outside',brazenParent()),4,{observation:'reaction.worryBaby',faceOverride:'worried',literal:kind!=='buna',outdoorCold:true});
    return;
  }
  if(!lightingChanged&&hunger&&Math.random()<1/3){
    speakSceneLines(hunger.lines,'outdoor:hunger',4,{tone:'hunger',faceOverride:weakenedByHunger()?hungerWeaknessFace(vitals.hunger):'plead',outdoorCold:true});return;
  }
  if(!lightingChanged&&presentation.pose==='threat'&&Math.random()<.5){
    speakSceneLines(threatLines,'outdoor:threat',4,{voiceSource:'threat',tone:'angry',faceOverride:'worried',outdoorCold:true});return;
  }
  const base=season==='winter'?outdoorColdLines(kind,individual,{night,lightingChanged}):outdoorRequests(kind,individual);
  const lines=stage||weakenedByHunger()||presentation.pose==='threat'?base:
    weatherLines({kind,individual,season,night,damage:vitals.damage,memory:outdoor.memory,entering,lightingChanged,
      visitStage:currentMildStage(),distressed:outdoorDistress(emotions)},base);
  speakSceneLines(lines,'outdoor:'+season+':'+(night?'night':'day'),4,
    {tone:presentation.tone||'afraid',faceOverride:presentation.face,outdoorCold:true,interruptible:season!=='winter'});
}
function presentOutdoorReturn(returning){
  const {lines,duration,pose,face,tone}=returning;
  if(returning.text)showActivity(returning.text);
  if(pose&&!weakenedByHunger()){
    const step={type:'thaw',duration,pose,face,heat:returning.heat};
    afterglow={action:'bringInside',steps:[step],step,index:0,age:0};
  }
  if(vitals.damage<80&&hasCaredChild()&&Math.random()<careRules.concern)
    parentSpeech(careWords('inside',brazenParent()),face??'relieved',4);
  else speakSceneLines(lines,'outdoor:return',4,{tone,faceOverride:face,protectDuration:true});
  if(speechClock<speechUntil)nursingSpeechSource='return';
}
function changeOutdoorLocation(command){
  presentPendingLossReport();
  const leaving=command==='leaveOutside';
  if(leaving){
    setNewbornDown(youngestDependent(pregnancy,elapsed),x,y,pregnancy?.children,0);
    outdoor.indoorPosition={x,y};outdoor.enteredAt=elapsed;
  }
  else if(outdoor.indoorPosition)({x,y}=outdoor.indoorPosition);
  const stage=poisonStage(vitals,elapsed);
  const returning=!leaving&&!stage&&!despair.active&&!bunaToiletUrgent()
    ?outdoorReturnReaction(kind,individual,vitals.damage,season,outdoor.memory,vitals.missingLimbs):null;
  shiverUntil=season==='winter'&&returning?.duration?t+returning.duration:0;
  collapsePresented=false;
  if(pregnancy){
    endPregnancyTrip(pregnancy);
    if(!leaving)for(const child of pregnancy.children){
      if(!child.away)continue;
      child.away=false;
      delete child.restPoint;
    }
  }
  if(leaving)outdoor.memory=readOutsideMemory({season});
  outdoor.visit=newSeasonVisit(outdoor.visit.lastBite);
  if(leaving)windowVisits.leave();
  effects.door();
  outdoor.active=leaving;
  if(lifespan)delete lifespan.exposure;
  if(roomCamera.zoomed)roomCamera.focus(leaving?roomCamera.windowCenter():subjectFocus());
  if(!leaving)moveRoomChildren(0);
  outdoorNoticeUntil=0;
  outdoorToiletTrip=null;
  reaction=null;afterglow=null;toiletTrip=null;toiletMeal=null;toiletProtestPending=false;
  nextToiletHelpCueAt=0;pendingFutonSleepSpeech=false;attention=0;stateTime=0;
  distanceMode='neutral';current=behaviorIndex.look??0;lastIdleObservation=null;
  clearSpeechTiming();
  const count=incrementActionCount(command);
  const text=leaving?'屋外へ出し、窓の向こうに放置した。':'屋外にいた個体を部屋へ入れた。';
  presentCommandActivity(command,count,text);
  if(!leaving)recordRunHighlight('returnedInside');
  if(!leaving&&discoverLoss(true)){persist();actionUI();return;}
  if(leaving&&isTemperatureImmobile())presentTemperatureCollapse();
  else if(leaving){
    if(currentOutdoorPresentation().heat!=null)observationBook.unlock('behavior.outdoorHeat');
    speakOutdoorState(false,true);
  }
  else if(isPoisonImmobile())speakFinalPoison(4);
  else if(despair.active)speak(despairReply(),4,{tone:'despair'});
  else if(stage>0){
    const symptom=poisonSymptoms[stage];
    speak(symptom.line,4,{tone:'pain',faceOverride:symptom.face,poisonSymptom:true});
  }else if(returning)presentOutdoorReturn(returning);
  persist();actionUI();
  if(!leaving&&!afterglow&&!stage&&!despair.active&&!shiverUntil&&!hasCaredChild()&&!bunaToiletUrgent())
    quietCommand={action:'bringInside',start:elapsed};
  if(leaving)showOutdoorCommands(document);
  else resetCommandScroll(document);
}
function showOutdoorActivity(presentation){
  // An idle gap between two lines updates the caption without filling the journal.
  if(presentation.mildPhase){
    lastIdleObservation=null;
    showActivity(presentation.text);
  }else if(presentation.pose==='nannare')showActivity(presentation.text);
  else presentActivity(presentation.text,outdoorObservationKey(presentation),true);
}
function advanceOutdoor(seconds){
  const previousTripAge=pregnancy?.elapsed;
  const previousDamage=vitals.damage;
  const result=advanceOutdoorState({outdoor,vitals,emotions,toilet,kind,seconds,elapsed,season,night,hungerFactor:pregnancyHungerFactor(pregnancy)});
  if(vitals.damage>previousDamage)recordExposure(lifespan,true,isTemperatureImmobile());
  advancePregnancy(result.spent);
  if(!outdoor.memory)outdoor.memory=readOutsideMemory({season});
  if(despair.active||emotions.fear>=70||pregnancy?.trip&&!isSecretTrip())outdoor.memory.frightened=true;
  if(vitals.dead||pregnancy?.trip||pregnancy?.delivery||pregnancy?.loss||
      pregnancy?.active&&pregnancy.elapsed>=pregnancyRules.duration||
      vitals.poisonDeadline!==undefined||toilet.urge>=toiletUrgeLimit||isHungerWeakened(vitals.hunger))
    cancelSeasonVisitAction();
  if(!vitals.dead&&(deliveryTick(seconds)||waitingAfterLoss())){
    advanceItemMemory(result.spent);
    return;
  }
  if(!vitals.dead&&afterglow?.lossDance&&lossDanceBlocked())finishLossDance();
  if(pregnancy?.trip&&(vitals.dead||isTemperatureImmobile()||toilet.urge>=toiletUrgeLimit||
      (despair.active&&!pregnancy.despairTrip)))endPregnancyTrip(pregnancy);
  if(isTemperatureImmobile()){
    if(!collapsePresented)presentTemperatureCollapse();
    else if(season==='summer'&&previousDamage<severeTemperatureDamage&&vitals.damage>=severeTemperatureDamage){
      const {text}=currentOutdoorPresentation();
      presentActivity(text,collapseObservationKey()+':severe');
      clearSpeechTiming();speakOutdoorState();
    }
    advanceItemMemory(result.spent);
    advanceDespair(result.spent);
    if(kind!=='buna'&&depositOutdoorToilet(outdoor,toilet,elapsed)){
      record((season==='summer'?'暑さ':'寒さ')+'で体を動かせず、その場でヤンパァを漏らした。');
      observationBook.unlock('waste.outdoors');
    }
    if(!pendingSpeech&&speechClock>=speechUntil+3)speakOutdoorState();
    return;
  }
  let deposited=false;
  if(!vitals.dead){
    if(!afterglow?.lossDance&&!outdoorToiletTrip&&kind!=='buna'&&toilet.urge>=toiletUrgeLimit){
      afterglow=null;
      outdoorToiletTrip={x:0,y:0,target:{x:0,y:0},spot:'floor',age:0,assisted:false,rough:false,brazen:temperamentKeyFor(kind,individual)==='brazen'};
    }
    if(outdoorToiletTrip){
      const frame=advanceToiletTripMotion(outdoorToiletTrip,result.spent);
      effects.toilet(outdoorToiletTrip,outdoorToiletTrip.age-result.spent,speed);
      if(frame.deposited)deposited=depositOutdoorToilet(outdoor,toilet,elapsed);
      if(frame.finished)outdoorToiletTrip=null;
    }
  }
  if(deposited){
    presentActivity('屋外でヤンパァをした。排泄物は屋外に残っている。');
    outdoorNoticeUntil=speechClock+3;
    observationBook.unlock('waste.outdoors');
  }
  if(vitals.dead){finishRun();return;}
  advanceItemMemory(result.spent);
  advanceDespair(result.spent);
  if(advanceLossDance(result.spent))return;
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
  const seasonBlocked=adultAgeStage()>=55||newNotice||vitals.poisonDeadline!==undefined||despair.active||pregnancy?.trip||
    !!lifespan?.sign||lifespanDue()||!!afterglow||!!toiletMeal||!!outdoorToiletTrip||toilet.urge>=toiletUrgeLimit||
    speechClock<outdoorNoticeUntil;
  stepSeasonVisit(result.spent,seasonBlocked);
  if((mealInterrupted||collapsePresented)&&!newNotice){clearSpeechTiming();speakOutdoorState();}
  collapsePresented=false;
  if(!pregnancy?.despairTrip&&!newNotice&&!mealBlocked&&!outdoorToiletTrip&&speechClock>=outdoorNoticeUntil
    &&(toiletMeal||despair.active||weakenedByHunger())&&advanceToiletMeal(result.spent)){
    if(isTemperatureImmobile())presentTemperatureCollapse();
    return;
  }
  if(deposited&&!newNotice&&stage===0&&!despair.active){
    const brazen=temperamentKeyFor(kind,individual)==='brazen';
    clearSpeechTiming();
    speak(brazen?'ヤンパァ！':'ヤンパァ、ガマン、デキナ……',3,{tone:brazen?'neutral':'afraid',literal:brazen,outdoorCold:true,protectDuration:true});
  }
  if(pregnancy?.trip)return advanceTripSpeech(previousTripAge);
  if(lifespanDue()||reserveLifeSign())return;
  if(adultAgeStage()>=55&&!restInterrupted())return;
  if(!adultAgeStage()&&!outdoor.visit.action&&!newNotice&&stage===0&&!outdoorToiletTrip&&!toiletMeal){
    startNannareDance();
  }
  const presentation=currentOutdoorPresentation();
  if(presentation.pose==='threat'){
    observationBook.unlock('behavior.threaten');
    if(!highlights.threaten)recordRunHighlight('threaten');
  }
  if(presentation.cold)observationBook.unlock('behavior.outdoorCold');
  if(presentation.sniff&&kind!=='buna')gameVoice.sniff(outdoor.visit,kind);
  if(presentation.heat!=null)observationBook.unlock('behavior.outdoorHeat');
  if(newNotice)outdoorNoticeUntil=0;
  // At normal speed leave the four seconds before the first seasonal action
  // available for a complete line, rather than cutting it off after one second.
  const age=elapsed-outdoor.enteredAt;
  const early=age<8&&speed===1&&presentation.mildPhase==='curious'&&outdoorSpeechMotion?.intent===season;
  const due=!outdoor.visit.action&&!newNotice&&!outdoorToiletTrip&&afterglow?.action!=='nannare'&&
    !pendingSpeech&&speechClock>=speechUntil+(early?0:3);
  if(due)speakOutdoorState();
  if(presentation.pose==='nannare'||speechClock>=outdoorNoticeUntil){
    const updated=due&&(season==='spring'||season==='autumn');
    showOutdoorActivity(updated?currentOutdoorPresentation():presentation);
  }
}

function updateCarryPose(owner){
  if(!owner)return;
  return advanceTransfer(owner,{now:elapsed,time:t,x,y,scale:profile.spriteScale,
    missing:vitals.missingLimbs,youngest:pregnancy.children.at(-1)});
}
function moveRoomChildren(dt,moving=false){
  if(!toyPresent)roomBear=null;
  if(!pregnancy?.children.length||vitals.dead||pregnancy.guardLoss)return;
  const child=youngestDependent(pregnancy,elapsed);
  const timing=attackTiming[reaction?.action];
  const airborne=timing&&(reaction.age??0)<(timing.motionEnd??timing.travelEnd);
  if(outdoor.active||airborne||reaction?.guard){
    const anchor=outdoor.active?outdoor.indoorPosition:null;
    if(child&&reaction?.guard?.child!==child){
      setNewbornDown(child,anchor?.x??reaction?.originX??x,anchor?.y??reaction?.originY??y,pregnancy.children,dt);
    }
    return;
  }
  const layout=taskFamilyLayout();
  const carrying=child?.cradled;
  const transfer=updateCarryPose(transferOwner());
  if(child&&child!==transfer?.child){
    advanceCradle(child,elapsed,dt,{
      x,y,scale:profile.spriteScale,kind,missing:vitals.missingLimbs,moving,
      free:handsFreeForNewborn(),special:layout?.has(child.id),siblings:pregnancy.children,
      resting:pregnancy.care?.id!==child.id&&!removal
    });
  }
  if(moving&&carrying&&child.cradled&&!pregnancy.care)observationBook.unlock('family.carry');
  advanceChildPositions(pregnancy,elapsed,dt,{x,y,wide:kind==='buna',sasumata:sasumataPresent,
    ballX,bear:roomBear,speed,layout,reserved:removal?.crush?.child??transfer?.child,drinking:formula?.child,origin:deliveryChildOrigin()});
  if(toyPresent){
    const step=afterglow?.step;
    const holding=(reaction?.action==='gift'&&!reaction.floorRest)||['cuddle','toyRock','toyPride','toyNuzzle'].includes(step?.type)||step?.toyTalk;
    const scale=profile.spriteScale;
    const grip=holding?{x:x-(kind==='buna'?49:17)*scale,y:y-(kind==='buna'?8:83)*scale,side:-1}:null;
    roomBear=familyBearSpot(pregnancy,x,y,kind==='buna',ballX,sasumataPresent,roomBear,dt,grip,boxPresent);
  }
}
function clearFloorBall(dt){
  if(ballX===null||outdoor.active||vitals.dead||reaction?.ballMotion||attackTiming[reaction?.action])return;
  const parcelSpace=reaction?.parcel?.floorSpace;
  if(parcelSpace&&reaction.age<reaction.change.changeAt&&parcelSpace.y>ballFloorY-ballRadius-30){
    const view=sceneViewport(canvas.width,canvas.height);
    ballX=rollBallClear(ballX,dt,parcelSpace.left,parcelSpace.right,view,canvas.width);
  }
  const dining=!!reaction?.feeding;
  const atBowl=dining&&!reaction.ageStage&&!reaction.rest;
  const snack=reaction?.action==='snack'&&y>ballFloorY-2*ballRadius;
  const floorFork=sasumataPresent&&y>445&&reaction?.action!=='sasumata'&&
    !['sasumataPride','sasumataPlay','sasumataPlayPrepare','sasumataPlayFinish'].includes(afterglow?.step.type);
  if(!dining&&!snack&&!floorFork)return;
  const cx=atBowl?feedingTargetX(reaction):x;
  const {width,height}=currentCharacterDimensions();
  const reach=floorFork?125*sasumataDrawScale(height)-30:0;
  const beside=carryTransfer(reaction)?.stop;
  let from=atBowl?feedingBowl.x-(reaction.meal?64:48):cx-width*.44;
  let to=cx+Math.max(width*.44,reach)+(atBowl&&reaction.action==='yanpaaFeed'?51:0);
  if(atBowl&&reaction.meal?.scene)to+=profile.baby?48:kind==='buna'?112:80;
  if(beside){
    from=Math.min(from,beside.x-55);
    to=Math.max(to,beside.x+55);
  }
  const view=sceneViewport(canvas.width,canvas.height);
  if(dining&&!floorFork){
    // A waiting or distant diner has not reached the ball yet.
    if(reaction.poisonImmobile||y<ballFloorY-2*ballRadius||
       (reaction.action!=='yanpaaFeed'&&reaction.age<reaction.feeding.arrival&&Math.abs(x-ballX)>width*.48+ballRadius))return;
    const avoid=px=>{
      let cost=Math.max(0,122-Math.abs(px-450));
      if(roomBear&&roomBear.y>465&&Math.abs(roomBear.x-px)<76)cost+=130;
      if(pregnancy?.children.some(c=>!c.away&&c.floor?.y>495&&Math.abs(c.floor.x-px)<80))cost+=130;
      return cost;
    };
    ballX=rollBallClear(ballX,dt,from,to,view,canvas.width,avoid);
  }else ballX=rollBallClear(ballX,dt,from,to,view,canvas.width);
}
const ageRestDescription='床に伏せて、静かに休んでいる。';
function adultAgeStage(){
  return lifespan&&!vitals.dead?ageingStage(elapsed+clockOffset):0;
}
function restInterrupted(allowCare=false){
  return lifespanBusy(allowCare)||afterglow||toiletTrip||outdoorToiletTrip||toiletMeal||toiletProtestPending||
    toiletNeedsAttention()||despair.active||weakenedByHunger()||poisonStage(vitals,elapsed)||
    isTemperatureImmobile()||lifeSleep()||(!allowCare&&focusedNewborn())||jiku?.endsAt!=null||
    limbLossSpeechActive()||outdoor.active&&(outdoor.visit.action||speechClock<outdoorNoticeUntil);
}
function advanceAgeRest(seconds){
  if(!adultAgeStage()||restInterrupted()){
    if(lifespan?.rest)delete lifespan.rest;
    return;
  }
  lifespan.rest??={age:0};
  lifespan.rest.age+=seconds;
  if(!lifespan.sign&&currentActivityText()!==ageRestDescription)showActivity(ageRestDescription);
}
// Unlike idle rest, a command can hold the floor pose while its reaction runs.
function restingAgeStage(){
  const stage=adultAgeStage();
  if(!stage||weakenedByHunger()||despair.active||poisonStage(vitals,elapsed)||
    bunaToiletUrgent()||isTemperatureImmobile())return 0;
  return stage;
}
// Commands still own their timing, dialogue and props. Only the body stays low.
function floorCommandActive(){
  return !!reaction?.floorRest||!!afterglow?.floorRest||
    !!((removal||pregnancy?.lossPause?.crushed)&&restingAgeStage());
}
function restMoment(){
  const r=reaction;
  if(r?.ageStage&&restingAgeStage())return {minute:r.ageStage,face:ageingCareFace(r)};
  const rest=lifespan?.rest;
  // Keep the baby in the actual feeding or carrying pose. Only the line overlaps.
  if(lifespan?.sign&&caringDuringSign())return;
  if(!rest||restInterrupted())return lifespan?.sign;
  return {minute:adultAgeStage(),child:lifespan.sign?.child};
}
function remainingLifespan(){
  return lifespanSeconds-clockOffset-elapsed;
}
function lifespanDue(){
  return !!lifespan&&!vitals.dead&&remainingLifespan()<=0;
}
function lifespanReady(){
  return lifespanDue()&&!lifespanBusy();
}
function caringDuringSign(){
  return pregnancy?.care||focusedNewborn();
}
// End an ordinary day at the exact displayed deadline. Only finish work that
// already owns the subject or a child (in particular, never skip a hit).
function lifespanBusy(allowCare=false){
  const care=pregnancy?.care;
  const busyWithCare=care&&!(allowCare&&Object.hasOwn(careRules.duration,care.type));
  return reaction||lethalImpact||toiletTrip?.rough||jikuCommandRunning()||removal||
    pregnancy?.trip||pregnancy?.delivery||pregnancy?.loss||pregnancy?.lossPause||
    pregnancy?.guardLoss||busyWithCare||isFutonWaking();
}
function lifeSleep(){
  return !outdoor.active&&!despair.active&&!reaction?sleepLocation(poisonStage(vitals,elapsed),weakenedByHunger()):null;
}
function drawLifeMoment(view,layout,rest){
  const final=vitals.cause==='lifespan';
  const moment=final?{minute:60,age:lifespan?.age??lastBreathAt,sleep:finalScene?.sleep,brazen:brazenParent()}:rest;
  const {life,pose,face}=lifePresentation(moment,kind,final&&finalScene?.pose==='supine');
  const dead=final&&life.age>=lastBreathAt;
  const bed=life?.sleep==='bed';
  const care=reaction?.ageStage&&!final?reaction:null;
  // A transient blink does not need a separate label in the details panel.
  renderPoseDetails(pose,face==='blink-neutral'?'neutral':face,dead,bed,life);
  const frame={kind,originalKind:selected||kind,sex:individual.sex,baby:false,spriteScale:profile.spriteScale,
    x,y,target:{x,y},t,face,pose,dead,life,reaction:care,belly:final||!life?0:pregnancyStage(),damage:vitals.damage,missingLimbs:vitals.missingLimbs,
    futonX:bed?futonCenter.x+bedOffset:null,toyPresent,pochettePresent,capePresent,sasumataPresent,
    restingBear:toyPresent?roomBear:null,toyInFuton:bedCompanion,drawChildren:drawOutsideBabies,
    siblings:bed&&layout?.size?()=>paintFamily(ctx,layout,pregnancy,elapsed,voices.current,true):null};
  const anchor=outdoor.active?drawOutdoorScene(ctx,drawCharacter,frame):drawCharacter(frame);
  if(care?.feeding){
    const unit=currentCharacterDimensions(pose).width/224;
    const food=feedingFrame(care);
    const dishX=x-(kind==='buna'?52:26)*unit,dishY=y-25*unit;
    anchor.drawHands=()=>food.meal?food.meal.draw(ctx,dishX,y-4*unit,feedingBowl.scale*.8,food.food):
      painter.drawTapasta(dishX,dishY,feedingBowl.scale,food.food,food.foodType);
  }
  // Leave space above the raised head and ribbon, also in the floor sleeping pose.
  if(final&&life.sleep)anchor.y-=38;
  placeSubjectSpeech(anchor,view,false);
  if(final)$('speech').style.opacity=String(lifeSpeechOpacity(life.age));
  return anchor;
}
function lifeSignBlocked(minute=lifespan?.sign?.minute){
  // The silent 50-minute gesture still needs an idle moment. The two spoken
  // signs can share ordinary care, but never a birth, loss or urgent reaction.
  const spoken=minute===55||minute===59;
  if(restInterrupted(spoken)||shelterOccludes()||voices.current?.final)return true;
  if(!spoken)return pendingSpeech||speechClock<speechUntil||voices.current;
  if(lifeSpeaking)return false;
  return pendingSpeech||nursingSpeechActive()||(!pregnancy?.care&&speechClock<speechProtectedUntil);
}
function lifeSpeech(minute,child){
  if(minute===60)return lastLifeLine(lifeEnding(lifespan.penalty,emotions,despair.active),kind==='buna',brazenParent());
  return lifeSignLine(minute,kind==='buna',brazenParent(),child);
}
function showLifeSign(sign){
  if(!caringDuringSign())showActivity(lifeSignText(sign.minute));
  const utterance=lifeSpeech(sign.minute,sign.child);
  const duration=lifeSignDuration-sign.age;
  if(utterance)presentSpeech({utterance,face:sign.child?'smile':'content',duration,hold:duration,life:true});
}
function stopLifeSign(){
  if(!lifespan?.sign)return;
  const previous=lifespan.sign;
  delete lifespan.sign;
  if(currentActivityText()===lifeSignText(previous.minute)){
    showActivity(outdoor.active?currentOutdoorPresentation().text:restingActivity());
  }
  if(lifeSpeaking){
    clearSpeechTiming();
    $('speech').classList.remove('show');
  }
}
function reserveLifeSign(){
  // An available pause between two actions belongs to the sign before the next idle roll.
  if(lifespan&&!lifespan.sign)advanceLifeSign(0);
  return lifespan?.sign&&!lifeSignBlocked();
}
function advanceLifeSign(seconds){
  if(!lifespan||vitals.dead)return;
  const left=remainingLifespan();
  const minute=lifeMinute(left);
  if(lifespan.sign){
    lifespan.sign.age+=seconds;
    const finished=lifespan.sign.age>=lifeSignDuration-1e-8;
    if(finished||minute!==lifespan.sign.minute||lifeSignBlocked())stopLifeSign();
  }
  if(!minute||minute<=lifespan.seen||lifeSignBlocked(minute))return;
  if(minute===55&&adultAgeStage()>=57)return;
  const untilNext=left-(minute===50?300:minute===55?180:0);
  if(untilNext<lifeSignDuration*speed)return;
  let nearby;
  if(minute===59&&kind!=='buna'&&!outdoor.active){
    const children=caredChildren(),care=pregnancy?.care;
    // A nursing child's floor coordinates may still point to the pickup spot.
    if(care?.type==='nurse')nearby=children.find(c=>c.id===care.id);
    nearby??=children.find(c=>{
      const pos=currentChildPosition(c);
      return Math.hypot(pos.x-x,pos.y-y)<90;
    });
  }
  lifespan.seen=minute;
  if(minute===50)recordRunHighlight('drowsy');
  lifespan.sign={minute,child:!!nearby,age:0};
  showLifeSign(lifespan.sign);
  record(caringDuringSign()?'子の世話をしながら、眠そうにつぶやいた。':lifeSignText(minute));
}
function finishLifespan(){
  const sleep=lifeSleep();
  stopLifeSign();
  const supine=kind==='buna'&&(lastLivingPose==='supine'||sleep==='bed');
  finalScene={...captureFinalScene(x,y),pose:supine?'supine':'collapsed',sleep};
  delete lifespan.rest;
  lifespan.age=0;
  finishNaturalDeath(vitals,elapsed);
  finishRun();
}
function presentLastBreath(line){
  $('game-main').inert=true;
  const sleeping=finalScene?.sleep;
  const ended=lifespan.age>=lastBreathAt;
  setText('live',ended?'● 終了':'● 老衰');
  if(!ended)showActivity(sleeping?'そっと目を覚まし、最後の言葉をつぶやいている。':'静かに目を閉じ、横たわっていく。');
  if(line&&lifespan.age<lyingStillAt){
    renderSpeechBubble(document,$('speech'),line);
    $('speech').classList.add('show');
  }else deathPresentation.hideSpeech();
}
function advanceSimulation(d){
  if(vitals.dead)return;
  if(lifespanReady())return finishLifespan();
  // Stop at the boundary once. An unfinished action can then continue past it.
  if(lifespan){
    const left=remainingLifespan();
    if(left>0&&left<=d+1e-8)d=left;
  }
  const beforeX=x,beforeY=y,previousSign=lifespan?.sign;
  if(d>0)advanceRoom(d);
  // Interruptions can replace the action without starting a new line (care, time, lighting).
  if(eventSpeechOwner&&!eventLineStillVisible(eventSpeechOwner))stopEventSpeech();
  if(lifespanReady())finishLifespan();
  if(vitals.dead)return;
  clearFloorBall(d);
  // Normal walking eases towards a target and rarely reaches exactly zero speed.
  moveRoomChildren(d,Math.hypot(x-beforeX,y-beforeY)>5*d);
  if(previousSign===lifespan?.sign&&lifespan)advanceLifeSign(d/speed);
  if(lifespan)advanceAgeRest(d/speed);
}
function observeWindowPeek(){
  observationBook.unlock('behavior.windowPeek');
}
function advanceRoom(d){
  if(vitals.dead)return;
  if(!outdoor.active&&!afterglow?.moment?.window)windowVisits.advance(d,speed,observeWindowPeek);
  // Only Buna can retain a supine pose for the final scene.
  if(kind==='buna')lastLivingPose=currentPose(kind,states[current].key);
  // The bubble has the same reading time at either simulation speed.
  advanceSpeechClock(d/speed);
  t+=d;
  elapsed+=d;
  // Once fatal, keep the delivery clock running without competing death causes.
  if(pregnancy?.delivery?.farewell){
    advanceInfants();
    tickBabySounds(voices,pregnancy.children,elapsed,night,speechClock<speechUntil);
    advanceBirthFarewell(pregnancy.delivery);
    advanceSaveClock(d);
    return;
  }
  if(pregnancy?.children.length)advanceFamilyVoices();
  if(outdoor.active){interruptJiku(jiku,elapsed);advanceOutdoor(d);advanceSaveClock(d);return;}
  const recovering=!pregnancy?.delivery&&!reaction&&!despair.active&&!toiletTrip?.rough&&!jikuCommandRunning();
  const wasWeakened=weakenedByHunger();
  const beforePoisonStage=poisonStage(vitals,elapsed-d);
  const sleepPlace=sleepLocation(beforePoisonStage,wasWeakened);
  const bedAsleep=sleepPlace==='bed';
  const asleep=recovering&&sleepPlace!==null;
  const resting=recovering&&bedAsleep;
  // Cancel a queued protest at 55 minutes, but let an active trip finish.
  if(toiletProtestPending&&skipsIndoorToilet())toiletProtestPending=false;
  // Only the part of this tick before the 55-minute boundary adds drive.
  const driveSeconds=adultAgeStage()?Math.max(0,d-(elapsed+clockOffset-55*60)):d;
  if(jiku&&driveSeconds>0&&!jikuCommandRunning()&&!despair.active&&!wasWeakened&&vitals.poisonDeadline===undefined&&advanceJiku(jiku,driveSeconds,asleep)){
    record('ジク欲が上限に達した。');
  }
  advancePregnancy(d);
  if(advanceVitals(vitals,d,{elapsed,resting,recovering,sleeping:asleep,hungerFactor:pregnancyHungerFactor(pregnancy)})){finishRun();return;}
  if(!asleep&&canCountBunaToiletWait(wasWeakened)&&advanceBunaToiletWait(toilet,d)){
    applyBunaToiletDeath(vitals,elapsed);
    finishRun();
    return;
  }
  const stage=poisonStage(vitals,elapsed);
  if(deliveryTick(d)){
    advanceItemMemory(d);
    advanceSaveClock(d);
    return;
  }
  if(lifespanReady())return;
  if(afterglow?.lossDance&&lossDanceBlocked())finishLossDance();
  const interruptedByPoison=stage===3?stopActivityForPoison():null;
  if(!wasWeakened&&weakenedByHunger()){
    lastIdleObservation=null;
    afterglow=null;attention=0;stateTime=0;
    if(!toiletTrip?.rough)toiletTrip=null;
    toiletProtestPending=false;
    if(stage<3&&!toiletMeal&&!toiletTrip?.rough&&!pregnancy?.guardLoss&&reaction?.action!=='yanpaaFeed'){
      if(!limbLossSpeechActive())clearSpeechTiming();
      presentHungerWeakness(true);
    }else record(hungerWeakness.text);
  }
  if(!jikuCommandRunning())settleEmotions(d);
  advanceItemMemory(d);
  fadeEventMemory(eventMemory,d,!reaction&&emotions.fear<35&&emotions.hate<45,itemAttachment.announced?itemAttachment.favorite:null);
  advanceDespair(d);
  const weakened=weakenedByHunger();
  if(afterglow?.moment&&(!eventStillActive(afterglow)||!eventMomentAllowed()||toiletNeedsAttention()||
      (toilet.reminderAt!==null&&toilet.reminderAt<=elapsed))){
    afterglow=null;
    stateTime=0;
    showActivity(restingActivity());
  }
  // An urgent trip can cancel an ongoing hug in parentingTick.
  const held=pregnancy?.care&&toiletNeedsAttention()?gentleChild():null;
  if(!advancePriorityActivity(d,asleep,stage)){
    const indoor={stage,asleep,weakened,interruptedByPoison,bedAsleep,beforePoisonStage,held};
    if(!advanceIndoorActivity(d,indoor))return;
  }
  advanceSaveClock(d);
}

// Only the first active routine gets this time step. In particular, a family loss
// must finish before commands or ordinary care can resume.
function advancePriorityActivity(d,asleep,stage){
  if(pregnancy?.guardLoss&&!reaction){
    advanceGuardLoss(d);
    return true;
  }
  if(advanceRemoval()||advanceLossDance(d)||waitingAfterLoss())return true;
  if(parentingTick(asleep,stage,d))return true;
  return advanceJikuActivity(d);
}
function advanceJikuActivity(d){
  if(jiku?.endsAt!=null){
    const result=updateJikuAction(jiku,jikuActionContext());
    if(result==='completed')finishJikuMoment();
    if(result==='running'){
      const start=jiku.endsAt-jikuDuration;
      const age=elapsed-start,previous=elapsed-d-start;
      if((age>=3&&previous<3)||(age>=7&&previous<7))speakJikuProgress('neutral');
    }
    if(result==='running'||result==='completed')return true;
  }
  if(jikuCommandRunning()){
    afterglow.age+=d;
    const lethal=afterglow.rough&&vitals.damage+physicalActionDamage(afterglow.action)>=vitalLimits.damage;
    if(afterglow.age+1e-9>=(lethal?jikuLanding:jikuCommandDuration))finishJikuCommand();
    else if(afterglow.rough){
      const age=afterglow.age+1e-9;
      if(age>=jikuLanding&&age-d<jikuLanding){
        afterglow.step.face='hurt';
        presentActivity('元の場所に戻り、痛みにうずくまっている。');
        afterglow.step.pose=kind==='buna'?'curl':'crouch';
      }
      if(age>=jikuLandingReply&&age-d<jikuLandingReply){
        speakJikuTopic('roughJiku',1.8);
      }else if(age>=jikuContact&&age<jikuLanding){
        if(age>=jikuLaunch)afterglow.step.pose=kind==='buna'?'rise':'open';
        if(age-d<jikuContact){
          afterglow.step.face='hurt';
          presentActivity('痛みに体を跳ねさせている。');
          speakLine(['イヂャァァイッ！','アギョラァァーーッ！'],jikuLanding-afterglow.age,
            {voiceSource:'roughJiku',tone:'pain',faceOverride:'hurt',interruptible:true});
        }
      }
    }else if(afterglow.age>=1&&afterglow.age-d<1){
      afterglow.step.face='sleep';
      speakJikuProgress('sleep');
    }
    return true;
  }
  return false;
}

// New and terminal poison notices defer the autosave clock. Reactions still take precedence.
function advanceIndoorActivity(d,{stage,asleep,weakened,interruptedByPoison,bedAsleep,beforePoisonStage,held}){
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
    return false;
  }else if(newPoisonNotice){
    return false;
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
    if(!afterglow.moment&&afterglow.step.type!=='thaw'&&!isFutonWaking()&&!afterglow.step.toyTalk&&!afterglow.step.femaleMoment&&afterglow.action!=='pregnancy'&&!jikuPresentation())advanceDistance(d);
    advanceAfterglow(afterglow.realTime?d/speed:d);
  }else if(!asleep&&toiletNeedsAttention()&&!limbLossSpeechActive()){
    if(consumeDirtySheetCue(toilet))presentToiletAfterglow('dirtySheet',temperamentKeyFor(kind,individual)==='brazen');
    else if(needsToiletHelp())waitForToiletHelp(d);
    else startToiletTrip({held});
  }else if(!asleep&&!limbLossSpeechActive()&&speechClock>=speechProtectedUntil&&consumeToiletReminder(toilet,elapsed)){
    presentToiletReminder();
  }else if(lifespanDue()||reserveLifeSign()){
    // A brief idle gesture yields to commands, care and physical needs above.
  }else if(eventSpeechOwner?.readingOnly){
    // Commands, care, urgent needs and lifespan cues remain interruptible above.
    return true;
  }else if(returnLineActive()){
    // Match the protected bubble clock even at 4x. Urgent needs and care run above.
    stateTime=0;
  }else if(adultAgeStage()>=55&&!asleep&&!stage&&!focusedNewborn()){
    // Ordinary roaming stops. Care and urgent tasks have already run above.
    attention=0;
    if(resumeIdle||distanceMode!=='neutral'||current!==behaviorIndex.look){
      resetIdleState();
      current=behaviorIndex.look;
      distanceMode='neutral';
      stateTime=0;
    }
  }else if(resumeIdle){
    if(t>=resumeQuietSeconds){
      // Start the chosen distance response once, without replaying it on the next tick.
      distanceMode=currentDistanceBehavior().mode;
      enter(nextEmotionalState(behaviorIndex.guard));
    }
  }else{
    advanceIdleActivity(d,stage,asleep,bedAsleep,beforePoisonStage);
  }
  return true;
}
function advanceIdleActivity(d,stage,asleep,bedAsleep,beforePoisonStage){
  // Walking to bed consumes game time, but none of the sleep interval.
  const walkingToBed=states[current].key==='sleep'&&blanketPresent&&distanceMode==='neutral'
    &&beforePoisonStage<2&&!bedAsleep;
  const before=stateTime;
  if(!walkingToBed)stateTime+=d*(adultAgeStage()>=55&&!asleep?.65:1);
  if(!stage&&!pendingIdleArrival&&!attention&&distanceMode==='neutral'&&isCrumbActivity(kind,states[current].key)
      &&eatsCrumb(kind,!hasUsableArm(kind,vitals.missingLimbs))){
    const target=distanceTarget();
    if(reachingForCrumb(Math.hypot(target.x-x,target.y-y),stateTime))effects.crumb(before,stateTime,lastReply);
  }
  attention=Math.max(0,attention-d);
  advanceDistance(d);
  // Only the quiet wait ends at 60s. Ongoing care, sleep and commands keep their own timers.
  const quiet=states[current].key!=='sleep'&&!attention&&!stage;
  const child=quiet&&focusedNewborn();
  if(child&&speechClock>=speechUntil&&!pendingSpeech)showActivity(newbornRestText(child));
  const stateFinished=stateTime>currentStateDuration()||quiet&&!child&&!!focusedNewborn(elapsed-d);
  if(asleep&&advanceSleepingEvent(d))return;
  const startedMoment=asleep?stateFinished&&startJikuMoment(true):startIdleMoment(stateFinished);
  if(stateFinished&&!startedMoment)leaveSleepOrEnter(nextEmotionalState(),asleep?(bedAsleep?'sleep':'floor'):null);
  else if(pendingIdleArrival&&!startedMoment)completeIdleArrival();
}
function advanceSaveClock(seconds){
  if(vitals.dead)return;
  saveClock+=seconds;
  if(saveClock>5){saveClock=0;persist();}
}
function advanceEndSequence(seconds){
  if(vitals.cause==='lifespan'&&lifespan){
    const before=lifespan.age;
    lifespan.age=Math.round((lifespan.age+seconds)*1e9)/1e9;
    if(before<lyingStillAt&&lifespan.age>=lyingStillAt)deathPresentation.hideSpeech();
    if(before<lastBreathAt&&lifespan.age>=lastBreathAt){
      presentLastBreath();
      presentActivity(deathCauseInfo('lifespan').log);
    }
    if(lifespan.age>=lifespanResultAt){persist();showResults();}
    return;
  }
  if(toiletTrip?.rough)advanceToiletTrip(seconds);
  else if(lethalImpact){
    const before=lethalImpact.age;
    const impact=advanceLethalImpact(lethalImpact,seconds);
    effects.flight(lethalImpact,before);
    if(lethalImpact.giftOwner)lethalImpact.giftOwner.age+=seconds;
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
let impactEmphasis=false,impactShifted=false;
function renderImpactFeedback(){
  const age=afterglow?.action==='roughJiku'?afterglow.age:0;
  const emphasize=age>=jikuContact&&age<jikuLanding;
  if(emphasize!==impactEmphasis){
    impactEmphasis=emphasize;
    if(emphasize)$('speech').classList.add('impact');
    else $('speech').classList.remove('impact');
  }
  const phase=removal?.crush?(elapsed-removal.start-crushHitAt)/.2:(age-jikuContact)/.34;
  if(phase>=0&&phase<1){
    const shake=4*(1-phase)*Math.sin(phase*4*Math.PI);
    canvas.style.setProperty('--impact-shift',shake+'px');
    impactShifted=true;
  }else if(impactShifted){
    canvas.style.removeProperty('--impact-shift');
    impactShifted=false;
  }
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
  }else if(simulationBlocked()){
    gameVoice.stop();
  }else if(speed===4){
    // The first half can end the game or open a dialog.
    advanceSimulation(dt*2);
    if(!vitals.dead&&!simulationBlocked())advanceSimulation(dt*2);
  }else{
    advanceSimulation(dt*speed);
  }
  renderRoomFrame();
  actionUI();
  updateElapsedClock();
  requestGameFrame();
}
function renderRoomFrame(){
  renderImpactFeedback();
  // Change the camera only. Movement, object bounds and hits use the full room.
  const roomView=sceneViewport(canvas.width,canvas.height);
  // The selector and its markers use the full room. Keep the live camera untouched.
  const choosingChild=!$('baby-dialog').hidden;
  const view=choosingChild?roomView:roomCamera.view(roomView);
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#e6e3d5';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.setTransform(view.scale,0,0,view.scale,view.offsetX,view.offsetY);
  const foodFrame=feedingFrame(reaction);
  room(foodFrame);
  const ball=roomBallFrame(roomView);
  const bath=activeBath();
  let layout=vitals.dead?stoppedLayout:liveFamilyLayout(bath);
  // Keep cradle and sleep anchors for the mother, draw the drinking child once in front.
  if(formula){
    const {child}=formula;
    const pos=currentChildPosition(child,layout);
    layout=new Map(layout);
    layout.set(child.id,{...pos,formula:true,supported:layout.has(child.id)||pos.held});
  }
  const lifting=liftingBaby();
  const visible=lifting?{children:removal.children}:pregnancy;
  const crushing=removal?.crush;
  const crushAge=crushing?elapsed-removal.start+1e-8:0;
  // The other infants stay on the floor during removal. Only their expression changes.
  const startled=!!crushing&&crushAge>=crushHitAt&&crushAge<2.8;
  const impact=lethalImpact||reaction;
  const shield=impact?.guard;
  const sinceHit=shield?impact.age-attackTiming[impact.action].contact:0;
  const slots=lifting||crushing||shield?new Map(layout):layout;
  if(shield)slots.set(shield.child.id,shield.pos);
  if(crushing)slots.set(crushing.child.id,crushing.floor);
  if(lifting)slots.set(removal.child.id,removal.origin);
  const birthOrigin=deliveryChildOrigin();
  drawChildren(ctx,visible,elapsed,night,false,birthOrigin,voices.current,slots,false,startled,y);
  // Keep the resting ball behind meals, floor props and the children. Moving balls keep their depth.
  const behind=ball&&!ball.inFlight&&(ball.y<y||reaction?.action!=='ballPlay'&&
    (sasumataPresent||toyPresent||pochettePresent||reaction?.parcel||reaction?.feeding||reaction?.action==='snack'||toiletMeal||pregnancy?.children.length));
  if(behind)painter.drawBall(ball.x,ball.y);
  const anchor=mouse(view,foodFrame,layout,bath);
  paintFamily(ctx,layout,pregnancy,elapsed,voices.current);
  if(shield)slots.set(shield.child.id,paintGuardChild(ctx,shield,sinceHit,elapsed,night,x));
  anchor?.drawHands?.();
  if(lifting)slots.set(removal.child.id,paintRemoval(ctx,painter,removal,elapsed));
  if(crushing)slots.set(crushing.child.id,paintCrush(ctx,painter,crushing,elapsed,crushAge));
  const cue=shield?guardCue(shield,sinceHit):crushing?(crushAge>=crushHitAt&&crushAge<1.86?crushing.cue:null):lifting&&!voices.current?.final
    ?(elapsed-removal.start<removalReleaseAt?removal.cue:null):voices.current;
  const bubble=$('baby-speech');
  if(cue&&anchor){
    const size=currentCharacterDimensions();
    const scale=outdoor.active?outdoorWindow.scale:1;
    anchor.width=size.width*scale;
    anchor.height=size.height*scale;
  }
  positionInfantBubble(bubble,$('speech'),canvas,view,visible,cue,elapsed,speechClock<speechUntil,birthOrigin,slots,anchor);
  if(cue&&!choosingChild)speechEvents.infant(journalTime(),cue,bubble,visible);
  if(ball&&!behind)painter.drawBall(ball.x,ball.y);
  if(shelterOccludes())drawShelter();
  else if(afterglow?.step.type==='takeBox'){
    const box=furnitureFrame(null,afterglow);
    if(box?.front)drawMovingShelter(box);
  }
  drawChildren(ctx,visible,elapsed,night,false,null,voices.current,slots,true,startled,y);
  if(formula)paintFormula(ctx,painter,formula,layout.get(formula.child.id),elapsed);
}
function updateElapsedClock(force=false){
  renderElapsedTime(vitals,elapsed,clockOffset,stamp,force);
}
function resize(){
  const {width,height}=canvas.getBoundingClientRect();
  setSpeechRoomSize(width,height);
  const density=Math.min(devicePixelRatio||1,2);
  const pixelWidth=Math.round(width*density);
  const pixelHeight=Math.round(height*density);
  if(canvas.width!==pixelWidth)canvas.width=pixelWidth;
  if(canvas.height!==pixelHeight)canvas.height=pixelHeight;
}
function initialize() {
  const banner=$('title-event');
  let shownEvent;
  titleArt=drawTitleArt($('title-art'),()=>{
    const scene=initialRoom();
    if(shownEvent!==scene.roomEvent){
      shownEvent=scene.roomEvent;
      banner.hidden=!shownEvent;
      banner.setAttribute('data-event',shownEvent?.id??'');
      banner.innerHTML=shownEvent?.banner??'';
    }
    return scene;
  });
  $('title-continue').onclick=()=>{
    if(hasCurrentIndividual()&&!vitals.dead)resumeCurrentGame();
  };
  $('title-result').onclick=openPreviousResult;
  $('title-start').onclick=()=>{
    setFrontScreen('game');
    openPicker();
  };
  gameVoice.initialize();
  bindReleaseHistory(document);
  bindNoticeReview(setFrontScreen);
  $('title-records').onclick=()=>{
    setFrontScreen('records');observationView.open();$('observation-back').focus();
  };
  $('observation-back').onclick=()=>{observationView.close();openTitle();};
  $('return-title').onclick=openTitle;
  $('end-title-back').onclick=openTitle;
  $('picker-title-back').onclick=openTitle;
  $('end-screen').hidden=true;
  $('end-retry').onclick=()=>{if(!viewingPreviousResult)performReset();};
  $('end-pick').onclick=()=>{
    $('end-screen').hidden=true;
    openPicker();
  };
  bindDialogKeyboard($('end-screen'),document,()=>[$('end-retry'),$('end-pick'),$('end-title-back')].filter(button=>!button.hidden),()=>{});
  isDetailsVisible=setupCompactUI(document,window,()=>{last=performance.now();});
  for(const panel of [$('harm-panel'),$('indirect-panel'),$('care-panel')]){
    const touchFeedback=event=>{
      if(event.pointerType!=='touch')return;
      const button=event.target.closest('button');
      if(button)button.classList.toggle('is-touching',event.type==='pointerdown'&&!button.disabled);
    };
    for(const type of ['pointerdown','pointerup','pointercancel','lostpointercapture']){
      panel.addEventListener(type,touchFeedback);
    }
  }
  bindCommandActions(interfere);
  $('assistToilet').onclick=assistToilet;
  $('cleanToilet').onclick=cleanToilet;
  $('choose').onclick=()=>{
    if(vitals.dead)return;
    persist();
    openPicker();
  };
  $('picker-close').onclick=resumeCurrentGame;
  installPickupPicker({confirmPickup,hasCurrentIndividual,resumeCurrentGame,openTitle});
  $('reset-cancel').onclick=()=>{
    $('reset-dialog').hidden=true;
    $('reset').focus();
  };
  $('reset-confirm').onclick=()=>performReset();
  bindDialogKeyboard($('reset-dialog'),document,()=>[$('reset-cancel'),$('reset-confirm')],()=>$('reset-cancel').onclick());
  $('discardBaby').onclick=()=>openBabyDialog();
  $('baby-close').onclick=closeBabyDialog;
  bindDialogKeyboard($('baby-dialog'),document,()=>[
    $('baby-close'),...$('baby-options').children,$('baby-feed'),$('baby-discard'),$('baby-crush')
  ].filter(b=>!b.hidden&&!b.disabled),closeBabyDialog);
  $('pluck').onclick=openPluckDialog;
  $('pluck-close').onclick=closePluckDialog;
  $('pluck-random').onclick=()=>choosePluckPart(0);
  const partButtons=pluckParts.map(([key,part])=>{
    const button=$('pluck-'+key);
    button.onclick=()=>choosePluckPart(part);
    return button;
  });
  bindDialogKeyboard($('pluck-dialog'),document,()=>[
    $('pluck-close'),...partButtons.filter(button=>!button.hidden&&!button.disabled),$('pluck-random')
  ],closePluckDialog);
  $('reset').onclick=resetCurrent;
  new ResizeObserver(resizeActivity).observe($('action'));
  new ResizeObserver(resize).observe(canvas);
  observeSpeechSize();
  $('window-zoom').onclick=()=>roomCamera.cycle(initialFocus);
  $('pause').onclick=()=>{
    if(vitals.dead)return;
    setPaused(!paused);
    savePlayback();
  };
  $('speed').onclick=()=>{
    if(vitals.dead)return;
    setSpeed(playbackSpeeds[(playbackSpeeds.indexOf(speed)+1)%playbackSpeeds.length]);
    savePlayback();
  };
  canvas.onclick=e=>{
    if(roomCamera.zoomed)return;
    const r=canvas.getBoundingClientRect(),
    view=sceneViewport(r.width,r.height),
    mx=(e.clientX-r.left-view.offsetX)/view.scale,
    my=(e.clientY-r.top-view.offsetY)/view.scale;
    const { width, height } = currentCharacterDimensions(currentPose(kind,states[current].key));
    const hitCharacter=Math.abs(mx-x)<width/2+8&&my>y-height-8&&my<y+12;
    const glass=outdoorWindow;
    if((outdoor.active||!hitCharacter)&&mx>=glass.x&&mx<=glass.x+glass.width&&my>=glass.y&&my<=glass.y+glass.height){
      roomCamera.zoomWindow();
      return;
    }
    if(commandsBlocked()||attention>0)return;
    if(hitCharacter){
      if(finishLossDance())return;
      stopLifeSign();
      removal=null;
      cancelCare();
      stopJikuMoment();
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
    savePlayback();
    requestGameFrame();
  });
  window.addEventListener('pagehide', savePlayback);
  if(!logs.length){
    logs=[{
      time:0,
      text:'路地裏で拾った白鼠種を、空き部屋に連れてきた。'
    }]
  }
  updateProfile();
  journalView.renderLog(logs);
  journalView.renderHighlights(highlights,pregnancy,clockOffset,selected);
  openTitle();
}
requireNoticeConsent(initialize);
