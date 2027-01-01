/* The layup timelapse: film, clock, scrubber, and the stack that builds itself.
   The film runs fast through the hands-on part and faster through the long wait
   under vacuum, so film time and real time are matched up here. */
{
  const sec = document.getElementById('layup');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Film seconds on the left, minutes of the real recording on the right
  const F = [0, 27, 31.33], R = [0, 36.1, 54.1];
  const real = t => t < F[1] ? t / F[1] * R[1] : R[1] + (t - F[1]) / (F[2] - F[1]) * (R[2] - R[1]);
  const film = m => m < R[1] ? m / R[1] * F[1] : F[1] + (m - R[1]) / (R[2] - R[1]) * (F[2] - F[1]);
  const starts = LAYUP.layers.map(l => film(l.at));

  sec.innerHTML = `<div class="wrap lead"><p>${LAYUP.text}</p></div>
    <div class="film"><video muted playsinline preload="${calm ? 'metadata' : 'auto'}" poster="images/${LAYUP.poster}" aria-label="Timelapse of the splitboard layup, seen from above"></video><div class="clock">0 min</div></div>
    <div class="wrap">
      <div class="drive"><button type="button">Play</button><div class="scrub">${starts.map(s => `<i style="left:calc(12px + (100% - 24px)*${s / F[2]} - 1px)"></i>`).join('')}<input type="range" min="0" max="${F[2]}" step="0.03" value="0" aria-label="Move through the layup"></div></div>
      <div class="build">
        <div class="layers3d" aria-hidden="true">${LAYUP.layers.map((l, i) => `<img src="images/${l.img}" alt="" style="--i:${i}">`).join('')}</div>
        <ol id="layers">${LAYUP.layers.map((l, i) => `<li><button type="button" data-go="${i}"><span>${Math.floor(l.at)} min</span><b>${l.name}</b><em>${l.text}</em></button></li>`).join('')}</ol>
      </div>
    </div>`;

  const q = s => sec.querySelector(s), video = q('video'), bar = q('input'), play = q('.drive button'), clock = q('.clock');
  const sheets = [...sec.querySelectorAll('.layers3d img')], rows = [...sec.querySelectorAll('[data-go]')];
  const pile = q('.layers3d');
  video.src = 'images/' + (matchMedia('(max-width: 760px)').matches ? LAYUP.small : LAYUP.video);

  // Where we are in the film, and whether it is running. The film itself only plays while
  // it is on screen. Scroll on to the layers and a clock carries them from the same moment.
  let at = 0, going = false, touched = calm, filmSeen = false, pileSeen = false, tick = 0, last = 0;
  const over = () => at >= F[2] - .05;

  // Some hosts can't jump around inside a video. If so, load the whole file first.
  video.addEventListener('loadedmetadata', async () => {
    if (video.src.startsWith('blob:') || (video.seekable.length && video.seekable.end(0) > 1)) return;
    try {
      const blob = await (await fetch(video.src)).blob();
      video.src = URL.createObjectURL(blob);
      video.currentTime = at;
      sync();
    } catch {}
  });

  const draw = t => {
    clock.textContent = `${Math.floor(real(t))} min`;
    bar.value = t;
    bar.setAttribute('aria-valuetext', clock.textContent);
    const now = starts.filter(s => t >= s - .01).length - 1;
    sheets.forEach((im, i) => {
      const k = Math.min(1, Math.max(0, (t - starts[i]) / .9 + (i ? 0 : 1)));
      im.style.setProperty('--up', (1 - k) ** 3);
    });
    // The vacuum bag goes on last and presses the layers together until the film ends
    const press = Math.min(1, Math.max(0, (t - starts[starts.length - 1] - 1.2) / 1.1));
    pile.classList.toggle('live', going);
    pile.style.setProperty('--gap', over() ? 1 : 1 - .86 * press * press * (3 - 2 * press));
    rows.forEach((r, i) => { r.classList.toggle('on', i <= now); r.classList.toggle('now', i === now); });
  };
  const frame = now => {
    tick = 0;
    if (!going) return;
    if (!filmSeen) at += Math.min(.1, (now - last) / 1000);
    else if (!video.paused && !video.seeking) at = video.currentTime;
    last = now;
    if (over()) return end();
    draw(at);
    if (filmSeen || pileSeen) tick = requestAnimationFrame(frame);
  };
  // Bring the film, the button and the clock in line with the state above
  const sync = () => {
    play.textContent = going ? 'Pause' : over() ? 'Replay' : 'Play';
    if (Math.abs(video.currentTime - at) > .15) video.currentTime = at;
    if (!going || !filmSeen) video.pause();
    else if (video.paused) video.play().catch(e => { if (e.name === 'NotAllowedError') { going = false; sync(); } });
    if (going && !tick && (filmSeen || pileSeen)) { last = performance.now(); tick = requestAnimationFrame(frame); }
  };
  const run = (on, t = at) => { going = on; at = t; sync(); };
  const end = () => { run(false, F[2]); draw(at); };
  video.addEventListener('ended', () => { if (going) end(); });
  video.addEventListener('pause', () => { if (going && filmSeen && video.paused && !video.ended) run(false); });
  play.addEventListener('click', () => { touched = true; run(!going, !going && over() ? 0 : at); });
  bar.addEventListener('input', () => { touched = true; run(false, +bar.value); draw(at); });
  q('#layers').addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    touched = true;
    run(calm ? going : true, starts[b.dataset.go] + (calm ? 1 : .02));
    draw(at);
  });

  // Point at a name in the list to pick that layer out of the stack
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') sheets.forEach((im, n) => im.classList.toggle('dim', n !== i)); });
    r.addEventListener('pointerleave', () => sheets.forEach(im => im.classList.remove('dim')));
  });

  // Until it plays, show the finished stack
  sheets.forEach(im => im.style.setProperty('--up', 0));
  new IntersectionObserver(es => {
    const e = es[es.length - 1];
    filmSeen = e.isIntersecting;
    if (e.intersectionRatio >= .35 && !touched && !going && !over()) going = true;
    sync();
  }, { threshold: [0, .35] }).observe(q('.film'));
  new IntersectionObserver(es => { pileSeen = es[es.length - 1].isIntersecting; sync(); }).observe(pile);
}
