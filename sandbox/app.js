// Community Launch practice app: browser code. Every person, event and payment is fictional.
// Lab 02 tip: each button's click handler is near the bottom of this file, under "Button handlers".
const el = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SITE = 'https://learn.labalicious.com/';
const roleName = {staff:'Staff', concierge:'Concierge', owner:'Owner', customer:'Customer'};

// ---------- Plain-language help text: what it is, why a tester cares, a job-site comparison ----------
const TIPS = {
  setup: ['Test setup', 'Three switches that decide which version of the app you test and who you are pretending to be.', 'Every result depends on them. Write all three down with every screenshot.', 'Like noting the unit, the floor and the crew before you log a punch-list item.'],
  candidate: ['Candidate', 'Which version (build) of the app is running. Candidate A has planted bugs for you to find. Candidate B is the corrected comparison.', 'Run the same steps on both and compare. B is a comparison, not proof that everything is perfect.', 'Two crews framed the same wall. You inspect both against the same plans.'],
  organization: ['Organization', 'Which company you work for. Atlas and Beacon are two separate businesses that share this app.', 'One company must never see or change the other company\'s customers.', 'Two contractors renting the same shop. Each keeps their own customer files locked up.'],
  role: ['Training role', 'Who you are pretending to be: Staff (an internal helper), Concierge (talks to customers), Owner (runs the business) or Customer. There is no real login or password.', 'Roles are allowed to do different things. Testers check what is allowed and also what must be refused.', 'An apprentice, a foreman and the owner carry different keys to the site.'],
  seats: ['Seats left', 'How many open spots remain at this event.', 'It should drop by one for each seat taken and go back up when one is released. Count it before and after every step.', 'Like counting the lots left in a subdivision: sell one, the count drops by one.'],
  reservation: ['New reservation', 'Booking a customer takes three steps: hold a seat, confirm the deposit, update the customer.', 'Each step can go wrong on its own. Check what changed after every step.', 'Like scheduling a job: pencil it in, take the deposit, then call the homeowner.'],
  customer: ['Customer', 'The person you are booking. Alex accepts messages. Avery has said no to messages (opted out).', 'Whether a customer gets an update should respect what they asked for.', 'Some homeowners say "text me", others say "don\'t call". It goes on the work order.'],
  deposit: ['Deposit', 'Money paid up front to hold the seat. Here you play the payment desk and choose what the payment company reported.', 'A seat should not be treated as paid unless the money arrived. The business has not decided what happens on a failure or a delay (R8).', 'Like a deposit check: it can clear, bounce, or still be sitting at the bank.'],
  statuses: ['Statuses', 'Deposit pending: seat held, money not confirmed. Deposit failed: the payment did not go through. Reserved: confirmed. Cancelled: undone, seat released.', 'A status is a claim. Check it against seats left, the customer inbox and the activity log.', 'Like the tags on a job board: scheduled, on hold, done, cancelled.'],
  allocation: ['Allocation', 'One reserved seat record. AL-01 is its ID number.', 'If loading fails, the screen must say so clearly instead of pretending all is well (R3).', 'Like pulling a permit by its number at the county office.'],
  contactId: ['Contact ID', 'The ID of one customer record, such as A-101 or B-201. A is for Atlas, B is for Beacon.', 'Typing an ID directly checks whether one company can open another company\'s record.', 'Like trying your key in a door it should not open.'],
  consent: ['Accepts messages', 'Whether the customer agreed to receive messages (yes) or opted out (no).', 'Messaging someone who said no breaks trust and can break the law.', 'Like a "no soliciting" sign on a gate.'],
  send: ['Send an inquiry update', 'Asks the server whether your Training role may message customers. Nothing is actually sent.', 'R1 says an owner or concierge may; staff may not. A refusal can be the correct answer.', 'Like checking who is allowed to sign a change order.'],
  inboxCustomer: ['Customer', 'Whose inbox you are looking at. It stands in for the customer\'s real email.', 'An update should arrive once, for the right person, and only if they accept messages.', 'Like checking the homeowner actually got the confirmation call.'],
  json: ['Synthetic event JSON', 'A pretend incoming email written in JSON, a simple text format computers read. messageId is its ID, consent says if the sender accepts messages, confidence is how sure the computer is about what the email means (0 to 1).', 'You change these values to test each case on the case cards.', 'Like an intake form: the same boxes every time, different answers.'],
  stored: ['Stored events', 'What the customer system actually saved.', 'Deliver event shows what the server said. This list shows what it actually did. Check both.', 'The slip says delivered; you still check the pallet is in the yard.'],
  theme: ['Theme', 'Changes the event name at the top of the public page.', 'This change is intended (an approved change), so do not log it as a bug. Look for other problems.', 'Like swapping the sign on a model home: on purpose, not a defect.']
};
const ABOUT = {
  reservations: ['The booking page for one event. A concierge holds a seat for a customer, confirms the deposit, and the customer gets an update.', 'Money and promises are involved. A mistake can double-book a seat, book without payment, let the wrong person act, message someone who said no, or leave no record of what happened.', 'Like booking a crew with a deposit: the schedule, the money and the call to the homeowner all have to line up.'],
  crm: ['Looks up one seat reservation, AL-01, from the server.', 'A screen can look fine while the data behind it failed to load. Read the message and open Technical details.', 'Like a gauge that reads zero: is the tank empty, or is the gauge broken?'],
  contacts: ['The customer records for the organization in Test setup, and a button that asks permission to message a customer.', 'Each company may only see its own customers (R2), and only some roles may message them (R1).', 'Like a filing cabinet for each contractor. Your key should open yours and nobody else\'s.'],
  inbox: ['A pretend email inbox for each customer. Updates sent from Events land here.', 'It shows whether the customer was actually told, how many times, and whether they should have been.', 'Like checking the homeowner\'s voicemail instead of trusting that the office called.'],
  audit: ['A list of every reservation step: who did it and what happened, newest first.', 'When something goes wrong, the log is how you work out what happened and recover. Every step, including an undo, should be there.', 'Like the daily job log: who was on site, what they did, what changed.'],
  integration: ['Pretends emails are arriving and being filed into the customer system.', 'The same email can arrive twice, be unclear, or come from someone who opted out. Each case has to be handled safely.', 'Like a supply yard receiving deliveries: count each one once, flag damaged ones, never sign twice for the same pallet.'],
  showroom: ['A preview of the public page where visitors choose a package.', 'It must fit a phone screen 375 pixels wide and work with only a keyboard (R7).', 'Like an accessibility walk-through: can everyone get in the door and reach the counter?']
};
const SCREENS = [
  ['reservations', 'Events', 'i-calendar', 'Reserve seats, confirm deposits, update customers.'],
  ['crm', 'Allocations', 'i-ticket', 'Look up an existing seat reservation.'],
  ['customer-inbox', 'Customer inbox', 'i-mail', 'See the messages a customer received.'],
  ['activity', 'Activity log', 'i-log', 'Who did what, and when.'],
  ['contacts-screen', 'Contacts', 'i-users', 'Customer records and messaging permission.'],
  ['integration', 'Inbox → CRM', 'i-inbox', 'Feed pretend emails into the customer system.'],
  ['showroom', 'Launch preview', 'i-monitor', 'The public page visitors use.']
];
const LABS = [
  {no:'00', file:'00-course-setup', title:'Get ready to learn', screen:'crm', setup:{mode:'fixed'}, steps:['Check that Test setup says Candidate B.', 'Press Load allocation.', 'Look for "Allocation AL-01: reserved".', 'In the terminal, stop the server with Control+C, start it again, then reload this page.']},
  {no:'01', file:'01-ai-claim-detective', title:'The AI Claim Detective', screen:'crm', setup:{mode:'buggy', tenant:'Atlas', role:'concierge'}, steps:['Press Load allocation.', 'Write down exactly what the screen says.', 'Take a screenshot that includes the Test setup bar. Label it "local Candidate A".', 'Optional: open Technical details, or the browser\'s Network tab, to see the status code.']},
  {no:'02', file:'02-codebase-detective', title:'Codebase Detective', screen:'contacts-screen', setup:{mode:'buggy', tenant:'Atlas', role:'staff'}, steps:['Press Send inquiry update (simulation) and read the message.', 'Switch Training role to Concierge and press it again.', 'Then follow the code: the button is in sandbox/index.html, its click handler is in sandbox/app.js, the server route is in sandbox/server.mjs, and the permission check (canSend) is in sandbox/domain.mjs.']},
  {no:'03', file:'03-operations-intelligence', title:'Operations Intelligence Sprint'},
  {no:'04', file:'04-allocation-test-charter', title:'Test charter, then run it', screen:'reservations', setup:{mode:'buggy', tenant:'Atlas', role:'concierge'}, charter:true, steps:['Plan first: build your charter in the charter builder and pick your first three tests.', 'Press Start Lab 04 over so the event starts clean.', 'Run your first test on Candidate A: Reserve a seat, Confirm deposit, then check Customer inbox and Activity log.', 'Start over between tests. Use the Test setup bar when a test needs another role or organization.', 'Switch to Candidate B and run the same three tests. Compare what you saw.', 'Where R8 has no rule, record the behavior and your question. Do not call it pass or fail.']},
  {no:'05', file:'05-crm-journey-expedition', title:'CRM Journey Expedition', screen:'contacts-screen', setup:{mode:'buggy', tenant:'Atlas', role:'concierge'}, steps:['Press List contacts.', 'Type A-101 in Contact ID and press View contact. Compare it with the list.', 'Open Allocations and press Load allocation.', 'Come back to Contacts and press Send inquiry update (simulation).', 'Switch Training role to Staff and send again.', 'Repeat everything on Candidate B.']},
  {no:'06', file:'06-tenant-boundary-escape-room', title:'Tenant-Boundary Escape Room', screen:'contacts-screen', setup:{mode:'buggy', tenant:'Beacon', role:'staff'}, steps:['Most of this lab runs in a second terminal with node scripts/lab-request.mjs. The lab page has the commands.', 'Here, as Beacon staff, press Send inquiry update (simulation).', 'Compare the message with the send-staff request from the terminal.', 'Repeat on Candidate B.']},
  {no:'07', file:'07-durable-regression-check', title:'One Durable Regression Check', screen:'crm', setup:{mode:'buggy'}, steps:['This is the screen the starter test opens (sandbox/starter.spec.mjs).', 'Press Load allocation on Candidate A, then on Candidate B. Note what differs.', 'Your test should check what a person would check here, not just that the heading appears.']},
  {no:'08', file:'08-digital-showroom-visual-review', title:'Digital Showroom Visual Review', screen:'showroom', setup:{mode:'buggy'}, steps:['Set the browser width and zoom first and write them down.', 'Look at the preview. Press Choose package and check the text that appears.', 'Repeat at 375 pixels wide.', 'Use only the keyboard: Tab to Choose package, then press Enter or Space.', 'Switch Theme and note the heading change. That one is intended.', 'Repeat on Candidate B.']},
  {no:'09', file:'09-inquiry-to-crm-reliability', title:'Inquiry-to-CRM Reliability', screen:'integration', setup:{mode:'fixed'}, steps:['Restart the server first so stored events start empty.', 'Press View stored events and note the count.', 'Paste a case card into the box, replacing everything. Press Deliver event.', 'Press View stored events again and compare.', 'Repeat the same sequence on Candidate A.']},
  {no:'10', file:'10-ship-no-ship-release-room', title:'Ship/No-Ship Release Room'},
  {no:'11', file:'11-model-olympics', title:'Model Olympics'},
  {no:'12', file:'12-defensible-qa-verdict', title:'Your Product Showcase'}
];

