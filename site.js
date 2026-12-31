/* Builds the page from content.js. You should not need to edit this file. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shots = [];
  const media = (s, big) => s.video
    ? `<video ${s.at && !big ? `style="object-position:${esc(s.at)}"` : ''} src="images/${esc(s.video)}" poster="images/${esc(s.img)}" muted loop playsinline ${big ? 'controls' + (calm ? '' : ' autoplay') : 'preload="none"'} aria-label="${esc(s.text)}"></video>`
    : `<img src="images/${esc(s.img)}" alt="${esc(s.text)}" ${s.fit ? 'class="fit"' : ''} ${big ? '' : 'loading="lazy"'}>`;
  const shot = (s, cls = '') => `<figure class="shot ${cls}"><button type="button" data-shot="${shots.push(s) - 1}" aria-label="Enlarge: ${esc(s.text)}">${media(s)}</button>${s.date ? `<figcaption><time>${esc(s.date)}</time></figcaption>` : ''}</figure>`;

  document.querySelectorAll('[data-name]').forEach(n => n.textContent = SITE.name);
  $('headline').textContent = SITE.headline;
  $('intro').textContent = SITE.intro;

  $('parts').innerHTML = PARTS.map((p, i) => `<article class="part" id="${esc(p.id)}">
      <div class="about"><h3><span>${i + 1}</span>${esc(p.name)}</h3><p>${esc(p.text)}</p></div>
      <div class="steps">${p.steps.map(s => shot(s)).join('')}</div>${shot(p.result, 'result')}</article>`).join('');

  const row = (id, d, list, cls) => document.querySelector(`#${id} .wrap`).innerHTML = `<div class="lead"><h2>${esc(d.title)}</h2><p>${esc(d.text)}</p></div>
      <div class="${cls}">${list.map(s => shot(s)).join('')}</div>`;
  row('binding', BINDING, BINDING.shots, 'row three');
  row('tested', TESTED, TESTED.shots, 'row four');
  row('rejects', REJECTS, REJECTS.shots, 'row four');
  row('machining', MACHINING, MACHINING.clips, 'row four');
  row('progress', PROGRESS, PROGRESS.shots, 'row three');

  document.querySelector('#machining .row').insertAdjacentHTML('afterend', `<div class="feature">${MACHINING.feature.map(s => shot(s)).join('')}</div>`);

  $('tiles').innerHTML = PROJECTS.map(p => `<a class="tile" href="#${esc(p.id)}">${p.cover
      ? `<img src="images/${esc(p.cover)}" alt="" ${p.fit ? 'class="fit"' : ''} loading="lazy">`
      : `<span class="blank">${esc(p.tile || p.line)}</span>`}<h2>${esc(p.name)}</h2><p>${esc(p.line)}</p></a>`).join('');

  const out = (url, text) => `<a href="${esc(url)}" ${url[0] === '#' ? '' : 'target="_blank" rel="noopener"'}>${esc(text)}</a>`;
  $('projectpages').innerHTML = PROJECTS.map((p, i) => {
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    return `<div class="page project" id="${esc(p.id)}" data-under="projects" hidden>
      <header class="wrap"><p class="back"><a href="#projects">All projects</a></p>
        <div class="top"><div><h1>${esc(p.name)}</h1>${p.when ? `<time>${esc(p.when)}</time>` : ''}</div>
          <div>${p.text.map(t => `<p>${esc(t)}</p>`).join('')}<p class="more">${[...(p.links || []), ...(p.jump ? p.groups.map(g => ({ url: '#' + g.id, text: g.title })) : [])].map(l => out(l.url, l.text)).join(' ')}</p></div></div></header>
      <section><div class="wrap">
        ${p.figures ? `<dl class="figures">${p.figures.map(([n, t]) => `<div><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join('')}</dl>` : ''}
        ${p.spin ? `<div class="spin"><img src="images/${esc(p.spin[p.spin.length >> 1])}" alt="Render of the ${esc(p.name)}"><label><span>Turn it</span><input type="range" min="0" max="${p.spin.length - 1}" value="${p.spin.length >> 1}" aria-label="Turn the model"></label></div>` : ''}
        <div>${p.main ? shot(p.main, 'main') : ''}
        ${p.shots ? `<div class="row n${p.shots.length} ${p.grid || ''}">${p.shots.map(s => shot(s)).join('')}</div>` : ''}</div>
        ${(p.groups || []).map(g => `<div class="group" ${g.id ? `id="${esc(g.id)}"` : ''}><h2>${esc(g.title)}</h2>${g.text ? `<p>${esc(g.text)}</p>` : ''}${(g.rows || [g]).map(r => `<div class="row n${r.shots.length > 4 ? 3 : r.shots.length} ${r.grid || ''}">${r.shots.map(s => shot(s)).join('')}</div>`).join('')}</div>`).join('')}
        ${p.sponsor ? `<aside class="sponsor" id="sponsor"><h2>${esc(p.sponsor.title)}</h2><p>${esc(p.sponsor.text)}</p><a href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent(p.sponsor.subject)}">${esc(p.sponsor.button)}</a></aside>` : ''}
        ${!p.cover ? `<a class="blank wide" href="${esc(p.links[0].url)}" target="_blank" rel="noopener">${esc(p.links[0].text)}</a>` : ''}
        <p class="next">Next: <a href="#${esc(next.id)}">${esc(next.name)}</a></p>
      </div></section></div>`;
  }).join('');
  document.querySelectorAll('.spin').forEach((box, i) => {
    const frames = PROJECTS.filter(p => p.spin)[i].spin, img = box.querySelector('img');
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { frames.forEach(f => { new Image().src = 'images/' + f; }); near.disconnect(); } });
    near.observe(box);
    box.querySelector('input').addEventListener('input', e => { img.src = 'images/' + frames[e.target.value]; });
  });

  // Resume: the button saves the original PDF. If this viewer can't save files, the button goes away.
  $('cv').src = 'images/' + RESUME.picture;
  const get = $('getcv'), note = $('cvnote');
  let file = null;
  const hideGet = () => { get.hidden = true; };
  if (window.claude?.use) {
    window.claude.use('downloads').then(async d => {
      if (!d) return hideGet();
      file = await (await fetch(RESUME.file)).blob();
      get.addEventListener('click', async () => {
        try { await d.save({ filename: RESUME.savedAs, data: file }); note.textContent = 'Saved.'; }
        catch (e) {
          if (e.code === 'declined') return;
          if (e.code === 'rate_limited') note.textContent = 'Wait a moment, then try again.';
          else { note.textContent = "This viewer can't save files. The full resume is below."; hideGet(); }
        }
      });
    }).catch(hideGet);
  } else get.addEventListener('click', () => { const a = document.createElement('a'); a.href = RESUME.file; a.download = RESUME.savedAs; a.click(); });

  $('portrait').innerHTML = shot(SITE.photo);
  $('about').innerHTML = SITE.about.map(p => `<p>${esc(p)}</p>`).join('');
  $('links').innerHTML = `<dt>Email</dt><dd><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></dd>` +
    SITE.links.map(l => `<dt>${esc(l.label)}</dt><dd>${l.url ? `<a href="${esc(l.url)}">${esc(l.text)}</a>` : esc(l.text)}</dd>`).join('');

  // Two tabs on one page: the splitboard, and everything under #projects
  const pages = [...document.querySelectorAll('.page')];
  const route = () => {
    let to = null;
    try { to = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch {}
    const page = to?.closest('.page') || (to && pages.find(p => !p.hidden)) || pages[0];
    pages.forEach(p => p.hidden = p !== page);
    $('portrait').hidden = page !== pages[0];
    document.querySelectorAll('[data-tab]').forEach(a => a.dataset.tab === (page.dataset.under || page.id) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (to && !pages.includes(to)) to.scrollIntoView(); else if (location.hash) scrollTo({ top: 0, behavior: 'instant' });
  };
  addEventListener('hashchange', route);
  route();

  // Clips play only while the cursor (or keyboard focus) is on them.
  // On a touch screen they stay still until tapped open.
  document.querySelectorAll('.shot video').forEach(v => {
    const b = v.closest('button');
    const go = () => v.play().catch(() => {}), stop = () => { if (!b.matches(':hover, :focus-visible')) v.pause(); };
    b.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') go(); });
    b.addEventListener('pointerleave', stop);
    b.addEventListener('focus', () => { if (b.matches(':focus-visible')) go(); });
    b.addEventListener('blur', stop);
  });
  // Fetch each clip shortly before it scrolls into view, so hovering starts it right away
  const near = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; near.unobserve(e.target); } }), { rootMargin: '300px' });
  document.querySelectorAll('.shot video').forEach(v => near.observe(v));

  const box = $('viewer');
  let now = 0, set = [];
  const show = i => {
    now = (i + set.length) % set.length;
    const s = shots[set[now]];
    $('view').innerHTML = media(s, true);
    $('when').textContent = s.date || '';
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-shot]');
    if (!b) return;
    set = [...(b.closest('.page') || b.closest('section')).querySelectorAll('[data-shot]')].map(n => +n.dataset.shot);
    show(set.indexOf(+b.dataset.shot));
    b.querySelector('video')?.pause();
    box.showModal();
  });
  $('prev').addEventListener('click', () => show(now - 1));
  $('next').addEventListener('click', () => show(now + 1));
  $('close').addEventListener('click', () => box.close());
  box.addEventListener('close', () => { $('view').innerHTML = ''; });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
}
