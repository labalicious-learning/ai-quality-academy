// © 2026 Jared Cluff. Lab 04 charter builder. Drafts stay in this browser only.
(() => {
  const KEY = 'labalicious.charter04.v1';
  const AREAS = [
    'Happy path: successful reservation and update',
    'Two at once: duplicate or simultaneous attempt',
    'Deposit fails or is late',
    'Wrong role or wrong company',
    'Consent: customer said no, or never answered',
    'Phone and keyboard: accessible, mobile-visible confirmation',
    'Recovery and record: audit trail'
  ];
  const form = document.getElementById('cb-form');
  if (!form) return;
  form.hidden = false;
  const status = document.getElementById('cb-status');
  const risksBox = document.getElementById('cb-risks');
  const aiBox = document.getElementById('cb-ai-rows');
  const testsBox = document.getElementById('cb-tests');
  const tpl = id => document.getElementById(id).content.firstElementChild;
  let uid = 0;

  function wireLabels(node) {
    node.querySelectorAll('.cb-field').forEach(field => {
      const label = field.querySelector(':scope > label');
      const control = field.querySelector(':scope > textarea, :scope > input[type=text], :scope > select');
      if (label && control) { const id = 'cb-x' + (++uid); control.id = id; label.htmlFor = id; }
    });
    node.querySelectorAll('input[type=radio][data-k=source]').forEach(r => { r.name = 'src' + uid; });
  }
  function read(node) {
    const out = {};
    node.querySelectorAll('[data-k]').forEach(el => {
      if (el.type === 'radio') { if (el.checked) out[el.dataset.k] = el.value; }
      else out[el.dataset.k] = el.value;
    });
    return out;
  }
  function fill(node, data = {}) {
    node.querySelectorAll('[data-k]').forEach(el => {
      const v = data[el.dataset.k];
      if (el.type === 'radio') el.checked = v === el.value;
      else if (typeof v === 'string') el.value = v;
    });
  }
  function addRisk(data = {}, area = '') {
    const card = tpl('cb-risk-tpl').cloneNode(true);
    const a = data.area || area;
    card.dataset.area = a;
    card.querySelector('.cb-area').textContent = a || 'Another risk';
    if (AREAS.includes(a)) card.querySelector('.cb-remove').remove();
    else card.querySelector('.cb-remove').addEventListener('click', e => { e.preventDefault(); card.remove(); save(); });
    wireLabels(card); fill(card, data);
    card.dataset.level = data.level || '';
    risksBox.append(card);
    if (risksBox.children.length === 1 || !AREAS.includes(a)) card.open = true;
  }
  function addAi(data = {}) {
    const row = tpl('cb-ai-tpl').cloneNode(true);
    row.querySelector('.cb-remove').addEventListener('click', () => { row.remove(); save(); });
    fill(row, data); aiBox.append(row);
  }
  function addTest(i, data = {}) {
    const card = tpl('cb-test-tpl').cloneNode(true);
    card.querySelector('.cb-area').textContent = ['First', 'Second', 'Third'][i] + ' test';
    wireLabels(card); fill(card, data); testsBox.append(card);
  }

  function collect() {
    const f = {};
    ['feature', 'user', 'why', 'inScope', 'outScope', 'happy', 'negative', 'data', 'ai', 'decisions'].forEach(n => { f[n] = form.elements[n].value; });
    f.risks = [...risksBox.children].map(c => ({ area: c.dataset.area, ...read(c) }));
    f.aiRows = [...aiBox.children].map(read);
    f.tests = [...testsBox.children].map(read);
    return f;
  }
  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { d = null; }
    if (!d || typeof d !== 'object') d = {};
    ['feature', 'user', 'why', 'inScope', 'outScope', 'happy', 'negative', 'data', 'ai', 'decisions'].forEach(n => { if (typeof d[n] === 'string') form.elements[n].value = d[n]; });
    const risks = Array.isArray(d.risks) ? d.risks : [];
    AREAS.forEach(a => addRisk(risks.find(r => r && r.area === a) || {}, a));
    risks.filter(r => r && !AREAS.includes(r.area)).forEach(r => addRisk(r));
    const ai = Array.isArray(d.aiRows) && d.aiRows.length ? d.aiRows : [{}, {}, {}];
    ai.forEach(r => addAi(r || {}));
    [0, 1, 2].forEach(i => addTest(i, (Array.isArray(d.tests) && d.tests[i]) || {}));
    return Object.keys(d).length > 0;
  }
  let timer;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(collect())); status.textContent = 'Saved in this browser at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '. Nothing is uploaded.'; }
      catch { status.textContent = 'This browser is not saving drafts. Download your charter before you close the page.'; }
      checklist();
    }, 300);
  }

  const filled = s => typeof s === 'string' && s.trim().length > 0;
  function badges() {
    [...risksBox.children].forEach(c => {
      const d = read(c), b = c.querySelector('.cb-badge');
      const n = ['risk', 'level', 'who', 'test', 'expected', 'evidence'].filter(k => filled(d[k])).length + (d.source ? 1 : 0);
      b.className = 'cb-badge' + (n >= 7 ? ' done' : n ? ' part' : '');
      b.textContent = n >= 7 ? 'All boxes filled' : n ? 'In progress' : 'Not started';
    });
  }
  function checklist() {
    badges();
    const f = collect();
    const areaDone = f.risks.filter(r => AREAS.includes(r.area) && filled(r.risk) && filled(r.expected) && r.level).length;
    const sourced = f.risks.filter(r => filled(r.risk)).every(r => r.source);
    const items = [
      [filled(f.feature) && filled(f.user) && filled(f.why), 'Part 1: feature, user and goal, and why it matters are filled in'],
      [filled(f.inScope) && filled(f.outScope), 'In scope and out of scope are both written down'],
      [areaDone === AREAS.length, `All 7 required risk areas have a risk, a level and an expected result (${areaDone} of 7 done)`],
      [areaDone > 0 && sourced, 'Every risk says whether its expected result comes from a rule or a question'],
      [f.aiRows.filter(r => filled(r.suggestion) && r.verdict).length >= 1, 'AI (or partner) suggestions are marked keep, reject or needs clarification, with a reason'],
      [f.tests.every(t => ['name', 'reason', 'rule', 'setup', 'steps', 'expected', 'evidence', 'how'].every(k => filled(t[k]))), 'Your first three tests are fully written up: name, reason, rule or question, setup, steps, expected result, evidence and how to run it'],
      [f.tests.every(t => filled(t.seen)), 'You ran your first three tests in the practice app and wrote what you saw'],
      [filled(f.decisions), 'Open decisions and who makes them are listed']
    ];
    document.getElementById('cb-checklist').innerHTML = '';
    items.forEach(([ok, text]) => { const li = document.createElement('li'); li.textContent = text; if (ok) li.className = 'ok'; li.setAttribute('aria-label', (ok ? 'Done: ' : 'Not yet: ') + text); document.getElementById('cb-checklist').append(li); });
  }

  const cell = s => (s || '').replace(/\|/g, '/').replace(/\s*\n\s*/g, '<br>').trim();
  function markdown() {
    const f = collect();
    const L = [];
    L.push('# Test Charter', '', '**Feature/workflow:**', '', f.feature, '', '**User and goal:**', '', f.user, '', '**Why this matters:**', '', f.why, '',
      '**In scope / out of scope:**', '', 'In: ' + f.inScope, '', 'Out: ' + f.outScope, '', '**Top risks:**', '',
      '| Risk (H/M/L) | Who is harmed? | Test idea | Expected result: requirement, or question + who decides + conditional test | Evidence that would prove it |',
      '| --- | --- | --- | --- | --- |');
    f.risks.forEach(r => {
      if (!filled(r.risk) && !filled(r.test) && !filled(r.expected)) return;
      const src = r.source === 'rule' ? 'Rule: ' : r.source === 'question' ? 'Question: ' : '';
      L.push(`| ${r.level ? '**' + r.level + '.** ' : ''}${cell(r.area)}: ${cell(r.risk)} | ${cell(r.who)} | ${cell(r.test)} | ${src}${cell(r.expected)} | ${cell(r.evidence)} |`);
    });
    L.push('', '**Happy path:**', '', f.happy, '', '**Negative and boundary cases:**', '', f.negative, '', '**Synthetic data/accounts required:**', '', f.data, '',
      '**AI assistance requested:**', '', f.ai, '', '**AI suggestions reviewed:**', '', '| AI suggestion | Keep / Reject / Needs clarification | Why |', '| --- | --- | --- |');
    f.aiRows.filter(r => filled(r.suggestion)).forEach(r => L.push(`| ${cell(r.suggestion)} | ${cell(r.verdict)} | ${cell(r.why)} |`));
    L.push('', '**Human decision required before:**', '', f.decisions, '', '**First three tests and why:**', '');
    f.tests.forEach((t, i) => L.push(`${i + 1}. **${t.name || '(not named yet)'}:** ${t.reason || ''}`));
    L.push('', '**Test write-ups (first three tests):**', '');
    f.tests.forEach(t => {
      L.push(`- **Test:** ${t.name || ''}`, `- **Requirement or open question:** ${t.rule || ''}`, `- **Setup:** ${t.setup || ''}`, `- **Steps:** ${t.steps || ''}`,
        `- **Expected result:** ${t.expected || ''}`, `- **Evidence to capture:** ${t.evidence || ''}`, `- **What I saw when I ran it (Candidate A / Candidate B):** ${t.seen || ''}`, `- **Run it as:** ${t.how || ''}`, '');
    });
    L.push('**Definition of done:**', '', 'Every required area has a row; every expected result cites a requirement or is a question with a decision owner and a conditional test; the first three tests are chosen, explained, written up and run on both candidates.', '');
    return L.join('\n');
  }

  form.addEventListener('input', e => {
    const card = e.target.closest('.cb-card');
    if (card && e.target.dataset.k === 'level') card.dataset.level = e.target.value;
    save();
  });
  form.addEventListener('change', save);
  document.getElementById('cb-add-risk').addEventListener('click', () => { addRisk({}, ''); risksBox.lastElementChild.querySelector('textarea').focus(); save(); });
  document.getElementById('cb-add-ai').addEventListener('click', () => { addAi(); aiBox.lastElementChild.querySelector('input').focus(); save(); });
  document.getElementById('cb-download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([markdown()], { type: 'text/markdown' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'charter.md' });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Downloaded charter.md. Save it as submissions/session-04/charter.md.';
  });
  document.getElementById('cb-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(markdown()); status.textContent = 'Copied. Paste it into submissions/session-04/charter.md.'; }
    catch { status.textContent = 'Your browser blocked copying. Use Download charter.md instead.'; }
  });
  document.getElementById('cb-clear').addEventListener('click', () => {
    if (!confirm('Erase everything in this charter? Download it first if you want to keep it.')) return;
    try { localStorage.removeItem(KEY); } catch {}
    risksBox.innerHTML = ''; aiBox.innerHTML = ''; testsBox.innerHTML = ''; form.reset(); load(); checklist();
    status.textContent = 'Started over with a blank charter.';
  });

  const had = load();
  checklist();
  if (had) status.textContent = 'Welcome back. Your saved draft is loaded. Nothing is uploaded.';
})();
