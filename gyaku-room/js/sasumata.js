import { limbs } from './limb-loss.js';

export const sasumataThreatLines=['キッ！ チャル、トーバツ！','トーバツ、エイオー！','チャル、エリートヒーロー！ オマ、トーバツ！'];
export function sasumataHand(missingLimbs=0){
  // Saved leftArm is screen-left: the creature's own right arm.
  return !(missingLimbs&limbs.leftArm)?'right':!(missingLimbs&limbs.rightArm)?'left':null;
}
export function sasumataReply(action,missingLimbs,modest){
  if(action==='takeSasumata')return modest?['アッ……サス……！','サス、カエシテ……オネシマ……']:['サス！ チャルノ！','カエセ！ チャルノ、サス！','クソニンゲン！ サス、トンナ！'];
  if(!sasumataHand(missingLimbs))return ['サス……モテナ……','オテテ、ナイナッタ……サス、イミナ……','サス……モチタカッタ……'];
  return modest?['わァ！ サス……！','サス、アリガト……！','チャル、サス、モッテル……！']:['サス！ チャルノ！','フッ！ チャル、トーバツ！','サス！ チャル、エリート！'];
}
export function sasumataActionText(action,missingLimbs){
  if(action==='takeSasumata')return 'さすまたを取り上げられ、声を上げている。';
  const hand=sasumataHand(missingLimbs);
  return hand?`さすまたを受け取り、${hand==='right'?'右':'左'}手で握っている。`:'さすまたを床に置かれたが、両手がなく持てず、残念そうに声を漏らした。';
}

// Canvas and the equipped SVG pose share the same prop geometry and colours.
const sasumataPaths=[
  {d:'M0 0 L0 -72',color:'#62483f',width:9},
  {d:'M0 0 L0 -72',color:'#e5a2bd',width:6},
  {d:'M0 -2 L0 -24',color:'#fff9f2',width:6}
];
for(const side of [-1,1])for(const [yy,root] of [[-86,23],[-98,25],[-110,26]])for(const edge of [-1,1]){
  const base=side*root,tip=base+side*edge*12;
  sasumataPaths.push({d:`M${base} ${yy-4.5} Q${base+side*edge*6} ${yy-3.5} ${tip} ${yy-1} Q${tip+side*edge*1.5} ${yy} ${tip} ${yy+1} Q${base+side*edge*6} ${yy+3.5} ${base} ${yy+4.5} Z`,fill:'#fff9f6',color:'#62483f',width:1.2});
}
const sasumataFork='M-23 -120 C-29 -113 -24 -97 -23 -88 C-20 -65 20 -65 23 -88 C24 -97 29 -113 23 -120';
sasumataPaths.push({d:sasumataFork,color:'#62483f',width:9},{d:sasumataFork,color:'#e5a2bd',width:6});
const sasumataMarkup=sasumataPaths.map(path=>`<path d="${path.d}" fill="${path.fill||'none'}" stroke="${path.color}" stroke-width="${path.width}"/>`).join('');

// Geometry is immutable; compile once and reuse across all canvas contexts.
const sasumataCanvasPaths=sasumataPaths.map(path=>({...path,outline:new Path2D(path.d)}));

export function sasumataDrawScale(height){return height/125*.8;}
export function drawSasumata(ctx,x,y,size,{floor=false}={}){
  ctx.save();ctx.translate(x,y);ctx.scale(size,size);
  if(floor)ctx.rotate(Math.PI/2);
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const path of sasumataCanvasPaths){
    const {outline}=path;
    if(path.fill){ctx.fillStyle=path.fill;ctx.fill(outline);}
    ctx.strokeStyle=path.color;ctx.lineWidth=path.width;ctx.stroke(outline);
  }
  ctx.restore();
}

export const sasumataThreatViewport={viewBox:'-48 -8 304 240',padding:40,width:304};

// A connected arm pose, not an extra palm drawn over an unrelated pose.
// The prop and both arms use one animation transform, mirrored for a left-only grip.
export function sasumataThreatArmsSVG(fill,frame,missing,interiorColor=null){
  const hand=sasumataHand(missing);
  if(!hand)return '';
  const both=!(missing&(limbs.leftArm|limbs.rightArm));
  const raised='M31 172 C28 162 30 151 39 145 C46 140 56 143 58 150 C61 157 55 163 49 164 L48 176 C42 180 36 179 31 175';
  const support='M96 157 C83 164 67 166 52 159 C44 154 37 161 41 170 C50 183 77 188 98 178';
  const shift=frame?'.9 -.7':'-.9 .7';
  const mirror=hand==='right'?'':'translate(208 0) scale(-1 1)';
  const armStroke=interiorColor?'#000000':'#49302b';
  const lines=interiorColor?`<path d="M31 172 C28 160 31 151 39 145 M49 164 L48 176" fill="none" stroke="${interiorColor}" stroke-width="2.4"/>`
    +(both?`<path d="M96 157 C83 164 67 166 52 159 M42 170 C53 184 78 188 98 178" fill="none" stroke="${interiorColor}" stroke-width="2.4"/>`:''):'';
  return `<g data-pose-detail="sasumata-threat" transform="translate(${shift})"><g transform="${mirror}">`
    +`<g data-prop="sasumata" transform="translate(48 157) rotate(-22) scale(1.536) translate(0 45)" stroke-linecap="round" stroke-linejoin="round">${sasumataMarkup}</g>`
    +`<path data-arm="grip-${hand}" d="${raised}" fill="${fill}" stroke="${armStroke}" stroke-width="4.5"/>`
    +(both?`<path data-arm="support-left" d="${support}" fill="${fill}" stroke="${armStroke}" stroke-width="4.5"/>`:'')
    +lines+`<path d="M22 145 Q18 152 21 158 M107 162 Q113 169 109 176" fill="none" stroke="${interiorColor||armStroke}" stroke-width="1.6" opacity=".6"/></g></g>`;
}


