import { femaleMoments } from './item-attachment.js';
import { drawWaterDish, waterDish, drawPetSheet, drawToiletMark } from './room-painter.js';
import { bunaToiletPosition, loweredHeadPosition, drinkingPosition } from './character-painter.js';
import { ballFloorY } from './ball-play.js';

// Fixed reference scenes only: these snapshots never run simulation or unlock records.
const referenceMoments=femaleMoments({kind:'normal',missingLimbs:0,toyPresent:true,pochettePresent:true},true,false);
const referenceDish={x:144,y:193};
const scenes={
  'behavior.drinkWater':'water',
  'reaction.ballMemory':'ball','reaction.handMemory':'hand','reaction.clapAnticipation':'clap',
  'waste.sheet':'sheet','waste.miss':'miss','waste.protest':'protest',
  'waste.assisted':'assisted','waste.rough':'rough',
  'waste.hungerMeal':'meal','waste.despairMeal':'meal'
};
const heldItemScenes={'item.favoriteDebut':'cuddle','item.favoriteReunion':'cuddle','item.babyHeroPlay':'babyHeroFinish','item.heroPlay':'heroPlayFinish','item.sasumataPride':'sasumataPride','item.sasumataPlay':'sasumataPlay','item.cuddle':'cuddle','item.toyTalk':'toyTalk','item.toyPride':'toyPride','item.pochettePride':'pochettePride'};
export function createObservationScene(ctx,painter,entry){
  const type=scenes[entry.id],held=entry.femaleMoment||heldItemScenes[entry.id];
  if(!type&&!held)return null;
  const character=held?{afterglow:{step:{type:held},age:held==='sasumataPlay'?1.5:1.4}}:{x:130,y:200,spriteScale:.8};
  if(entry.femaleMoment){
    character.sex='female';
    const step=referenceMoments.find(step=>step.type===held);
    character.afterglow.step=step;
    character.pose=step.pose;
    character.face=step.face;
  }
  if(entry.id==='item.heroPlay')character.capePresent=true;
  let mark=null,sheet=null;
  if(['sheet','assisted','rough'].includes(type)){
    sheet={x:170,y:220,scale:.9};mark={x:245,y:205};
    if(type==='sheet')mark.x=225;
  }else if(type==='miss'||type==='protest'){
    character.x=100;sheet={x:245,y:220,scale:.6};mark={x:150,y:210};
  }else if(type==='meal'){
    mark={x:115,y:180};
    Object.assign(character,loweredHeadPosition(mark,false,entry.kind,.8),{eatingToiletMark:true});
  }
  if(type==='assisted'||type==='rough'){
    Object.assign(character,bunaToiletPosition(mark,false,.8));
    if(type==='rough')character.roughPress={depth:.85,flinch:0};
    else character.toiletPress=.125;
  }
  if(type==='water'){
    Object.assign(character,drinkingPosition(referenceDish,false,entry.kind,.8));
    character.afterglow={step:{type:'drinkWater'},age:.25};
  }
  if(type==='hand')character.reaction={action:'pet',phase:0,age:.4,memory:{key:'hand'}};
  if(type)character.target={x:character.x,y:character.y};
  function drawBehind(){
    if(!type)return;
    painter.line(18,224,302,224,'#c4c7b655',1);
    if(sheet){
      ctx.save();
      ctx.translate(sheet.x-774*sheet.scale,sheet.y-574*sheet.scale);
      ctx.scale(sheet.scale,sheet.scale);
      drawPetSheet(ctx,painter);
      ctx.restore();
    }
  }
  function drawFront(){
    if(mark&&type!=='meal')drawToiletMark(ctx,painter,mark,.55);
    if(type==='water'){
      ctx.save();
      ctx.translate(referenceDish.x-waterDish.x,referenceDish.y-waterDish.y);
      drawWaterDish(ctx,painter,false,character.afterglow.age);
      ctx.restore();
    }
    if(type==='ball'){
      // drawBall uses the room's floor for its shadow; map both ball and shadow together.
      ctx.save();ctx.translate(258,214-ballFloorY*.55);ctx.scale(.55,.55);
      painter.drawBall(0,ballFloorY);ctx.restore();
    }
    if(type==='clap'){
      ctx.save();ctx.translate(260,96);ctx.scale(.65,.65);
      painter.drawClap(0,0,.14);ctx.restore();
    }
  }
  return {character,drawBehind,drawFront};
}
