// Works out the next monthly gathering in Gent time. Used by the page and by the tests.
const DAY = 86400000;

// Today's date in Gent, as midnight UTC.
export function gentToday(now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(now).map((x) => [x.type, Number(x.value)]),
  );
  return new Date(Date.UTC(p.year, p.month - 1, p.day));
}

function lastWeekday(year, month, day) {
  const last = new Date(Date.UTC(year, month + 1, 0));
  return new Date(last.getTime() - ((last.getUTCDay() - day + 7) % 7) * DAY);
}

function nextLastWeekday(day, today) {
  const d = lastWeekday(today.getUTCFullYear(), today.getUTCMonth(), day);
  return d < today ? lastWeekday(today.getUTCFullYear(), today.getUTCMonth() + 1, day) : d;
}

// The last such weekday of the month whose night is still to come or under way.
// It stays "next" through the following day, because the gathering runs into it.
export function nextNight(day, today) {
  const from = nextLastWeekday(day, new Date(today.getTime() - DAY));
  return { from, to: new Date(from.getTime() + DAY) };
}

// "night of 29 to 30 January", or "night of 30 April to 1 May" across two months.
export function formatNight({ from, to }, locale, template) {
  const text = (d, options) => new Intl.DateTimeFormat(locale, { day: 'numeric', timeZone: 'UTC', ...options })
    .format(d).replace(/^1(?= )/, locale.startsWith('fr') ? '1er' : '1');
  const month = from.getUTCMonth() === to.getUTCMonth() ? {} : { month: 'long' };
  return template.replace('{from}', text(from, month)).replace('{to}', text(to, { month: 'long' }));
}
