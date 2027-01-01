/* The hero drawing, traced from the SolidWorks files and drawn as 1000 units
   (1807 mm) with the nose at x = 0.
   Full model: board, cut lines, bindings, bridges, rails and ski mounts.
   actual board model: the screw holes. */
const SHAPE = {
 "ski": "M25.87 -43.35L26.34 -40.88L27.11 -38.49L28.23 -36.11L29.71 -33.79L31.37 -31.76L33.39 -29.76L35.79 -27.81L38.61 -25.9L41.89 -24.04L45.7 -22.23L50.07 -20.49L55.06 -18.82L60.7 -17.26L66.99 -15.82L73.96 -14.54L81.56 -13.42L90.61 -12.41L99.93 -11.68L109.28 -11.2L118.52 -10.95L127.45 -10.9L136.34 -11.02L175.06 -12.96L205.76 -14.35L254.9 -16.3L300.54 -17.81L344.14 -18.99L392.29 -19.97L432.43 -20.55L474.03 -20.91L524.85 -21.03L567.15 -20.85L614.71 -20.35L662.64 -19.54L710.64 -18.39L758.55 -16.94L805.63 -15.19L852.54 -13.15L904.83 -10.52L913.65 -10.13L922.17 -9.89L930.37 -9.86L938.41 -10.06L946.4 -10.52L954.48 -11.27L962.77 -12.34L971.34 -13.77L980.24 -15.56L989.47 -17.74L997.21 -19.79L998.2 -23.63L999.2 -28.27L999.85 -32.66L1000 -35.21L999.9 -37.55L999.54 -39.72L998.93 -41.72L997.89 -43.98L997.13 -45.28L995.31 -47.82L992.85 -50.64L991.07 -52.41L987.67 -55.36L985.04 -57.39L980.88 -60.28L976.2 -63.15L971.04 -65.97L964.9 -68.94L958.55 -71.64L952.02 -74.05L945.44 -76.16L938.87 -77.95L932.35 -79.43L925.94 -80.59L919.68 -81.44L913.59 -81.99L907.71 -82.25L902.08 -82.24L838.67 -79.21L782.1 -76.91L763.9 -76.24L705.8 -74.45L630.81 -72.89L617.78 -72.68L575.75 -72.21L526.91 -71.95L515.8 -71.94L462.84 -72.43L433.68 -72.87L386.84 -73.95L337.14 -75.52L320.84 -76.12L269.52 -78.31L238.32 -79.91L182.47 -83.14L160.66 -84.56L136.46 -86.23L129.02 -86.64L121.43 -86.8L113.6 -86.7L105.71 -86.33L97.73 -85.69L89.76 -84.75L81.58 -83.48L73.97 -81.97L66.85 -80.23L60.71 -78.45L55.1 -76.52L50.09 -74.52L45.64 -72.44L42.38 -70.68L41.19 -69.98L37.84 -67.72L34.46 -65.05L32.57 -63.33L30.69 -61.21L29.12 -59.02L27.87 -56.78L26.89 -54.41L26.24 -52.07L25.83 -49.52L25.67 -46.48Z",
 "front": "M-0 0L0.2 3.21L0.53 5.56L0.87 7.38L2.13 12.43L2.66 14.23L3.94 18.06L5.01 20.95L6.25 24.03L7.48 26.87L9.34 30.85L11.64 35.34L12.68 37.26L15.22 41.62L16.4 43.51L19.14 47.66L20.38 49.43L23.27 53.27L26.37 57.01L26.37 52.55L26.24 52.07L25.83 49.52L25.68 45.94L25.87 43.35L26.34 40.88L27.11 38.49L28.23 36.11L29.71 33.79L31.37 31.76L33.39 29.76L35.79 27.81L38.61 25.9L41.89 24.04L45.7 22.23L50.07 20.49L55.06 18.82L60.71 17.26L66.99 15.82L73.96 14.54L81.56 13.42L90.61 12.41L99.93 11.68L109.28 11.2L118.52 10.95L127.45 10.9L136.34 11.02L175.06 12.96L205.76 14.35L254.9 16.3L300.54 17.81L344.14 18.99L392.29 19.97L432.43 20.55L474.03 20.91L497.54 20.97L497.54 -20.97L474.03 -20.91L432.43 -20.55L392.29 -19.97L344.14 -18.99L300.54 -17.81L254.9 -16.3L205.76 -14.35L175.06 -12.96L136.34 -11.02L127.45 -10.9L118.52 -10.95L109.28 -11.2L99.93 -11.68L90.61 -12.41L81.56 -13.42L73.96 -14.54L66.99 -15.82L60.71 -17.26L55.06 -18.82L50.07 -20.49L45.7 -22.23L41.89 -24.04L38.61 -25.9L35.79 -27.81L33.39 -29.76L31.37 -31.76L29.71 -33.79L28.23 -36.11L27.11 -38.49L26.34 -40.88L25.87 -43.35L25.68 -45.94L25.83 -49.52L26.24 -52.07L26.37 -52.55L26.37 -57.01L22.47 -52.24L17.99 -45.98L14.4 -40.24L11.7 -35.45L8.78 -29.68L6.37 -24.32L5.01 -20.95L2.89 -14.96L1.38 -9.61L0.87 -7.38L0.53 -5.56L0.15 -2.79Z",
 "rear": "M524.85 21.03L567.15 20.85L614.71 20.35L662.64 19.54L710.64 18.39L758.55 16.94L805.63 15.19L852.54 13.15L904.83 10.52L913.65 10.13L922.17 9.89L930.37 9.86L938.41 10.06L946.4 10.52L954.48 11.27L962.77 12.34L971.34 13.77L980.24 15.56L989.47 17.74L997.21 19.78L996.13 14.88L995.5 10.19L995.14 4.24L995.07 0L995.36 -8.27L995.48 -9.65L996.49 -16.69L997.34 -20.27L997.21 -19.79L989.47 -17.74L980.24 -15.56L971.34 -13.77L962.77 -12.34L954.48 -11.27L946.4 -10.52L938.41 -10.06L930.37 -9.86L922.17 -9.89L913.65 -10.13L904.83 -10.52L852.54 -13.15L805.63 -15.19L758.55 -16.94L710.64 -18.39L662.64 -19.54L614.71 -20.35L567.15 -20.85L524.85 -21.03L497.54 -20.97L497.54 20.97Z",
 "holesA": "M195.1 -43.9m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM189.8 -27.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM836.3 -43.9m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM831.2 -27.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z",
 "holesB": "M195.1 43.9m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM200.4 27.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM836.3 43.9m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0ZM841.8 27.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z",
 "holesF": "M361.5 0.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z",
 "holesR": "M680.9 0.0m-2.6 0a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z"
};

