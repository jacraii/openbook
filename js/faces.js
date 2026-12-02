// OpenBook faces: original doodles in the classic bald-meme-guy style, drawn for this project (MIT).
// OB.face(mood) returns an SVG string. Moods: calm, smug, cry, sweat, shades, rage.
(function (OB) {
  'use strict';
  const INK = '#1d140b';

  // bust: shoulders and neck first, so the head sits on top
  const body = `
    <path class="skin" d="M6 150c2-20 14-30 34-33l8-9h34l6 9c20 3 32 13 34 33z"/>
    <path class="ln thin" d="M50 112c2 6 8 10 16 10s14-4 16-10"/>`;
  const head = `
    <path class="skin" d="M33 28c9-18 47-22 62-3 10 13 9 35 6 52-2 16-8 28-20 34-14 7-34 5-44-6-10-11-12-26-12-42 0-13 2-25 8-35z"/>
    <path class="ln" d="M33 60c-9-5-15 3-12 11 2 6 7 8 12 6"/>
    <path class="ln thin" d="M27 66c2-2 5-1 6 2"/>
    <path class="ln thin" d="M50 21c9-3 20-3 29 0M55 27c7-2 14-2 20 0"/>`;

  const eyes = {
    calm: `<path class="ln" d="M50 55q6-3 12 0M74 53q6-3 12 0"/><circle class="ink" cx="56" cy="57" r="2.2"/><circle class="ink" cx="80" cy="55" r="2.2"/>
           <path class="ln thin" d="M50 61q6 4 12 0M74 59q6 4 12 0M51 65q5 2 10 0M75 63q5 2 10 0"/><path class="ln" d="M48 48l14-2M73 45l14 2"/>`,
    smug: `<path class="ln" d="M50 56q6-3 12 0M74 54q6-3 12 0"/><path class="ln" d="M51 56q5 3 10 0M75 54q5 3 10 0"/>
           <circle class="ink" cx="57" cy="57" r="1.8"/><circle class="ink" cx="81" cy="55" r="1.8"/><path class="ln" d="M48 48l15-3M73 44l15 3"/>`,
    cry: `<path class="ln" d="M50 56q6 5 12 0M74 54q6 5 12 0"/><path class="ln" d="M47 44l15 5M88 43l-15 5"/>
          <path class="tear" d="M54 60c-4 12-2 26 2 40M82 58c4 10 6 22 4 34"/>`,
    sweat: `<path class="ln" d="M50 54q6-4 12 0M74 52q6-4 12 0"/><circle class="ink" cx="58" cy="55" r="2.4"/><circle class="ink" cx="82" cy="53" r="2.4"/>
            <path class="ln thin" d="M51 62q5 3 10 0M75 60q5 3 10 0"/><path class="ln" d="M47 47l15-4M73 43l15 4"/>
            <path class="drop" d="M97 30c-4 7-5 11-2 13s7 0 6-4-2-5-4-9z"/>`,
    shades: `<path class="ink" d="M44 48h22l-2 11c-1 4-4 6-8 6h-4c-5 0-8-3-8-7zM70 47h22l-2 11c-1 4-4 6-8 6h-4c-5 0-8-3-8-7z"/>
             <path class="ln" d="M66 50h4M42 49l-8-2"/><path class="glint" d="M49 51l5 0M75 50l5 0"/>`,
    rage: `<path class="ln" d="M50 56q6-3 12 0M74 54q6-3 12 0"/><circle class="red" cx="56" cy="57" r="3"/><circle class="red" cx="80" cy="55" r="3"/>
           <path class="ln" d="M47 46l16 6M89 45l-16 6"/><path class="ln thin" d="M92 26l6-4M96 32l7-1M88 22l3-6"/>`,
  };

  const nose = `<path class="ln" d="M68 58c-2 9-5 15-1 19-3 2-8 1-10-2"/><path class="ln thin" d="M64 84q4 1 8 0"/>`;

  // the long gap between nose and mouth is what makes it read as the meme guy
  const mouth = {
    calm: `<path class="ln" d="M57 96q11-3 22 1"/>`,
    smug: `<path class="ln" d="M56 95q13 5 25-6"/><path class="ln thin" d="M79 88l4-2"/>`,
    cry: `<path class="mouth" d="M55 99q12-14 26 0q-12 8-26 0z"/>`,
    sweat: `<path class="ln" d="M57 97q5-3 10 0t10 0"/>`,
    shades: `<path class="ln" d="M56 94q13 7 26-4"/>`,
    rage: `<path class="mouth" d="M54 92h28v6q-14 6-28 0z"/><path class="teeth" d="M56 93h24v3H56z"/>`,
  };

  const cache = {};
  OB.face = function (mood = 'calm') {
    if (!eyes[mood]) mood = 'calm';
    if (!cache[mood]) {
      cache[mood] = `<svg class="face face-${mood}" viewBox="4 8 120 142" role="img" aria-label="${mood} face">
        <style>
          .face .skin{fill:#fffdf7;stroke:${INK};stroke-width:3;stroke-linejoin:round}
          .face .ln{fill:none;stroke:${INK};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
          .face .thin{stroke-width:1.6;opacity:.75}
          .face .ink{fill:${INK}}
          .face .red{fill:#e2343b;stroke:${INK};stroke-width:1.5}
          .face .tear{fill:none;stroke:#5bb6ff;stroke-width:6;stroke-linecap:round;opacity:.9}
          .face .drop{fill:#8fd3ff;stroke:${INK};stroke-width:1.6}
          .face .mouth{fill:#7a1e22;stroke:${INK};stroke-width:2.6;stroke-linejoin:round}
          .face .teeth{fill:#fff}
          .face .glint{stroke:#fff;stroke-width:2;stroke-linecap:round;opacity:.8}
        </style>
        ${body}${head}${eyes[mood]}${nose}${mouth[mood]}
      </svg>`;
    }
    return cache[mood];
  };
})(window.OB = window.OB || {});
