// Word Alchemy — boot, game state machine, and the deterministic
// screenshot states (?shot=start|play|end). One game is 10 fusion attempts:
// pick two tiles, fuse them into a real compound word, score, repeat.

import { COMPOUNDS, PARTS, fuseWords, dealHand, drawTile, mulberry32 } from './words.js';
import { renderAll, flashFuse } from './render.js';
import { makeInput } from './input.js';
import { makeAudio } from './audio.js';

const ROUNDS = 10;
const HAND_SIZE = 8;
const SHOT_SEED = 7;

const input = makeInput();
const audio = makeAudio();
const params = new URLSearchParams(window.location.search);
const SHOT = params.get('shot');

const state = {
  phase: 'menu', // menu | playing | over
  hand: [],      // { text, fused } tiles
  selected: [],  // picked tile indexes, at most two
  attempts: 0,   // fusions tried, out of ROUNDS
  score: 0,
  streak: 0,
  best: [],      // { word, points } fusions, best first
  grimoire: new Set(),
  feedback: 'Pick two tiles — or press 1-8, then Enter.',
  feedbackKind: '',
  lastFuse: null, // { word, points } of the latest fusion, shown in the stage
  random: mulberry32(Date.now() % 2147483647),
  frozen: false, // screenshot states hold one frame
};

function freshHand(seed) {
  const random = mulberry32(seed);
  state.random = random;
  state.hand = dealHand(random, HAND_SIZE).map((text) => ({ text, fused: false }));
}

function startGame(seed) {
  freshHand(seed ?? (Date.now() % 2147483647));
  state.phase = 'playing';
  state.selected = [];
  state.attempts = 0;
  state.score = 0;
  state.streak = 0;
  state.best = [];
  state.grimoire = new Set();
  state.lastFuse = null;
  state.feedback = 'Round 1 of 10 — pick two tiles that make one real word.';
  state.feedbackKind = '';
  audio.unlock();
  renderAll(state);
}

function pickTile(index) {
  if (state.phase !== 'playing' || state.frozen) return;
  if (index < 0 || index >= state.hand.length) return;
  const at = state.selected.indexOf(index);
  if (at >= 0) {
    state.selected.splice(at, 1);
    audio.click();
    renderAll(state);
    return;
  }
  if (state.selected.length >= 2) state.selected.shift();
  state.selected.push(index);
  audio.click();
  if (state.selected.length === 2) attemptFuse();
  renderAll(state);
}

function attemptFuse() {
  const [i, j] = state.selected;
  if (i === undefined || j === undefined) return;
  const a = state.hand[i].text;
  const b = state.hand[j].text;
  const word = fuseWords(a, b);
  state.attempts += 1;
  if (word !== null) {
    const points = 10 * word.length + 5 * state.streak;
    state.streak += 1;
    state.score += points;
    state.grimoire.add(word);
    state.best.push({ word, points });
    state.lastFuse = { word, points };
    state.feedback = `${a} + ${b} = ${word}! +${points} points.`;
    state.feedbackKind = 'good';
    // The fused word replaces the two tiles; one fresh tile keeps the hand full.
    const fused = { text: word, fused: true };
    const keep = state.hand.filter((_, k) => k !== i && k !== j);
    keep.splice(Math.min(i, j), 0, fused);
    keep.push({ text: drawTile(state.random, keep.map((t) => t.text)), fused: false });
    state.hand = keep;
    audio.fuse();
    flashFuse();
  } else {
    state.streak = 0;
    state.score = Math.max(0, state.score - 5);
    state.lastFuse = null;
    state.feedback = `${a} + ${b} is not a word — minus 5. Look for a real compound.`;
    state.feedbackKind = 'bad';
    audio.fizzle();
  }
  state.selected = [];
  if (state.attempts >= ROUNDS) {
    state.phase = 'over';
    audio.finish();
  }
  renderAll(state);
}

// Deterministic screenshot states: set the game up mid-action and hold it.
function applyShot(shot) {
  if (shot === 'start') {
    freshHand(SHOT_SEED);
    state.phase = 'menu';
    state.feedback = 'Pick two tiles — or press 1-8, then Enter.';
    state.frozen = true;
    renderAll(state);
    return;
  }
  if (shot === 'play') {
    freshHand(SHOT_SEED);
    state.phase = 'playing';
    state.attempts = 3;
    state.score = 380;
    state.streak = 2;
    state.grimoire = new Set(['RAINBOW', 'FIREFLY', 'SUNFLOWER']);
    state.best = [
      { word: 'SUNFLOWER', points: 130 },
      { word: 'FIREFLY', points: 120 },
      { word: 'RAINBOW', points: 110 },
    ];
    // Force FIRE + FLY into the hand and show them picked, mid-fusion.
    state.hand[0] = { text: 'FIRE', fused: false };
    state.hand[1] = { text: 'FLY', fused: false };
    state.selected = [0, 1];
    state.lastFuse = { word: 'FIREFLY', points: 130 };
    state.feedback = 'FIRE + FLY = FIREFLY! +130 points.';
    state.feedbackKind = 'good';
    state.frozen = true;
    renderAll(state);
    flashFuse();
    return;
  }
  if (shot === 'end') {
    freshHand(SHOT_SEED);
    state.phase = 'over';
    state.attempts = 10;
    state.score = 1240;
    state.streak = 0;
    state.grimoire = new Set(['RAINBOW', 'FIREFLY', 'SUNFLOWER', 'BUTTERFLY', 'MOONLIGHT', 'WATERFALL', 'BOOKMARK', 'CROSSWORD']);
    state.best = [
      { word: 'SUNFLOWER', points: 140 },
      { word: 'WATERFALL', points: 135 },
      { word: 'BUTTERFLY', points: 130 },
      { word: 'CROSSWORD', points: 125 },
      { word: 'MOONLIGHT', points: 120 },
    ];
    state.feedback = 'Game over — 8 compounds forged.';
    state.feedbackKind = '';
    state.frozen = true;
    renderAll(state);
  }
}

// Test hook: the play-test reads game state from here.
window.__alchemy = state;

document.getElementById('start-btn').addEventListener('click', () => startGame());
document.getElementById('again-btn').addEventListener('click', () => startGame());
document.getElementById('how-btn').addEventListener('click', () => {
  if (state.phase === 'playing') state.phase = 'menu';
  renderAll(state);
});
document.getElementById('fuse-btn').addEventListener('click', () => attemptFuse());
document.getElementById('clear-btn').addEventListener('click', () => {
  state.selected = [];
  renderAll(state);
});
window.addEventListener('alchemy:pick', (event) => pickTile(event.detail));
window.addEventListener('alchemy:fuse', () => attemptFuse());
window.addEventListener('alchemy:clear', () => {
  state.selected = [];
  renderAll(state);
});
window.addEventListener('alchemy:restart', () => startGame());
window.addEventListener('alchemy:mute', () => audio.toggleMute());
document.getElementById('game').addEventListener('click', () => audio.unlock());

if (SHOT) {
  applyShot(SHOT);
} else {
  freshHand(Date.now() % 2147483647);
  renderAll(state);
}
