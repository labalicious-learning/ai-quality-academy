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
