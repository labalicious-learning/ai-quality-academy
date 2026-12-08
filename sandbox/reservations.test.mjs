import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './server.mjs';
import {freshState, reserve, confirmDeposit, undo, inbox, audit, eventDetail} from './reservations.mjs';

// Lab 04 fixture: each required coverage area has one intended Candidate A defect and a Candidate B comparison.
const concierge = (state, mode, contactId = 'A-101', tenant = 'Atlas') => reserve(state, {contactId}, 'concierge', tenant, mode);

test('duplicate reserve takes two seats in A and returns the existing hold in B', () => {
  for (const mode of ['buggy', 'fixed']) {
    const s = freshState();
    assert.equal(concierge(s, mode).status, 201);
    const second = concierge(s, mode);
    assert.equal(second.status, mode === 'buggy' ? 201 : 200);
    assert.equal(s.reservations.length, mode === 'buggy' ? 2 : 1);
    assert.equal(eventDetail(s, 'Atlas', mode).body.event.seatsLeft, mode === 'buggy' ? 1 : 2);
  }
});

test('failed or delayed deposit is treated as paid in A and not reserved in B', () => {
  for (const outcome of ['failed', 'delayed']) for (const mode of ['buggy', 'fixed']) {
    const s = freshState(); const r = concierge(s, mode).body;
    const after = confirmDeposit(s, r.id, {outcome}, 'concierge', 'Atlas', mode).body;
    assert.equal(after.status, mode === 'buggy' ? 'reserved' : outcome === 'failed' ? 'deposit failed' : 'deposit pending');
    assert.equal(inbox(s, 'A-101').length, mode === 'buggy' ? 1 : 0);
    if (mode === 'fixed') assert.equal(confirmDeposit(s, r.id, {outcome:'received'}, 'concierge', 'Atlas', mode).body.status, 'reserved');
  }
});

test('only an Atlas concierge reserves; A lets another organization reserve', () => {
  for (const mode of ['buggy', 'fixed']) {
    const s = freshState();
    for (const role of ['staff', 'owner', 'customer']) assert.equal(reserve(s, {contactId:'A-101'}, role, 'Atlas', mode).status, 403);
    assert.equal(concierge(s, mode, 'A-101', 'Beacon').status, mode === 'buggy' ? 201 : 403);
    assert.equal(eventDetail(s, 'Beacon', mode).status, mode === 'buggy' ? 200 : 404);
  }
});

test('opted-out customer gets an update in A only; opted-in customer gets exactly one', () => {
  for (const mode of ['buggy', 'fixed']) {
    const s = freshState();
    for (const id of ['A-101', 'A-102']) confirmDeposit(s, concierge(s, mode, id).body.id, {outcome:'received'}, 'concierge', 'Atlas', mode);
    assert.equal(inbox(s, 'A-101').length, 1);
    assert.equal(inbox(s, 'A-102').length, mode === 'buggy' ? 1 : 0);
  }
});

test('undo releases the seat; only B records it in the activity log', () => {
  for (const mode of ['buggy', 'fixed']) {
    const s = freshState(); const r = concierge(s, mode).body;
    confirmDeposit(s, r.id, {outcome:'received'}, 'concierge', 'Atlas', mode);
    assert.equal(undo(s, r.id, 'concierge', 'Atlas', mode).body.status, 'cancelled');
    assert.equal(eventDetail(s, 'Atlas', mode).body.event.seatsLeft, 3);
    assert.equal(audit(s, 'Atlas').some(a => /undone/.test(a.action)), mode === 'fixed');
    assert.equal(audit(s, 'Beacon').length, 0);
    assert.equal(undo(s, r.id, 'concierge', 'Atlas', mode).status, 409);
  }
});

test('HTTP reservation journey, concurrent requests, reset and method limits', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    for (const mode of ['buggy', 'fixed']) {
      const q = (role = 'concierge', tenant = 'Atlas') => '?' + new URLSearchParams({mode, tenant, role});
      const post = (path, body, role, tenant) => fetch(base + path + q(role, tenant), {method:'POST', body:JSON.stringify(body)}).then(async r => ({status:r.status, body:await r.json()}));
      const both = await Promise.all([post('/api/reservations', {contactId:'A-101'}), post('/api/reservations', {contactId:'A-101'})]);
      const event = await (await fetch(base + '/api/event' + q())).json();
      assert.equal(event.reservations.length, mode === 'buggy' ? 2 : 1, 'concurrent duplicate');
      assert.deepEqual(both.map(b => b.status).sort(), mode === 'buggy' ? [201, 201] : [200, 201]);
      const id = both.find(b => b.status === 201).body.id;
      assert.equal((await post('/api/reservations/' + id + '/deposit', {outcome:'received'})).body.status, 'reserved');
      assert.equal((await (await fetch(base + '/api/inbox' + q() + '&contact=A-101')).json()).length, 1);
      assert.equal((await post('/api/reservations/' + id + '/deposit', {outcome:'bogus'})).status, 400);
      assert.equal((await post('/api/practice/reset', {})).body.reset, true);
      assert.equal((await (await fetch(base + '/api/event' + q())).json()).reservations.length, 0);
      const wrongMethod = await fetch(base + '/api/reservations' + q());
      assert.equal(wrongMethod.status, 405); assert.equal(wrongMethod.headers.get('allow'), 'POST');
    }
    for (const [file, type] of [['/app.js', /javascript/], ['/app.css', /css/]]) {
      const r = await fetch(base + file); assert.equal(r.status, 200); assert.match(r.headers.get('content-type'), type);
    }
    assert.equal((await fetch(base + '/server.mjs')).status, 404);
  } finally {await new Promise(resolve => server.close(resolve));}
});
