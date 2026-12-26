/* Due-date rules for the home upkeep planner.
   There is no page code in here, so the rules can be tested on their own:  node tests/plan.test.js
   Dates are 'YYYY-MM-DD' strings in the reader's own time zone, never UTC.

   Three kinds of job:
     every   comes round a set time after it was last done (every 3 months, every 10 years)
     season  belongs to certain months each year (October; May and November). Each listed month is one "turn".
     once    a one-off job somebody added; finished the first time it is done

   What a home saves for a job (the "state"): last, skip, turn, snooze, n, unit, off, notes.
     last    the latest day it was done
     skip    (every) the day someone chose "Skip this time": counts like doing it, but is not a record of work
     turn    (season) the last day of the latest turn that was done or skipped
     snooze  hidden from the to-do lists until this day
     n, unit this home's own interval, when it differs from the list's
     off     this home does not want the job */
(function (root) {
  'use strict';

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const UNITS = ['week', 'month', 'year'];
  const LEAD = 45;       // a seasonal job done up to this many days before its month still counts for that month
  const PER_WEEK = 4;    // how many never-done jobs a new plan asks for each week
  const CATCH_UP = 92;   // a new plan asks about safety jobs whose month ended up to this many days ago

  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  function at(s, n) { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2] + (n || 0)); }
  const valid = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && iso(at(s)) === s;
  const add = (s, n) => iso(at(s, n));
  const diff = (a, b) => Math.round((at(b) - at(a)) / 864e5);            // whole days from a to b (rounding absorbs clock changes)
  function addMonths(s, n) {                                              // Jan 31 plus a month is the last day of February
    const p = s.split('-').map(Number), first = new Date(p[0], p[1] - 1 + n, 1);
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return iso(new Date(first.getFullYear(), first.getMonth(), Math.min(p[2], last)));
  }
  const later = (a, b) => (a || '') > (b || '') ? (a || '') : (b || '');

  /* ---------- how often ---------- */
  function interval(job, st) {
    const n = Math.round(+(st && st.n) || 0), unit = st && st.unit;
    if (n > 0 && UNITS.includes(unit)) return { n, unit };
    return { n: Math.max(1, Math.round(+job.n || 1)), unit: UNITS.includes(job.unit) ? job.unit : 'year' };
  }
  const plus = (s, iv) => iv.unit === 'week' ? add(s, 7 * iv.n) : addMonths(s, iv.unit === 'year' ? 12 * iv.n : iv.n);

  /* ---------- seasonal turns ---------- */
  const months = job => [...new Set((job.months || []).map(Number).filter(m => Number.isInteger(m) && m >= 1 && m <= 12))].sort((a, b) => a - b);
  const seasonal = job => job.kind === 'season' && months(job).length > 0;
  // Turns are numbered: number i is year floor(i / L), and the month at place i mod L in the job's sorted month list.
  function turn(M, i) {
    const y = Math.floor(i / M.length), m = M[i - y * M.length];
    return { i, month: m, from: y + '-' + pad(m) + '-01', due: iso(new Date(y, m, 0)) };
  }
  // The turn that is waiting to be done: the one after the last settled turn, or for a job never done the first one that had not ended by the start day.
  function pending(job, st, start) {
    const M = months(job);
    let i = (at(valid(st.turn) ? st.turn : start).getFullYear() - 1) * M.length;
    if (valid(st.turn)) while (turn(M, i).due <= st.turn) i++;
    else while (turn(M, i).due < start) i++;
    return turn(M, i);
  }

  /* ---------- when is it next due? ----------
     job    an entry of the job list
     st     what this home has saved for the job, or nothing
     today  'YYYY-MM-DD'
     first  for a job never done: the day the plan first asks for it (from the starter plan). Today if not given. */
  function next(job, st, today, first) {
    st = st || {};
    const last = valid(st.last) ? st.last : '';
    const start = valid(first) ? first : today;
    let from, due, month = 0, i = 0, done = false;
    if (seasonal(job)) {
      const t = pending(job, st, start); from = t.from; due = t.due; month = t.month; i = t.i;
    } else {
      const ref = later(last, valid(st.skip) ? st.skip : '');
      if (job.kind === 'once') { done = !!ref; due = ref || start; }
      else due = ref ? plus(ref, interval(job, st)) : start;
      from = due;
    }
    const days = diff(today, due);
    const snoozed = valid(st.snooze) && st.snooze > today && st.snooze > due ? st.snooze : '';
    let group;
    if (st.off) group = 'off';
    else if (done) group = 'done';
    else if (snoozed) group = 'snoozed';
    else if (days < 0) group = 'overdue';
    else if (days <= 6) group = 'week';
    else if (from <= today || days <= 30) group = 'month';     // a seasonal job whose month has begun, or anything due within 30 days
    else if (days <= 92) group = 'soon';
    else group = 'later';
    return { due, from, month, i, days, group, snoozed, last, never: !last, seasonal: month > 0 };
  }

  /* ---------- marking a job done or skipped ----------
     Returns the state fields to save. It does not change st. */
  function settle(job, st, day, first, today) {
    st = st || {};
    const out = { last: later(valid(st.last) ? st.last : '', day), snooze: '' };
    if (seasonal(job)) {
      const M = months(job), p = pending(job, st, valid(first) ? first : (today || day));
      // The work counts for the latest turn whose month had begun by that day. If none had, it counts for the waiting turn when done no more than LEAD days early.
      let i = p.i, hit = -1;
      while (turn(M, i).from <= day) { hit = i; i++; }
      if (hit < 0 && day >= add(p.from, -LEAD) && !M.includes(+day.slice(5, 7)) && turn(M, p.i - 1).from <= day) hit = p.i;
      if (hit >= 0) out.turn = turn(M, hit).due;
    }
    return out;
  }
  function skip(job, st, today, first) {
    st = st || {};
    if (!seasonal(job)) return { skip: later(today, next(job, st, today, first).due), snooze: '' };
    const M = months(job);
    let i = pending(job, st, valid(first) ? first : today).i;
    while (turn(M, i + 1).due < today) i++;                                 // every month that is already over, never the one that has just begun
    return { turn: turn(M, i).due, snooze: '' };
  }

  /* ---------- a new plan ----------
     Which day each job is first asked for, so a new plan is not a wall of chores.
     Safety jobs come first, then the rest, a few a week. Seasonal jobs wait for their month, except that safety jobs
     whose month ended in the last three months are asked about straight away ("Was due in October").
     Jobs repeated month after month in a season, such as emptying the wading pool, are not: that season is simply over.
     taken: jobs that already have a first day; they are left alone. */
  // depth: how much the family wants on its list. 1 = safety and costly damage only, 2 = also what is worth doing, 3 = everything.
  const applies = (job, has, depth) => {
    if ((job.level || 1) > (depth || 3)) return false;
    const need = job.needs;
    if (!need || need === 'any') return true;
    return [].concat(need).some(k => !!(has && has[k]));
  };
  function starter(jobs, has, today, taken, depth) {
    taken = taken || {};
    const out = {}, fresh = jobs.filter(j => applies(j, has, depth) && !taken[j.id]);
    fresh.filter(j => !seasonal(j)).sort((a, b) => (a.level || 2) - (b.level || 2))        // the sort keeps list order inside a level
      .forEach((j, i) => { out[j.id] = add(today, 7 * Math.floor(i / PER_WEEK)); });
    fresh.filter(seasonal).forEach(j => { out[j.id] = j.level === 1 && months(j).length < 3 ? add(today, -CATCH_UP) : today; });
    return out;
  }

  // Minutes a week the chosen jobs add up to, averaged over a year.
  function weekly(jobs, has, depth) {
    const times = { week: 52, month: 12, year: 1 };
    return jobs.filter(j => applies(j, has, depth)).reduce((t, j) =>
      t + (j.mins || 0) * (seasonal(j) ? months(j).length : j.kind === 'once' ? 0 : times[interval(j).unit] / interval(j).n), 0) / 52;
  }

  /* ---------- the year ahead ----------
     The days a job falls due in the coming months if each one is done on its day.
     Jobs that come round more often than every two months are not listed day by day: often is true instead. */
  function ahead(job, st, today, first, howMany) {
    const n0 = next(job, st, today, first), end = addMonths(today, howMany || 12), dates = [];
    if (n0.group === 'off' || n0.group === 'done') return { often: false, dates };
    if (n0.seasonal) {
      const M = months(job);
      for (let i = n0.i, t = turn(M, i); t.from <= end; t = turn(M, ++i)) dates.push({ due: t.due, from: t.from, month: t.month });
      return { often: false, dates };
    }
    if (job.kind === 'once') { if (n0.due <= end) dates.push({ due: n0.due < today ? today : n0.due }); return { often: false, dates }; }
    const iv = interval(job, st);
    if (iv.unit === 'week' || (iv.unit === 'month' && iv.n < 2)) return { often: true, dates };
    for (let d = n0.due < today ? today : n0.due; d <= end; d = plus(d, iv)) dates.push({ due: d });
    return { often: false, dates };
  }

  /* ---------- words ---------- */
  const short = (s, today) => {
    const d = at(s), t = MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate();
    return today && s.slice(0, 4) !== today.slice(0, 4) ? t + ', ' + d.getFullYear() : t;
  };
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  function every(job, st) {
    if (job.kind === 'once') return 'Just once';
    if (seasonal(job)) { const M = months(job); return M.length === 12 ? 'Every month' : 'Every ' + list(M.map(m => MONTHS[m - 1])); }
    const iv = interval(job, st);
    if (iv.n === 1) return iv.unit === 'year' ? 'Once a year' : 'Every ' + iv.unit;
    return 'Every ' + iv.n + ' ' + iv.unit + 's';
  }
  function when(nx, today) {
    if (nx.group === 'done') return 'Done ' + short(nx.last, today);
    if (nx.group === 'off') return 'Turned off';
    if (nx.snoozed) return 'Put off until ' + short(nx.snoozed, today);
    if (nx.seasonal) {
      const name = MONTHS[nx.month - 1], year = nx.due.slice(0, 4) !== today.slice(0, 4) ? ' ' + nx.due.slice(0, 4) : '';
      if (nx.days < 0) return 'Was due in ' + name + year;
      if (nx.from <= today) return nx.days === 0 ? 'Due today, the last day of ' + name : 'Any time this month';
      return 'In ' + name + year;
    }
    const d = nx.days;
    if (d < -60) return Math.floor(-d / 30) + ' months late';
    if (d < -13) return Math.floor(-d / 7) + ' weeks late';
    if (d < -1) return -d + ' days late';
    if (d === -1) return 'Due yesterday';
    if (d === 0) return 'Due today';
    if (d === 1) return 'Due tomorrow';
    if (d <= 6) return 'Due ' + DAYS[at(nx.due).getDay()];
    return 'Due ' + short(nx.due, today);
  }

  const Plan = { MONTHS, DAYS, UNITS, LEAD, PER_WEEK, CATCH_UP, iso, at, add, addMonths, diff, valid, interval, months, seasonal, next, settle, skip, applies, starter, weekly, ahead, short, every, when };
  if (typeof module !== 'undefined' && module.exports) module.exports = Plan; else root.Plan = Plan;
})(typeof window !== 'undefined' ? window : globalThis);