// ---------- Requests ----------
const options = () => new URLSearchParams({mode:el('mode').value, tenant:el('tenant').value, role:el('role').value});
async function request(path, init) {
  const r = await fetch(path + (path.includes('?') ? '&' : '?') + options(), init);
  return {status:r.status, body:await r.json()};
}
const postJSON = body => ({method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
let selectionVersion = 0;
const pending = new Map();
// Runs one request. Results from an older Test setup are thrown away so they never show under a new one.
async function run(key, path, init, onResult, onFailure) {
  const version = selectionVersion, ticket = Symbol();
  pending.set(key, ticket);
  const current = () => version === selectionVersion && pending.get(key) === ticket;
  try {
    const result = await request(path, init);
    if (current()) onResult(result);
  } catch {
    if (current()) onFailure();
  }
}
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#' + name + '"/></svg>';
function message(target, kind, title, text) {
  const ico = kind === 'ok' ? 'i-check' : kind === 'bad' ? 'i-alert' : kind === 'wait' ? 'i-clock' : 'i-alert';
  el(target).innerHTML = '<span class="msg ' + kind + '">' + icon(ico) + '<span><b>' + esc(title) + '</b>' + (text ? esc(text) : '') + '</span></span>';
}
const offline = target => message(target, 'bad', 'Could not reach the practice server.', 'Check that the terminal running npm start is still open, then try again. No result was recorded.');
const raw = (id, result) => el(id).textContent = JSON.stringify(result, null, 2);
// Copies each column heading onto its cells so tables can stack as cards on a phone.
function labelCells(table) {
  const heads = [...table.tHead.rows[0].cells].map(c => c.firstChild ? c.firstChild.textContent.trim() : '');
  for (const row of table.tBodies[0].rows) [...row.cells].forEach((td, i) => td.dataset.label = row.classList.contains('empty-row') ? '' : heads[i] || '');
}
const pill = status => {
  const kind = {'reserved':'ok', 'deposit pending':'wait', 'deposit failed':'bad', 'cancelled':''}[status] ?? '';
  return '<span class="pill ' + kind + '">' + esc(status) + '</span>';
};

// ---------- Screens (views) ----------
const views = [...document.querySelectorAll('.view')];
function go(name, focus) {
  const view = views.find(v => v.dataset.view === name) || views[0];
  for (const v of views) v.hidden = v !== view;
  for (const a of document.querySelectorAll('.nav a')) a.toggleAttribute('aria-current', a.dataset.view === view.dataset.view) && a.setAttribute('aria-current', 'page');
  document.title = view.querySelector('h1').textContent + ' · Community Launch Lab';
  renderBanner(view.dataset.view);
  if (view.dataset.view === 'reservations') loadEvent();
  if (view.dataset.view === 'customer-inbox') loadInbox();
  if (view.dataset.view === 'activity') loadAudit();
  if (focus) {view.querySelector('h1').setAttribute('tabindex', '-1'); view.querySelector('h1').focus(); window.scrollTo(0, 0);}
}
window.addEventListener('hashchange', () => {
  const name = location.hash.slice(1);
  if (views.some(v => v.dataset.view === name)) go(name, true);
});

// ---------- Help: tooltips and "About this screen" boxes ----------
function buildTips() {
  for (const span of document.querySelectorAll('.tip[data-tip]')) {
    const [title, what, why, trade] = TIPS[span.dataset.tip];
    span.innerHTML = '<details><summary><span class="i" aria-hidden="true">i</span><span class="sr">What is ' + esc(title) + '?</span></summary>' +
      '<div class="tip-pop" role="note"><b class="tip-title">' + esc(title) + '</b>' + esc(what) +
      '<p><span class="lbl">Why testers care:</span> ' + esc(why) + '</p><p><span class="lbl">On the job:</span> ' + esc(trade) + '</p></div></details>';
    const details = span.firstChild, pop = details.querySelector('.tip-pop');
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      for (const other of document.querySelectorAll('.tip details[open]')) if (other !== details) other.open = false;
      pop.style.left = '0px';
      const r = pop.getBoundingClientRect();
      const shift = Math.min(0, innerWidth - 12 - r.right) + Math.max(0, 12 - (r.left + Math.min(0, innerWidth - 12 - r.right)));
      pop.style.left = shift + 'px';
    });
  }
  for (const box of document.querySelectorAll('.info[data-about]')) {
    const [what, why, trade] = ABOUT[box.dataset.about];
    box.innerHTML = '<summary><span class="i" aria-hidden="true">i</span>About this screen</summary><div class="info-body">' +
      '<div><h3>What it is</h3><p>' + esc(what) + '</p></div><div><h3>Why testers care</h3><p>' + esc(why) + '</p></div><div><h3>On the job</h3><p>' + esc(trade) + '</p></div></div>';
  }
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.tip details[open]');
  if (open) {open.open = false; open.querySelector('summary').focus();}
});
document.addEventListener('click', e => {
  for (const d of document.querySelectorAll('.tip details[open]')) if (!d.contains(e.target)) d.open = false;
});

