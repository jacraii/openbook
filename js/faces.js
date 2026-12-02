// OpenBook faces: meme doodles in the classic Wojak style, redrawn by hand for this project (MIT).
// OB.face(mood) returns an SVG string.
//   calm   - the classic "feels guy"         sweat  - nervous, sweating
//   cry    - screaming, crying, glasses        smug   - half-lidded smirk
//   shades - the bearded "Yes" chad (profile)  rage   - red-faced and furious
// A turbulence filter makes the lines wobble like an MS Paint drawing.
(function (OB) {
  'use strict';
  const INK = '#151515';
  const SKIN = '#fdfcfa';

  // shared bust: shoulders + neck, then the head on top
  const BODY = `<path class="sk" d="M10 200c4-16 26-24 52-30 4-8 4-17 2-26l66 2c0 10 2 19 9 26 26 5 48 13 53 28z"/>
    <path class="th" d="M76 184q7-5 14 0M112 184q7-5 14 0M100 172q4 3 8 0"/>`;
  const HEAD = (fill = SKIN) => `<path class="sk" style="fill:${fill}" d="M64 150C48 132 42 104 46 80 50 46 74 24 106 24c34 0 54 26 52 60-1 24-8 44-20 58-10 10-22 16-36 16-14 0-26-2-38-8z"/>
    <path class="ln" d="M50 84c-13-4-17 16-2 22"/><path class="th" d="M46 90c3 0 5 3 4 7"/>`;
  const NOSE = `<path class="ln" d="M108 86c0 12-2 22-4 30-6-2-10 2-7 6 3 3 9 2 13 0"/><path class="th" d="M117 120c2 2 1 4-2 4"/>`;
  const WRINKLES = `<path class="th" d="M80 50c12-4 26-4 40-1 8 1 14 3 18 5M84 58c12-3 26-3 40 0M92 66c8-2 18-2 26 0"/>`;

  const PARTS = {
    calm: () => BODY + HEAD() + WRINKLES + `
      <path class="ln" d="M78 78c8-4 16-5 24-2M114 74c8-2 16-2 24 2"/>
      <path class="ln" d="M80 88c6-5 16-5 22-1M114 86c6-5 16-5 22-1"/>
      <path class="ink" d="M90 85c6-1 10 1 11 3-3 3-9 3-11 1zM125 83c6-1 10 1 11 3-4 3-9 3-11 1z"/>
      <path class="th" d="M82 90c6 3 14 3 19 0M116 89c6 2 14 2 19-1M84 97c5 3 11 3 15 0M118 95c5 3 11 3 15 0"/>
      ${NOSE}<path class="th" d="M134 104c0 8-2 14-6 18"/>
      <path class="ln" d="M92 137c8-4 20-4 30-1"/><path class="th" d="M102 144c4 1 8 1 12 0M98 152c4 2 10 2 14 0"/>`,

    smug: () => BODY + HEAD() + WRINKLES + `
      <path class="ln" d="M78 80c8-3 16-3 24 0M114 77c8-2 16-1 24 2"/>
      <path class="ln" d="M80 92c7-3 15-3 22 0M114 90c7-3 15-3 22 0"/>
      <path class="ink" d="M84 92c5 0 10 0 14 1-2 3-11 3-14-1zM118 90c5 0 10 0 14 1-2 3-11 3-14-1z"/>
      <path class="th" d="M84 97c5 2 11 2 15 0M118 95c5 2 11 2 15 0"/>
      ${NOSE}<path class="th" d="M134 102c1 8-1 14-4 18"/>
      <path class="ln" d="M90 132c12 8 28 8 38-6"/><path class="th" d="M127 124l4-3M100 144c4 1 9 1 13 0"/>`,

    sweat: () => BODY + HEAD() + WRINKLES + `
      <path class="ln" d="M78 80c8-2 16-5 24-10M114 70c8 2 16 5 24 10"/>
      <path class="ln" d="M80 88c6-6 16-6 22 0-6 5-16 5-22 0zM114 86c6-6 16-6 22 0-6 5-16 5-22 0z"/>
      <circle class="ink" cx="92" cy="88" r="2.4"/><circle class="ink" cx="126" cy="86" r="2.4"/>
      <path class="th" d="M84 97c5 3 11 3 15 0M118 95c5 3 11 3 15 0"/>
      ${NOSE}
      <path class="ln" d="M92 138c5-4 9-4 13 0s9 4 13 0"/><path class="th" d="M100 148c4 1 9 1 13 0"/>
      <path class="drop" d="M150 56c-5 9-6 14-2 17 4 2 9-1 8-6-1-4-3-6-6-11zM58 66c-4 7-4 11-1 13 3 2 7 0 6-4 0-3-2-5-5-9zM146 92c-4 7-4 11-1 13 3 2 7 0 6-4 0-3-2-5-5-9z"/>`,

    cry: () => BODY + HEAD() + `
      <path class="th" d="M84 46c10-3 22-3 34 0M80 54c14-4 30-4 46 0M90 62l8 6M108 60l-4 8M120 62l-8 6"/>
      <path class="ln" d="M76 72l26 12M140 72l-26 12"/>
      <path class="red" d="M84 90c5-4 12-4 16 0-4 4-12 4-16 0zM118 88c5-4 12-4 16 0-4 4-12 4-16 0z"/>
      <circle class="ink" cx="92" cy="90" r="2"/><circle class="ink" cx="126" cy="88" r="2"/>
      <path class="glass" d="M76 80h28v16H76zM112 78h28v16h-28zM104 86h8M76 84l-26-2M140 82l18-4"/>
      <path class="tear" d="M86 98c-4 14-6 30-2 48M98 98c0 10 2 20 6 28M132 96c4 14 6 30 4 48M120 98c-2 8-2 16 0 24"/>
      <path class="th" d="M108 98c0 8-1 12-3 16"/>
      <path class="mouth" d="M88 120c0-14 40-14 40 0 0 20-12 30-20 30s-20-10-20-30z"/>
      <path class="teeth" d="M94 116h28l-2 6H96z"/><path class="th" d="M101 116v5M108 116v6M115 116v5"/>
      <path class="stub" d="M70 140h.1M76 146h.1M84 152h.1M92 156h.1M126 154h.1M134 148h.1M140 140h.1M80 134h.1M136 132h.1M88 160h.1M118 158h.1M74 152h.1"/>`,

    rage: () => BODY + HEAD('#f6b4a8') + `
      <path class="vein" d="M128 40l6 4-2 6 7 2M134 44l6-3"/>
      <path class="th" d="M84 52c10-3 22-3 34 0M82 60c14-4 30-4 46 0"/>
      <path class="ln" style="stroke-width:5" d="M74 72l30 14M142 72l-30 14"/>
      <path class="ln" d="M82 92c6-4 14-4 20 0-6 3-14 3-20 0zM114 90c6-4 14-4 20 0-6 3-14 3-20 0z"/>
      <circle class="redd" cx="92" cy="92" r="3"/><circle class="redd" cx="124" cy="90" r="3"/>
      ${NOSE}
      <path class="mouth" d="M84 128h48v14c-16 8-32 8-48 0z"/>
      <path class="teeth" d="M86 130h44v10H86z"/><path class="th" d="M86 135h44M95 130v10M104 130v10M113 130v10M122 130v10"/>
      <path class="th" d="M78 124c-4 6-4 12 0 18M138 124c4 6 4 12 0 18"/>`,

    // the bearded "Yes" chad, side profile facing left
    shades: () => `
      <path class="shirt" d="M48 200c8-20 34-30 62-32l58-6c16 8 26 22 30 38z"/>
      <path class="sk2" d="M108 172l4-34 46-4 6 30c-18 10-38 12-56 8z"/>
      <path class="sk2" d="M96 30c34-8 64 0 72 30 6 28 0 60-12 80l-46 10-30-10c-4-12-8-20-10-24-6-2-10-6-8-10-6-2-8-6-4-10 4-6 6-10 8-16 0-8 2-20 6-28 6-12 14-18 24-22z"/>
      <path class="cut" d="M110 50l58 8c4 22 2 42-4 58l-32-4c-2-20-10-42-22-62z"/>
      <path class="hair" d="M72 54c6-22 36-36 68-32 20 2 30 16 30 36l-22-2c-20-8-40-12-56-10-8 2-14 4-20 8z"/>
      <path class="th" d="M80 46c14-8 30-12 48-12M88 40c16-6 34-8 52-6M102 32c14-4 30-4 44 0M84 52c18-8 40-10 60-8M150 30c8 4 14 12 16 22"/>
      <path class="sk2" d="M136 84c12-4 16 14 10 24-4 4-10 2-12-2"/><path class="th" d="M140 90c4 2 4 8 2 12"/>
      <path class="ln" style="stroke-width:4.5" d="M74 72c8-4 18-4 28 0"/>
      <path class="eyew" d="M80 82c4-4 12-4 16 0-4 3-12 3-16 0z"/><circle cx="87" cy="82" r="3" fill="#7fa6c9" stroke="${INK}" stroke-width="1.2"/>
      <path class="th" d="M96 92c-2 6-6 10-12 12"/>
      <path class="beard" d="M64 116c-4 16-2 36 12 48 16 12 44 10 58-2 8-10 10-26 8-44-2-14-4-20-8-26-6 10-14 14-24 14-8 0-14 4-22 4-8 0-16 2-24 6z"/>
      <path class="th" d="M72 126c2 6 2 12 0 18M82 132c2 8 2 14 0 20M92 128c3 8 3 16 1 24M104 130c3 8 3 16 0 24M116 126c3 8 3 16 0 24M126 118c3 8 3 16 1 24M136 108c2 8 2 16 0 24M78 150c3 4 4 8 4 12M100 156c2 4 2 8 1 12M120 152c2 4 2 8 0 12"/>
      <path class="beard" d="M60 116c8-8 20-8 30-2 6-6 16-6 20 2-6 4-14 4-20 0-8 6-20 6-30 0z"/>
      <path class="th" d="M60 116c-4-2-6-6-2-9 3-1 4 2 2 4M110 116c4-2 8 0 6 4-2 2-4 1-4-1"/>
      <path class="lip" d="M60 122c4 2 8 2 10 0"/>`,
  };

  const STYLE = `
    .face .sk{fill:${SKIN};stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .sk2{fill:#f6e4da;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .ln{fill:none;stroke:${INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .face .th{fill:none;stroke:${INK};stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:.85}
    .face .ink{fill:${INK}}
    .face .red{fill:#f3c3c3;stroke:${INK};stroke-width:1.6}
    .face .redd{fill:#d3262b}
    .face .glass{fill:none;stroke:${INK};stroke-width:4;stroke-linejoin:round}
    .face .tear{fill:none;stroke:#6db7f2;stroke-width:5;stroke-linecap:round;opacity:.95}
    .face .drop{fill:#9fd6ff;stroke:${INK};stroke-width:1.6}
    .face .mouth{fill:#141414;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .teeth{fill:#fff}
    .face .stub{fill:none;stroke:${INK};stroke-width:2.6;stroke-linecap:round}
    .face .vein{fill:none;stroke:#c81e24;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .face .shirt{fill:#161616;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .hair{fill:#e6c27a;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .cut{fill:#efd9a8;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .beard{fill:#e6c27a;stroke:${INK};stroke-width:3;stroke-linejoin:round}
    .face .eyew{fill:#fff;stroke:${INK};stroke-width:2}
    .face .lip{fill:none;stroke:#d9737f;stroke-width:3;stroke-linecap:round}`;

  const cache = {};
  let uid = 0;
  OB.face = function (mood = 'calm') {
    if (!PARTS[mood]) mood = 'calm';
    if (!cache[mood]) {
      const id = 'wob' + (++uid);
      cache[mood] = `<svg class="face face-${mood}" viewBox="0 0 200 200" role="img" aria-label="${mood} meme face">
        <defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="${uid * 7}"/>
          <feDisplacementMap in="SourceGraphic" scale="2.4"/>
        </filter></defs>
        <style>${STYLE}</style>
        <g filter="url(#${id})">${PARTS[mood]()}</g>
      </svg>`;
    }
    return cache[mood];
  };
})(window.OB = window.OB || {});
