/* ---- Theme ---- */
    function toggleTheme() {
      document.body.classList.toggle('night');
      const thumb = document.getElementById('toggle-thumb');
      thumb.textContent = document.body.classList.contains('night') ? '🌙' : '☀️';
      localStorage.setItem('theme', document.body.classList.contains('night') ? 'night' : 'day');
    }

    (function() {
      const saved = localStorage.getItem('theme');
      if (saved === 'night') {
        document.body.classList.add('night');
        setTimeout(() => {
          const t = document.getElementById('toggle-thumb');
          if (t) t.textContent = '🌙';
        }, 0);
      }
    })();

    /* ---- Nav scroll ---- */
    window.addEventListener('scroll', () => {
      document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 60);
    });

    /* ---- Existence Clock ---- */
// April 7, 2026 is the founding/birthday date
const ORIGIN = new Date(2026, 3, 7, 0, 0, 0);

function pad2(n) { return String(Math.floor(n)).padStart(2,'0'); }

function updateClock() {
  const now  = new Date();
  const diff = now - ORIGIN;
  const isFuture = diff < 0;
  const abs  = Math.abs(diff);

  const totalSecs  = Math.floor(abs / 1000);
  const totalMins  = Math.floor(totalSecs / 60);
  const totalHrs   = Math.floor(totalMins / 60);
  const totalDays  = Math.floor(totalHrs / 24);

  // Calculate components
  const secs   = totalSecs % 60;
  const mins   = totalMins % 60;
  const hrs    = totalHrs  % 24;

  // months/years from date diff
  const from = isFuture ? now : ORIGIN;
  const to   = isFuture ? ORIGIN : now;
  let years  = to.getFullYear() - from.getFullYear();
  let months = to.getMonth()    - from.getMonth();
  let days   = to.getDate()     - from.getDate();
  if (days < 0)   { months--; days += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); }
  if (months < 0) { years--;  months += 12; }

  // Update clock digits
  const set = (id, val) => { const el=document.getElementById(id); if(el) el.textContent=pad2(val); };
  set('ck-yrs',  years);
  set('ck-mos',  months);
  set('ck-days', days);
  set('ck-hrs',  hrs);
  set('ck-mins', mins);
  set('ck-secs', secs);

  // Update label
  const lbl = document.getElementById('ck-label');
  if (lbl) lbl.textContent = isFuture ? 'manifesting in' : 'est. since april 7, 2026';
}

updateClock();
setInterval(updateClock, 1000);