// ---------- Start here: intro, lab picker, screen map ----------
const store = {get:k => {try {return localStorage.getItem(k);} catch {return null;}}, set:(k, v) => {try {v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);} catch {}}};
function renderLabs() {
  const chosen = store.get('clab-lab');
  const lab = LABS.find(l => l.no === chosen);
  // With a lab chosen, the picker shrinks to a row of chips so the lab's own steps are the one focus.
  el('lab-grid').className = lab ? 'lab-chips' : 'lab-grid';
  el('lab-grid').innerHTML = LABS.map(l => '<button type="button" class="lab-card' + (l.screen ? '' : ' no-app') + '" data-lab="' + l.no + '" aria-pressed="' + (l.no === chosen) + '"' + (lab ? ' aria-label="Lab ' + l.no + ': ' + esc(l.title) + '"' : '') + '>' +
    '<span class="lab-no">' + (lab ? '' : 'Lab ') + l.no + '</span>' + (lab ? '' : '<b>' + esc(l.title) + '</b><span class="uses">' + (l.screen ? 'Opens: ' + esc(SCREENS.find(s => s[0] === l.screen)[1]) : 'Lab page only, no app') + '</span>') + '</button>').join('');
  for (const b of el('lab-grid').querySelectorAll('button')) b.onclick = () => {store.set('clab-lab', b.dataset.lab); renderLabs(); el('lab-guide').scrollIntoView({block:'nearest'});};
  el('lab-guide').hidden = !lab;
  el('labs-sub').textContent = lab ? 'Switch labs with the numbers below.' : 'Choose one. You can change it any time.';
  if (!lab) return;
  const link = SITE + 'labs/' + lab.file + '.html', help = SITE + 'walkthroughs/' + lab.file + '.html';
  const links = '<p class="guide-links">' + (lab.charter ? '<a href="' + SITE + 'charter-builder.html" target="_blank" rel="noopener">Charter builder ' + icon('i-external') + '</a>' : '') +
    '<a href="' + link + '" target="_blank" rel="noopener">Lab page ' + icon('i-external') + '</a><a href="' + help + '" target="_blank" rel="noopener">Step-by-step help ' + icon('i-external') + '</a></p>';
  if (!lab.screen) {
    el('lab-guide').innerHTML = '<div class="guide-main"><p class="eyebrow">You\'re doing Lab ' + lab.no + '</p><h3>' + esc(lab.title) + '</h3><p class="hint">This lab does not use the practice app. Everything you need is on the lab page.</p></div>' +
      '<div class="guide-side"><a class="btn btn-primary" href="' + link + '" target="_blank" rel="noopener">Open the lab page ' + icon('i-external') + '</a>' + links + '<button type="button" class="btn btn-quiet btn-sm" id="clear-lab">Choose another lab</button></div>';
  } else {
    const s = {mode:'buggy', tenant:'Atlas', role:'staff', ...lab.setup};
    const screen = SCREENS.find(x => x[0] === lab.screen)[1];
    el('lab-guide').innerHTML = '<div class="guide-head"><p class="eyebrow">You\'re doing Lab ' + lab.no + ': start here</p><h3>' + esc(lab.title) + '</h3></div><div class="guide-main">' +
      '<h4 class="guide-sub">What you will do</h4><ol class="guide-steps">' + lab.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></div>' +
      '<div class="guide-side"><dl class="guide-facts"><div><dt>Screen</dt><dd>' + esc(screen) + '</dd></div><div><dt>Set up as</dt><dd>' + (s.mode === 'fixed' ? 'Candidate B' : 'Candidate A') + ' · ' + s.tenant + ' · ' + roleName[s.role] + '</dd></div></dl>' +
      '<button type="button" class="btn btn-primary" id="start-lab">Set up and open ' + esc(screen) + ' ' + icon('i-arrow') + '</button>' + links +
      '<button type="button" class="btn btn-quiet btn-sm" id="clear-lab">Choose another lab</button></div>';
    el('start-lab').onclick = () => {
      for (const [k, v] of Object.entries(s)) el(k).value = v;
      resetObservations();
      location.hash = lab.screen;
    };
  }
  el('clear-lab').onclick = () => {store.set('clab-lab', null); renderLabs(); el('lab-grid').querySelector('button').focus();};
}
function renderBanner(view) {
  const lab = LABS.find(l => l.no === store.get('clab-lab'));
  el('lab-banner').hidden = !lab || view === 'start';
  if (!lab) return;
  el('lab-chip').textContent = lab.no;
  el('lab-banner-title').textContent = 'You\'re doing Lab ' + lab.no + ': ' + lab.title;
  el('lab-banner-where').textContent = lab.screen ? (lab.screen === view ? 'You are on the right screen.' : 'This lab starts on ' + SCREENS.find(s => s[0] === lab.screen)[1] + '.') : 'This lab does not use the practice app.';
  el('lab-banner-link').href = SITE + 'labs/' + lab.file + '.html';
}
function renderMap() {
  el('screen-map').innerHTML = SCREENS.map(([id, name, ico, d]) => '<a class="screen-link" href="#' + id + '"><span class="ico-box">' + icon(ico) + '</span><span><b>' + esc(name) + '</b><span class="d">' + esc(d) + '</span></span></a>').join('');
}
function setIntro(show) {store.set('clab-intro-hidden', show ? null : '1'); el('intro').hidden = !show;}
el('hide-intro').onclick = () => {setIntro(false); el('labs-title').setAttribute('tabindex', '-1'); el('labs-title').focus();};
el('show-intro').onclick = () => {setIntro(true); location.hash === '#start' ? go('start') : location.hash = 'start'; el('intro').scrollIntoView(); el('hide-intro').focus();};
el('lab-banner-steps').onclick = e => {e.preventDefault(); location.hash = 'start'; go('start'); el('lab-guide').scrollIntoView();};

