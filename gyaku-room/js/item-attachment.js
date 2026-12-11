import { traitFactor } from './individuality.js';
export function pochetteIsWorn(kind,baby){return !baby&&kind!=='buna';}
export function readAttachment(saved) {
  return Object.fromEntries(['kumacha','pochette','sasumata','cape'].map(key=>[key,Number.isFinite(saved?.[key])?Math.min(86400,Math.max(0,saved[key])):0]));
}
export function lossAttachmentScale(action, attachment, toyPresent, pochettePresent, individual=null,sasumataPresent=false,capePresent=false) {
  const seconds=action==='takeCape'&&capePresent?attachment.cape:action==='takeSasumata'&&sasumataPresent?attachment.sasumata:action==='toy'&&toyPresent?attachment.kumacha:action==='takePochette'&&pochettePresent?attachment.pochette:0;
  return 1+Math.min(.8,seconds/600*traitFactor(individual,'attachment',1.2));
}
export function itemMomentSteps(baby, hasToy, hasPochette, kind=null,hasSasumata=false) {
  const result=[];
  if(hasToy)result.push({type:'toySleep',duration:20,pose:'prone',face:'sleep',text:'クマのぬいぐるみをそばに引き寄せ、一緒に眠っている。',lines:['クマチャ……ネンネ……','……スゥ……']});
  if(hasPochette)result.push({type:'pochettePride',duration:7,pose:baby?'sit':'fists',face:'smug',text:baby?'おもちゃのポシェットを両手で押さえ、得意そうに見せている。':'身につけたポシェットを手で押さえ、得意そうに自慢している。',lines:['ポシェ！ チャルノ！','ポシェ、カワイイ！ ミテ！',...(kind==='buna'?[]:["ポシェ！ チャル、ニアウ？"])]});
  if(hasToy)result.push({type:'toyPride',duration:7,pose:baby?'sit':'fists',face:'smug',text:'クマのぬいぐるみを、得意そうにこちらに見せている。',lines:['クマチャ！ チャルノ！','クマチャ、カワイイ！ ミテ！',...(kind==='buna'?[]:["チャルノ、クマチャ！ ミテ、ミテ！"])]});
  if(hasSasumata&&!baby&&['evil','normal'].includes(kind))result.push({type:'sasumataPride',duration:7,pose:'stand',face:'smug',text:'さすまたを少し持ち上げ、得意そうにこちらへ見せている。',lines:['サス！ チャルノ！ ミテ！','フッ！ チャル、サス、ニアウ！','チャルノ、サス！ カッコイイ！']});
  return result;
}
