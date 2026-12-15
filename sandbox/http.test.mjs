import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './server.mjs';
test('HTTP classroom journey and recovery',async()=>{
  const server=createServer();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try {
    const base='http://127.0.0.1:'+server.address().port;
    const page=await fetch(base); assert.equal(page.status,200);
    assert.match(await page.text(),/Community Launch Lab/);
    const failed=await fetch(base+'/api/allocation?mode=buggy'); assert.equal(failed.status,500);
    const loaded=await fetch(base+'/api/allocation?mode=fixed'); assert.equal((await loaded.json()).id,'AL-01');
    assert.equal((await fetch(base+'/api/contacts/A-101?mode=fixed&tenant=Beacon')).status,404);
    const post=()=>fetch(base+'/api/events?mode=fixed',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messageId:'m-1',consent:false,confidence:.95})});
    assert.equal((await (await post()).json()).queued,false); assert.equal((await post()).status,200);
    assert.equal((await (await fetch(base+'/api/events?mode=fixed')).json()).length,1);
  } finally {await new Promise(resolve=>server.close(resolve));}
});

test('customer mail and incoming event history stay with their organization on both candidates', async t => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  for (const mode of ['buggy', 'fixed']) {
    const call = async (path, tenant, data) => {
      const url = new URL(path, 'http://127.0.0.1:' + server.address().port);
      for (const [key, value] of Object.entries({tenant, mode, role:'concierge'})) url.searchParams.set(key, value);
      const response = await fetch(url, data && {method:'POST', body:JSON.stringify(data)});
      return response.json();
    };
    const booking = await call('/api/reservations', 'Atlas', {contactId:'A-101'});
    await call('/api/reservations/' + booking.id + '/deposit', 'Atlas', {outcome:'received'});
    assert.equal((await call('/api/inbox?contact=A-101', 'Atlas')).length, 1);
    assert.deepEqual(await call('/api/inbox?contact=A-101', 'Beacon'), []);

    const event = {messageId:'shared-number', consent:true, confidence:0.95};
    await call('/api/events', 'Atlas', event);
    assert.deepEqual(await call('/api/events', 'Beacon'), []);
    const second = await call('/api/events', 'Beacon', {...event, consent:false});
    assert.equal(second.consent, false);
    assert.deepEqual((await call('/api/events', 'Atlas')).map(e => e.consent), [true]);
  }
});