// ---------- Allocations ----------
function showAllocation(r) {
  raw('allocation-raw', r);
  const ok = r.status === 200;
  el('alloc-result').dataset.state = ok ? 'ok' : 'bad';
  el('allocation').textContent = ok ? 'Allocation ' + r.body.id + ': ' + r.body.status : 'Unable to load allocation';
  el('alloc-actions').hidden = ok;
  el('allocation-help').textContent = ok ? 'Loaded. The server sent back the record (status ' + r.status + ', OK).' :
    'The server answered with an error (status ' + r.status + '). Write down what you see.';
}

// ---------- Contacts ----------
function contactRows(list) {
  el('contacts-table').hidden = false; el('contacts-empty').hidden = true;
  el('contacts-table').tBodies[0].innerHTML = list.length ? list.map(c => '<tr><td class="mono m-hide">' + esc(c.id) + '</td><td class="primary">' + esc(c.name) + '<span class="m-sub">' + esc(c.id) + ' · ' + esc(c.tenant) + ' · ' + esc(c.interest) + '</span></td><td class="m-hide">' + esc(c.tenant) + '</td><td class="m-hide">' + esc(c.interest) + '</td><td class="m-pill">' + (c.consent ? '<span class="pill ok">yes</span>' : '<span class="pill">no, opted out</span>') + '</td></tr>').join('') :
    '<tr class="empty-row"><td colspan="5">No contacts.</td></tr>';
  labelCells(el('contacts-table'));
}

