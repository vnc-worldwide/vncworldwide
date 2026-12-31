import { formatNight, gentToday, nextNight } from './schedule.js';

const { locale } = document.documentElement.dataset;
for (const el of document.querySelectorAll('[data-last-weekday]')) {
  const night = nextNight(Number(el.dataset.lastWeekday), gentToday());
  el.querySelector('span').textContent = formatNight(night, locale, el.dataset.night);
  el.hidden = false;
}
