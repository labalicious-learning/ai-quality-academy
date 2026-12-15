// Community Launch practice app: browser code. Every person, event and payment is fictional.
// Lab 02 tip: each button's click handler is near the bottom of this file, under "Button handlers".
const el = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SITE = 'https://learn.labalicious.com/';
const roleName = {staff:'Staff', concierge:'Concierge', owner:'Owner', customer:'Customer'};

// ---------- Plain-language help text: what it is, why a tester cares, a job-site comparison ----------
const TIPS = {
  depositState: ['Recorded deposit', 'Waiting means no answer yet. Still processing means the bank is checking. Failed means payment did not go through. Paid means the app recorded payment.', 'Compare this with the report you submitted.', 'Like matching a receipt to the entry in a cash book.'],
  lab: ['Lab number', 'Match the number on your handout. The guide shows the first screen and starting settings.', 'Opening a lab sets the controls for you. You still run each check yourself.', 'Like matching a work order to the right job site.'],
  start: ['Lab setup', 'Apply the settings shown here and open the first screen.', 'This clears displayed results. It keeps saved bookings and incoming emails.', 'Like picking up the right keys and plans before leaving the shop.'],
  reset: ['Start Lab 04 over', 'Return the seats, messages and activity for this candidate to the beginning.', 'Save your evidence first. This also resets other windows using the same candidate.', 'Like clearing the practice board for the next crew.'],
  event: ['Event details', 'The company and event number identify the booking sheet. Check the day, time and meeting place.', 'Verify which company owns the event before booking.', 'Like checking the address and contractor on a job sheet.'],
  received: ['Deposit received', 'Report that the payment arrived.', 'Check how the booking changes after you confirm.', 'Like a check that cleared at the bank.'],
  failed: ['Deposit failed', 'Report that the payment did not go through.', 'Compare the seat, payment and message records after this attempt.', 'Like a card declined at the parts counter.'],
  delayed: ['Still processing', 'Report that the bank has yet to answer.', 'Compare the record before and after a later reply.', 'Like waiting for a supplier to confirm a delivery.'],
  confirm: ['Confirm deposit', 'Submit the payment report you selected for the seat shown above. No real money moves.', 'Check the recorded deposit and seat status against the report you chose.', 'Like entering a payment slip in the shop ledger.'],
  update: ['Customer update', 'Sent means the app reports an update. Check the customer’s inbox to see the message. Opted out means the customer asked for no messages.', 'Compare the inbox with the booking and the log.', 'Like checking both a dispatch sheet and the driver’s receipt.'],
  undo: ['Undo', 'Cancel this booking and release its seat.', 'Check the count and the activity log. Refund rules are still open.', 'Like erasing a crew booking from the schedule.'],
  load: ['Load allocation', 'Ask the local server for the seat record. Press again to retry.', 'Check the result below each time.', 'Like asking the office for a copy of a work order.'],
  loadStatus: ['Load result', 'Not loaded means you have yet to check. Reserved means the record shows a confirmed seat. An error means the record could not be read.', 'Status 200 means the request worked. Status 500 means the server had a problem.', 'Like receiving the requested ticket or a note saying the file room is closed.'],
  list: ['List contacts', 'Show the names, IDs and interests of customers in the selected organization.', 'Compare each company name with Test setup.', 'Like opening the customer directory for one shop.'],
  detail: ['View contact', 'Look up just the number in Contact ID. A 404 means no visible record was found.', 'Compare the result with the directory. Interest is what the customer asked about.', 'Like pulling a single job folder by its number.'],
  permission: ['Permission result', 'Allowed (200) means this role can send an update. Refused (403) means the app said no. Neither sends a real email.', 'Change the role and compare the answer.', 'Like checking who can approve a repair before work starts.'],
  refreshInbox: ['Refresh inbox', 'Look again for messages to the selected customer.', 'Use this after a booking in another window.', 'Like checking the mailbox after the mail truck passes.'],
  mail: ['Messages', 'This count belongs to one customer. Pick a message to read who sent it and which seat it covers.', 'Compare the seat number with the reservation.', 'Like matching a receipt to a job number.'],
  refreshAudit: ['Refresh log', 'Check for new entries from this organization.', 'Use it after someone takes a booking action in another window.', 'Like asking the office for the latest shift notes.'],
  log: ['Activity entries', 'The step number gives the order. Each entry shows the action, role, company, seat and customer.', 'Compare these entries with the steps you actually took.', 'Like checking the foreman’s daily log against the crew’s work.'],
  confidence: ['Confidence', 'This number says how sure the system is about the type of request. Zero is unsure and one is certain.', 'Compare how different scores affect the saved decision.', 'Like deciding whether a blurry part number needs a second look.'],
  messageId: ['Message ID', 'A code for one incoming email. A second delivery of that email carries the same code.', 'Compare the number of stored records before and after each delivery.', 'Like a packing slip number on two copies of the same order.'],
  oauth: ['Login', 'An expired login means the connection to the sample mailbox needs approval again.', 'Check the reply and saved count before retrying.', 'Like renewing an expired site pass.'],
  attachment: ['Attachment', 'A file that came with the email. Malformed means the file could not be read.', 'Check whether the system kept anything from that request.', 'Like receiving plans with a torn page.'],
  parsed: ['Email fields', 'Message ID identifies the email. Consent is permission to send updates. Confidence measures certainty from zero to one. Login and attachment appear on some cards.', 'Check these fields before you deliver a case.', 'Like reading a delivery docket back to the driver.'],
  deliver: ['Deliver event', 'Submit the sample once. Submitting it again simulates a second delivery.', 'Save the reply before viewing stored events. The next request replaces it.', 'Like handing an order slip to the shop clerk.'],
  queued: ['Stored decisions', 'Filed means the message was sorted. Needs review means someone should check it. Queued means the app marked an update for sending. Nothing is sent.', 'Compare these decisions with permission and confidence for each message ID.', 'Like marking a job ready for dispatch before a truck leaves.'],
  package: ['Choose package', 'Select the day pass. Package selected confirms your choice. No ticket is purchased.', 'Try it with the keyboard and check the result.', 'Like marking a quote before placing the actual order.'],
  result: ['Action result', 'Read what the app reports after this step. A number in parentheses is the server’s reply code.', 'Compare it with the records before taking another step. Technical details keeps the latest reply.', 'Like checking a signed work slip against the job you requested.'],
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
const LABS = [
  {no:'00', file:'00-course-setup', title:'Get ready to learn', screen:'crm', setup:{mode:'fixed'}, steps:['Check that Test setup says Candidate B.', 'Press Load allocation.', 'Look for "Allocation AL-01: reserved".', 'In the terminal, stop the server with Control+C, start it again, then reload this page.']},
  {no:'01', file:'01-ai-claim-detective', title:'The AI Claim Detective', screen:'crm', setup:{mode:'buggy', tenant:'Atlas', role:'concierge'}, steps:['Press Load allocation.', 'Write down exactly what the screen says.', 'Take a screenshot that includes the Test setup bar. Label it "local Candidate A".', 'Optional: open Technical details, or the browser\'s Network tab, to see the status code.']},
  {no:'02', file:'02-codebase-detective', title:'Codebase Detective', screen:'contacts-screen', setup:{mode:'buggy', tenant:'Atlas', role:'staff'}, steps:['Press Send inquiry update (simulation) and read the message.', 'Switch Training role to Concierge and press it again.', 'Then follow the code: the button is in sandbox/index.html, its click handler is in sandbox/app.js, the server route is in sandbox/server.mjs, and the permission check (canSend) is in sandbox/domain.mjs.']},
  {no:'03', file:'03-operations-intelligence', title:'Operations Intelligence Sprint'},
  {no:'04', file:'04-allocation-test-charter', title:'Test event reservations', screen:'reservations', setup:{mode:'buggy', tenant:'Atlas', role:'concierge'}, charter:true, steps:['Plan first: build your charter in the charter builder and pick your first three tests.', 'Press Start Lab 04 over so the event starts clean.', 'Run your first test on Candidate A: Reserve a seat, Confirm deposit, then check Customer inbox and Activity log.', 'Start over between tests. Use the Test setup bar when a test needs another role or organization.', 'Switch to Candidate B and run the same three tests. Compare what you saw.', 'Where R8 has no rule, record the behavior and your question. Do not call it pass or fail.']},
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
  let result;
  try {
    result = await request(path, init);
  } catch {
    if (current()) onFailure();
    return;
  }
  if (current()) onResult(result);
}
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#' + name + '"/></svg>';
function message(target, kind, title, text) {
  const ico = kind === 'ok' ? 'i-check' : kind === 'bad' ? 'i-alert' : kind === 'wait' ? 'i-clock' : 'i-alert';
  el(target).innerHTML = '<span class="msg ' + kind + '">' + icon(ico) + '<span><b>' + esc(title) + '</b>' + (text ? esc(text) : '') + '</span></span>' + tip('result');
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

// ---------- Screens and keyboard navigation ----------
const views = [...document.querySelectorAll('.view')];
const expanded = button => button.getAttribute('aria-expanded') === 'true';
const expand = (button, value) => button.setAttribute('aria-expanded', String(value));
for (const id of ['menu', 'setup-toggle']) {
  el(id).onclick = () => {
    expand(el(id), !expanded(el(id)));
    expand(el(id === 'menu' ? 'setup-toggle' : 'menu'), false);
  };
}
function go(name, focus) {
  for (const box of document.querySelectorAll('details.tip[open]')) box.open = false;
  const view = views.find(v => v.dataset.view === name) || views[0];
  for (const v of views) v.hidden = v !== view;
  for (const a of document.querySelectorAll('.nav a')) {
    if (a.dataset.view === view.dataset.view) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  document.title = view.querySelector('h1').textContent + ' · Community Launch Lab';
  if (view.id === 'view-reservations') loadEvent();
  if (view.id === 'view-customer-inbox') loadInbox();
  if (view.id === 'view-activity') loadAudit();
  if (focus) {
    el('setup-changed').textContent = '';
    expand(el('menu'), false);
    expand(el('setup-toggle'), false);
    el('main').focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', () => {
  if (location.hash !== '#main') go(location.hash.slice(1), true);
});
document.querySelector('.sidebar').addEventListener('click', e => {
  const link = e.target.closest('a');
  if (link && link.hash === location.hash) go(link.hash.slice(1), true);
});

// ---------- Help ----------
function tip(key) {
  const [title, what, why, trade] = TIPS[key];
  return `<details class="tip">
    <summary><span aria-hidden="true">i</span><span class="sr">What is ${esc(title)}?</span></summary>
    <div class="tip-pop" role="note"><strong>${esc(title)}</strong><p>${esc(what)}</p>
      <p>${esc(why)}</p><p class="trade">${esc(trade)}</p></div>
  </details>`;
}
function buildTips() {
  for (const span of document.querySelectorAll('[data-tip]')) span.outerHTML = tip(span.dataset.tip);
  for (const box of document.querySelectorAll('.info')) {
    const [what, why, trade] = ABOUT[box.dataset.about];
    box.innerHTML = `<summary>About this screen</summary><div class="info-body">
      <p>${esc(what)}</p><p>${esc(why)}</p><p class="trade">${esc(trade)}</p></div>`;
  }
}
function placeTip() {
  const open = document.querySelector('details.tip[open]');
  if (!open) return;
  const anchor = open.querySelector('summary').getBoundingClientRect();
  const pop = open.querySelector('.tip-pop');
  const top = open.closest('.setup') ? 0 : Math.max(0, document.querySelector('.setup').getBoundingClientRect().bottom);
  if (anchor.bottom <= top || anchor.top >= innerHeight) {
    open.open = false;
    return;
  }
  const above = anchor.top - top > innerHeight - anchor.bottom;
  pop.style.maxHeight = Math.max(90, (above ? anchor.top - top : innerHeight - anchor.bottom) - 20) + 'px';
  pop.style.top = (above ? anchor.top - pop.offsetHeight - 6 : anchor.bottom + 6) + 'px';
  pop.style.left = Math.max(12, Math.min(anchor.left - 24, innerWidth - pop.offsetWidth - 12)) + 'px';
}
window.addEventListener('resize', placeTip);
document.addEventListener('scroll', placeTip, true);
document.addEventListener('toggle', e => {
  if (!e.target.matches('details.tip')) return;
  if (!e.target.open) {
    e.target.querySelector('.tip-pop').removeAttribute('style');
    return;
  }
  for (const other of document.querySelectorAll('details.tip[open]')) if (other !== e.target) other.open = false;
  placeTip();
}, true);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('details.tip[open]') || e.target.closest('details[open]') || document.querySelector('.view:not([hidden]) .info[open]');
  if (open) {
    open.open = false;
    open.querySelector('summary').focus();
    return;
  }
  for (const button of [el('menu'), el('setup-toggle')]) {
    if (expanded(button)) { expand(button, false); button.focus(); }
  }
});
for (const event of ['click', 'focusin']) document.addEventListener(event, e => {
  for (const d of document.querySelectorAll('details.tip[open]')) if (!d.contains(e.target)) d.open = false;
});

// ---------- Start here ----------
const store = {get:k => {try {return localStorage.getItem(k);} catch {return null;}}, set:(k, v) => {try {v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);} catch {}}};
function selectLab(no) {
  const lab = LABS.find(l => l.no === no) || LABS[0];
  el('mobile-lab').value = lab.no;
  for (const button of el('lab-grid').children) button.setAttribute('aria-pressed', button.dataset.lab === lab.no);
  const link = SITE + 'labs/' + lab.file + '.html';
  const external = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text} ${icon('i-external')}</a>`;
  const setup = {mode:'buggy', tenant:'Atlas', role:'staff', ...lab.setup};
  const screen = document.querySelector('.nav [data-view="' + lab.screen + '"]')?.textContent;
  el('lab-guide').innerHTML = `
    <p class="eyebrow">Lab ${lab.no}</p><h2>${esc(lab.title)}</h2>
    ${screen ? `<p class="setup-plan">The button below selects <b>Candidate ${setup.mode === 'fixed' ? 'B' : 'A'}</b>, <b>${setup.tenant}</b> and <b>${roleName[setup.role]}</b>.</p>
      <div class="action"><button class="btn primary" id="start-lab">Set up and open ${esc(screen)} ${icon('i-arrow')}</button>${tip('start')}</div>
      <h3>What you’ll do</h3>
      <ol>${lab.steps.map(step => '<li>' + esc(step) + '</li>').join('')}</ol>`
    : `<p>This lab takes place outside the practice app. Follow the instructions on the lab page.</p>
      <a class="btn primary" href="${link}" target="_blank" rel="noopener">Open the lab page ${icon('i-external')}</a>`}
    <div class="guide-links">
      ${lab.charter ? external(SITE + 'charter-builder.html', 'Charter builder') : ''}
      ${screen ? external(link, 'Lab page') : ''}
      ${external(SITE + 'walkthroughs/' + lab.file + '.html', 'Step-by-step help')}
    </div>`;
  if (screen) el('start-lab').onclick = () => {
    store.set('clab-lab', lab.no);
    showActiveLab(lab.no);
    for (const [key, value] of Object.entries(setup)) el(key).value = value;
    resetObservations();
    location.hash = lab.screen;
  };
}
function renderLabs() {
  el('mobile-lab').innerHTML = LABS.map(l => `<option value="${l.no}">Lab ${l.no} · ${esc(l.title)}</option>`).join('');
  el('mobile-lab').onchange = e => selectLab(e.target.value);
  el('lab-grid').innerHTML = LABS.map(l => `<button data-lab="${l.no}" aria-controls="lab-guide"><span>Lab ${l.no}</span>${esc(l.title)}${icon('i-arrow')}</button>`).join('');
  for (const button of el('lab-grid').children) button.onclick = event => {
    selectLab(button.dataset.lab);
    if (event.detail === 0) el('lab-guide').querySelector('.btn').focus();
  };
  const saved = store.get('clab-lab');
  selectLab(saved);
  if (LABS.some(l => l.no === saved && l.screen)) showActiveLab(saved);
}
function setIntro(show) {
  store.set('clab-intro-hidden', show ? null : '1');
  el('intro').hidden = !show;
}
el('hide-intro').onclick = () => {
  setIntro(false);
  const current = el('lab-grid').querySelector('[aria-pressed=true]');
  (current.offsetWidth ? current : el('mobile-lab')).focus();
};
el('show-intro').onclick = () => {
  setIntro(true);
  history.pushState(null, '', '#start');
  go('start', true);
  el('hide-intro').focus();
};
function showActiveLab(no) {
  el('lab-banner-title').textContent = 'Lab ' + no;
  el('lab-banner').setAttribute('aria-label', 'Lab ' + no + ' · View steps');
  el('lab-banner').hidden = false;
  el('lab-banner').onclick = () => selectLab(no);
}

// ---------- Allocations ----------
function showAllocation(r) {
  raw('allocation-raw', r);
  const ok = r.status === 200;
  el('alloc-result').dataset.state = ok ? 'ok' : 'bad';
  el('allocation').textContent = ok ? 'Allocation ' + r.body.id + ': ' + r.body.status : 'Unable to load allocation';

  el('allocation-help').textContent = ok ? 'Loaded. The server sent back the record (status ' + r.status + ', OK).' :
    'The server answered with an error (status ' + r.status + '). Write down what you see.';
}

// ---------- Contacts ----------
function contactRows(list) {
  el('contacts-table').hidden = false; el('contacts-empty').hidden = true;
  el('contacts-table').tBodies[0].innerHTML = list.map(c => `<tr>
    <td>${esc(c.id)}</td><td><b>${esc(c.name)}</b></td><td>${esc(c.tenant)}</td><td>${esc(c.interest)}</td>
    <td>${c.consent ? '<span class="pill ok">Yes</span>' : '<span class="pill">No, opted out</span>'}${tip('consent')}</td>
  </tr>`).join('');
  labelCells(el('contacts-table'));
}

// ---------- Inbox → CRM ----------
function eventRows(list) {
  el('events-table').tBodies[0].innerHTML = list.length ? list.map(e => '<tr><td>' + esc(e.messageId) + '</td><td>' + (e.state === 'review' ? '<span class="pill wait">needs review</span>' : '<span class="pill ok">filed</span>') + '</td><td>' + (e.queued ? 'queued' : 'not queued') + '</td><td>' + (e.consent ? 'yes' : 'no') + '</td><td>' + esc(e.confidence) + '</td></tr>').join('') :
    '<tr class="empty-row"><td colspan="5">No events stored yet for this candidate.</td></tr>';
  labelCells(el('events-table'));
}
function explainIngest(r) {
  const b = r.body, id = b.messageId || 'this message';
  if (r.status === 201) return message('event-summary', 'ok', 'Saved (201).', ' Message ' + id + (b.state === 'review' ? ' needs review.' : ' was filed.') + (b.queued ? ' Marked for a customer update.' : ' No update queued.') + ' Check View stored events for the saved record.');
  if (r.status === 200) return message('event-summary', 'neutral', 'Already received (200).', ' Message ' + id + ' was delivered before. Press View stored events to check nothing new was saved.');
  if (r.status === 401) return message('event-summary', 'wait', 'Needs sign-in again (401).', ' The pretend email account\'s login has expired, so the message was not filed.');
  if (r.status === 422) return message('event-summary', 'wait', 'Attachment needs review (422).', ' The attachment could not be read, so the message was not filed.');
  if (r.status === 400) return message('event-summary', 'wait', 'Not accepted (400).', b.error === 'invalid training request' ? ' The text in the box is not valid JSON. Check the quotes, commas and braces.' : ' The box needs messageId, consent (true or false) and confidence (a number from 0 to 1).');
  message('event-summary', 'bad', 'Unexpected answer (' + r.status + ').', ' Open Technical details and write down what you see.');
}

// ---------- Events, reservation and deposit ----------
let finished = null, toastTimer;
function loadEvent() {
  run('event', '/api/event', undefined, r => {
    raw('event-raw', r);
    el('rs-empty').hidden = r.status === 200;
    el('rs-area').hidden = r.status !== 200;
    if (r.status !== 200) {
      el('rs-empty').after(el('reset-feedback'));
      el('rs-empty').innerHTML = icon('i-calendar') + '<h2>No events for ' + esc(el('tenant').value) + '</h2><p>There are no events to open for this organization.</p>';
      return;
    }
    el('panel-1').append(el('reset-feedback'));
    const {event, customers, reservations} = r.body;
    el('event-org').textContent = event.tenant;
    el('event-id').textContent = event.id;
    el('event-name').textContent = event.name;
    el('event-when').textContent = event.date;
    el('event-venue').textContent = event.venue;
    el('seats-left').textContent = event.seatsLeft;
    el('seats-total').textContent = event.capacity;
    el('seats-meter').style.width = 100 * event.seatsLeft / event.capacity + '%';
    const picked = el('rs-customer').value;
    el('rs-customer').innerHTML = customers.map(c => `<option value="${esc(c.id)}">${esc(c.name)} · ${c.consent ? 'accepts messages' : 'opted out'}</option>`).join('');
    if (customers.some(c => c.id === picked)) el('rs-customer').value = picked;
    el('rs-count').textContent = reservations.length;
    el('rs-list').innerHTML = reservations.length ? reservations.reverse().map(x => `
      <li class="rs-item" data-id="${esc(x.id)}" data-status="${esc(x.status)}">
        <div><b>${esc(x.customer)}</b><br>${esc(x.id)}</div>
        <div>Deposit<br><b>${esc(x.deposit)}</b>${tip('depositState')}</div>
        <div>Customer update<br><b>${esc(x.update)}</b>${tip('update')}</div>
        <div>${pill(x.status)}${tip('statuses')}</div>
        ${x.status === 'cancelled' ? '' : `<div class="action"><button class="btn secondary" data-undo="${esc(x.id)}">Undo</button>${tip('undo')}</div>`}
      </li>`).join('') : '<li class="empty">Your first hold will appear here.</li>';
    for (const b of el('rs-list').querySelectorAll('[data-undo]')) b.onclick = () => undoReservation(b.dataset.undo);
    const target = reservations.find(x => ['deposit pending', 'deposit failed'].includes(x.status));
    if (!reservations.some(x => x.id === finished && x.status === 'reserved')) {
      finished = null;
      el('reserve-confirm').hidden = true;
    }
    el('deposit-panel').disabled = !target;
    el('deposit-panel').dataset.target = target?.id || '';
    el('deposit-panel').querySelector('.deposit-locked').textContent = finished ? 'Deposit recorded. Check the update below.' : 'Reserve a seat to open the payment desk.';
    el('deposit-for').textContent = target ? 'What did the payment desk report for ' + target.customer + ' (' + target.id + ')?' : '';
    el('reserve').className = target ? 'btn secondary' : 'btn primary';
    el('rs-next').textContent = target ? 'This seat is on hold. Continue to step 2.' :
      finished ? 'To start another booking, pick a customer.' : 'Next: pick a customer to book a seat.';
  }, () => {
    el('rs-area').hidden = true;
    el('rs-empty').hidden = false;
    el('event-raw').textContent = 'Request failed';
    offline('rs-empty');
  });
}
function clearActionMessage() {
  for (const id of ['reset-feedback', 'rs-feedback', 'deposit-feedback', 'undo-feedback', 'rs-raw', 'reserve-confirm']) el(id).replaceChildren();
  el('reserve-confirm').hidden = true;
  finished = null;
}
function reserveSeat() {
  const button = el('reserve');
  const guard = el('mode').value === 'fixed';
  if (guard) button.disabled = true;
  clearActionMessage();
  run('reserve', '/api/reservations', postJSON({contactId:el('rs-customer').value}), r => {
    button.disabled = false;
    const b = r.body;
    if (r.status === 201) message('rs-feedback', 'ok', 'Seat held: ' + b.id + ' for ' + b.customer + '.', ' Seats left went down by one. Next: confirm the deposit.');
    else if (r.status === 200 && b.duplicate) message('rs-feedback', 'neutral', b.customer + ' already has ' + b.id + ' (' + b.status + ').', ' No second seat was taken.');
    else if (r.status === 403) message('rs-feedback', 'wait', 'Refused (403).', ' ' + b.error + '. Nothing changed. Your Test setup: ' + roleName[el('role').value] + ' at ' + el('tenant').value + '.');
    else if (r.status === 409) message('rs-feedback', 'wait', 'No seats left (409).', ' Nothing was reserved.');
    else message('rs-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (b.error || 'Open the Activity log and check what happened.'));
    raw('rs-raw', r);
    loadEvent();
  }, () => {button.disabled = false; offline('rs-feedback');});
}
function confirmDeposit() {
  const id = el('deposit-panel').dataset.target;
  const outcome = document.querySelector('input[name=outcome]:checked').value;
  el('confirm-deposit').disabled = true;
  clearActionMessage();
  run('deposit', '/api/reservations/' + encodeURIComponent(id) + '/deposit', postJSON({outcome}), r => {
    el('confirm-deposit').disabled = false;
    const b = r.body;
    if (r.status === 200 && b.status === 'reserved') {
      finished = b.id;
      if ([...el('inbox-customer').options].some(o => o.value === b.contactId)) el('inbox-customer').value = b.contactId;
      el('reserve-confirm').hidden = false;
      message('reserve-confirm', 'ok', 'Reserved: ' + b.id + ' for ' + b.customer + '.', 'Deposit: ' + b.deposit + '. Customer update: ' + b.update + '.');
    } else if (r.status === 200) {
      message('deposit-feedback', 'wait', b.deposit === 'failed' ? 'Deposit failed. ' + b.id + ' is not reserved.' : 'Deposit still processing. ' + b.id + ' is not reserved yet.', ' The seat is still held. R8 has not decided what should happen next; write down what you observe.');
    } else if (r.status === 403) message('deposit-feedback', 'wait', 'Refused (403).', ' ' + b.error + '. Nothing changed.');
    else message('deposit-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (b.error || ''));
    raw('rs-raw', r);
    loadEvent();
  }, () => {el('confirm-deposit').disabled = false; offline('deposit-feedback');});
}
function undoReservation(id) {
  clearActionMessage();
  run('undo', '/api/reservations/' + encodeURIComponent(id) + '/undo', {method:'POST'}, r => {
    if (r.status === 200) message('undo-feedback', 'neutral', 'Undone: ' + id + ' is cancelled and its seat was released.', ' Refund: not decided (R8). No money moves in this practice app.');
    else if (r.status === 403) message('undo-feedback', 'wait', 'Refused (403).', ' ' + r.body.error + '. Nothing changed.');
    else message('undo-feedback', 'wait', 'Not done (' + r.status + ').', ' ' + (r.body.error || ''));
    raw('rs-raw', r);
    loadEvent();
  }, () => offline('undo-feedback'));
}
function loadInbox() {
  const id = el('inbox-customer').value, opt = el('inbox-customer').selectedOptions[0].textContent, name = opt.split(' (')[0];
  const build = el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A';
  el('inbox-list').replaceChildren();
  el('inbox-read').replaceChildren();
  el('inbox-count').textContent = el('inbox-raw').textContent = 'Loading…';
  run('inbox', '/api/inbox?contact=' + encodeURIComponent(id), undefined, r => {
    raw('inbox-raw', r);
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
  }, () => {el('inbox-count').textContent = el('inbox-raw').textContent = 'Request failed'; el('inbox-list').innerHTML = ''; el('inbox-read').innerHTML = '<div class="mail-empty">' + icon('i-alert') + '<b>Could not reach the practice server.</b></div>';});
}
function loadAudit() {
  el('audit-list').textContent = el('audit-raw').textContent = 'Loading…';
  run('audit', '/api/audit', undefined, r => {
    raw('audit-raw', r);
    const kind = a => /undone|cancel/i.test(a) ? 'undo' : /not sent|failed|processing/i.test(a) ? 'warn' : /sent|reserved|paid/i.test(a) ? 'ok' : '';
    el('audit-list').innerHTML = r.body.length ? r.body.map((a, i) => '<li class="tl-item ' + kind(a.action) + (i === 0 ? ' latest' : '') + '"><span class="tl-dot" aria-hidden="true"></span><div class="tl-body"><span class="tl-step">' + (i === 0 ? '<span class="tl-latest">Latest</span>' : '') + 'Step ' + a.seq + '</span><span class="what">' + esc(a.action) + '</span>' +
      '<span class="tl-meta"><span>' + esc(a.actor) + '</span><span>Seat <b class="mono">' + esc(a.record) + '</b></span><span>' + esc(a.detail) + '</span></span></div></li>').join('') :
      '<li class="tl-empty">Nothing recorded for ' + esc(el('tenant').value) + ' yet. Reserve a seat on <a href="#reservations">Events</a>, then come back.</li>';
  }, () => {el('audit-raw').textContent = 'Request failed'; el('audit-list').innerHTML = '<li class="tl-empty">Could not reach the practice server.</li>';});
}
// Shows what the pasted email says, field by field, as you type.
function describeEvent() {
  let e;
  try {e = JSON.parse(el('event').value) ?? {};} catch {el('event-parsed').innerHTML = '<div class="bad"><dt>Box</dt><dd>Not valid JSON yet. Check the quotes, commas and braces.</dd></div>'; return;}
  const show = v => {
    if (v === undefined) return '<i>missing</i>';
    if (typeof v === 'boolean') return v ? 'Yes (true)' : 'No (false)';
    return esc(typeof v === 'string' ? v : JSON.stringify(v));
  };
  const fields = ['messageId', 'consent', 'confidence'];
  if (e.oauth) fields.push('oauth');
  if (e.attachment) fields.push('attachment');
  el('event-parsed').innerHTML = fields.map(key =>
    `<div><dt>${TIPS[key][0]}${tip(key)}</dt><dd>${show(e[key])}</dd></div>`).join('');
}
el('event').addEventListener('input', describeEvent);

// ---------- Button handlers ----------
el('load').onclick = () => {
  el('allocation-raw').textContent = 'Loading…';
  el('allocation').textContent = 'Loading…'; el('alloc-result').dataset.state = 'idle'; el('allocation-help').textContent = 'Asking the server…';
  run('allocation', '/api/allocation', undefined, showAllocation, () => {el('allocation').textContent = 'Request failed'; el('alloc-result').dataset.state = 'bad'; el('allocation-help').textContent = 'Could not reach the local server. Is npm start still running? No result was recorded.'; el('allocation-raw').textContent = 'Request failed. Check the local server; no API outcome verified.';});
};
el('list').onclick = () => {
  el('contacts').textContent = 'Loading…';
  run('contacts', '/api/contacts', undefined, r => {
    raw('contacts', r); contactRows(r.body);
    message('contacts-summary', 'ok', 'Showing ' + r.body.length + ' contact' + (r.body.length === 1 ? '' : 's') + ' for ' + el('tenant').value + '.', '');
  }, () => {el('contacts').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('contacts-summary');});
};
el('lookup').onsubmit = e => {
  e.preventDefault();
  const id = el('contact').value.trim();
  if (!id || id === '.' || id === '..') {
    pending.delete('contacts');
    el('contacts-table').hidden = el('contacts-empty').hidden = true;
    el('contacts').textContent = 'No request yet';
    return message('contacts-summary', 'wait', 'Enter a Contact ID.', ' Try A-101 or B-201.');
  }
  el('contacts').textContent = 'Loading…';
  run('contacts', '/api/contacts/' + encodeURIComponent(id), undefined, r => {
    raw('contacts', r);
    if (r.status === 200) {contactRows([r.body]); message('contacts-summary', 'ok', 'Found contact ' + r.body.id + ': ' + r.body.name + ', ' + r.body.tenant + '.', ' You are looking as ' + el('tenant').value + '.');}
    else {el('contacts-table').hidden = true; el('contacts-empty').hidden = true; message('contacts-summary', 'wait', 'Not found (' + r.status + ').', ' The server says ' + el('tenant').value + ' has no contact "' + id + '" it can see.');}
  }, () => {el('contacts').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('contacts-summary');});
};
el('send').onclick = () => {
  el('send-result').textContent = 'Loading…';
  const who = roleName[el('role').value] || el('role').value;
  run('send', '/api/send', undefined, r => {
    raw('send-result', r);
    if (r.status === 200) message('send-summary', 'ok', 'Allowed (200).', ' Your role (' + who + ') can send inquiry updates. No message was sent in this simulation.');
    else message('send-summary', 'wait', 'Refused (403).', ' Your role (' + who + ') cannot send inquiry updates. Nothing was sent.');
  }, () => {el('send-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('send-summary');});
};
el('choose').onclick = () => el('choice').textContent = 'Package selected';
el('ingest').onclick = () => {
  clearStoredTable();
  el('event-result').textContent = 'Loading…';
  run('event-result', '/api/events', {method:'POST', headers:{'Content-Type':'application/json'}, body:el('event').value}, r => {raw('event-result', r); explainIngest(r);},
    () => {el('event-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('event-summary');});
};
el('events').onclick = () => {
  clearStoredTable();
  el('event-result').textContent = 'Loading…';
  run('event-result', '/api/events', undefined, r => {raw('event-result', r); eventRows(r.body); message('event-summary', 'neutral', r.body.length + ' stored event' + (r.body.length === 1 ? '' : 's') + ' for ' + (el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A') + '.', ' The table shows what the server saved.');},
    () => {el('event-result').textContent = 'Request failed. Check the local server; no API outcome verified.'; offline('event-summary');});
};
el('theme').onchange = () => el('brand').textContent = el('theme').value;
el('reserve').onclick = reserveSeat;
el('confirm-deposit').onclick = confirmDeposit;
el('rs-reset').onclick = () => run('reset', '/api/practice/reset', {method:'POST'}, r => {
  for (const key of ['deposit', 'reserve', 'undo', 'event', 'inbox', 'audit']) pending.delete(key);
  clearBookingResults();
  raw('rs-raw', r);
  document.querySelector('[value="received"]').checked = true;
  message('reset-feedback', 'neutral', 'Lab 04 data cleared for ' + (el('mode').value === 'fixed' ? 'Candidate B' : 'Candidate A') + '.', ' Seats, reservations, customer inbox and activity log are back to the start.');
  go(views.find(v => !v.hidden).dataset.view);
}, () => offline('reset-feedback'));
el('inbox-customer').onchange = loadInbox;
el('inbox-refresh').onclick = loadInbox;
el('audit-refresh').onclick = loadAudit;

// ---------- Test setup changes ----------
function describeBuild() {
  const fixed = el('mode').value === 'fixed';
  document.body.classList.toggle('bad', !fixed);
  el('build-badge').textContent = fixed ? 'Candidate B · comparison build' : 'Candidate A · has planted bugs';
  el('setup-summary').textContent = [el('mode').selectedOptions[0].textContent, el('tenant').value, roleName[el('role').value]].join(' · ');
  if (fixed) {
    el('reserve-confirm').setAttribute('role', 'status');
    el('reserve-confirm').setAttribute('aria-live', 'polite');
  } else {
    el('reserve-confirm').removeAttribute('role');
    el('reserve-confirm').removeAttribute('aria-live');
  }
}
function clearBookingResults() {
  clearActionMessage();
  el('rs-area').hidden = el('rs-empty').hidden = true;
  el('reserve').disabled = el('confirm-deposit').disabled = false;
  el('deposit-panel').disabled = true;
  el('deposit-panel').dataset.target = '';
  for (const id of ['rs-list','rs-empty','rs-customer','deposit-for','inbox-count','inbox-list','inbox-read','audit-list','event-raw','inbox-raw','audit-raw']) el(id).replaceChildren();
}
function clearStoredTable() {
  el('events-table').tBodies[0].innerHTML = '<tr class="empty-row"><td colspan="5">Press <b>View stored events</b> to check the latest list.</td></tr>';
}
function resetObservations() {
  selectionVersion++;
  pending.clear();
  describeBuild();
  for (const d of document.querySelectorAll('.tech[open], details.tip[open]')) d.open = false;
  el('setup-changed').textContent = '';
  if (el('event').dataset.tenant !== el('tenant').value) {
    el('event').dataset.tenant = el('tenant').value;
    el('event').value = el('event').defaultValue;
    describeEvent();
  }
  el('allocation').textContent = 'Not loaded';
  el('alloc-result').dataset.state = 'idle';
  el('allocation-help').innerHTML = 'Press <b>Load allocation</b> to check the record.';
  for (const id of ['contacts', 'send-result', 'event-result', 'allocation-raw']) el(id).textContent = 'No request yet';
  for (const id of ['contacts-summary', 'send-summary', 'event-summary']) el(id).replaceChildren();
  el('contacts-table').hidden = true;
  el('contacts-table').tBodies[0].replaceChildren();
  el('contacts-empty').hidden = false;
  clearStoredTable();
  el('choice').textContent = 'No package selected';
  clearBookingResults();
  const inbox = el('inbox-customer');
  const previous = inbox.value;
  inbox.innerHTML = el('tenant').value === 'Atlas'
    ? '<option value="A-101">Alex Example (A-101, Atlas)</option><option value="A-102">Avery Example (A-102, Atlas)</option>'
    : '<option value="B-201">Blair Example (B-201, Beacon)</option>';
  if ([...inbox.options].some(o => o.value === previous)) inbox.value = previous;
  const current = views.find(v => !v.hidden)?.dataset.view;
  if (current) go(current);
}
for (const id of ['mode', 'tenant', 'role']) el(id).onchange = () => {
  resetObservations();
  el('setup-changed').textContent = 'Earlier results were cleared.';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {el('setup-changed').textContent = '';}, 3500);
};

buildTips();
renderLabs();
setIntro(store.get('clab-intro-hidden') !== '1');
resetObservations();
go(location.hash.slice(1));
