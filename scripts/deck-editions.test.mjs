import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { studentEdition, instructorEdition } from './deck-editions.mjs';

const deck = `---
marp: true
footer: "Lesson 9"
---

<!-- _class: lead -->

# Title

---

<!-- _class: instructor -->

# Timing plan

---

# Student slide

<!--
Say this: the note text, with a colon.
-->
`;

test('student edition drops instructor slides and notes, keeps directives', () => {
  const s = studentEdition(deck);
  assert.ok(s.includes('<!-- _class: lead -->'));
  assert.ok(!s.includes('Timing plan'));
  assert.ok(!s.includes('Say this'));
  assert.ok(s.includes('# Student slide'));
});

test('instructor edition keeps everything and adds the how-to slide', () => {
  const i = instructorEdition(deck);
  assert.ok(i.includes('Timing plan') && i.includes('Say this'));
  assert.ok(i.includes('footer: "Instructor edition · Lesson 9"'));
  assert.ok(i.indexOf('how to present') > i.indexOf('# Title'));
});

test('no course deck leaks instructor material into the student edition', async () => {
  for (const name of (await readdir('decks')).filter(n => n.endsWith('.md'))) {
    const s = studentEdition(await readFile('decks/' + name, 'utf8'));
    assert.ok(!/_class:[^>]*instructor/.test(s), name);
    assert.ok(!/<!--(?!\s*_?\w+\s*:[^\n]*-->)/.test(s), name + ': note left in student edition');
  }
});

test('Windows line endings (CRLF) split the same way', () => {
  const s = studentEdition(deck.replace(/\n/g, '\r\n'));
  assert.ok(!s.includes('Timing plan') && s.includes('# Student slide'));
});

test('Lab 04 planted defects stay in instructor material', async () => {
  const key = await readFile('instructor/ANSWER_KEY.md', 'utf8');
  const table = key.slice(key.indexOf('| Required area |'), key.indexOf('What stays unresolved'));
  const answers = table.split(/\r?\n/).slice(2).filter(r => r.startsWith('|')).map(row => row.split('|')[2].trim().slice(0, 40));
  assert.equal(answers.length, 7, 'one Candidate A entry per required area');
  const reveal = /Candidate A[^.\n|]{0,80}\b(twice|two (seats|holds)|double[- ]books?|treat(s|ed)?[^.\n|]{0,30}as paid|still gets|Beacon concierge|another organi[sz]ation can|hidden|not announced|no (line|entry|record) for the undo)\b/i;
  const files = [
    ...(await readdir('labs')).map(f => 'labs/' + f), ...(await readdir('walkthroughs')).map(f => 'walkthroughs/' + f),
    ...(await readdir('lessons')).map(f => 'lessons/' + f), ...(await readdir('templates')).map(f => 'templates/' + f),
    'scripts/charter-page.html', 'site/charter.js', 'sandbox/index.html', 'sandbox/app.js', 'LAB_SETUP.md', 'README.md'
  ];
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    for (const a of answers) assert.ok(!text.includes(a), file + ' contains an answer-key entry: ' + a);
    assert.ok(!reveal.test(text), file + ' describes a planted Candidate A defect');
  }
  for (const name of (await readdir('decks')).filter(n => n.endsWith('.md'))) {
    const s = studentEdition(await readFile('decks/' + name, 'utf8'));
    for (const a of answers) assert.ok(!s.includes(a), name + ' student edition contains an answer-key entry');
    assert.ok(!reveal.test(s) && !s.includes('ANSWER_KEY'), name + ' student edition points at planted defects');
  }
  assert.ok(reveal.test('Candidate A treats a failed deposit as paid'), 'pattern still detects a leak');
});
