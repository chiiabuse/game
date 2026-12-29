import { mochiMeal, mochiRecord } from './mochi.js';
import { drawMochiObservation } from './mochi-art.js';
import { sheepGift, sheepRecord, trickBagRecord, drawBagObservation } from './sheep.js';
import { drawNewYear } from './room.js';
// Japan time. Include the whole of Jan 8. The title and fresh games use ordinary daylight.
const newYearStart=Date.parse('2027-01-01T06:00:00+09:00');
const newYearEnd=Date.parse('2027-01-09T00:00:00+09:00');
const newYearLastDay=new Date(newYearEnd-1+9*3600000);
const newYearUntil=(newYearLastDay.getUTCMonth()+1)+'/'+newYearLastDay.getUTCDate()+'まで';
export const newYearEvent=Object.freeze({
  id:'newYear',label:'お正月',enabled:true,season:'winter',
  meals:[mochiMeal],gift:sheepGift,observations:[mochiRecord,sheepRecord,trickBagRecord],
  drawObservation(ctx,entry,room,character){
    const draw=entry.id===mochiRecord.id?drawMochiObservation:drawBagObservation;
    draw(ctx,entry,room,character);
  },
  dateRange:'01/01 06:00 〜 01/08 23:59',
  startsAt:newYearStart,endsAt:newYearEnd,
  drawRoom:drawNewYear,replacesPlant:true,
  banner:'<svg viewBox="0 0 28 28" width="20" height="20" aria-hidden="true"><g fill="#bb4941"><circle cx="14" cy="7" r="6"/><circle cx="7" cy="12" r="6"/><circle cx="21" cy="12" r="6"/><circle cx="10" cy="20" r="6"/><circle cx="18" cy="20" r="6"/></g><circle cx="14" cy="14" r="4" fill="#ffdd83"/></svg>お正月イベント開催中<b>'+newYearUntil+'</b>'
});
