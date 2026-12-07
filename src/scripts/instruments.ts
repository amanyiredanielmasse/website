// Budgetor (50/30/20) and FIRE calculator. Everything runs in the browser.
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const ugx = (n: number) => 'UGX ' + Math.round(n).toLocaleString('en-US');
const pct = (n: number) => (n * 100).toFixed(0) + '%';
const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/* ---------- tabs ---------- */
document.querySelectorAll<HTMLButtonElement>('.tool-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tool-tab').forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.tool-content').forEach((c) => c.classList.remove('active'));
    tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
    $('tool-' + tab.dataset.tool).classList.add('active');
  });
});

/* ---------- money inputs: always "1,234,567", whatever the phone's language ---------- */
const digits = (s: string) => s.replace(/\D/g, '').slice(0, 15);
const money = (id: string) => Number(digits($<HTMLInputElement>(id).value)) || 0;
document.querySelectorAll<HTMLInputElement>('input.money').forEach((el) => {
  el.addEventListener('input', () => {
    const caret = el.selectionStart ?? el.value.length;
    const before = el.value.slice(0, caret).replace(/\D/g, '').length;
    const d = digits(el.value);
    el.value = d ? Number(d).toLocaleString('en-US') : '';
    let seen = 0, i = 0;
    for (; i < el.value.length && seen < before; i++) if (/\d/.test(el.value[i])) seen++;
    try { el.setSelectionRange(i, i); } catch { /* ignore */ }
  });
});
const num = (id: string, fallback = 0) => { const v = parseFloat($<HTMLInputElement>(id).value.replace(',', '.')); return Number.isFinite(v) ? v : fallback; };

/* ---------- Budgetor ---------- */
const NEEDS = ['rent', 'food', 'transport', 'data', 'school', 'childcare', 'medical', 'debt'];
const WANTS = ['social', 'giving', 'other'];
const sum = (ids: string[]) => ids.reduce((t, k) => t + money('b-' + k), 0);

function bar(label: string, share: number, target: number, goodWhenLow: boolean) {
  const ok = goodWhenLow ? share <= target + 0.0001 : share >= target - 0.0001;
  const w = clamp(share, 0, 1) * 100, t = target * 100;
  return `<div class="bar-row"><div class="bar-head"><span>${label}</span><span class="${ok ? 'ok' : 'off'}">${pct(share)} <i>of ${pct(target)} target</i></span></div>
    <div class="bar-track"><div class="bar-fill ${ok ? 'ok' : 'off'}" style="width:${w}%"></div><div class="bar-target" style="left:${t}%"></div></div></div>`;
}

function calcBudget() {
  const income = money('b-income'), needs = sum(NEEDS), wants = sum(WANTS), spent = needs + wants;
  const empty = $('b-empty'), box = $('b-box');
  if (!income || !spent) {
    box.hidden = true; empty.hidden = false;
    empty.textContent = !income ? 'Add your income and some expenses to see your split.' : 'Now add your expenses, so I can show where the money goes.';
    return;
  }
  empty.hidden = true; box.hidden = false;
  const saved = income - spent;
  const nS = needs / income, wS = wants / income, sS = saved / income;

  const needsPts = clamp(1 - (nS - 0.5) / 0.4) * 30;
  const wantsPts = clamp(1 - (wS - 0.3) / 0.3) * 20;
  const savePts = clamp(sS / 0.2) * 50;
  const score = Math.round(needsPts + wantsPts + savePts);
  const [grade, color, verdict] =
    score >= 85 ? ['A', '#22c55e', 'Right on track. Your money is working for you.'] :
    score >= 70 ? ['B', '#84cc16', 'Good balance. One or two small shifts and you are there.'] :
    score >= 55 ? ['C', 'var(--gold)', 'Decent, with room to tighten. Look at the bars below.'] :
    score >= 35 ? ['D', '#f97316', 'Most of your income is spoken for. Small changes will help.'] :
                  ['F', '#ef4444', saved < 0 ? 'You are spending more than you earn. That needs attention first.' : 'Almost nothing is left to save. Start with one category.'];
  const g = $('b-grade'); g.textContent = grade; g.style.color = color;
  $('b-score').textContent = score + ' / 100';
  $('b-verdict').textContent = verdict;

  $('b-bars').innerHTML =
    bar('Needs', nS, 0.5, true) + bar('Wants', wS, 0.3, true) + bar('Savings', Math.max(0, sS), 0.2, false);

  $('b-table').innerHTML = `<table class="bucket-table"><thead><tr><th></th><th>You spend</th><th>Rule of thumb</th></tr></thead><tbody>
    <tr><td>Needs</td><td>${ugx(needs)}</td><td>up to ${ugx(income * 0.5)}</td></tr>
    <tr><td>Wants</td><td>${ugx(wants)}</td><td>up to ${ugx(income * 0.3)}</td></tr>
    <tr><td>${saved < 0 ? 'Overspent by' : 'Left to save'}</td><td class="${saved < 0 ? 'off' : ''}">${ugx(Math.abs(saved))}</td><td>at least ${ugx(income * 0.2)}</td></tr></tbody></table>`;

  let tip: string;
  if (saved < 0) tip = `You are ${ugx(-saved)} over what you earn each month. Find that amount first, before thinking about saving.`;
  else if (nS > 0.5 && nS - 0.5 >= wS - 0.3) tip = `Needs are ${pct(nS)} of income, above the 50% guide. That is common when rent, food and school fees all land at once. The rule is a guide, not a verdict, so see if one need can come down, and still save something regular, even if it is small.`;
  else if (wS > 0.3) tip = `Wants are ${pct(wS)} of income, above the 30% guide. Trimming ${ugx(wants - income * 0.3)} here is the easiest way to free up savings.`;
  else if (sS < 0.2) tip = `You are saving ${pct(Math.max(0, sS))}. Moving ${ugx(income * 0.2 - saved)} more into savings would reach the 20% guide.`;
  else tip = `You are saving ${ugx(saved)} a month, ${pct(sS)} of income. Keeping that steady matters more than any single month.`;
  $('b-tip').textContent = tip;
}
document.querySelectorAll('#tool-budgetor input').forEach((el) => el.addEventListener('input', calcBudget));
$('b-reset').addEventListener('click', () => { document.querySelectorAll<HTMLInputElement>('#tool-budgetor input').forEach((i) => (i.value = '')); calcBudget(); });

