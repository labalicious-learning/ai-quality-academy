// Lab 04 reservation simulation. Candidate A (buggy) contains intentional teaching defects.
// See instructor/ANSWER_KEY.md. Nothing here moves money or sends real messages.
import {contacts} from './domain.mjs';

export const EVENT = {
  id: 'EV-01', tenant: 'Atlas', name: 'Spring Community Festival',
  date: 'Saturday, May 15 · 10:00 a.m.–4:00 p.m.', venue: 'Riverside Park Pavilion (fictional)',
  capacity: 20, startingTaken: 17
};

export function freshState() {
  return {taken: EVENT.startingTaken, reservations: [], inbox: {}, audit: [], next: 2, clock: 0};
}

const who = (role, tenant) => role.charAt(0).toUpperCase() + role.slice(1) + ' · ' + tenant;
function log(state, role, tenant, action, record, detail) {
  state.clock++;
  state.audit.push({seq: state.clock, org: EVENT.tenant, actor: who(role, tenant), action, record, detail});
}
const eventContacts = () => contacts.filter(c => c.tenant === EVENT.tenant);
const view = state => ({
  event: {...EVENT, seatsLeft: EVENT.capacity - state.taken},
  customers: eventContacts().map(({id, name, consent}) => ({id, name, consent})),
  reservations: state.reservations
});

export function eventDetail(state, tenant, mode) {
  if (mode === 'fixed' && tenant !== EVENT.tenant) return {status: 404, body: {error: 'No event found for this organization'}};
  return {status: 200, body: view(state)};
}

function mayAct(role, tenant, mode) {
  if (role !== 'concierge') return false;
  return mode === 'fixed' ? tenant === EVENT.tenant : true;
}
const refused = () => ({status: 403, body: {allowed: false, error: 'Only a concierge from the event\'s organization can do this in this build'}});

export function reserve(state, {contactId}, role, tenant, mode) {
  if (!mayAct(role, tenant, mode)) return refused();
  const contact = eventContacts().find(c => c.id === contactId);
  if (!contact) return {status: 404, body: {error: 'Customer not found for this event'}};
  if (mode === 'fixed') {
    const existing = state.reservations.find(r => r.contactId === contactId && ['deposit pending', 'deposit failed', 'reserved'].includes(r.status));
    if (existing) return {status: 200, body: {...existing, duplicate: true}};
  }
  if (state.taken >= EVENT.capacity) return {status: 409, body: {error: 'No seats left'}};
  state.taken++;
  const r = {id: 'AL-' + String(state.next++).padStart(2, '0'), contactId, customer: contact.name, status: 'deposit pending', deposit: 'waiting', update: 'not sent yet'};
  state.reservations.push(r);
  log(state, role, tenant, 'Seat held, waiting for deposit', r.id, contact.name);
  return {status: 201, body: r};
}

export function confirmDeposit(state, id, {outcome}, role, tenant, mode) {
  if (!mayAct(role, tenant, mode)) return refused();
  const r = state.reservations.find(x => x.id === id);
  if (!r) return {status: 404, body: {error: 'Reservation not found'}};
  if (!['received', 'failed', 'delayed'].includes(outcome)) return {status: 400, body: {error: 'outcome must be received, failed or delayed'}};
  if (!['deposit pending', 'deposit failed'].includes(r.status)) return {status: 409, body: {error: 'This reservation is ' + r.status}};
  const paid = mode === 'fixed' ? outcome === 'received' : true;
  if (!paid) {
    if (outcome === 'failed') r.status = 'deposit failed';
    r.deposit = outcome === 'failed' ? 'failed' : 'still processing';
    log(state, role, tenant, outcome === 'failed' ? 'Deposit failed; not reserved' : 'Deposit still processing; not reserved', r.id, r.customer);
    return {status: 200, body: r};
  }
  r.status = 'reserved'; r.deposit = 'paid';
  log(state, role, tenant, 'Deposit marked paid; seat reserved', r.id, r.customer);
  const contact = contacts.find(c => c.id === r.contactId);
  if (mode === 'buggy' || contact.consent) {
    (state.inbox[r.contactId] ||= []).push({id: 'MSG-' + state.clock, subject: 'Your seat is reserved: ' + EVENT.name,
      body: 'Hi ' + contact.name.split(' ')[0] + ', your seat ' + r.id + ' at ' + EVENT.name + ' is reserved. ' + EVENT.date + ', ' + EVENT.venue + '.',
      from: 'Atlas events team', reservation: r.id});
    r.update = 'sent';
    log(state, role, tenant, 'Customer update sent', r.id, r.customer);
  } else {
    r.update = 'not sent: customer opted out';
    log(state, role, tenant, 'Customer update not sent: opted out of messages', r.id, r.customer);
  }
  return {status: 200, body: r};
}

export function undo(state, id, role, tenant, mode) {
  if (!mayAct(role, tenant, mode)) return refused();
  const r = state.reservations.find(x => x.id === id);
  if (!r) return {status: 404, body: {error: 'Reservation not found'}};
  if (r.status === 'cancelled') return {status: 409, body: {error: 'Already undone'}};
  r.status = 'cancelled'; state.taken--;
  if (mode === 'fixed') log(state, role, tenant, 'Reservation undone; seat released', r.id, r.customer);
  return {status: 200, body: r};
}

export function inbox(state, contactId, tenant = EVENT.tenant) {
  if (!contacts.some(c => c.tenant === tenant && c.id === contactId)) return [];
  return state.inbox[contactId] || [];
}
export const audit = (state, tenant) => state.audit.filter(a => a.org === tenant).slice().reverse();
