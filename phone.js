/* Phone version: photo strips, clips that start on screen, and swiping in the photo viewer.
   phone.css holds the layout. Nothing here runs on wider screens. */
{
  const phone = matchMedia('(max-width: 700px)'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.getElementById('viewer');
  const strips = [...document.querySelectorAll('.steps, .page .row')];
  const big = [...document.querySelectorAll('.part')].map(p => [p.querySelector('.steps'), p.querySelector('.result'), p]);
  const selfie = document.querySelector('#rejects .feature'), fails = document.querySelector('#rejects .row');

  // A thin line under each strip shows how far along it you are
  const line = strip => {
    const bar = document.createElement('div'), mark = document.createElement('i');
    bar.className = 'pos';
    bar.setAttribute('aria-hidden', 'true');
    bar.append(mark);
    const draw = () => {
      const all = strip.scrollWidth, seen = strip.clientWidth;
      bar.classList.toggle('all', all < seen + 3);
      mark.style.width = seen / all * 100 + '%';
      mark.style.left = Math.max(0, Math.min(all - seen, strip.scrollLeft)) / all * 100 + '%';
    };
    strip.addEventListener('scroll', draw, { passive: true });
    new ResizeObserver(draw).observe(strip);
    return bar;
  };
  const lines = new Map();

  // Clips play while they are on screen, because there is no cursor to hover with
  const clips = [...document.querySelectorAll('.shot video')], seen = new Set();
  const start = v => { if (!calm && !box.open) v.play().catch(() => {}); };
  const watch = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { seen.add(e.target); start(e.target); }
    else { seen.delete(e.target); e.target.pause(); }
  }), { threshold: .7 });
  clips.forEach(v => {
    const b = v.closest('button');
    v.addEventListener('playing', () => { if (phone.matches) b.classList.add('on'); });
    v.addEventListener('pause', () => b.classList.remove('on'));
    b.addEventListener('blur', () => { if (seen.has(v)) setTimeout(start, 0, v); });
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-shot]')) seen.forEach(v => v.pause()); });
  box.addEventListener('close', () => seen.forEach(start));

  // Swipe sideways in the photo viewer
  let from = null;
  box.addEventListener('touchstart', e => {
    const p = e.touches[0], v = e.target.closest('video');
    const onControls = v && p.clientY > v.getBoundingClientRect().bottom - 70;
    from = e.touches.length === 1 && !onControls && (window.visualViewport?.scale ?? 1) < 1.05 ? [p.clientX, p.clientY] : null;
  }, { passive: true });
  box.addEventListener('touchend', e => {
    if (!from) return;
    const p = e.changedTouches[0], x = p.clientX - from[0], y = p.clientY - from[1];
    from = null;
    if (Math.abs(x) > 45 && Math.abs(x) > 1.4 * Math.abs(y)) document.getElementById(x < 0 ? 'next' : 'prev').click();
  }, { passive: true });

  const place = () => {
    const on = phone.matches;
    // On a phone the big photo is the last one in its strip
    big.forEach(([steps, photo, part]) => (on ? steps : part).append(photo));
    on ? fails.append(selfie) : fails.after(selfie);
    strips.forEach(s => {
      if (on) { if (!lines.has(s)) lines.set(s, line(s)); s.after(lines.get(s)); }
      else lines.get(s)?.remove();
    });
    clips.forEach(v => { if (on) watch.observe(v); else { watch.unobserve(v); v.closest('button').classList.remove('on'); } });
    if (!on) { seen.forEach(v => v.pause()); seen.clear(); }
  };
  phone.addEventListener('change', place);
  place();
}
