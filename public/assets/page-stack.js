(() => {
 const main = document.querySelector('main');
 if (!main) return;
 main.querySelectorAll(':scope > .chapter-stack, :scope > .work-cinema').forEach(group => { group.replaceWith(...group.childNodes); });
 const sections = [...main.children].filter(el => el.matches('section,footer,.case-body'));
 if (sections.length < 2) return;
 document.body.classList.add('has-page-stack');
 const stack = document.createElement('div');
 stack.className = 'page-stack';
 sections[0].before(stack);

 const items = sections.map((section, index) => {
  const naturalFlow = section.matches('.cinematic-projects, .rolling-process, #web-designs, .expertise-motion-hero, .studio-motion-hero, .studio-contact-cta, #home-studio.studio-glass-section');
  const layer = document.createElement('div');
  layer.className = 'page-stack-layer';
  layer.classList.toggle('stack-flow', naturalFlow);
  layer.dataset.stackLayer = '';
  layer.style.zIndex = index + 1;

  const surface = document.createElement('div');
  surface.className = 'page-stack-surface';
  surface.dataset.stackSurface = '';

  const shade = document.createElement('div');
  shade.className = 'page-stack-shade';
  shade.setAttribute('aria-hidden', 'true');

  const bg = getComputedStyle(section).backgroundColor;
  surface.style.background = bg === 'rgba(0, 0, 0, 0)' ? '#fff' : bg;
  section.classList.add('page-stack-content');
  surface.append(section);
  layer.append(surface, shade);
  stack.append(layer);

  return { layer, surface, shade, section, naturalFlow, height: 0, lastProgress: -1, covered: false };
 });

 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let frame = null;
 let viewHeight = window.innerHeight;

 function measureHeights() {
  viewHeight = window.innerHeight;
  items.forEach(item => {
   item.height = item.layer.offsetHeight;
   const pin = Math.min(0, viewHeight - item.height) + 'px';
   if (item.layer.style.getPropertyValue('--pin-top') !== pin) {
    item.layer.style.setProperty('--pin-top', pin);
   }
  });
 }

 function update() {
  frame = null;
  const enabled = !reduced.matches && !document.body.classList.contains('motion-paused');
  stack.classList.toggle('stack-disabled', !enabled);
  const mobile = window.innerWidth <= 700;

  // Read tops in batch
  const tops = items.map(item => item.layer.getBoundingClientRect().top);

  items.forEach((item, index) => {
   const nextTop = tops[index + 1];
   const progress = (enabled && !item.naturalFlow && nextTop !== undefined) ? Math.max(0, Math.min(1, 1 - nextTop / viewHeight)) : 0;
   const isCovered = progress >= 0.999;
   const offscreen = isCovered || tops[index] >= viewHeight || tops[index] + item.height <= 0;
   item.layer.classList.toggle('stack-offscreen', offscreen);

   if (Math.abs(progress - item.lastProgress) > 0.002 || (isCovered !== item.covered)) {
    item.lastProgress = progress;
    if (!mobile && progress > 0 && !isCovered && item.height < viewHeight * 1.5) {
     item.surface.style.transform = 'scale(' + (1 - progress * 0.09).toFixed(4) + ')';
     item.shade.style.opacity = (progress * 0.55).toFixed(3);
     item.surface.style.willChange = 'transform';
    } else if (isCovered) {
     item.surface.style.transform = ''; // Release the composited layer once fully covered.
     item.shade.style.opacity = (mobile ? 0.3 : 0.55).toFixed(3);
     item.surface.style.willChange = '';
    } else {
     item.surface.style.transform = '';
     item.shade.style.opacity = '0';
     item.surface.style.willChange = '';
    }

    if (isCovered !== item.covered) {
     item.covered = isCovered;
     item.surface.inert = isCovered;
     item.layer.dataset.covered = String(isCovered);
     item.layer.dataset.stackCovered = String(isCovered);
     if (isCovered) {
      item.surface.style.containIntrinsicBlockSize = item.height + 'px';
      item.surface.style.contentVisibility = 'hidden';
     } else {
      item.surface.style.contentVisibility = '';
      item.surface.style.containIntrinsicBlockSize = '';
     }
     item.surface.style.visibility = isCovered ? 'hidden' : '';
     item.section.dispatchEvent(new CustomEvent('connectivo:coverage', {detail:{covered:isCovered}}));
    }
   }
  });
 }

 function schedule() {
  if (frame === null && !document.hidden) {
   frame = requestAnimationFrame(update);
  }
 }

 measureHeights();
 addEventListener('scroll', schedule, { passive: true });
 addEventListener('resize', () => { measureHeights(); schedule(); }, { passive: true });
 addEventListener('pageshow', () => { measureHeights(); schedule(); }, { passive: true });
 reduced.addEventListener('change', schedule);
 document.addEventListener('connectivo:motion', schedule);
 document.addEventListener('visibilitychange', schedule);

 if (window.ResizeObserver) {
  let roRaf = 0;
  const ro = new ResizeObserver(() => {
   if (roRaf) return;
   roRaf = requestAnimationFrame(() => { roRaf = 0; measureHeights(); schedule(); });
  });
  items.forEach(i => ro.observe(i.layer));
 }
 if (document.fonts) document.fonts.ready.then(() => { measureHeights(); schedule(); });
 update();

 const pricingSec = document.querySelector('.pricing-section');
 if (pricingSec) {
  let mode = 'monthly';
  const cards = [...pricingSec.querySelectorAll('.pricing-card3d')];
  const modeBtns = [...pricingSec.querySelectorAll('[data-pricing-mode]')];
  const badge = pricingSec.querySelector('[data-active-plan-badge]');
  const sel = pricingSec.querySelector('[data-pricing-select]');

  function syncPlan(id) {
   cards.forEach(c => {
    const active = c.dataset.planId === id;
    c.classList.toggle('is-selected', active);
    const button=c.querySelector('[data-select-plan]');
    if(button)button.setAttribute('aria-pressed',String(active));
    if (active && badge) {
     const w = c.getAttribute('data-whole-' + mode);
     const d = c.getAttribute('data-dec-' + mode);
     const u = c.getAttribute('data-unit-' + mode);
     badge.textContent = `SELECTED: ${c.dataset.planName} — $${w}${d}${u}`;
    }
   });
   if (sel && sel.value !== id) sel.value = id;
  }

  modeBtns.forEach(btn => btn.addEventListener('click', () => {
   mode = btn.dataset.pricingMode;
   modeBtns.forEach(b => {b.classList.toggle('is-active', b === btn);b.setAttribute('aria-pressed',String(b===btn));});
   cards.forEach(c => {
    const w = c.querySelector('[data-price-whole]');
    const d = c.querySelector('[data-price-dec]');
    const u = c.querySelector('[data-price-unit]');
    c.classList.add('is-flipping');
    setTimeout(() => {
     if (w) w.textContent = c.getAttribute('data-whole-' + mode);
     if (d) d.textContent = c.getAttribute('data-dec-' + mode);
     if (u) u.textContent = c.getAttribute('data-unit-' + mode);
     c.classList.remove('is-flipping');
    }, 140);
   });
   const activeCard = pricingSec.querySelector('.pricing-card3d.is-selected') || cards[1];
   if (activeCard) setTimeout(() => syncPlan(activeCard.dataset.planId), 150);
  }));

  cards.forEach(c => {
   c.addEventListener('click', () => syncPlan(c.dataset.planId));
   c.addEventListener('pointermove', e => {
    if(reduced.matches || e.pointerType==='touch')return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.setProperty('--prx', (-y * 10).toFixed(2) + 'deg');
    c.style.setProperty('--pry', (x * 12).toFixed(2) + 'deg');
    c.style.setProperty('--pmx', ((x + 0.5) * 100).toFixed(1) + '%');
    c.style.setProperty('--pmy', ((y + 0.5) * 100).toFixed(1) + '%');
   });
   c.addEventListener('pointerleave', () => {
    c.style.setProperty('--prx', '0deg');
    c.style.setProperty('--pry', '0deg');
   });
  });

  if (sel) sel.addEventListener('change', () => syncPlan(sel.value));
  syncPlan(pricingSec.querySelector('.is-selected')?.dataset.planId || 'premium');

 }
})();
