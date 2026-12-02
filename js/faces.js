// OpenBook faces: classic Wojak meme images (third-party memes, see assets/memes/SOURCES.md).
// OB.face(mood) returns an <img> for that mood.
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
  };
  OB.face = function (mood = 'calm') {
    const file = FILES[mood] || FILES.calm;
    return `<img class="face face-${mood}" src="assets/memes/${file}.png" alt="" draggable="false" decoding="async">`;
  };
})(window.OB = window.OB || {});
