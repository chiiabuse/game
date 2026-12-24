import { christmasObservations, drawChristmasObservation } from './observations.js';
import { christmasActivity } from './activity.js';
import { christmasGift } from './gift.js';
import { christmasMeals } from './meals.js';
import { drawChristmasRoom } from './room.js';

// One campaign only. The end is exclusive, in Japan time.
const startsAt=Date.parse('2026-12-24T18:00:00+09:00');
const endsAt=Date.parse('2026-12-28T00:00:00+09:00');
const japanTime=ms=>new Date(ms+9*3600000).toISOString().slice(5,16).replace('-','/').replace('T',' ');
const lastMinute=japanTime(endsAt-1);
export const christmasEvent=Object.freeze({
  id:'christmas',observations:christmasObservations,drawObservation:drawChristmasObservation,
  activity:christmasActivity,
  drawRoom:drawChristmasRoom,
  meals:christmasMeals,
  gift:christmasGift,
  label:'クリスマス',
  enabled:true,
  season:'winter',
  initialNight:true,
  startsAt,endsAt,
  dateRange:japanTime(startsAt)+' 〜 '+lastMinute,
  banner:'<svg aria-hidden="true" width="18" height="21" viewBox="0 0 20 24"><path d="M9 18h2v5H9z" fill="#9b6a47"/><path fill="#477759" d="M10 3 4 11h3L2 16h4l-5 4h18l-5-4h4l-5-5h3Z"/><path fill="#ce9637" d="m10 0 1 2 2 .3-1.6 1.6.4 2.1L10 5 8.2 6l.4-2.1L7 2.3 9 2Z"/></svg>クリスマスイベント開催中<b>'+lastMinute.slice(0,5)+'まで</b>'
});