// Keep the roots on the body; only the grip and prop move. A left-only grip mirrors the whole pose.
const sasumataPlayMotion=[[0,0],[2,6],[4,14],[9,28],[12,35],[7,20],[2,6],[0,0]];
export const sasumataPlayViewport={viewBox:'-100 -8 408 240',padding:92,width:408};
export function sasumataPlayArmsSVG(fill,frame,missing,interiorColor=null){
  const hand=sasumataHand(missing);
  if(!hand)return '';
  const both=!(missing&(limbs.leftArm|limbs.rightArm));
  const [push,angle]=sasumataPlayMotion[frame%8];
  const gx=48-push,gy=157-push*.25;
  const tilt=(22+angle)*Math.PI/180;
  const sx=gx+Math.sin(tilt)*22,sy=gy+Math.cos(tilt)*22;
  const grip=`M84 145 C70 145 ${gx+11} ${gy-15} ${gx-5} ${gy-10} C${gx-18} ${gy-5} ${gx-14} ${gy+12} ${gx-2} ${gy+13} C${gx+14} ${gy+15} 70 168 87 166`;
  const support=`M108 163 C90 174 ${sx+20} ${sy+2} ${sx+5} ${sy-7} C${sx-4} ${sy-13} ${sx-10} ${sy-3} ${sx-2} ${sy+4} C${sx+18} ${sy+18} 86 190 111 181`;
  const mirror=hand==='right'?'':'translate(208 0) scale(-1 1)';
  const stroke=interiorColor?'#000000':'#49302b';
  const lines=interiorColor?`<path d="M84 145 C70 145 ${gx+11} ${gy-15} ${gx-5} ${gy-10} M${gx-2} ${gy+13} C${gx+14} ${gy+15} 70 168 87 166" fill="none" stroke="${interiorColor}" stroke-width="2.4"/>`
    +(both?`<path d="M108 163 C90 174 ${sx+20} ${sy+2} ${sx+5} ${sy-7} M${sx-2} ${sy+4} C${sx+18} ${sy+18} 86 190 111 181" fill="none" stroke="${interiorColor}" stroke-width="2.4"/>`:''):'';
  return `<g data-pose-detail="sasumata-play"><g transform="${mirror}">`
    +`<g data-prop="sasumata" transform="translate(${gx} ${gy}) rotate(${-22-angle}) scale(1.536) translate(0 45)" stroke-linecap="round" stroke-linejoin="round">${sasumataMarkup}</g>`
    +`<path data-arm="grip-${hand}" d="${grip}" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>`
    +(both?`<path data-arm="support-left" d="${support}" fill="${fill}" stroke="${stroke}" stroke-width="4.5"/>`:'')
    +lines+'</g></g>';
}

export function sasumataPlayPreparation(){
  return {type:'sasumataPlayPrepare',duration:2,pose:'stand',face:'smile',fixedFace:true,text:'さすまたを構え、楽しそうに遊ぶ準備をしている。',lines:[]};
}
export function sasumataPlaySteps(prepare=sasumataPlayPreparation()){
  return [
    prepare,
    {type:'sasumataPlay',duration:3,pose:'stand',face:'smile',fixedFace:true,literal:true,text:'「ヤーッ！」と声を上げ、さすまたを前へ突き出して遊んでいる。',lines:['ヤーッ！']},
    {type:'sasumataPlayFinish',duration:3,pose:'stand',face:'smug',fixedFace:true,text:'さすまたを引き戻し、得意げに胸を張っている。',lines:[]}
  ];
}
export function sasumataPlayFrame(afterglow){
  const age=Math.max(0,afterglow?.age??0);
  switch(afterglow?.step?.type){
    case 'heroPlayPrepare':return 0;
    case 'heroPatrol':return 1;
    case 'heroPlayFinish':return 2;
    case 'sasumataPlayPrepare':return Math.min(1,Math.floor(age));
    case 'sasumataPlay':return 2+Math.min(2,Math.floor(age));
    case 'sasumataPlayFinish':return 5+Math.min(2,Math.floor(age));
    default:return null;
  }
}
