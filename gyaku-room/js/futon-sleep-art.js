import { drawSprite, outfitViewport } from './character-sprites.js';
import { vitalLimits } from './vital-state.js';
import { bunaSupineLayout } from './buna-appearance.js';
import { characterOutlineWidth, silhouetteColor } from './silhouette-art.js';
import { hasUsableArm, limbs } from './limb-loss.js';

export const futonCenter={x:485,y:535};
const futonArtOrigin={x:250,y:304.5};

export function createFutonSleepPainter(ctx){
  const pillow=new Path2D('M60 282 C43 263 50 231 70 219 C66 195 87 170 115 168 C122 146 149 138 172 147 C193 131 221 132 245 142 C269 126 296 130 316 144 C341 130 369 146 377 163 C408 159 433 181 433 203 C452 215 462 247 443 265 C438 291 402 309 378 300 C343 313 306 310 280 301 C244 314 216 311 194 304 C162 314 139 306 120 299 C92 306 69 299 60 282Z');
  const pillowFolds=new Path2D('M83 219 Q105 212 115 221 M144 174 Q161 170 172 179 M350 173 Q370 177 381 193 M399 228 Q421 226 431 239');
  const quilt=new Path2D('M52 284 C49 269 69 256 87 261 C98 243 117 238 133 245 C148 229 168 225 188 233 C206 218 226 220 243 228 C261 220 281 223 297 234 C314 227 335 230 350 243 C370 235 391 244 404 257 C425 253 446 266 450 286 C469 299 465 326 449 337 C439 354 416 358 396 355 C376 369 349 369 325 362 C301 375 277 375 253 369 C229 375 198 371 177 365 C154 369 125 369 106 358 C85 361 65 350 59 336 C43 325 42 299 52 284Z');
  const bunaQuilt=new Path2D('M48 301 C51 286 66 274 84 280 C96 265 116 263 134 269 C149 258 171 260 184 266 C204 257 223 255 242 259 C258 249 272 230 292 225 C309 207 328 201 348 207 C364 199 386 204 399 216 C419 217 442 234 445 254 C459 264 466 283 451 304 C470 320 451 346 433 350 C416 364 388 363 372 359 C347 372 324 373 302 366 C276 376 248 374 229 370 C209 375 184 371 165 366 C141 371 118 365 103 358 C83 360 62 350 56 333 C43 323 41 305 48 301Z');
  const quiltSeam=new Path2D('M57 320 C74 345 106 343 120 350 C143 358 161 356 176 356 C200 368 226 357 247 362 C275 365 291 365 316 354 C340 361 373 349 382 346 C414 351 436 335 450 325');
  const quiltFolds=new Path2D('M102 300 Q116 289 131 295 M154 277 Q169 267 184 270 M196 324 Q216 312 237 320 M261 278 Q278 269 292 277 M318 308 Q337 296 356 300 M380 269 Q393 259 407 265');
  const adultHands=[
    new Path2D('M180 235 C172 239 168 249 173 254 C178 260 190 258 195 252 C198 248 195 244 192 242'),
    new Path2D('M311 237 C306 240 301 246 304 252 C308 259 321 261 327 254 C331 250 329 245 325 242')
  ];
  const babyHands=[
    new Path2D('M212 225 C204 230 201 238 207 241 C212 245 222 241 224 237 Q226 233 221 230'),
    new Path2D('M286 226 C280 229 278 235 281 239 C285 244 294 243 298 238 Q301 233 296 230')
  ];

  const suckingHand=new Path2D('M-10 2 C-13 -9 -7 -21 3 -26 C9 -30 18 -27 18 -20 C19 -14 13 -10 7 -9 L7 2 Q0 9 -10 2Z');
  function drawSuckingHand(fur,weight,right,motion){
    ctx.save();
    ctx.translate(252,232);
    if(right)ctx.scale(-1,1);
    ctx.translate(-38+23*motion.suckle,4-3*motion.suckle+1.6*Math.sin(motion.age*14));
    ctx.scale(1,.45+.55*motion.suckle);
    fillFutonPath(suckingHand,fur,'#ffffff',weight);
    ctx.restore();
  }

  const wakingHands={
    adult:{x:178,y:253,path:new Path2D('M173 253 C169 245 175 227 185 217 C191 210 203 205 209 210 C216 216 208 225 201 226 C195 230 194 243 192 251')},
    baby:{x:209,y:240,path:new Path2D('M204 240 C201 235 206 224 212 217 C217 211 226 209 230 213 C234 218 229 223 223 224 Q218 229 218 239')}
  };

  function strokeFutonPath(path,color,width){
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.stroke(path);
  }
  function fillFutonPath(path,color,outline,width){
    ctx.fillStyle=color;
    ctx.fill(path);
    strokeFutonPath(path,outline,width);
  }

  return function drawFutonSleeper(image,{outfit,dead,siblings,bedX,kind,baby,spriteScale,width,height,missingLimbs,wakeAge=null,sleepMotion=null}){
    const buna=kind==='buna';
    const scale=.68*(buna?Math.max(1,spriteScale):1);
    const headX=buna?194:252;
    const mouthY=buna?232:baby?216:212;
    const head=buna?bunaSupineLayout.head:{x:104,y:0};
    const faceX=buna?head.x*bunaSupineLayout.scale:head.x;
    const faceY=buna?head.y*bunaSupineLayout.scale+bunaSupineLayout.offsetY:head.y;
    const mouth=buna?86*bunaSupineLayout.scale+bunaSupineLayout.offsetY:kind==='white'?129:119;
    const left=headX-(faceX+8)*width/(224*scale);
    const top=mouthY-(mouth+8)*height/(240*scale);

    ctx.save();
    ctx.translate(bedX,futonCenter.y);
    ctx.scale(scale,scale);
    ctx.translate(-futonArtOrigin.x,-futonArtOrigin.y);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    // Widen only the bedding. The sleepers keep their own proportions.
    const widen=()=>{
      if(!siblings)return;
      ctx.translate(futonArtOrigin.x,0);
      ctx.scale(.84/scale,1);
      ctx.translate(-futonArtOrigin.x,0);
    };
    ctx.save();
    widen();
    fillFutonPath(pillow,'#edece3','#a6a493',2.4);
    strokeFutonPath(pillowFolds,'#c9c7b8',2.4);
    ctx.restore();
    if(image){
      ctx.save();
      ctx.beginPath();
      ctx.rect(0,-180,502,540);
      ctx.clip();
      if(sleepMotion){
        const {turn,twitch,nod}=sleepMotion;
        ctx.translate(headX+18*turn+4*twitch,mouthY-3*Math.abs(turn)+2*nod-3*(sleepMotion.breath||0));
        ctx.rotate(.32*turn+.04*twitch+.03*nod);
        ctx.scale(1-.12*Math.abs(turn),1+.04*Math.abs(turn));
        ctx.translate(-headX,-mouthY);
      }
      if(!buna){
        ctx.translate(headX,mouthY);
        ctx.rotate(baby?.09:.12);
        ctx.translate(-headX,-mouthY);
      }
      drawSprite(ctx,image,left,top,width/scale,height/scale,outfit?outfitViewport():null);
      ctx.restore();
    }
    if(siblings){
      ctx.save();
      ctx.translate(futonArtOrigin.x,futonArtOrigin.y);
      ctx.scale(1/scale,1/scale);
      ctx.translate(-bedX,-futonCenter.y);
      siblings();
      ctx.restore();
    }
    if(sleepMotion){
      ctx.translate(5*sleepMotion.turn,-5*Math.abs(sleepMotion.turn)+2*sleepMotion.twitch-4*(sleepMotion.breath||0));
    }
    ctx.save();
    widen();
    fillFutonPath(buna?bunaQuilt:quilt,'#fcfaf2','#928b7e',2.6);
    strokeFutonPath(quiltSeam,'#dfd9cd',4);
    ctx.restore();
    strokeFutonPath(quiltFolds,'#c5bfb2',2.4);
    if(image&&!buna){
      const hands=baby?babyHands:adultHands;
      const fur=dead?vitalLimits.deathColor:silhouetteColor;
      const sucking=sleepMotion?.suckle>0&&kind==='red'&&hasUsableArm(kind,missingLimbs);
      const usesRight=Boolean(missingLimbs&limbs.leftArm);
      if(sucking)drawSuckingHand(fur,characterOutlineWidth*width/(224*scale),usesRight,sleepMotion);
      if(!usesRight&&!sucking){
        const weight=characterOutlineWidth*width/(224*scale);
        if(wakeAge===null)fillFutonPath(hands[0],fur,silhouetteColor,weight);
        else{
          const {x,y,path}=baby?wakingHands.baby:wakingHands.adult;
          const lift=Math.min(wakeAge/.3,1);
          ctx.save();
          ctx.translate(x,y);
          ctx.rotate(.65*(1-lift)+.075*Math.sin(wakeAge*16)*lift);
          ctx.translate(-x,-y);
          fillFutonPath(path,fur,silhouetteColor,weight);
          ctx.restore();
        }
      }
      if(!(missingLimbs&limbs.rightArm)&&!(sucking&&usesRight))fillFutonPath(hands[1],fur,silhouetteColor,characterOutlineWidth*width/(224*scale));
    }
    ctx.restore();
    return {x:bedX+(headX-futonArtOrigin.x)*scale,y:futonCenter.y+(top-futonArtOrigin.y)*scale+(faceY+8)*height/240-12};
  };
}