// ---------- Inbox → CRM ----------
function eventRows(list) {
  el('events-table').tBodies[0].innerHTML = list.length ? list.map(e => '<tr><td class="mono primary">' + esc(e.messageId) + '</td><td>' + (e.state === 'review' ? '<span class="pill wait">needs review</span>' : '<span class="pill ok">filed</span>') + '</td><td>' + (e.queued ? 'queued' : 'not queued') + '</td><td>' + (e.consent ? 'yes' : 'no') + '</td><td>' + esc(e.confidence) + '</td></tr>').join('') :
    '<tr class="empty-row"><td colspan="5">No events stored yet for this candidate.</td></tr>';
  labelCells(el('events-table'));
}
function explainIngest(r) {
  const b = r.body, id = b.messageId || 'this message';
  if (r.status === 201) return message('event-summary', 'ok', 'Saved (201).', ' Message ' + id + ' was stored with state "' + b.state + '". Queued customer update: ' + (b.queued ? 'yes' : 'no') + '. Press View stored events to check the list.');
  if (r.status === 200) return message('event-summary', 'neutral', 'Already received (200).', ' Message ' + id + ' was delivered before. Press View stored events to check nothing new was saved.');
  if (r.status === 401) return message('event-summary', 'wait', 'Needs sign-in again (401).', ' The pretend email account\'s login has expired, so the message was not filed.');
  if (r.status === 422) return message('event-summary', 'wait', 'Sent for review (422).', ' The attachment could not be read, so the message was not filed.');
  if (r.status === 400) return message('event-summary', 'wait', 'Not accepted (400).', b.error === 'invalid training request' ? ' The text in the box is not valid JSON. Check the quotes, commas and braces.' : ' The box needs messageId, consent (true or false) and confidence (a number from 0 to 1).');
  message('event-summary', 'bad', 'Unexpected answer (' + r.status + ').', ' Open Technical details and write down what you see.');
}

