// OpenBook faces: classic Wojak meme images (third-party memes, see assets/memes/SOURCES.md).
// OB.face(mood) returns an <img>; OB.courseFace(course) picks the Wojak that "plays" that opening.
(function (OB) {
  'use strict';
  const FILES = {
    calm: 'calm',         // the classic "feels guy": default
    happy: 'happy',       // correct move
    smug: 'smug',         // on a streak
    sweat: 'facepalm',    // used a hint
    cry: 'cry',           // blunder
    sad: 'sad',           // crying quietly
    rage: 'rage',         // streak broken
    shades: 'shades',     // brilliant move
    chad: 'chad',         // perfect line, checkmate
    npc: 'npc',           // your opponent
    brainlet: 'brainlet', // puzzles round gone wrong
    bigbrain: 'bigbrain', // puzzles round aced
    doomer: 'doomer',     // time's up
    pointing: 'pointing', // new best score
    tired: 'tired',       // reviews piling up
    fire: 'fire',         // on fire: a long streak
  };
  OB.face = function (mood = 'calm') {
    const file = FILES[mood] || FILES.calm;
    return `<img class="face face-${mood}" src="assets/memes/${file}.png" alt="" draggable="false" decoding="async" loading="lazy">`;
  };

  // which Wojak plays which opening (just for fun)
  const BY_COURSE = {
    london: 'npc', jobava: 'npc', colle: 'npc', kia: 'npc', alapin: 'npc',
    'kings-gambit': 'chad', evans: 'chad', 'two-knights-white': 'chad', 'counter-caro': 'chad', 'counter-french': 'chad',
    'smith-morra': 'rage', halloween: 'rage', danish: 'rage', kid: 'rage', dutch: 'rage', benoni: 'rage', traxler: 'rage',
    ruy: 'bigbrain', catalan: 'bigbrain', grunfeld: 'bigbrain', najdorf: 'bigbrain', nimzo: 'bigbrain',
    sicilian: 'fire', 'accel-dragon': 'fire',
    italian: 'happy', scotch: 'happy', 'four-knights': 'happy', 'bishops-opening': 'happy', qga: 'happy',
    vienna: 'smug', english: 'smug', reti: 'smug', 'queens-gambit': 'smug', scandinavian: 'smug', alekhine: 'smug', pirc: 'smug',
    'counter-scandinavian': 'smug', 'counter-english': 'smug',
    caro: 'calm', slav: 'calm', qgd: 'calm', tarrasch: 'calm', 'counter-e4-e5': 'calm',
    french: 'doomer', petroff: 'tired', philidor: 'tired',
    budapest: 'rage', 'grand-prix': 'rage', benko: 'chad', sveshnikov: 'bigbrain', 'queens-indian': 'calm', modern: 'smug', bird: 'shades', stonewall: 'npc',
    'counter-london': 'pointing', 'counter-vienna': 'shades',
  };
  OB.courseFace = function (c) {
    if (BY_COURSE[c.id]) return BY_COURSE[c.id];
    if (c.kind === 'trap') return 'shades';
    if (c.custom) return 'happy';
    return c.level === 'Spicy' ? 'rage' : c.level === 'Advanced' ? 'bigbrain' : 'calm';
  };
})(window.OB = window.OB || {});
