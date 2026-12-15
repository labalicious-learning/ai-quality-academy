import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {contacts, contactDetail, canSend, allocation, ingest} from './domain.mjs';
import {freshState, eventDetail, reserve, confirmDeposit, undo, inbox, audit} from './reservations.mjs';

// The practice app's page and local assets. Nothing else is served from disk.
const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.css': ['app.css', 'text/css; charset=utf-8'],
  '/festival.svg': ['festival.svg', 'image/svg+xml'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8']
};

export function createServer() {
  // Separate in-memory state for the two candidates; no external calls.
  const events = {buggy:{Atlas:[], Beacon:[]}, fixed:{Atlas:[], Beacon:[]}};
  const bookings = {buggy:freshState(), fixed:freshState()};
  return http.createServer(async (req,res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const mode = url.searchParams.get('mode') === 'fixed' ? 'fixed' : 'buggy';
    const tenant = url.searchParams.get('tenant') === 'Beacon' ? 'Beacon' : 'Atlas';
    const role = url.searchParams.get('role') || 'staff';
    const json = (status,body) => {res.writeHead(status, {'Content-Type':'application/json','Cache-Control':'no-store'}); res.end(JSON.stringify(body));};
    const reply = result => json(result.status, result.body);
    const readBody = async () => {
      let raw='';
      for await (const chunk of req) {raw+=chunk; if(raw.length>10000) throw new Error('too large');}
      return raw ? JSON.parse(raw) : {};
    };
    // Training identity is a selector, not authentication. Loopback only.
    try {
      const p = url.pathname;
      const step = p.match(/^\/api\/reservations\/([\w-]+)\/(deposit|undo)$/);
      const methods = p === '/api/events' ? ['GET','POST'] :
        p.startsWith('/api/contacts/') ? ['GET','PATCH'] :
        p === '/api/reservations' || p === '/api/practice/reset' || step ? ['POST'] :
        [...Object.keys(files), '/api/health', '/api/contacts', '/api/send', '/api/allocation', '/api/event', '/api/inbox', '/api/audit'].includes(p) ? ['GET'] : null;
      if (methods && !methods.includes(req.method)) {
        res.setHeader('Allow', methods.join(', '));
        return json(405,{error:'method not supported; no action performed'});
      }
      if (files[p]) {
        const [name, type] = files[p];
        res.writeHead(200, {'Content-Type':type, 'Cache-Control':'no-store'});
        return res.end(await readFile(new URL('./'+name,import.meta.url)));
      }
      if (p === '/api/health') return json(200,{mode, build:mode+'-candidate-1'});
      if (p === '/api/contacts') return json(200,contacts.filter(c=>c.tenant===tenant));
      if (p.startsWith('/api/contacts/')) {
        const c = contactDetail(p.split('/').pop(),tenant,mode);
        if (req.method === 'PATCH') return json(c && role==='owner' ? 200:403,{allowed:!!c && role==='owner', persisted:false});
        return json(c?200:404,c || {error:'not found'});
      }
      if (p === '/api/send') return json(canSend(role,mode)?200:403,{allowed:canSend(role,mode), sent:false, destination:'local simulation'});
      if (p === '/api/allocation') {const a=allocation(mode); return json(a.status,a.body);}
      if (p === '/api/events' && req.method === 'GET') return json(200,events[mode][tenant]);
      if (p === '/api/events' && req.method === 'POST') {
        const e=await readBody();
        if(!e.messageId || typeof e.consent!=='boolean' || typeof e.confidence!=='number') return json(400,{error:'messageId, consent:boolean, confidence:number required'});
        const result=ingest(events[mode][tenant],e,mode); return json(result.status,result.body);
      }
      // Lab 04: event page, reservation, deposit, customer update and activity log.
      const state = bookings[mode];
      if (p === '/api/event') return reply(eventDetail(state,tenant,mode));
      if (p === '/api/reservations') return reply(reserve(state,await readBody(),role,tenant,mode));
      if (step && step[2] === 'deposit') return reply(confirmDeposit(state,step[1],await readBody(),role,tenant,mode));
      if (step && step[2] === 'undo') return reply(undo(state,step[1],role,tenant,mode));
      if (p === '/api/inbox') return json(200,inbox(state,url.searchParams.get('contact'),tenant));
      if (p === '/api/audit') return json(200,audit(state,tenant));
      if (p === '/api/practice/reset') {bookings[mode]=freshState(); return json(200,{reset:true});}
      return json(404,{error:'not found'});
    } catch (error) {return json(error.message==='too large'?413:400,{error:error.message==='too large'?'too large':'invalid training request'});}
  });
}
if(process.argv[1]===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.ACADEMY_PORT || 4178);
  createServer().listen(port,'127.0.0.1',()=>console.log('Academy lab: http://127.0.0.1:'+port));
}