// ---------- Events: Lab 04 reservation flow ----------
let lastEvent = null, finished = null, toastTimer;
function loadEvent() {
  run('event', '/api/event', undefined, r => {
    el('rs-empty').hidden = r.status === 200; el('rs-area').hidden = r.status !== 200;
    if (r.status !== 200) {
      el('rs-empty').innerHTML = icon('i-calendar') + '<h2>No events for ' + esc(el('tenant').value) + '</h2><p>This organization has no events it can see. Change Organization in Test setup to look as another company.</p>';
      return;
    }
    const {event, customers, reservations} = r.body;
    lastEvent = r.body;
    el('event-org').textContent = event.tenant; el('event-id').textContent = event.id;
    el('event-name').textContent = event.name; el('event-when').textContent = event.date; el('event-venue').textContent = event.venue;
    el('seats-left').textContent = event.seatsLeft; el('seats-total').textContent = event.capacity;
    el('seats-meter').style.width = Math.max(0, Math.min(100, 100 * (event.capacity - event.seatsLeft) / event.capacity)) + '%';
    const picked = el('rs-customer').value;
    el('rs-customer').innerHTML = customers.map(c => '<option value="' + esc(c.id) + '">' + esc(c.name) + ' · ' + (c.consent ? 'accepts messages' : 'opted out') + '</option>').join('');
    if (customers.some(c => c.id === picked)) el('rs-customer').value = picked;
    el('seats-sub').textContent = (event.capacity - event.seatsLeft) + ' taken · ' + event.capacity + ' total';
    el('rs-count').textContent = reservations.filter(x => x.status !== 'cancelled').length;
    el('rs-list').innerHTML = reservations.length ? reservations.slice().reverse().map(x => '<li class="rs-item" data-id="' + esc(x.id) + '" data-status="' + esc(x.status) + '">' +
      '<span class="rs-seat mono">' + esc(x.id) + '</span><span class="rs-main"><b>' + esc(x.customer) + '</b><span class="rs-facts"><span><em>Deposit</em>' + esc(x.deposit) + '</span><span><em>Customer update</em>' + esc(x.update) + '</span></span></span>' +
      '<span class="rs-side">' + pill(x.status) + (x.status === 'cancelled' ? '' : '<button type="button" class="btn btn-danger btn-sm" data-undo="' + esc(x.id) + '">Undo</button>') + '</span></li>').join('') :
      '<li class="rs-empty">No reservations yet. They appear here as soon as you reserve a seat.</li>';
    for (const b of el('rs-list').querySelectorAll('[data-undo]')) b.onclick = () => undoReservation(b.dataset.undo);
    const target = reservations.slice().reverse().find(x => ['deposit pending', 'deposit failed'].includes(x.status));
    el('deposit-panel').disabled = !target;
    el('deposit-panel').dataset.target = target ? target.id : '';
    el('deposit-panel').querySelector('.deposit-locked').textContent = finished && !target ? 'Deposit confirmed for ' + finished + '.' : 'Opens after you reserve a seat.';
    el('deposit-for').textContent = target ? ' for ' + target.id + ' · ' + target.customer : '';
    const step = target ? 2 : finished ? 4 : 1;
    ['st-1', 'st-2', 'st-3'].forEach((id, i) => {
      const state = i + 1 < step ? 'is-done' : i + 1 === step ? 'is-current' : '';
      el(id).className = 'st-state ' + state;
      el(id).textContent = state === 'is-done' ? 'Done' : state ? 'Now' : 'Up next';
    });
    el('panel-1').classList.toggle('is-current', step === 1);
    el('deposit-panel').classList.toggle('is-current', step === 2);
    el('panel-1').classList.toggle('is-done', step > 1); el('panel-3').classList.toggle('is-done', step > 3);
    el('rs-next').innerHTML = step === 1 ? '<b>Next:</b> pick a customer and press <b>Reserve a seat</b> in step 1.' :
      step === 2 ? '<b>Next:</b> step 2, confirm the deposit for <b>' + esc(target.id) + '</b> (' + esc(target.customer) + ')' + (target.status === 'deposit failed' ? '. The last deposit failed; choose what the payment desk reports now.' : '.') :
      '<b>Done:</b> ' + esc(finished) + ' is reserved. Check the Customer inbox and the Activity log.';
  }, () => {el('rs-area').hidden = true; el('rs-empty').hidden = false; el('rs-empty').innerHTML = icon('i-alert') + '<h2>Could not reach the practice server</h2><p>Check that the terminal running npm start is still open, then reload this page.</p>';});
}
function afterChange() {loadEvent();}
function reserveSeat() {
  const button = el('reserve');
  const guard = el('mode').value === 'fixed';
  if (guard) button.disabled = true;
  el('reserve-confirm').hidden = true; finished = null;
  run('reserve-' + Math.random(), '/api/reservations', postJSON({contactId:el('rs-customer').value}), r => {
    button.disabled = false;
    const b = r.body;
    if (r.status === 201) message('rs-feedback', 'ok', 'Seat held: ' + b.id + ' for ' + b.customer + '.', ' Seats left went down by one. Next: confirm the deposit.');
    else if (r.status === 200 && b.duplicate) message('rs-feedback', 'neutral', b.customer + ' already has ' + b.id + ' (' + b.status + ').', ' No second seat was taken.');
    else if (r.status === 403) message('rs-feedback', 'wait', 'Refused (403).', ' ' + b.error + '. Nothing changed. Your Test setup: ' + roleName[el('role').value] + ' at ' + el('tenant').value + '.');
    else if (r.status === 409) message('rs-feedback', 'wait', 'No seats left (409).', ' Nothing was reserved.');
    else message('rs-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (b.error || 'Open the Activity log and check what happened.'));
    afterChange();
  }, () => {button.disabled = false; offline('rs-feedback');});
}
function confirmDeposit() {
  const id = el('deposit-panel').dataset.target;
  const outcome = document.querySelector('input[name=outcome]:checked').value;
  el('confirm-deposit').disabled = true;
  run('deposit', '/api/reservations/' + encodeURIComponent(id) + '/deposit', postJSON({outcome}), r => {
    el('confirm-deposit').disabled = false;
    const b = r.body;
    if (r.status === 200 && b.status === 'reserved') {
      finished = b.id;
      el('rs-feedback').textContent = '';
      el('reserve-confirm').hidden = false;
      el('reserve-confirm').innerHTML = '<span class="msg ok">' + icon('i-check') + '<span><b>Reserved: ' + esc(b.id) + ' for ' + esc(b.customer) + '.</b> Deposit: ' + esc(b.deposit) + '. Customer update: ' + esc(b.update) + '. Check the <a href="#customer-inbox">Customer inbox</a> and the <a href="#activity">Activity log</a>.</span></span>';
    } else if (r.status === 200) {
      message('rs-feedback', 'wait', b.deposit === 'failed' ? 'Deposit failed. ' + b.id + ' is not reserved.' : 'Deposit still processing. ' + b.id + ' is not reserved yet.', ' The seat is still held. R8 has not decided what should happen next; write down what you observe.');
    } else if (r.status === 403) message('rs-feedback', 'wait', 'Refused (403).', ' ' + b.error + '. Nothing changed.');
    else message('rs-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (b.error || ''));
    afterChange();
  }, () => {el('confirm-deposit').disabled = false; offline('rs-feedback');});
}
function undoReservation(id) {
  el('reserve-confirm').hidden = true; finished = null;
  run('undo', '/api/reservations/' + encodeURIComponent(id) + '/undo', {method:'POST'}, r => {
    if (r.status === 200) message('rs-feedback', 'neutral', 'Undone: ' + id + ' is cancelled and its seat was released.', ' Refund: not decided (R8). No money moves in this practice app.');
    else if (r.status === 403) message('rs-feedback', 'wait', 'Refused (403).', ' ' + r.body.error + '. Nothing changed.');
    else message('rs-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (r.body.error || ''));
    afterChange();
  }, () => offline('rs-feedback'));
}
function loadInbox() {
  const id = el('inbox-customer').value, opt = el('inbox-customer').selectedOptions[0].textContent, name = opt.split(' (')[0];
  const build = el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A';
  run('inbox', '/api/inbox?contact=' + encodeURIComponent(id), undefined, r => {
    const msgs = r.body.slice().reverse();
    el('inbox-count').textContent = msgs.length + ' message' + (msgs.length === 1 ? '' : 's') + ' · ' + build;
    if (!msgs.length) {
      el('inbox-list').innerHTML = '';
      el('inbox-read').innerHTML = '<div class="mail-empty">' + icon('i-mail') + '<b>No messages for ' + esc(name) + '</b><span>Updates sent from Events appear here.</span></div>';
      return;
    }
    el('inbox-list').innerHTML = msgs.map((m, i) => '<li><button type="button" class="mail-item' + (i === 0 ? ' is-open' : '') + '" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><span class="avatar" aria-hidden="true">A</span><span class="mail-text"><span class="from">' + esc(m.from) + '</span><span class="subj">' + esc(m.subject) + '</span><span class="snippet">' + esc(m.body) + '</span></span></button></li>').join('');
    const open = i => {
      const m = msgs[i];
      for (const b of el('inbox-list').querySelectorAll('.mail-item')) {b.classList.toggle('is-open', b.dataset.i == i); b.setAttribute('aria-pressed', b.dataset.i == i);}
      el('inbox-read').innerHTML = '<article class="mail-msg"><h2>' + esc(m.subject) + '</h2><dl class="mail-head"><div><dt>From</dt><dd>' + esc(m.from) + '</dd></div><div><dt>To</dt><dd>' + esc(opt) + '</dd></div><div><dt>About</dt><dd>Seat <span class="mono">' + esc(m.reservation) + '</span></dd></div></dl><p>' + esc(m.body) + '</p></article>';
    };
    for (const b of el('inbox-list').querySelectorAll('.mail-item')) b.onclick = () => open(Number(b.dataset.i));
    open(0);
  }, () => {el('inbox-list').innerHTML = ''; el('inbox-read').innerHTML = '<div class="mail-empty">' + icon('i-alert') + '<b>Could not reach the practice server.</b></div>';});
}
function loadAudit() {
  run('audit', '/api/audit', undefined, r => {
    const kind = a => /undone|cancel/i.test(a) ? 'undo' : /not sent|failed|processing/i.test(a) ? 'warn' : /sent|reserved|paid/i.test(a) ? 'ok' : '';
    el('audit-list').innerHTML = r.body.length ? r.body.map((a, i) => '<li class="tl-item ' + kind(a.action) + (i === 0 ? ' latest' : '') + '"><span class="tl-dot" aria-hidden="true"></span><div class="tl-body"><span class="tl-step">' + (i === 0 ? '<span class="tl-latest">Latest</span>' : '') + 'Step ' + a.seq + '</span><span class="what">' + esc(a.action) + '</span>' +
      '<span class="tl-meta"><span>' + esc(a.actor) + '</span><span>Seat <b class="mono">' + esc(a.record) + '</b></span><span>' + esc(a.detail) + '</span></span></div></li>').join('') :
      '<li class="tl-empty">Nothing recorded for ' + esc(el('tenant').value) + ' yet. Reserve a seat on <a href="#reservations">Events</a>, then come back.</li>';
  }, () => {el('audit-list').innerHTML = '<li class="tl-empty">Could not reach the practice server.</li>';});
}
// Shows what the pasted email says, field by field, as you type.
function describeEvent() {
  let e;
  try {e = JSON.parse(el('event').value);} catch {el('event-parsed').innerHTML = '<div class="bad"><dt>Box</dt><dd>Not valid JSON yet. Check the quotes, commas and braces.</dd></div>'; return;}
  const show = v => v === undefined ? '<i>missing</i>' : esc(JSON.stringify(v));
  el('event-parsed').innerHTML = '<div><dt>Message ID</dt><dd>' + show(e.messageId) + '</dd></div><div><dt>Accepts messages</dt><dd>' + show(e.consent) + '</dd></div><div><dt>Confidence</dt><dd>' + show(e.confidence) + '</dd></div>' +
    (e.oauth ? '<div><dt>Login</dt><dd>' + show(e.oauth) + '</dd></div>' : '') + (e.attachment ? '<div><dt>Attachment</dt><dd>' + show(e.attachment) + '</dd></div>' : '');
}
el('event').addEventListener('input', describeEvent);

// ---------- Button handlers ----------
el('alloc-retry').onclick = () => el('load').click();
el('alloc-tech').onclick = () => {el('alloc-tech-box').open = true; el('alloc-tech-box').querySelector('summary').focus();};
el('load').onclick = () => {
  el('alloc-actions').hidden = true;
  el('allocation').textContent = 'Loading…'; el('alloc-result').dataset.state = 'idle'; el('allocation-help').textContent = 'Asking the server…';
  run('allocation', '/api/allocation', undefined, showAllocation, () => {el('allocation').textContent = 'Request failed'; el('alloc-result').dataset.state = 'bad'; el('alloc-actions').hidden = false; el('allocation-help').textContent = 'Could not reach the local server. Is npm start still running? No result was recorded.'; el('allocation-raw').textContent = 'Request failed. Check the local server; no API outcome verified.';});
};
el('list').onclick = () => {
  el('contacts').textContent = 'Loading…';
  run('contacts', '/api/contacts', undefined, r => {
    raw('contacts', r); contactRows(r.body);
    message('contacts-summary', 'ok', 'Showing ' + r.body.length + ' contact' + (r.body.length === 1 ? '' : 's') + ' for ' + el('tenant').value + '.', '');
  }, () => {el('contacts').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('contacts-summary');});
};
el('detail').onclick = () => {
  const id = el('contact').value.trim();
  el('contacts').textContent = 'Loading…';
  run('contacts', '/api/contacts/' + encodeURIComponent(id), undefined, r => {
    raw('contacts', r);
    if (r.status === 200) {contactRows([r.body]); message('contacts-summary', 'ok', 'Found contact ' + r.body.id + ': ' + r.body.name + ', ' + r.body.tenant + '.', ' You are looking as ' + el('tenant').value + '.');}
    else {el('contacts-table').hidden = true; el('contacts-empty').hidden = false; message('contacts-summary', 'wait', 'Not found (' + r.status + ').', ' The server says ' + el('tenant').value + ' has no contact "' + id + '" it can see.');}
  }, () => {el('contacts').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('contacts-summary');});
};
el('send').onclick = () => {
  el('send-result').textContent = 'Loading…';
  const who = roleName[el('role').value] || el('role').value;
  run('send', '/api/send', undefined, r => {
    raw('send-result', r);
    if (r.status === 200) message('send-summary', 'ok', 'Allowed (200).', ' The server says a ' + who + ' may send inquiry updates. Nothing was actually sent: this is a simulation.');
    else message('send-summary', 'wait', 'Refused (403).', ' The server says a ' + who + ' may not send inquiry updates. Nothing was sent.');
  }, () => {el('send-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('send-summary');});
};
el('choose').onclick = () => el('choice').textContent = 'Package selected';
el('ingest').onclick = () => {
  el('event-result').textContent = 'Loading…';
  run('event-result', '/api/events', {method:'POST', headers:{'Content-Type':'application/json'}, body:el('event').value}, r => {raw('event-result', r); explainIngest(r);},
    () => {el('event-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('event-summary');});
};
el('events').onclick = () => {
  el('event-result').textContent = 'Loading…';
  run('event-result', '/api/events', undefined, r => {raw('event-result', r); eventRows(r.body); message('event-summary', 'neutral', r.body.length + ' stored event' + (r.body.length === 1 ? '' : 's') + ' for ' + (el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A') + '.', ' The table shows what the server saved.');},
    () => {el('event-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('event-summary');});
};
el('theme').onchange = () => el('brand').textContent = el('theme').value;
el('reserve').onclick = reserveSeat;
el('confirm-deposit').onclick = confirmDeposit;
el('rs-reset').onclick = () => run('reset', '/api/practice/reset', {method:'POST'}, () => {
  finished = null; el('reserve-confirm').hidden = true;
  message('rs-feedback', 'neutral', 'Lab 04 data cleared for ' + (el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A') + '.', ' Seats, reservations, customer inbox and activity log are back to the start.');
  afterChange();
}, () => offline('rs-feedback'));
el('inbox-customer').onchange = loadInbox;
el('inbox-refresh').onclick = loadInbox;
el('audit-refresh').onclick = loadAudit;

// ---------- Test setup changes ----------
function describeBuild() {
  const fixed = el('mode').value === 'fixed';
  document.body.className = fixed ? '' : 'bad';
  el('build-badge').dataset.mode = el('mode').value;
  el('build-badge').textContent = fixed ? 'Candidate B · comparison build' : 'Candidate A · has planted bugs';
  el('build-note').innerHTML = (fixed ? '<b>Candidate B</b> is the corrected comparison build. Compare it with A; it is not proof that everything works.' : '<b>Candidate A</b> is a practice build with planted bugs for you to find.') +
    ' You are a <b>' + esc(roleName[el('role').value]) + '</b> at <b>' + esc(el('tenant').value) + '</b>.';
  // The reservation confirmation is announced to screen readers.
  if (fixed) {el('reserve-confirm').setAttribute('role', 'status'); el('reserve-confirm').setAttribute('aria-live', 'polite');}
  else {el('reserve-confirm').removeAttribute('role'); el('reserve-confirm').removeAttribute('aria-live');}
}
function resetObservations() {
  selectionVersion++;
  pending.clear();
  describeBuild();
  el('allocation').textContent = 'Not loaded'; el('alloc-result').dataset.state = 'idle';
  el('allocation-help').innerHTML = 'Press <b>Load allocation</b> to ask the server for this record.'; el('alloc-actions').hidden = true;
  for (const id of ['contacts', 'send-result', 'event-result', 'allocation-raw']) el(id).textContent = 'No request yet';
  for (const id of ['contacts-summary', 'send-summary', 'event-summary', 'rs-feedback']) el(id).textContent = '';
  el('contacts-table').hidden = true; el('contacts-empty').hidden = false;
  eventRows([]); el('events-table').tBodies[0].innerHTML = '<tr class="empty-row"><td colspan="5">Press <b>View stored events</b> to see what the server has saved.</td></tr>';
  el('choice').textContent = 'No package selected';
  el('reserve-confirm').hidden = true; finished = null;
  const current = views.find(v => !v.hidden)?.dataset.view;
  if (current) go(current);
}
for (const id of ['mode', 'tenant', 'role']) el(id).onchange = () => {
  resetObservations();
  el('setup-changed').textContent = 'Test setup changed to ' + el('mode').selectedOptions[0].textContent + ' · ' + el('tenant').value + ' · ' + roleName[el('role').value] + '. Earlier results were cleared so they do not mix with this setup.';
  clearTimeout(toastTimer); toastTimer = setTimeout(() => {el('setup-changed').textContent = '';}, 5000);
};

buildTips();
renderMap();
renderLabs();
setIntro(store.get('clab-intro-hidden') !== '1');
describeBuild();
describeEvent();
go(views.some(v => v.dataset.view === location.hash.slice(1)) ? location.hash.slice(1) : 'start');
