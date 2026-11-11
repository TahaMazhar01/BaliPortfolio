document.querySelectorAll('.technology-section').forEach(section => {
  if (section.dataset.techInit === 'true') return;
  section.dataset.techInit = 'true';
  const deck = section.querySelector('.technology-deck');
  if (!deck || deck.querySelector('.technology-track')) return;
  const name = section.querySelector('.technology-name');
  if (!deck || !name) return;
  const cards = [...deck.children];
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const track = document.createElement('div');
  track.className = 'technology-track';
  const group = document.createElement('div');
  group.className = 'technology-group';
  group.append(...cards);
  const clone = group.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.inert = true;
  clone.querySelectorAll('img').forEach(img => { img.loading = 'lazy'; img.decoding = 'async'; });
  track.append(group, clone);
  deck.append(track);

  const all = [...track.querySelectorAll('.technology-card')];
  const layer = section.closest('[data-stack-layer]');
  const surface = section.closest('[data-stack-surface]');
  let offset = 0, last = 0, visible = false, raf = 0, current = '', holdUntil = 0, animations = [];
  let period = 0, cardCenters = [], deckCenterOffset = 0, nameWidth = 0, nameHeight = 0;

  const quiet = () => reduced.matches || document.body.classList.contains('motion-paused');
  const covered = () => (layer && layer.dataset.stackCovered === 'true') || (surface && surface.inert);

  function measure() {
    period = clone.offsetLeft - group.offsetLeft;
    deckCenterOffset = deck.clientWidth / 2;
    cardCenters = all.map(c => c.offsetLeft + c.offsetWidth / 2);
    nameWidth = name.clientWidth;
    nameHeight = name.clientHeight;
    if (period) offset %= period;
    fit();
  }

  function display(card) {
    const text = card.dataset.techName.toUpperCase();
    if (text === current) return;
    all.forEach(c => {
      const active = c.dataset.techName === card.dataset.techName;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    current = text;
    animations.forEach(a => a.cancel());
    animations = [];
    name.textContent = text;
    fit();
    if (!quiet() && visible && !covered()) {
      const a = name.animate([
        { opacity: 0.25, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 380, easing: 'cubic-bezier(.16,1,.3,1)' });
      animations = [a];
      a.onfinish = () => { animations = []; };
    }
  }

  function fit() {
    if (!nameHeight || !nameWidth) return;
    name.style.fontSize = Math.min(240, nameHeight * .86, nameWidth / (Math.max(current.length, 4) * 0.62)) + 'px';
  }

  function tick(t) {
    raf = 0;
    if (!visible || document.hidden || quiet() || covered()) {
      last = 0;
      return;
    }
    const dt = last ? Math.min(t - last, 50) : 0;
    last = t;
    if (t > holdUntil && !section.contains(document.activeElement)) {
      if (!period) {
        measure();
        if (!period) { raf = requestAnimationFrame(tick); return; }
      }
      offset = (offset + dt * 0.032) % period;
      track.style.transform = 'translate3d(' + (-offset).toFixed(1) + 'px,0,0)';
      const center = deckCenterOffset + offset;
      let closestIdx = 0, distance = Infinity;
      for (let i = 0; i < cardCenters.length; i++) {
        const d = Math.abs(cardCenters[i] - center);
        if (d < distance) {
          distance = d;
          closestIdx = i;
        }
      }
      display(all[closestIdx]);
    }
    raf = requestAnimationFrame(tick);
  }

  function schedule() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
    if (quiet()) {
      track.style.transform = 'none';
      offset = 0;
    }
    if (visible && !document.hidden && !quiet() && !covered()) raf = requestAnimationFrame(tick);
  }

  cards.forEach(c => {
    const activate = () => {
      holdUntil = performance.now() + 2500;
      display(c);
    };
    c.addEventListener('pointerenter', activate);
    c.addEventListener('focus', activate);
    c.addEventListener('click', activate);
  });

  new IntersectionObserver(e => {
    visible = e[0].isIntersecting;
    schedule();
  }).observe(section);

  new ResizeObserver(measure).observe(section);
  reduced.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('connectivo:motion', schedule);
  section.addEventListener('connectivo:coverage', schedule);
  measure();
  display(cards[0]);
});
