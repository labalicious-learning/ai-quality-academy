// © 2026 Jared Cluff. Maintainer checks, not a learner's release verdict.
import assert from 'node:assert/strict';
import {stat} from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import {createServer} from '../sandbox/server.mjs';

const candidates=process.env.CHROME_PATH?[process.env.CHROME_PATH]:process.platform==='darwin'?
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']:process.platform==='win32'?
  [process.env.PROGRAMFILES,process.env['PROGRAMFILES(X86)'],process.env.LOCALAPPDATA].filter(Boolean).map(p=>path.join(p,'Google/Chrome/Application/chrome.exe')):
  ['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'];
let executablePath;
for(const candidate of candidates){try{if((await stat(candidate)).isFile()){executablePath=candidate;break;}}catch{}}
assert.ok(executablePath,'Install Chrome or set CHROME_PATH before maintainer browser checks.');
const server=createServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser=await puppeteer.launch({executablePath,headless:true});
  const page=await browser.newPage();
  const base='http://127.0.0.1:'+server.address().port;
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // Each screen of the practice app is a view; open it the way a learner does, from the navigation.
  const screenOf={load:'crm',list:'contacts-screen',detail:'contacts-screen',send:'contacts-screen',ingest:'integration',events:'integration',choose:'showroom'};
  const open=async view=>{
    if(await page.$eval('#view-'+view,v=>!v.hidden))return;
    if (!await page.$eval('.nav', n => n.getClientRects().length > 0)) await page.click('#menu');
    await page.click('.nav a[data-view="'+view+'"]');
    await page.waitForFunction(v=>!document.getElementById('view-'+v).hidden,{},view);
  };
  const result=async(button,target)=>{
    await open(screenOf[button]);
    await page.click('#'+button);
    await page.waitForFunction(id=>!['Loading…','No request yet','Not loaded'].includes(document.getElementById(id).textContent),{},target);
    return page.$eval('#'+target,e=>e.textContent);
  };
  await page.goto(base);
  assert.ok(await page.$eval('#intro',e=>!e.hidden),'intro panel shows on first visit');
  await page.click('#hide-intro');
  await page.reload();
  assert.ok(await page.$eval('#intro',e=>e.hidden),'dismissed intro stays dismissed');
  // Every screen explains itself, and every field help icon opens by keyboard-reachable disclosure.
  for(const view of ['reservations','crm','contacts-screen','customer-inbox','activity','integration','showroom']) {
    await open(view);
    assert.ok(await page.$('#view-'+view+' .info summary'),view+' has an About this screen box');
  }
  assert.equal(await page.$$eval('details.tip summary .sr',s=>s.filter(x=>!x.textContent.startsWith('What is')).length),0);
  // The lab picker sets up the selectors and opens the right screen.
  await open('start');
  await page.click('[data-lab="05"]');
  await page.click('#start-lab');
  await page.waitForFunction(()=>!document.getElementById('view-contacts-screen').hidden);
  assert.deepEqual(await page.evaluate(()=>['mode','tenant','role'].map(id=>document.getElementById(id).value)),['buggy','Atlas','concierge']);
  assert.match(await page.$eval('#lab-banner-title',e=>e.textContent),/Lab 05/);
  for(const mode of ['buggy','fixed']) {
    await page.select('#mode',mode);
    await page.select('#tenant','Atlas');
    await page.select('#role','concierge');
    assert.equal(await page.$eval('#build-badge',e=>e.textContent),mode==='buggy'?'Candidate A · has planted bugs':'Candidate B · comparison build');
    assert.equal(JSON.parse(await result('list','contacts')).body[0].id,'A-101');
    assert.equal(JSON.parse(await result('detail','contacts')).body.tenant,'Atlas');
    assert.match(await page.$eval('#contacts-summary',e=>e.textContent),/Found contact A-101/);
    const responsePromise=page.waitForResponse(r=>new URL(r.url()).pathname==='/api/allocation');
    await open('crm');
    const text=await result('load','allocation');
    assert.equal((await responsePromise).status(),mode==='buggy'?500:200);
    assert.equal(text,mode==='buggy'?'Unable to load allocation':'Allocation AL-01: reserved');
    assert.match(await page.$eval('#allocation-help',e=>e.textContent),mode==='buggy'?/status 500/:/status 200/);
    assert.equal(JSON.parse(await result('send','send-result')).status,mode==='buggy'?403:200);
    assert.match(await page.$eval('#send-summary',e=>e.textContent),mode==='buggy'?/Refused \(403\)/:/Allowed \(200\)/);
    await page.select('#role','staff');
    assert.equal(JSON.parse(await result('send','send-result')).status,403);
    await open('integration');
    await page.$eval('#event',e=>e.value=JSON.stringify({messageId:'browser-01',consent:false,confidence:.95}));
    assert.equal(JSON.parse(await result('ingest','event-result')).body.queued,mode==='buggy');
    assert.match(await page.$eval('#event-summary',e=>e.textContent),/Saved \(201\)/);
    await result('ingest','event-result');
    assert.equal(JSON.parse(await result('events','event-result')).body.length,mode==='buggy'?2:1);
    assert.equal(await page.$$eval('#events-table tbody tr',r=>r.length),mode==='buggy'?2:1);
    await page.$eval('#event',e=>e.value='{not json');
    await result('ingest','event-result');
    assert.match(await page.$eval('#event-summary',e=>e.textContent),/not valid JSON/);
  }
  for(const width of [375,768,1440]) {
    await page.setViewport({width,height:1000});
    await open('showroom');
    for(const mode of ['buggy','fixed']) {
      await page.select('#mode',mode);
      const actual=await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth}));
      assert.equal(actual.document>actual.width,mode==='buggy'&&width===375,'intended overflow comparison at '+width+' '+mode);
      if (width === 375) {
        assert.ok(await page.$eval('.package-list', list => list.offsetWidth >= 260), 'package benefits have room to read');
        assert.ok(await page.$eval('.package h3', title => title.offsetHeight < 60), 'package name fits one or two lines');
      }
      await page.focus('#theme');
      for(let tab=0;tab<20 && await page.evaluate(()=>document.activeElement.id!=='choose');tab++) await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.id),'choose');
      await page.keyboard.press('Space');
      assert.equal(await page.$eval('#choice',e=>e.textContent),'Package selected');
    }
    // No other screen may scroll sideways on either candidate.
    for(const view of ['start','reservations','crm','contacts-screen','customer-inbox','activity','integration']) {
      await open(view);
      for(const mode of ['buggy','fixed']) {
        await page.select('#mode',mode);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,view+' fits at '+width);
      }
    }
  }
  await page.setViewport({width:1440,height:1000});
  await open('showroom');
  await page.select('#theme','Creative pop-up shop');
  assert.equal(await page.$eval('#brand',e=>e.textContent),'Creative pop-up shop');

  // Lab 04: reserve, confirm the deposit, customer update, activity log. Candidate B shows the comparison behavior.
  const reset=()=>page.evaluate(()=>Promise.all(['buggy','fixed'].map(m=>fetch('/api/practice/reset?mode='+m,{method:'POST'}))));
  const rows=()=>page.$$eval('#rs-list .rs-item',r=>r.map(x=>[x.dataset.id,x.querySelector('b').textContent,x.dataset.status]));
  const settle=()=>page.evaluate(()=>new Promise(r=>setTimeout(r,250)));
  for(const mode of ['buggy','fixed']) {
    await reset();
    await page.select('#mode',mode);await page.select('#tenant','Atlas');await page.select('#role','concierge');
    await open('reservations');await settle();
    assert.equal(await page.$eval('#seats-left',e=>e.textContent),'3');
    assert.equal(await page.$eval('#deposit-panel',e=>e.disabled),true);
    assert.match(await page.$eval('#rs-next',e=>e.textContent),/Next: pick a customer/);
    await page.select('#rs-customer','A-101');
    await page.click('#reserve',{count:2});await settle();
    assert.equal((await rows()).length,mode==='buggy'?2:1,'double click');
    assert.equal(await page.$eval('#seats-left',e=>e.textContent),mode==='buggy'?'1':'2');
    await reset();await page.select('#role','concierge');await settle();
    await page.select('#rs-customer','A-101');
    await page.click('#reserve');await settle();
    await page.click('input[name=outcome][value=failed]');
    await page.click('#confirm-deposit');await settle();
    assert.equal((await rows())[0][2],mode==='buggy'?'reserved':'deposit failed');
    if(mode==='fixed'){await page.click('input[name=outcome][value=received]');await page.click('#confirm-deposit');await settle();}
    assert.equal((await rows())[0][2],'reserved');
    assert.equal(await page.$eval('#reserve-confirm',e=>e.getAttribute('role')),mode==='fixed'?'status':null);
    assert.match(await page.$eval('#reserve-confirm',e=>e.textContent),/Reserved: AL-02 for Alex Example/);
    await page.setViewport({width:375,height:900});
    assert.equal(await page.$eval('#reserve-confirm',e=>e.getBoundingClientRect().height>0),mode==='fixed','confirmation visible on a phone');
    await page.setViewport({width:1440,height:1000});
    await page.click('[data-undo="AL-02"]');await settle();
    await open('activity');await settle();
    const log=await page.$$eval('#audit-list .what',c=>c.map(x=>x.textContent));
    assert.equal(log.some(x=>/undone/.test(x)),mode==='fixed','undo recorded');
    await open('customer-inbox');await page.select('#inbox-customer','A-101');await settle();
    assert.equal(await page.$$eval('#inbox-list .subj',s=>s.length),1);
    // Opted-out customer and the wrong organization.
    await reset();await open('reservations');await settle();
    await page.select('#rs-customer','A-102');
    await page.click('#reserve');await settle();await page.click('#confirm-deposit');await settle();
    await open('customer-inbox');await page.select('#inbox-customer','A-102');await settle();
    assert.equal(await page.$$eval('#inbox-list .subj',s=>s.length),mode==='buggy'?1:0,'opt-out respected');
    await reset();await page.select('#tenant','Beacon');await open('reservations');await settle();
    if(mode==='fixed') assert.equal(await page.$eval('#rs-empty',e=>!e.hidden),true);
    else {await page.click('#reserve');await settle();assert.equal((await rows()).length,1,'wrong organization reserved');}
    await page.select('#tenant','Atlas');await page.select('#role','staff');await open('reservations');await settle();
    await page.click('#reserve');await settle();
    assert.match(await page.$eval('#rs-feedback',e=>e.textContent),/Refused \(403\)/);
  }

  // Existing observations must disappear for every identity/candidate change.
  for(const [selector,value] of [['mode','buggy'],['tenant','Beacon'],['role','owner']]) {
    await result('load','allocation');await result('detail','contacts');
    await result('send','send-result');await result('events','event-result');
    await page.select('#'+selector,value);
    for(const id of ['contacts','send-result','event-result']) assert.equal(await page.$eval('#'+id,e=>e.textContent),'No request yet');
    assert.equal(await page.$eval('#allocation',e=>e.textContent),'Not loaded');
    assert.equal(await page.$eval('#send-summary',e=>e.textContent),'');
    assert.match(await page.$eval('#setup-changed',e=>e.textContent),/Earlier results were cleared/);
  }
  // Hold a response across a candidate switch; it must not repopulate stale data.
  await open('contacts-screen');
  await page.setRequestInterception(true);
  let heldResolve;
  const heldPromise=new Promise(resolve=>heldResolve=resolve);
  const handler=request=>{
    if(new URL(request.url()).pathname==='/api/contacts/A-101') heldResolve(request);
    else request.continue();
  };
  page.on('request',handler);
  await page.click('#detail');
  const held=await heldPromise;
  await page.select('#mode','fixed');
  const completed=page.waitForResponse(r=>new URL(r.url()).pathname==='/api/contacts/A-101');
  await held.respond({status:200,contentType:'application/json',body:JSON.stringify({id:'A-101',tenant:'Atlas'})});
  await (await completed).text();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.$eval('#contacts',e=>e.textContent),'No request yet');
  assert.equal(await page.$eval('#contacts-summary',e=>e.textContent),'');
  page.off('request',handler);await page.setRequestInterception(false);
  assert.equal(JSON.parse(await result('detail','contacts')).status,404);
  // The mobile picker and menu must work with a real pointer and with the keyboard.
  await page.setViewport({width:390,height:844});
  await open('start');
  assert.equal(await page.$eval('#menu', b => b.getAttribute('aria-expanded')), 'false');
  const presets = {
    '00':['crm','fixed','Atlas','staff'],
    '01':['crm','buggy','Atlas','concierge'],
    '02':['contacts-screen','buggy','Atlas','staff'],
    '04':['reservations','buggy','Atlas','concierge'],
    '05':['contacts-screen','buggy','Atlas','concierge'],
    '06':['contacts-screen','buggy','Beacon','staff'],
    '07':['crm','buggy','Atlas','staff'],
    '08':['showroom','buggy','Atlas','staff'],
    '09':['integration','fixed','Atlas','staff']
  };
  for (const number of ['03','10','11','12']) {
    await page.select('#mobile-lab',number);
    assert.equal(await page.$('#start-lab'), null);
    assert.match(await page.$eval('#lab-guide a', a => a.pathname), new RegExp('^/labs/' + number + '-'));
  }
  for (const [number,[view,...settings]] of Object.entries(presets)) {
    await page.select('#mobile-lab',number);
    await page.click('#start-lab');
    await page.waitForSelector('#view-' + view,{visible:true});
    assert.deepEqual(await page.evaluate(() => ['mode','tenant','role'].map(id => document.getElementById(id).value)),settings);
    assert.equal(await page.$eval('#lab-banner-title', e => e.innerText),'Lab ' + number);
    await page.click('#lab-banner');
    await page.waitForSelector('#mobile-lab',{visible:true});
    assert.equal(await page.$eval('#mobile-lab', s => s.value),number);
  }
  await page.focus('#setup-toggle');
  await page.keyboard.press('Enter');
  const organizationHelp = '#setup-fields .field:nth-child(2) summary';
  await page.focus(organizationHelp);
  await page.keyboard.press('Space');
  await page.waitForSelector('.tip[open] .tip-pop',{visible:true});
  assert.ok(await page.$eval('.tip[open] .tip-pop', pop => {
    const r = pop.getBoundingClientRect();
    return r.left >= 0 && r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth && pop.innerText.includes('contractors');
  }));
  await page.keyboard.press('Escape');
  assert.equal(await page.$('details.tip[open]'), null);
  assert.ok(await page.$eval(organizationHelp, s => s === document.activeElement));
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#setup-toggle', b => b.getAttribute('aria-expanded')), 'false');
  await page.focus('#menu');
  await page.keyboard.press('Space');
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#menu', b => b.getAttribute('aria-expanded')), 'false');
  await page.select('#mobile-lab','04');
  await page.click('#start-lab');
  await page.waitForSelector('#rs-customer',{visible:true});
  await page.click('#rs-reset');
  await page.waitForSelector('#reset-feedback .msg');
  await page.waitForSelector('#reserve',{visible:true});
  await page.click('#reserve',{count:2});
  await page.waitForFunction(() => document.querySelectorAll('.rs-item').length === 2);
  await page.click('#confirm-deposit');
  await page.waitForSelector('[data-status=reserved]');
  assert.equal(await page.$eval('#reserve-confirm', e => e.getBoundingClientRect().height),0);
  assert.equal(await page.$eval('#rs-raw', e => JSON.parse(e.textContent).body.status),'reserved');
  await open('customer-inbox');
  await page.waitForSelector('.subj');
  await page.click('#view-customer-inbox .tech summary');
  assert.equal(await page.$eval('#inbox-raw', e => JSON.parse(e.textContent).body.length),1);
  await page.click('#setup-toggle');
  await page.select('#tenant','Beacon');
  assert.deepEqual(await page.$$eval('#inbox-customer option', opts => opts.map(o => o.value)),['B-201']);
  assert.equal(await page.$('.tech[open]'),null);
  await page.waitForSelector('.mail-empty');
  assert.equal(await page.$eval('#inbox-raw', e => JSON.parse(e.textContent).body.length),0);
  for (const id of ['inbox-read','inbox-list','rs-list','rs-raw','event-raw','audit-raw']) {
    assert.doesNotMatch(await page.$eval('#'+id, e => e.textContent),/Alex|Avery|AL-02/);
  }
  await page.click('#setup-toggle');
  await open('activity');
  await page.waitForSelector('.tl-empty');
  assert.equal(await page.$eval('#audit-raw', e => JSON.parse(e.textContent).body.length),0);
  assert.deepEqual(errors,[]);
  console.log('Lab browser checks passed: intro, lab picker, help boxes, CRM observations, allocation red/green, send roles, event replay, Lab 04 reservation flow, 4 viewports, mobile presets, inbox isolation, keyboard, theme change and stale-response protection.');
} finally {
  if(browser)await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
