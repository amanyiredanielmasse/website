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

    // Ideal % allocations (Ugandan context)
    const IDEAL = {
      rent:      { label:'Rent / Housing',        pct:0.30 },
      food:      { label:'Food & Groceries',       pct:0.15 },
      transport: { label:'Transport',              pct:0.08 },
      data:      { label:'Airtime & Data',         pct:0.04 },
      school:    { label:'School Fees / Tuition',  pct:0.10 },
      childcare: { label:'Child Care',             pct:0.08 },
      medical:   { label:'Medical / Health',       pct:0.05 },
      social:    { label:'Social / Entertainment', pct:0.05 },
      other:     { label:'Other Expenses',         pct:0.05 }
    };

    function ugx(n) { return 'UGX ' + Math.round(Math.abs(n)).toLocaleString(); }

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

      const savings   = income - totalExp;
      const saveRate  = savings / income;
      const idealSave = income * 0.20;

      let score;
      if (savings < 0) { score = Math.max(0, Math.round(50 + saveRate * 50)); }
      else              { score = Math.min(100, Math.round(50 + saveRate * 100)); }

      let grade, emoji, verdict, gradeColor;
      if      (score >= 85) { grade='A'; emoji='🌟'; gradeColor='#22c55e'; verdict='Outstanding. You are in excellent financial shape.'; }
      else if (score >= 70) { grade='B'; emoji='👍'; gradeColor='#84cc16'; verdict='Good discipline. Keep pushing your savings rate higher.'; }
      else if (score >= 55) { grade='C'; emoji='🙂'; gradeColor='var(--gold)'; verdict='Decent, but there is room to tighten a few categories.'; }
      else if (score >= 40) { grade='D'; emoji='😬'; gradeColor='#f97316'; verdict='You are spending most of what you earn. Time to review.'; }
      else                  { grade='F'; emoji='🚨'; gradeColor='#ef4444'; verdict='Spending more than you earn. Urgent review needed.'; }

      document.getElementById('budg-result-box').style.display = 'block';
      document.getElementById('budg-placeholder').style.display = 'none';

      const gradeEl = document.getElementById('b-grade');
      if (gradeEl) { gradeEl.textContent = grade; gradeEl.style.color = gradeColor; }
      const scoreEl = document.getElementById('b-score');
      if (scoreEl) scoreEl.innerHTML = emoji + ' <span style="color:var(--text-soft);font-size:0.85rem">' + score + ' / 100</span>';
      const verdEl = document.getElementById('b-verdict');
      if (verdEl) verdEl.textContent = verdict;

      // Breakdown table — Ideal % | Ideal amount | Status
      const box = document.getElementById('b-breakdown');
      let rows = '<table style="width:100%;border-collapse:collapse;font-size:0.78rem">';
      rows += '<tr style="color:var(--text-soft);font-size:0.65rem;text-transform:uppercase;letter-spacing:0.07em">'
            + '<th style="text-align:left;padding:0.3rem 0;font-weight:500">Category</th>'
            + '<th style="text-align:right;font-weight:500">Ideal %</th>'
            + '<th style="text-align:right;font-weight:500">Ideal amt</th>'
            + '<th style="text-align:right;font-weight:500">Status</th>'
            + '</tr>';

      for (const k in IDEAL) {
        const spent    = vals[k];
        if (spent === 0) continue;
        const idealAmt = income * IDEAL[k].pct;
        const pctIdeal = (IDEAL[k].pct * 100).toFixed(0);
        const over     = spent > idealAmt * 1.1;
        const icon     = over ? '⚠️' : '✓';
        const iconColor = over ? '#f97316' : '#22c55e';
        rows += '<tr style="border-top:1px solid var(--bg-dark)">'
              + '<td style="padding:0.4rem 0;color:var(--text-mid)">' + IDEAL[k].label + '</td>'
              + '<td style="text-align:right;color:var(--text-soft)">' + pctIdeal + '%</td>'
              + '<td style="text-align:right;color:var(--text)">' + ugx(idealAmt) + '</td>'
              + '<td style="text-align:right;color:' + iconColor + ';font-size:0.85rem">' + icon + '</td>'
              + '</tr>';
      }
      rows += '</table>';

      // Savings & investment card
      const saveColor  = saveRate >= 0.20 ? '#22c55e' : saveRate >= 0.10 ? 'var(--gold)' : '#ef4444';
      const saveIcon   = saveRate >= 0.20 ? '🟢' : saveRate >= 0.10 ? '🟡' : '🔴';
      const saveVerdict = saveRate >= 0.20
        ? 'You are hitting the 20% savings target. Well done.'
        : saveRate >= 0.10
          ? 'Saving something is good — push toward 20% of income.'
          : savings < 0
            ? 'You are spending more than you earn. Savings are not possible yet.'
            : 'Savings below 10%. This needs the most attention.';

      rows += '<div style="margin-top:1rem;padding:1rem;background:var(--bg);box-shadow:var(--neu-in-sm);border-radius:var(--r-sm)">'
            + '<div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--text-soft);margin-bottom:0.4rem">💰 Savings &amp; Investment</div>'
            + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">'
            + '<div>'
            + '<div style="font-family:var(--font-display);font-size:1.3rem;font-weight:600;color:' + saveColor + '">' + ugx(Math.max(0,savings)) + '<span style="font-size:0.75rem;color:var(--text-soft);font-family:var(--font-body);margin-left:0.3rem">/ mo</span></div>'
            + '<div style="font-size:0.75rem;color:var(--text-soft)">' + (saveRate*100).toFixed(1) + '% of income &nbsp;·&nbsp; ideal minimum: ' + ugx(idealSave) + '</div>'
            + '</div>'
            + '<div style="font-size:1.2rem">' + saveIcon + '</div>'
            + '</div>'
            + '<div style="margin-top:0.6rem;font-size:0.78rem;color:var(--text-mid);line-height:1.5">' + saveVerdict + '</div>'
            + '</div>';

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