/* ---------- FIRE ---------- */
const MAX_YEARS = 60;

/** Years until the pot (in today's money) reaches `target`, saving `monthly` a month. */
function yearsToTarget(start: number, monthly: number, realAnnual: number, target: number) {
  const rm = Math.pow(1 + realAnnual, 1 / 12) - 1;
  let pot = start, months = 0;
  const path = [pot];
  while (pot < target && months < MAX_YEARS * 12) {
    pot = pot * (1 + rm) + monthly; months++;
    if (months % 12 === 0) path.push(pot);
  }
  return { months, reached: pot >= target, path, pot };
}

function chart(path: number[], target: number, years: number) {
  const W = 320, H = 130, pad = 8;
  const max = Math.max(target, ...path) * 1.05;
  const x = (i: number) => pad + (i / Math.max(1, path.length - 1)) * (W - pad * 2);
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const line = path.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart of your savings growing towards your FIRE number over about ${years} years">
    <line x1="${pad}" x2="${W - pad}" y1="${y(target).toFixed(1)}" y2="${y(target).toFixed(1)}" stroke="var(--text-soft)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="${W - pad}" y="${(y(target) - 5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--text-soft)">FIRE number</text>
    <path d="${line}" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${pad}" y="${H - 1}" font-size="9" fill="var(--text-soft)">today</text>
    <text x="${W - pad}" y="${H - 1}" text-anchor="end" font-size="9" fill="var(--text-soft)">${years} yrs</text></svg>`;
}

function calcFire() {
  const age = Math.round(num('f-age')), income = money('f-income'), expense = money('f-expense'), start = money('f-savings');
  const ret = num('f-return', 12) / 100, inf = num('f-inflation', 7) / 100, wr = num('f-wr', 4) / 100;
  const empty = $('f-empty'), box = $('f-box');
  if (!age || !income || !expense) { box.hidden = true; empty.hidden = false; return; }
  empty.hidden = true; box.hidden = false;

  const msg = $('f-msg'), rows = $('f-rows'), whatif = $('f-whatif'), ch = $('f-chart');
  msg.textContent = ''; whatif.textContent = ''; ch.innerHTML = '';
  const set = (id: string, v: string) => ($(id).textContent = v);

  if (wr <= 0 || wr > 0.15) { rows.hidden = true; msg.textContent = 'Set a withdrawal rate between 0.5% and 15%. 4% is the usual starting point.'; return; }
  rows.hidden = false;
  const real = (1 + ret) / (1 + inf) - 1;
  const target = (expense * 12) / wr;
  const monthly = income - expense;
  const rate = monthly / income;
  set('f-num', ugx(target));
  set('f-rate', Math.round(rate * 100) + '%');

  if (start >= target) {
    set('f-years', 'You are there'); set('f-retage', age + ' (now)'); set('f-future', ugx(target));
    msg.textContent = 'Your savings already cover your spending at this withdrawal rate. The question now is how long you want to keep working, and whether you trust these assumptions.';
    return;
  }
  if (monthly <= 0) {
    set('f-years', '—'); set('f-retage', '—'); set('f-future', '—');
    msg.textContent = 'You spend everything you earn, so there is nothing yet to invest. Freeing up even a small monthly amount starts the clock.';
    return;
  }
  const r = yearsToTarget(start, monthly, real, target);
  if (!r.reached) {
    set('f-years', 'More than ' + MAX_YEARS); set('f-retage', '—'); set('f-future', '—');
    msg.textContent = `At this saving rate you would not reach it within ${MAX_YEARS} years. A bigger gap between income and spending, or lower expenses, changes this fast.`;
    ch.innerHTML = chart(r.path, target, MAX_YEARS);
    return;
  }
  const years = Math.ceil(r.months / 12);
  set('f-years', years + (years === 1 ? ' year' : ' years'));
  set('f-retage', (age + years) + ' years old');
  set('f-future', ugx(target * Math.pow(1 + inf, years)));
  ch.innerHTML = chart(r.path, target, years);

  // What if you saved 10% more of your income?
  const extra = yearsToTarget(start, monthly + income * 0.1, real, target);
  if (extra.reached) {
    const y2 = Math.ceil(extra.months / 12), diff = years - y2;
    whatif.textContent = diff > 0
      ? `If you saved another 10% of your income (${ugx(income * 0.1)} a month), you would get there ${diff} ${diff === 1 ? 'year' : 'years'} sooner, at ${age + y2}.`
      : 'Saving another 10% of income would barely change the date, so the bigger levers are your spending or your starting savings.';
  }
}
document.querySelectorAll('#tool-fire input').forEach((el) => el.addEventListener('input', calcFire));
$('f-reset').addEventListener('click', () => {
  document.querySelectorAll<HTMLInputElement>('#tool-fire input').forEach((i) => (i.value = ''));
  $<HTMLInputElement>('f-return').value = '12'; $<HTMLInputElement>('f-inflation').value = '7'; $<HTMLInputElement>('f-wr').value = '4';
  calcFire();
});
