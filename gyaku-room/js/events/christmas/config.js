import { christmasObservations, drawChristmasObservation } from './observations.js';
import { christmasActivity } from './activity.js';
import { christmasGift } from './gift.js';
import { christmasMeals } from './meals.js';
import { drawChristmasRoom } from './room.js';

// One campaign only. The end is exclusive, in Japan time.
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
  startsAt:Date.parse('2026-12-24T18:00:00+09:00'),
  endsAt:Date.parse('2026-12-28T00:00:00+09:00')
});
