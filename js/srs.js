// OpenBook spaced repetition: FSRS (Free Spaced Repetition Scheduler, v4.5 default weights).
// Each line is a card. A card remembers:
//   stability  S = days until your chance of remembering drops to 90%
//   difficulty D = 1 (easy) .. 10 (hard)
// After you play a line we grade it, update S and D, and schedule the next review for when
// recall is predicted to fall to 90%. Lines you know well come back rarely, shaky ones soon.
(function (OB) {
  'use strict';

  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5;
  const FACTOR = 19 / 81; // makes recall exactly 90% after S days
  const DAY = 86400000;
  const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4;

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const initDifficulty = g => clamp(W[4] - (g - 3) * W[5], 1, 10);
  const recall = (elapsedDays, S) => Math.pow(1 + FACTOR * elapsedDays / S, DECAY);

  function nextDifficulty(D, g) {
    const d = D - W[6] * (g - 3);
    return clamp(W[7] * initDifficulty(GOOD) + (1 - W[7]) * d, 1, 10); // drift back toward average
  }

  function stabilityAfterRecall(D, S, R, g) {
    const hard = g === HARD ? W[15] : 1;
    const easy = g === EASY ? W[16] : 1;
    return S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hard * easy);
  }

  function stabilityAfterForget(D, S, R) {
    return Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
  }

  // Grade a finished line from how it went.
  function gradeFrom({ mistakes, hints }) {
    if (mistakes >= 2) return AGAIN;
    if (mistakes === 1 || hints > 0) return HARD;
    return GOOD;
  }

  // card: { S, D, due, reps, lapses, last } or undefined for a new card
  function review(card, grade, now = Date.now()) {
    let S, D;
    if (!card || !card.reps) {
      S = W[grade - 1];
      D = initDifficulty(grade);
    } else {
      const elapsed = Math.max(0, (now - card.last) / DAY);
      const R = recall(elapsed, card.S);
      D = nextDifficulty(card.D, grade);
      S = grade === AGAIN ? stabilityAfterForget(card.D, card.S, R) : stabilityAfterRecall(card.D, card.S, R, grade);
    }
    // A forgotten line comes back in 10 minutes in the same session; otherwise wait about S days.
    const wait = grade === AGAIN ? 10 * 60000 : Math.max(1, Math.round(S)) * DAY;
    return {
      S, D,
      due: now + wait,
      reps: (card && card.reps || 0) + 1,
      lapses: (card && card.lapses || 0) + (grade === AGAIN ? 1 : 0),
      last: now,
    };
  }

  const isDue = (card, now = Date.now()) => !!card && card.due <= now;

  // Plain-words description of when a card comes back.
  function whenLabel(card, now = Date.now()) {
    if (!card) return 'new';
    const ms = card.due - now;
    if (ms <= 0) return 'due now';
    const m = Math.round(ms / 60000);
    if (m < 60) return `in ${m} min`;
    const h = Math.round(ms / 3600000);
    if (h < 24) return `in ${h} h`;
    const d = Math.round(ms / DAY);
    return d === 1 ? 'tomorrow' : `in ${d} days`;
  }

  OB.srs = { review, gradeFrom, isDue, whenLabel, recall, AGAIN, HARD, GOOD, EASY };
})(typeof window !== 'undefined' ? (window.OB = window.OB || {}) : (globalThis.OB = globalThis.OB || {}));
