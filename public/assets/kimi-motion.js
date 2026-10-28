/* Go Connectivo — Kimi-inspired product motion.
 * Native Canvas2D / SVG. No renderer, network requests or scroll replacement.
 * Contour and checker mathematics follow the supplied template specification.
 */
(() => {
  'use strict';

  let requestedMotion = true;
  let refreshMotion = () => {};
  document.addEventListener('connectivo:motion', event => {
    if (event.detail && typeof event.detail.enabled === 'boolean') {
      requestedMotion = event.detail.enabled;
      refreshMotion();
    }
  });

  function init() {
    const all = (selector, root = document) => [...root.querySelectorAll(selector)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const phone = matchMedia('(max-width: 639px)');
    const clamp = value => Math.max(0, Math.min(1, value));
    const jobs = new Set();
    const observed = new Map();
    const layoutReaders = [];
    const resizeReaders = [];
    const motionReaders = [];
    let frameId = 0;
    let layoutDirty = true;
    let resizeDirty = true;
    let pageActive = true;
    let motion = requestedMotion && !reduced.matches && !document.body.classList.contains('motion-paused');

    const visibleRect = element => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
    };
    const exposed = job => job.visible && (!job.layer || job.layer.dataset.stackCovered !== 'true');
    const schedule = () => {
      if (!frameId && !document.hidden && pageActive) frameId = requestAnimationFrame(tick);
    };
    const invalidate = job => {
      if (job) job.dirty = true;
      schedule();
    };
    const cancel = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      jobs.forEach(job => { job.last = 0; });
    };

    function tick(now) {
      frameId = 0;
      if (document.hidden || !pageActive) return;
      if (resizeDirty) {
        resizeDirty = false;
        resizeReaders.forEach(fn => fn());
        layoutDirty = true;
      }
      if (layoutDirty) {
        layoutDirty = false;
        layoutReaders.forEach(fn => fn());
      }
      let again = false;
      jobs.forEach(job => {
        if (!exposed(job)) { job.last = 0; return; }
        const active = motion && job.active(now);
        if (job.dirty || active) {
          if (job.dirty || !job.last || now - job.last >= job.interval - 0.5) {
            const dt = job.last ? Math.min((now - job.last) / 1000, 0.064) : 1 / 30;
            job.last = now;
            job.dirty = false;
            job.draw(now, dt, active);
          }
        }
        if (motion && job.active(now)) again = true;
      });
      if (again || layoutDirty || resizeDirty) schedule();
    }

    const intersection = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        (observed.get(entry.target) || []).forEach(job => {
          job.visible = entry.isIntersecting;
          job.ratio = entry.intersectionRatio;
          job.last = 0;
          job.dirty = true;
        });
      });
      schedule();
    }, { threshold: [0, 0.12, 0.25, 0.5, 1] }) : null;

    function addJob(element, draw, active = () => true, fps = 30) {
      const job = {
        element, draw, active, interval: 1000 / fps, last: 0, dirty: true,
        visible: visibleRect(element), ratio: 0,
        layer: element.closest('[data-stack-layer]')
      };
      jobs.add(job);
      if (intersection) {
        const siblings = observed.get(element) || [];
        siblings.push(job);
        observed.set(element, siblings);
        intersection.observe(element);
      }
      return job;
    }

    function context2D(canvas) {
      try {
        const context = canvas.getContext('2d');
        if (context) {
          canvas.setAttribute('aria-hidden', 'true');
          canvas.style.pointerEvents = 'none';
          return context;
        }
      } catch (_) {}
      canvas.style.display = 'none';
      return null;
    }

    function canvasSize(canvas, context, maxDensity = 1.5) {
      const box = canvas.getBoundingClientRect();
      const width = canvas.clientWidth || box.width;
      const height = canvas.clientHeight || box.height;
      if (width < 1 || height < 1) return { width: 0, height: 0, density: 1 };
      const pixelBudget = Math.sqrt(1200000 / Math.max(1, width * height));
      const density = Math.min(devicePixelRatio || 1, maxDensity, pixelBudget);
      const backingWidth = Math.max(1, Math.round(width * density));
      const backingHeight = Math.max(1, Math.round(height * density));
      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }
      context.setTransform(density, 0, 0, density, 0, 0);
      return { width, height, density };
    }

    // Shared technical contour field: two clean isolines through a warped sine field.
    all('canvas[data-contour]').forEach(canvas => {
      const ctx = context2D(canvas);
      if (!ctx) return;
      let size = { width: 0, height: 0 };
      let cols = 0, rows = 0, elapsed = 0;
      let values = new Float32Array(0);
      const dark = canvas.dataset.contour === 'dark';
      const field = (x, y, t) => (
        Math.sin(x + t * 0.6) * 0.5 +
        Math.sin(y * 0.85 - t * 0.45) * 0.45 +
        Math.sin((x + y) * 0.65 + t * 0.35) * 0.35 +
        Math.sin((x - y) * 0.95 - t * 0.55) * 0.25
      ) * 0.5 + 0.5;
      const fraction = (level, a, b) => Math.abs(b - a) < 0.000001 ? 0.5 : (level - a) / (b - a);
      const segment = (x1, y1, x2, y2) => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); };
      const job = addJob(canvas, (_, dt, active) => {
        if (!size.width || !size.height) return;
        if (active) elapsed += dt;
        const { width, height } = size;
        const t = elapsed * 1.66;
        const aspect = width / height;
        const stepX = width / cols, stepY = height / rows;
        for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
          const nx = (i / cols * 2 - 1) * aspect * 3.8;
          const ny = (j / rows * 2 - 1) * 3.8;
          const qx = nx + Math.sin(ny * 0.8 + t * 0.7) * 0.37;
          const qy = ny + Math.cos(nx * 0.7 - t * 0.6) * 0.37;
          values[j * (cols + 1) + i] = field(qx, qy, t) * 2.5;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = dark ? 'rgba(255,255,255,.12)' : 'rgba(16,17,20,.065)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let level = 0.5; level < 2.5; level++) {
          for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
            const offset = j * (cols + 1) + i;
            const a = values[offset], b = values[offset + 1];
            const d = values[offset + cols + 1], c = values[offset + cols + 2];
            const index = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
            if (index === 0 || index === 15) continue;
            const x0 = i * stepX, y0 = j * stepY;
            const tx = x0 + stepX * fraction(level, a, b);
            const ry = y0 + stepY * fraction(level, b, c);
            const bx = x0 + stepX * fraction(level, d, c);
            const ly = y0 + stepY * fraction(level, a, d);
            switch (index) {
              case 1: case 14: segment(x0, ly, bx, y0 + stepY); break;
              case 2: case 13: segment(bx, y0 + stepY, x0 + stepX, ry); break;
              case 3: case 12: segment(x0, ly, x0 + stepX, ry); break;
              case 4: case 11: segment(tx, y0, x0 + stepX, ry); break;
              case 6: case 9: segment(tx, y0, bx, y0 + stepY); break;
              case 7: case 8: segment(x0, ly, tx, y0); break;
              case 5: segment(x0, ly, tx, y0); segment(bx, y0 + stepY, x0 + stepX, ry); break;
              case 10: segment(x0, ly, bx, y0 + stepY); segment(tx, y0, x0 + stepX, ry); break;
            }
          }
        }
        ctx.stroke();
        canvas.dataset.motionReady = 'true';
      });
      resizeReaders.push(() => {
        size = canvasSize(canvas, ctx);
        if (!size.width) return;
        cols = size.width >= size.height ? 96 : Math.max(8, Math.round(96 * size.width / size.height));
        rows = Math.max(8, Math.round(cols * size.height / size.width));
        values = new Float32Array((cols + 1) * (rows + 1));
        job.dirty = true;
      });
    });

    // A sticky layer keeps its own positioning; only its inner surface recedes.
    const pinned = [];
    all('[data-sticky-stack]').forEach(stack => {
      const layers = [...stack.children].filter(element => element.matches('[data-stack-layer]'));
      layers.slice(0, -1).forEach((layer, i) => {
        const surface = layer.querySelector('[data-stack-surface]');
        const shade = layer.querySelector('[data-stack-shade]');
        if (surface) pinned.push({ layer, surface, shade, next: layers[i + 1] });
      });
    });
    function drawStack() {
      const view = innerHeight || 1;
      pinned.forEach(({ layer, surface, shade, next }) => {
        const stacked = motion && getComputedStyle(layer).position === 'sticky';
        const progress = stacked ? clamp(1 - next.getBoundingClientRect().top / view) : 0;
        const shrink = stacked && !phone.matches ? 0.1 : 0;
        surface.style.transform = progress > 0 && shrink ? `scale(${1 - shrink * progress})` : '';
        surface.style.willChange = progress > 0 && progress < 1 && shrink ? 'transform' : '';
        if (shade) shade.style.opacity = stacked ? String(0.55 * progress) : '0';
        // Covered sticky controls cannot be brought into view by focus scrolling.
        // Release them again on uncover, or when motion / sticky positioning is off.
        const covered = stacked && progress >= 0.999;
        surface.inert = covered;
        layer.dataset.stackCovered = covered ? 'true' : 'false';
      });
      if (!intersection) jobs.forEach(job => { job.visible = visibleRect(job.element); });
    }
    layoutReaders.push(drawStack);

    // Deterministic square dissolve. Draws on scroll/resize rather than in a loop.
    const cellNoise = (x, y) => {
      let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
      n = Math.imul(n ^ (n >>> 13), 1274126177);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    };
    all('canvas[data-checker]').forEach(canvas => {
      const ctx = context2D(canvas);
      if (!ctx) return;
      let size = { width: 0, height: 0 };
      let previous = -1;
      const draw = () => {
        if (!size.width) return;
        const rect = canvas.getBoundingClientRect();
        const progress = motion ? clamp(1 - rect.top / (innerHeight || 1)) : 1;
        if (progress === previous) return;
        previous = progress;
        ctx.clearRect(0, 0, size.width, size.height);
        if (progress >= 0.5) return;
        const cell = 24;
        const columns = Math.ceil(size.width / cell), rows = Math.ceil(size.height / cell);
        const surface = canvas.dataset.checker === 'dark' ? '#0a0b0e' : '#ffffff';
        for (let y = 0; y < rows; y++) {
          const depth = y / Math.max(1, rows - 1) + progress * 2;
          if (depth > 1) break;
          const solid = depth <= 0.16;
          const fade = clamp(1 - (depth - 0.16) / 0.84);
          for (let x = 0; x < columns; x++) {
            if (!solid && ((x + y) % 2 !== 0 || cellNoise(x, y) > fade)) continue;
            ctx.fillStyle = !solid && cellNoise(x + 101, y + 57) < 0.06 ? '#ff7900' : surface;
            ctx.fillRect(x * cell, y * cell, cell, cell);
          }
        }
      };
      resizeReaders.push(() => { size = canvasSize(canvas, ctx); previous = -1; });
      layoutReaders.push(draw);
      motionReaders.push(() => { previous = -1; });
    });

    // A single six-second journey through the product network, then a settled route.
    all('svg[data-system-trace]').forEach(svg => {
      const path = svg.querySelector('[data-trace-path]');
      if (!path || typeof path.getTotalLength !== 'function') return;
      const glow = svg.querySelector('[data-trace-glow]');
      const head = svg.querySelector('[data-trace-head]');
      const nodes = all('[data-trace-node]', svg).map(node => ({ node, at: clamp(Number(node.dataset.at) || 0) }));
      const status = svg.querySelector('[data-trace-status]') || svg.parentElement.querySelector('[data-trace-status]');
      let length = 0, elapsed = 0, started = false, complete = !motion;
      let progress = complete ? 1 : 0;
      try { length = path.getTotalLength(); } catch (_) { return; }
      if (!length) return;
      if (glow && !glow.getAttribute('d')) glow.setAttribute('d', path.getAttribute('d') || '');
      const render = (amount, heat) => {
        const distance = amount * length;
        path.style.strokeDasharray = `${length} ${length}`;
        path.style.strokeDashoffset = String(length - distance);
        if (glow) {
          const tail = Math.min(distance, length * 0.13);
          glow.style.strokeDasharray = `${tail} ${length + tail}`;
          glow.style.strokeDashoffset = String(-(distance - tail));
          glow.style.opacity = String(heat * 0.9);
        }
        if (head) {
          const point = path.getPointAtLength(distance);
          head.setAttribute('cx', point.x.toFixed(2));
          head.setAttribute('cy', point.y.toFixed(2));
          head.style.opacity = String(heat);
        }
        nodes.forEach(({ node, at }) => {
          const active = amount >= at;
          node.classList.toggle('is-active', active);
          node.dataset.active = String(active);
        });
      };
      const job = addJob(svg, (_, dt, active) => {
        if (!motion) {
          complete = true; progress = 1; elapsed = 6.8;
        } else if (active) {
          if (!started) {
            started = true;
            if (status) status.textContent = 'CONNECTING SYSTEMS';
          }
          elapsed += dt;
          progress = 0.5 - Math.cos(Math.PI * clamp(elapsed / 6)) * 0.5;
          if (elapsed >= 6.8) complete = true;
        }
        const heat = !motion || complete ? 0 : elapsed <= 6 ? 1 : Math.pow(1 - clamp((elapsed - 6) / 0.8), 3);
        render(progress, started || complete ? heat : 0);
        if (complete && status) status.textContent = 'SYSTEMS CONNECTED';
      }, () => !complete && (started || job.ratio >= 0.25 || (job.visible && svg.getBoundingClientRect().top < innerHeight * 0.6)));
      render(progress, 0);
      motionReaders.push(() => {
        if (!motion) { complete = true; progress = 1; elapsed = 6.8; render(1, 0); }
        job.dirty = true;
      });
    });

    // Meaningful depth: tilt the product surface gently; never move the surrounding copy.
    all('[data-product-object]').forEach(object => {
      let x = 0, y = 0, targetX = 0, targetY = 0;
      const write = () => {
        object.style.setProperty('--product-rx', `${x.toFixed(3)}deg`);
        object.style.setProperty('--product-ry', `${y.toFixed(3)}deg`);
      };
      const job = addJob(object, (_, dt, active) => {
        if (!motion || !finePointer.matches) { x = 0; y = 0; targetX = 0; targetY = 0; }
        else if (active) {
          const follow = 1 - Math.exp(-dt / 0.09);
          x += (targetX - x) * follow;
          y += (targetY - y) * follow;
          if (Math.abs(targetX - x) < 0.005) x = targetX;
          if (Math.abs(targetY - y) < 0.005) y = targetY;
        }
        write();
      }, () => finePointer.matches && (Math.abs(targetX - x) > 0.005 || Math.abs(targetY - y) > 0.005), 60);
      object.addEventListener('pointermove', event => {
        if (!motion || !finePointer.matches || event.pointerType === 'touch') return;
        const rect = object.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetX = -(clamp((event.clientY - rect.top) / rect.height) - 0.5) * 4;
        targetY = (clamp((event.clientX - rect.left) / rect.width) - 0.5) * 6;
        invalidate(job);
      }, { passive: true });
      object.addEventListener('pointerleave', () => { targetX = targetY = 0; invalidate(job); });
      motionReaders.push(() => {
        if (!motion) { x = y = targetX = targetY = 0; write(); }
        job.dirty = true;
      });
    });

    // The finished product is the default. A temporary cursor trail exposes its blueprint.
    const waitImage = image => new Promise((resolve, reject) => {
      if (image.complete) { image.naturalWidth ? resolve(image) : reject(); return; }
      image.addEventListener('load', () => resolve(image), { once: true });
      image.addEventListener('error', reject, { once: true });
    });
    all('[data-product-reveal]').forEach(stage => {
      const base = stage.querySelector('img[data-reveal-base]');
      const finished = stage.querySelector('img[data-reveal-finished]');
      const canvas = stage.querySelector('canvas[data-reveal-canvas]');
      if (!base || !finished || !canvas) return;
      const ctx = context2D(canvas);
      const showFinished = () => {
        base.style.opacity = '0';
        finished.style.opacity = '1';
        finished.style.visibility = 'visible';
      };
      if (!ctx) { showFinished(); return; }
      const mask = document.createElement('canvas');
      const maskCtx = context2D(mask);
      if (!maskCtx) { canvas.style.display = 'none'; showFinished(); return; }
      let size = { width: 0, height: 0, density: 1 };
      let ready = false, failed = false, elapsed = 0, introDone = !motion;
      let pointer = null, smoothed = null, lastMove = -Infinity;
      let inside = false, trail = [];
      let fit = 'contain';
      const INTRO_SECONDS = 1.35;
      const TRAIL_MS = 620;
      const imageRect = image => {
        const iw = image.naturalWidth || size.width, ih = image.naturalHeight || size.height;
        if (fit === 'fill') return { x: 0, y: 0, w: size.width, h: size.height };
        const scale = fit === 'cover' ? Math.max(size.width / iw, size.height / ih) : Math.min(size.width / iw, size.height / ih);
        const w = iw * scale, h = ih * scale;
        return { x: (size.width - w) / 2, y: (size.height - h) / 2, w, h };
      };
      const drawImage = image => {
        const rect = imageRect(image);
        ctx.drawImage(image, rect.x, rect.y, rect.w, rect.h);
      };
      const clear = () => {
        ctx.clearRect(0, 0, size.width, size.height);
        maskCtx.clearRect(0, 0, size.width, size.height);
      };
      const job = addJob(stage, (now, dt, active) => {
        if (!ready || failed || !size.width) return;
        clear();
        if (!motion) { introDone = true; trail = []; showFinished(); return; }
        const { width, height } = size;
        if (!introDone) {
          if (active) elapsed += dt;
          const amount = clamp(elapsed / INTRO_SECONDS);
          const front = (-0.08 + amount * 1.16) * height;
          maskCtx.globalCompositeOperation = 'source-over';
          for (let x = 0; x < width; x += 8) {
            const wobble = Math.sin(x * 0.027 + amount * 6) * 7 + Math.sin(x * 0.071 - amount * 4) * 3;
            const top = front + wobble;
            const edge = maskCtx.createLinearGradient(0, top - 9, 0, top + 7);
            edge.addColorStop(0, 'rgba(255,255,255,0)');
            edge.addColorStop(1, '#fff');
            maskCtx.fillStyle = edge;
            maskCtx.fillRect(x, top - 9, 9, height - top + 10);
          }
          drawImage(base);
          ctx.globalCompositeOperation = 'destination-in';
          ctx.drawImage(mask, 0, 0, mask.width, mask.height, 0, 0, width, height);
          ctx.globalCompositeOperation = 'source-over';
          if (amount > 0.05 && amount < 0.95) {
            ctx.save();
            ctx.strokeStyle = 'rgba(239,134,24,.86)';
            ctx.shadowColor = '#ff7900';
            ctx.shadowBlur = 12;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let x = 0; x <= width; x += 6) {
              const y = front + Math.sin(x * 0.027 + amount * 6) * 7 + Math.sin(x * 0.071 - amount * 4) * 3;
              x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
            }
            ctx.stroke();
            ctx.restore();
          }
          if (amount >= 1) { introDone = true; clear(); }
          return;
        }
        if (!finePointer.matches) { trail = []; return; }
        trail = trail.filter(point => now - point.born < TRAIL_MS);
        if (active && inside && pointer && finePointer.matches && now - lastMove < 140) {
          if (!smoothed) smoothed = { ...pointer };
          const oldX = smoothed.x, oldY = smoothed.y;
          const follow = 1 - Math.exp(-dt / 0.055);
          smoothed.x += (pointer.x - smoothed.x) * follow;
          smoothed.y += (pointer.y - smoothed.y) * follow;
          const speed = Math.hypot(smoothed.x - oldX, smoothed.y - oldY) / Math.max(dt, 0.001);
          trail.unshift({ x: smoothed.x, y: smoothed.y, born: now, pace: clamp(speed / 900) });
          trail.length = Math.min(trail.length, 24);
        }
        if (trail.length < 2) return;
        maskCtx.globalCompositeOperation = 'source-over';
        maskCtx.lineCap = 'round';
        maskCtx.lineJoin = 'round';
        const radius = Math.max(28, Math.min(width, height) * 0.115);
        for (let i = trail.length - 2; i >= 0; i--) {
          const a = trail[i], b = trail[i + 1];
          const age = clamp((now - a.born) / TRAIL_MS);
          const weight = Math.pow(1 - age, 1.5);
          const thickness = radius * (0.55 + a.pace * 0.55) * weight;
          if (thickness < 0.5) continue;
          const mx = (a.x + b.x) * 0.5 + Math.sin(now * 0.002 + i * 1.1) * 3;
          const my = (a.y + b.y) * 0.5 + Math.cos(now * 0.0017 + i * 0.8) * 3;
          maskCtx.strokeStyle = `rgba(255,255,255,${weight * 0.17})`;
          maskCtx.lineWidth = thickness * 1.2;
          maskCtx.beginPath(); maskCtx.moveTo(b.x, b.y); maskCtx.quadraticCurveTo(mx, my, a.x, a.y); maskCtx.stroke();
          maskCtx.strokeStyle = `rgba(255,255,255,${weight * 0.95})`;
          maskCtx.lineWidth = thickness;
          maskCtx.stroke();
        }
        drawImage(base);
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(mask, 0, 0, mask.width, mask.height, 0, 0, width, height);
        ctx.globalCompositeOperation = 'source-over';
      }, now => ready && !failed && (!introDone || (finePointer.matches && (now - lastMove < TRAIL_MS + 180 || trail.length > 0))));

      const resize = () => {
        size = canvasSize(canvas, ctx);
        if (!size.width) return;
        mask.width = canvas.width;
        mask.height = canvas.height;
        maskCtx.setTransform(size.density, 0, 0, size.density, 0, 0);
        fit = getComputedStyle(finished).objectFit || 'contain';
        trail = [];
        smoothed = null;
        job.dirty = true;
      };
      resizeReaders.push(resize);
      if (motion) { base.style.opacity = '1'; finished.style.opacity = '0'; }
      else showFinished();
      const loadGuard = setTimeout(() => { if (!ready) { introDone = true; showFinished(); } }, 2500);
      Promise.all([waitImage(base), waitImage(finished)]).then(() => {
        clearTimeout(loadGuard);
        ready = true;
        resize();
        showFinished();
        invalidate(job);
      }).catch(() => {
        clearTimeout(loadGuard);
        failed = true;
        canvas.style.display = 'none';
        showFinished();
        if (!finished.naturalWidth && base.naturalWidth) { base.style.opacity = '1'; finished.style.opacity = '0'; }
      });
      stage.addEventListener('pointermove', event => {
        if (!motion || !finePointer.matches || event.pointerType === 'touch') return;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer = { x: clamp((event.clientX - rect.left) / rect.width) * size.width, y: clamp((event.clientY - rect.top) / rect.height) * size.height };
        inside = true;
        lastMove = performance.now();
        invalidate(job);
      }, { passive: true });
      stage.addEventListener('pointerleave', () => { inside = false; smoothed = null; invalidate(job); });
      motionReaders.push(() => {
        if (!motion) { introDone = true; trail = []; pointer = smoothed = null; clear(); showFinished(); }
        job.dirty = true;
      });
    });

    refreshMotion = () => {
      motion = requestedMotion && !reduced.matches && !document.body.classList.contains('motion-paused');
      motionReaders.forEach(fn => fn());
      jobs.forEach(job => { job.dirty = true; job.last = 0; });
      layoutDirty = true;
      schedule();
    };
    const listenMedia = query => {
      if (query.addEventListener) query.addEventListener('change', refreshMotion);
      else if (query.addListener) query.addListener(refreshMotion);
    };
    listenMedia(reduced);
    listenMedia(finePointer);
    listenMedia(phone);
    if ('MutationObserver' in window) new MutationObserver(refreshMotion).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    addEventListener('scroll', () => { layoutDirty = true; schedule(); }, { passive: true });
    addEventListener('resize', () => { resizeDirty = true; schedule(); }, { passive: true });
    if ('ResizeObserver' in window) {
      const resizeObserver = new ResizeObserver(() => { resizeDirty = true; schedule(); });
      all('canvas[data-contour], canvas[data-checker], [data-product-reveal]').forEach(element => resizeObserver.observe(element));
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancel();
      else { layoutDirty = true; jobs.forEach(job => { job.dirty = true; }); schedule(); }
    });
    addEventListener('pagehide', () => { pageActive = false; cancel(); });
    addEventListener('pageshow', () => { pageActive = true; resizeDirty = true; schedule(); });
    refreshMotion();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