{
  const svg = document.getElementById('drawing'), slider = document.getElementById('split');
  const art = '<image href="images/topsheet.jpg" x="0" y="-108" width="1000" height="216" preserveAspectRatio="none"/>';
  const edge = 'fill="none" stroke="#11151b" stroke-width="1.6" stroke-linejoin="round"';
  // The aluminum parts are renders of the SolidWorks models: [x, y, width, height] in drawing units
  const ALU = {"base": [-45, -73, 106, 145], "toe": [-31, -80, 65, 92], "heel": [-35, 6, 63, 75], "top": [-51, -61, 98, 159], "bar": [182, -40, 26, 80], "endA": [182, -50, 22, 39], "endB": [186, 11, 22, 39], "toeA": [409, -75, 65, 55], "toeB": [409, 19, 65, 55], "heelA": [504, -56, 121, 58], "heelB": [504, -2, 121, 58], "railsA": [395, -72, 232, 52], "railsB": [395, 20, 232, 52], "railsC": [502, -23, 99, 46], "hook": [482, -18, 32, 36], "toeLow": [-30, -31, 62, 62], "toeHigh": [-30, -31, 62, 62], "heelLow": [-50, -32, 114, 64], "heelHigh": [-50, -32, 114, 64]};
  const alu = n => `<image class="alu" href="images/alu-${n}.webp" x="${ALU[n][0]}" y="${ALU[n][1]}" width="${ALU[n][2]}" height="${ALU[n][3]}"/>`;
  const hole = 'fill="#11151b"';
  const piece = (id, inner) => `<g id="${id}">${inner}</g>`;
  // Tyrolia Attack 14 ski bindings, in two layers so the baseplate clips in between them.
  // 426.6 and 605 are where the toe and heel of the baseplate end up with the ABS pieces out.
  const sideOf = s => s === 'A' ? -1 : 1;
  const toePiece = (s, part) => `<g transform="translate(426.6 ${48.2 * sideOf(s)})">${alu('toe' + part)}</g>`;
  const heelPiece = (s, part) => `<g transform="rotate(${10 * sideOf(s)} 691.9 ${-112.1 * sideOf(s)}) translate(605 ${48.2 * sideOf(s)})">${alu('heel' + part)}</g>`;
  const upper = s => piece('hi' + s, `<g id="toeHi${s}">${toePiece(s, 'High')}</g><g id="heelHi${s}">${heelPiece(s, 'High')}</g>`);
  const highback = (id, flip) => piece(id, `<g transform="${flip}">${alu('top')}</g>`);
  const ski = s => piece('ski' + s, `<g clip-path="url(#cSki${s})">${art}</g><path d="${SHAPE.ski}" ${s === 'B' ? 'transform="scale(1 -1)"' : ''} ${edge}/>
    <path d="${SHAPE['holes' + s]}" ${hole}/>
    ${alu('rails' + s)}<g id="toe${s}">${alu('toe' + s)}${toePiece(s, 'Low')}</g><g id="heel${s}">${alu('heel' + s)}${heelPiece(s, 'Low')}</g>`);
  // Each bridge is a bar on the center piece and two end plates that stay on the skis
  const rearBridge = 'transform="translate(641.2 0)"';
  const bar = at => `<g ${at}>${alu('bar')}</g>`;
  const ends = s => piece('ends' + s, `${alu('end' + s)}<g ${rearBridge}>${alu('end' + s)}</g>`);
  const middle = (id, shape, holes, extra = '') => piece(id, `<g clip-path="url(#c${id})" class="midArt">${art}</g><path d="${SHAPE[shape]}" ${edge}/><path d="${SHAPE[holes]}" ${hole}/>${extra}`);
  // The front binding is the rear one mirrored, as in the model. Regular stance: the front one is the left foot and goes on the left ski.
  const binding = (id, flip) => piece(id, `<g transform="${flip}">
    ${alu('base')}<g class="toeSlide">${alu('toe')}</g><g class="heelSlide">${alu('heel')}</g></g>`);

  svg.innerHTML = `<defs>
      <clipPath id="cSkiA"><path d="${SHAPE.ski}"/></clipPath>
      <clipPath id="cSkiB"><path d="${SHAPE.ski}" transform="scale(1 -1)"/></clipPath>
      <clipPath id="cmidF"><path d="${SHAPE.front}"/></clipPath>
      <clipPath id="cmidR"><path d="${SHAPE.rear}"/></clipPath>
    </defs>
    <g id="turn">
      ${middle('midF', 'front', 'holesF')}
      ${middle('midR', 'rear', 'holesR', `${alu('railsC')}`)}
      ${ski('A')}${ski('B')}
      ${piece('topF', bar(''))}${piece('topR', `${alu('hook')}` + bar(rearBridge))}
      ${ends('A')}${ends('B')}
      <path d="M-18 0H1018" stroke="#d8102f" stroke-width="1.4" stroke-dasharray="26 6 5 6" fill="none"/>
      ${upper('A')}${upper('B')}${binding('bindA', 'scale(-1 1)')}${binding('bindB', 'scale(1 1)')}
      ${highback('backA', 'scale(-1 1)')}${highback('backB', 'scale(1 1)')}
    </g><g id="tags"></g>`;

  const el = id => document.getElementById(id);
  const ease = v => v * v * (3 - 2 * v), span = (t, a, b) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
  const mix = (a, b, k) => a + (b - a) * k;
  const narrow = matchMedia('(max-width: 700px)');
  let t = 0;

  // number, part name, link, where the label sits, and what it points at
  const tags = [
    [1, 'Board', '#board', [120, -176], (g) => [125, -52 - g]],
    [2, 'Baseplate', '#baseplate', [620, -176], (g, k) => [mix(680, 500, k), mix(-30, -48 - g, k)]],
    [3, 'Interface', '#interface', [780, -176], (g, k) => [836 + 10 * k, -22 * (1 - k) - 12 * k]],
    [4, 'Highback', '#highback', [620, 172], (g, k) => [mix(374, 598, k), mix(83, 48 + g, k)]]
  ];

  function draw() {
    const v = narrow.matches, swing = 10 * span(t, 0, .3), gap = (v ? 44 : 54) * span(t, .2, .75), k = span(t, .35, .82), out = 13 * span(t, .84, 1), mid = (v ? 44 : 54) + 48.2;
    svg.setAttribute('viewBox', v ? '-236 -24 472 1048' : '-20 -196 1040 390');
    el('turn').setAttribute('transform', v ? 'rotate(90)' : '');
    for (const n of ['ski', 'ends', 'hi']) {
      el(n + 'A').setAttribute('transform', `translate(0 ${-gap})`);
      el(n + 'B').setAttribute('transform', `translate(0 ${gap})`);
    }
    // The rear mounts sit across the cut lines. Their curved rails share one center,
    // and a 10 degree swing around it lines them up with the front mounts.
    for (const n of ['heel', 'heelHi']) {
      el(n + 'A').setAttribute('transform', `rotate(${swing} 691.9 112.1)`);
      el(n + 'B').setAttribute('transform', `rotate(${-swing} 691.9 -112.1)`);
    }
    // In snowboard mode the ski toe pieces slide back on their rails, clear of the front binding
    for (const n of ['toe', 'toeHi']) for (const s of 'AB') el(n + s).setAttribute('transform', `translate(${18 * (1 - span(t, 0, .3))} 0)`);
    for (const n of ['mid', 'top']) {
      el(n + 'F').setAttribute('transform', `translate(${-10 * k} 0)`);
      el(n + 'R').setAttribute('transform', `translate(${10 * k} 0)`);
    }
    svg.querySelectorAll('.midArt').forEach(m => m.setAttribute('opacity', mix(1, .22, k)));
    for (const n of ['bindA', 'backA']) el(n).setAttribute('transform', `translate(${mix(361.4, 515.2, k)} ${mix(0, mid, k)}) rotate(${mix(-9, -83.9, k)})`);
    for (const n of ['bindB', 'backB']) el(n).setAttribute('transform', `translate(${mix(681, 515.2, k)} ${mix(0, -mid, k)}) rotate(${mix(0, -96.1, k)})`);
    // The snowboard bindings pass over the ski bindings, then clip in under their toe and heel
    const over = el(t > .83 ? 'backA' : 'bindA');
    if (el('hiB').nextElementSibling !== over) over.before(el('hiA'), el('hiB'));
    // Black ABS toe and heel pieces slide out about 24 mm each for the ski boot
    svg.querySelectorAll('.toeSlide').forEach(g => g.setAttribute('transform', `translate(${.106 * out} ${-.994 * out})`));
    svg.querySelectorAll('.heelSlide').forEach(g => g.setAttribute('transform', `translate(${-.106 * out} ${.994 * out})`));
    const at = ([x, y]) => v ? [-y, x] : [x, y], edge = (p, i) => v ? [[p[0], 440, 780, 385][i], Math.sign(p[1]) * 214] : p;
    tags.forEach(([, , , pos, target], i) => {
      const a = el('tags').children[i], [x, y] = at(edge(pos, i)), [p, q] = at(target(gap, k)), d = Math.hypot(p - x, q - y) || 1;
      const set = (n, o) => { for (const c in o) n.setAttribute(c, o[c]); };
      set(a.children[0], { x1: x + (p - x) / d * 15, y1: y + (q - y) / d * 15, x2: p, y2: q });
      set(a.children[1], { cx: p, cy: q });
      set(a.children[2], { cx: x, cy: y });
      set(a.children[3], { x, y: y + 5.5 });
      set(a.children[4], v ? { x: x + (x < 0 ? -17 : 17), y: y - 23, 'text-anchor': x < 0 ? 'start' : 'end' } : { x: x + 24, y: y + 5.5, 'text-anchor': 'start' });
    });
  }

  el('tags').innerHTML = tags.map(([n, name, href]) => `<a href="${href}" aria-label="${name}"><line/><circle class="dot" r="3.5"/><circle r="15"/><text class="num" text-anchor="middle">${n}</text><text>${name}</text></a>`).join('');

  const go = v => { t = v; slider.value = v * 100; draw(); };
  let auto = true;
  slider.addEventListener('input', () => { auto = false; t = slider.value / 100; draw(); });
  narrow.addEventListener('change', draw);
  // Opens as a snowboard and splits once, so people see what the slider does
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) go(1);
  else {
    go(0);
    let start;
    const tick = now => {
      if (!auto) return;
      start ??= now;
      go(Math.min(1, Math.max(0, (now - start - 900) / 3000)));
      if (t < 1) requestAnimationFrame(tick);
    };
    // Wait for the part pictures, 3 seconds at most, so the board doesn't split without its bindings
    const files = [...new Set([...svg.querySelectorAll('image')].map(i => i.getAttribute('href')))];
    const ready = files.map(src => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); });
    Promise.race([Promise.all(ready), new Promise(r => setTimeout(r, 3000))]).then(() => requestAnimationFrame(tick));
  }
}
