import { stampCardFrame } from './stamp-motion.js';
import { injuryStage } from './injury-art.js';
import { vitalLimits } from './vital-state.js';
import { sasumataThreatViewport, sasumataPlayViewport } from './sasumata.js';

const maxOrdinarySpriteSets=12;
// Full pose sets vary with profile, injury, clothing and expression. Keep recent ones across resets.
const maxFixedSpriteSets=256;
export const spriteReady=image=>image.complete&&image.naturalWidth>0;

function spriteViewport(pose){
  if(pose==='sasumataPlay'||pose==='heroReady')return sasumataPlayViewport;
  if(pose==='sasumataThreat')return sasumataThreatViewport;
  return null;
}

// Leave room for clothing beyond the original sprite, preserving the anchor
// and body scale. Weapon poses already have a wider horizontal viewport.
function paddedViewport(viewport){
  const padding=Math.max(32,viewport?.padding??0);
  const top=96,width=224+2*padding;
  return Object.freeze({padding,top,width,viewBox:[-8-padding,-8-top,width,240+top].join(' ')});
}
// All poses use one of three fixed bounds, including the no-weapon case.
const outfitViewports=new Map([null,sasumataPlayViewport,sasumataThreatViewport].map(view=>[view,paddedViewport(view)]));
export function outfitViewport(pose){
  return outfitViewports.get(spriteViewport(pose));
}
export function fitOutfit(svg,pose){
  return svg.replace(/viewBox="[^"]+"/,'viewBox="'+outfitViewport(pose).viewBox+'"');
}
export function drawSprite(ctx,image,x,y,w,h,viewport){
  const dx=(viewport?.padding??0)*w/224,dy=(viewport?.top??0)*h/240;
  ctx.drawImage(image,x-dx,y-dy,w+2*dx,h+dy);
}

// Each painter owns its images and fallback. The edition supplies its renderer
// and the expression key it actually draws.
export function createCharacterSprites({render,expressionKey=face=>face,onSpriteLoad,staticFrame}){
  const fixed=new Map(),animated=new Map();
  let previousDead=false,lastReady=null,lastFixedKey;

  // Only retain recently requested frames for this command and appearance.
  let lastCommand=null,lastAppearance=null;
  const recentPaws=[];
  function resetFallback(){lastReady=null;lastCommand=null;recentPaws.length=0;}
  function beginFrame(dead,inFuton){
    if(previousDead!==dead||inFuton)resetFallback();
    previousDead=dead;
  }

  function loadSet({kind,originalKind,sex,dead,damage,missing,gear,outfit},expression,{pose,frame,frames,armFrame}){
    // Observation cards only request their representative frame.
    const images=staticFrame?[]:Array.from({length:frames},()=>new Image());
    if(staticFrame)images[frame]=new Image();
    images.forEach((image,index)=>{
      if(onSpriteLoad)image.onload=onSpriteLoad;
      const drawing=staticFrame&&pose==='stomp'?stampCardFrame:(armFrame??index);
      const svg=render(kind,pose,expression,drawing,dead?vitalLimits.deathColor:null,
        damage,missing,originalKind,sex,gear,index,outfit);
      image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(outfit?fitOutfit(svg,pose):svg);
    });
    return images;
  }

  function get(subject,sequence,preload=false){
    const {kind,sex,originalKind,dead,damage,missing,face,gear,inFuton}=subject;
    const {pose,frame,bounded}=sequence;
    const expression=expressionKey(face);
    const identity=kind+':'+sex+':'+originalKind+':'+dead+':'+injuryStage(damage)+':'+missing;
    // Keep the previous decoded body visible for the frame a costume is loading.
    const appearance=identity+':'+pose+':'+expression+':'+gear+(subject.outfit?':'+subject.outfit.id:'');
    const cache=bounded?animated:fixed;
    const limit=bounded?maxOrdinarySpriteSets:maxFixedSpriteSets;
    function request(clip){
      const key=appearance+(clip.armFrame!=null?':'+(clip.geometryKey??clip.armFrame):'');
      let images=cache.get(key);
      if(!images){
        if(cache.size>=limit)cache.delete(cache.keys().next().value);
        images=loadSet(subject,expression,clip);
        cache.set(key,images);
      }else if(clip.geometryKey||(!bounded&&key!==lastFixedKey)){
        // Refresh recency once per pose change, not on every frame of a fixed pose.
        cache.delete(key);
        cache.set(key,images);
      }
      if(!bounded)lastFixedKey=key;
      return images;
    }
    const images=request(sequence);
    let image=images[frame];
    // The futon painter manages its own wake-up transition.
    if(preload||staticFrame||inFuton)return image;
    if(sequence.command!==lastCommand||appearance!==lastAppearance){
      recentPaws.length=0;
      lastCommand=sequence.command;
      lastAppearance=appearance;
    }
    if(sequence.upcoming){
      for(const next of sequence.upcoming)request(next);
      if(recentPaws[0]!==image){
        recentPaws.unshift(image);
        if(recentPaws.length>5)recentPaws.pop();
      }
      // A previous request can finish decoding after its own frame passed.
      // Prefer it over a stale displayed pose. Never show a future contact.
      image=recentPaws.find(spriteReady)??image;
    }
    if(!spriteReady(image)){
      image=images.find(candidate=>candidate&&spriteReady(candidate));
      if(!image)return lastReady?.identity===identity?lastReady.image:images[frame];
    }
    // Fallbacks must keep the viewport of the decoded image, including weapons.
    lastReady={identity,image,viewport:subject.outfit?outfitViewport(pose):spriteViewport(pose)};
    return image;
  }
  return {get,beginFrame,resetFallback,get viewport(){return lastReady?.viewport;}};
}