/* ---- Scroll Reveal ---- */
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

    /* ---- Certificate Modal ---- */
    function openCert() {
      document.getElementById('cert-modal').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeCert() {
      document.getElementById('cert-modal').classList.remove('open');
      document.body.style.overflow = '';
    }

    document.getElementById('cert-modal').addEventListener('click', function(e) {
      if (e.target === this) closeCert();
    });

    /* ---- Tool tabs ---- */
    function switchTool(name, btn) {
      document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tool-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tool-' + name).classList.add('active');
    }

    /* ---- Budgetor ---- */
    function fmtInput(el) {
      const raw = el.value.replace(/,/g,'');
      if (!raw || isNaN(raw)) return;
      el.value = Number(raw).toLocaleString();
    }

    function getVal(id) {
      const raw = (document.getElementById(id).value || '0').replace(/,/g,'');
      return parseFloat(raw) || 0;
    }

    // Ideal % allocations (of gross income) — Ugandan context
    const IDEAL = {
      rent:      { label:'Rent / Housing',        pct:0.30, tip:'Ideal: up to 30% of income' },
      food:      { label:'Food & Groceries',       pct:0.15, tip:'Ideal: ~15%' },
      transport: { label:'Transport',              pct:0.08, tip:'Ideal: ~8%' },
      data:      { label:'Airtime & Data',         pct:0.04, tip:'Ideal: ~4%' },
      school:    { label:'School Fees / Tuition',  pct:0.10, tip:'Ideal: ~10% if applicable' },
      childcare: { label:'Child Care',             pct:0.08, tip:'Ideal: ~8% if applicable' },
      medical:   { label:'Medical / Health',       pct:0.05, tip:'Ideal: ~5%' },
      social:    { label:'Social / Entertainment', pct:0.05, tip:'Ideal: ~5%' },
      other:     { label:'Other Expenses',         pct:0.05, tip:'Ideal: ~5%' }
    };

    function calcBudget() {
      const income = getVal('b-income');
      if (!income) {
        document.getElementById('budg-result-box').style.display = 'none';
        document.getElementById('budg-placeholder').style.display = 'block';
        return;
      }

      const vals = {};
      let totalExp = 0;
      for (const k in IDEAL) {
        vals[k] = getVal('b-' + k);
        totalExp += vals[k];
      }

      const savings = income - totalExp;
      const saveRate = savings / income;

      // Score: 50 pts for staying under income, up to 50 pts for savings rate
      let score;
      if (savings < 0) {
        score = Math.max(0, Math.round(50 + (saveRate * 50)));
      } else {
        score = Math.min(100, Math.round(50 + (saveRate * 100)));
      }

      // Grade
      let grade, verdict;
      if      (score >= 85) { grade = 'A'; verdict = 'Outstanding. You are in excellent financial shape.'; }
      else if (score >= 70) { grade = 'B'; verdict = 'Good discipline. Keep pushing your savings rate higher.'; }
      else if (score >= 55) { grade = 'C'; verdict = 'Decent, but there is room to tighten up a few categories.'; }
      else if (score >= 40) { grade = 'D'; verdict = 'You are spending most of what you earn. Time to review.'; }
      else                  { grade = 'F'; verdict = 'You are spending more than you earn. Urgent review needed.'; }

      document.getElementById('budg-result-box').style.display = 'block';
      document.getElementById('budg-placeholder').style.display = 'none';
      // Grade display — cute pill style via innerHTML
      const scoreEl = document.getElementById('b-score');
      scoreEl.innerHTML = `<span style="font-size:3.5rem;line-height:1">${grade}</span><span style="font-size:1rem;color:var(--text-soft);margin-left:0.5rem">${score}/100</span>`;
      document.getElementById('b-verdict').textContent = verdict;

      // Build breakdown table
      const box = document.getElementById('b-breakdown');
      let rows = '<table style="width:100%;border-collapse:collapse;font-size:0.8rem">';
      rows += '<tr style="color:var(--text-soft);font-size:0.7rem;text-transform:uppercase;letter-spacing:0.07em"><th style="text-align:left;padding:0.3rem 0">Category</th><th style="text-align:right">Ideal %</th><th style="text-align:right">Your amount</th><th style="text-align:right">Status</th></tr>';

      for (const k in IDEAL) {
        const spent   = vals[k];
        if (spent === 0) continue;
        const idealAmt = income * IDEAL[k].pct;
        const pctSpent = (spent / income * 100).toFixed(0);
        const pctIdeal = (IDEAL[k].pct * 100).toFixed(0);
        const over = spent > idealAmt * 1.1;
        const icon = over ? '⚠️' : '✓';
        const color = over ? 'var(--gold)' : '#22c55e';
        rows += `<tr style="border-top:1px solid var(--bg-dark)">
          <td style="padding:0.4rem 0;color:var(--text-mid)">${IDEAL[k].label}</td>
          <td style="text-align:right;color:var(--text-soft)">${pctIdeal}%</td>
          <td style="text-align:right;color:var(--text);font-family:'Courier New',monospace;font-size:0.75rem">${fmtUGX(vals[k])}</td>
          <td style="text-align:right;color:${color}">${icon}</td>
        </tr>`;
      }

      // Savings & investment rows
      const savePct   = (saveRate * 100).toFixed(0);
      const saveColor = saveRate >= 0.2 ? '#22c55e' : saveRate >= 0.1 ? 'var(--gold)' : '#ef4444';
      const idealSave = income * 0.20;
      const idealInvest = income * 0.10;

      rows += `<tr style="border-top:2px solid var(--bg-dark)">
        <td style="padding:0.5rem 0;color:var(--text-mid)">💰 Savings (target 20%)</td>
        <td style="text-align:right;color:var(--text-soft)">20%</td>
        <td style="text-align:right;color:var(--text);font-family:'Courier New',monospace;font-size:0.75rem">${fmtUGX(idealSave)}</td>
        <td style="text-align:right;color:${saveColor}">${saveRate>=0.2?'✓':'⚠️'}</td>
      </tr>`;

      rows += `<tr style="border-top:1px solid var(--bg-dark)">
        <td style="padding:0.5rem 0;color:var(--text-mid)">📈 Invest / Build (target 10%)</td>
        <td style="text-align:right;color:var(--text-soft)">10%</td>
        <td style="text-align:right;color:var(--text);font-family:'Courier New',monospace;font-size:0.75rem">${fmtUGX(idealInvest)}</td>
        <td style="text-align:right;color:${saveRate>=0.1?'#22c55e':'var(--gold)'}">
          ${saveRate>=0.30?'✓':'⚠️'}</td>
      </tr>`;

      rows += '</table>';

      // Summary callout
      const actualSave = Math.max(0, savings);
      const surplus = savings - idealSave;
      let summaryColor = saveRate >= 0.2 ? '#22c55e' : 'var(--gold)';
      let summaryMsg = savings < 0
        ? \`You are overspending by <strong style="color:#ef4444">\${fmtUGX(Math.abs(savings))}</strong> per month.\`
        : \`You are saving <strong style="color:\${summaryColor}">\${fmtUGX(actualSave)}</strong>/mo. Ideal target: <strong>\${fmtUGX(idealSave)}</strong>\`;

      rows += \`<div style="margin-top:1rem;padding:0.9rem 1rem;background:var(--bg);box-shadow:var(--neu-in-sm);border-radius:10px;font-size:0.82rem;color:var(--text-mid);line-height:1.6">\${summaryMsg}</div>\`;
      box.innerHTML = rows;
    }

    /* ---- FIRE Calculator ---- */
    function calcFire() {
      const age     = +document.getElementById('f-age').value     || 0;
      const income  = +document.getElementById('f-income').value  || 0;
      const expense = +document.getElementById('f-expense').value || 0;
      const savings = +document.getElementById('f-savings').value || 0;
      const retRate = (+document.getElementById('f-return').value || 8) / 100;

      if (!age || !income || !expense) {
        document.getElementById('fire-result').style.display = 'none';
        return;
      }

      const monthlySave  = income - expense;
      const fireNumber   = expense * 12 * 25;
      const monthlyRate  = retRate / 12;
      const saveRate     = monthlySave / income;

      // Compound growth formula: FV = PV*(1+r)^n + PMT*((1+r)^n - 1)/r
      let years = 0;
      let pot   = savings;

      if (monthlySave <= 0) {
        document.getElementById('f-firenum').textContent = fmt(fireNumber);
        document.getElementById('f-years').textContent   = 'Never at this rate';
        document.getElementById('f-retage').textContent  = '—';
        document.getElementById('f-rate').textContent    = Math.round(saveRate*100) + '%';
        document.getElementById('fire-result').style.display = 'block';
        return;
      }

      while (pot < fireNumber && years < 100) {
        pot = pot * (1 + retRate/12) + monthlySave;
        years = years + 1/12;
      }

      const yrs = Math.ceil(years);
      document.getElementById('f-firenum').textContent = fmt(fireNumber);
      document.getElementById('f-years').textContent   = yrs + ' years';
      document.getElementById('f-retage').textContent  = (age + yrs) + ' years old';
      document.getElementById('f-rate').textContent    = Math.round(saveRate*100) + '%';
      document.getElementById('fire-result').style.display = 'block';
    }

    function fmt(n) {
      return 'UGX ' + Math.round(n).toLocaleString();
    }

    function fmtUGX(n) {
      if (n >= 1000000) return (n/1000000).toFixed(1).replace(/\.0$/,'') + 'M';
      if (n >= 1000)    return Math.round(n/1000) + 'K';
      return Math.round(n).toLocaleString();
    }

    /* ---- Contact ---- */
    function handleContact(e) {
      e.preventDefault();
      const name  = document.getElementById('c-name').value;
      const email = document.getElementById('c-email').value;
      const msg   = document.getElementById('c-msg').value;
      const mailto = `mailto:hello@domusdeiug.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+msg)}`;
      window.location.href = mailto;
    }
