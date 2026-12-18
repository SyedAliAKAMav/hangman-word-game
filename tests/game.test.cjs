// Run with: node --test tests/game.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the actual inline game rules without a browser or extra dependencies.
// Stop before UI functions; index.html remains a standalone playable file.
const html = readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Game script is present');
const boundary = script.indexOf('function start()');
assert.ok(boundary > 0, 'UI boundary is present');
const { guess, WORDS } = vm.runInNewContext(
  script.slice(0, boundary) + '\n({ guess, WORDS });',
  { localStorage: { getItem: () => null } }
);

const fresh = (word = 'APPLE') => ({
  word, guessed: [], errors: 0, status: 'playing'
});

test('correct guesses reveal repeated letters without costing a chance', () => {
  const state = fresh();
  const next = guess(state, 'P');
  assert.equal(next.errors, 0);
  assert.equal([...next.word].filter(c => next.guessed.includes(c)).length, 2);
  assert.equal(state.guessed.length, 0, 'original state is unchanged');
});

test('wrong guesses cost exactly one chance', () => {
  const next = guess(fresh(), 'Z');
  assert.equal(next.errors, 1);
  assert.equal(next.status, 'playing');
});

test('repeated guesses do not change the game state', () => {
  const correct = guess(fresh(), 'P');
  const wrong = guess(fresh(), 'Z');
  assert.equal(guess(correct, 'P'), correct);
  assert.equal(guess(wrong, 'Z'), wrong);
});

test('invalid inputs are ignored', () => {
  const state = fresh();
  for (const letter of ['', '1', 'AB', 'a', ' ']) {
    assert.equal(guess(state, letter), state);
  }
});

test('guessing every unique letter wins the round', () => {
  const won = [...'APLE'].reduce(guess, fresh());
  assert.equal(won.status, 'won');
  assert.equal(won.errors, 0);
});

test('six distinct wrong letters lose the round', () => {
  const five = [...'BCDFG'].reduce(guess, fresh());
  assert.equal(five.status, 'playing');
  const lost = guess(five, 'H');
  assert.equal(lost.errors, 6);
  assert.equal(lost.status, 'lost');
});

test('finished rounds ignore further input', () => {
  const won = [...'APLE'].reduce(guess, fresh());
  const lost = [...'BCDFGH'].reduce(guess, fresh());
  assert.equal(guess(won, 'Z'), won);
  assert.equal(guess(lost, 'A'), lost);
});

test('every difficulty has a unique, playable word bank', () => {
  const seen = new Set();
  for (const level of ['easy', 'medium', 'hard']) {
    assert.ok(WORDS[level].length >= 6);
    for (const [word, category, clue] of WORDS[level]) {
      assert.match(word, /^[A-Z]+$/);
      assert.ok(category.trim() && clue.trim());
      assert.ok(!seen.has(word), 'duplicate word: ' + word);
      seen.add(word);
      const won = [...new Set(word)].reduce(guess, fresh(word));
      assert.equal(won.status, 'won');
    }
  }
});
