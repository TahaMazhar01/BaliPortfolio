/* Go Connectivo / BALI — original, alpha-masked robot motion.
 * The native image is always the finished, accessible fallback.
 * Canvas2D only; no remote requests, WebGL, or per-frame image readback.
 */
(() => {
  'use strict';

  let requestedMotion = true;
  let refreshMotion = () => {};
  try { requestedMotion = localStorage.getItem('connectivo-motion') !== 'paused'; } catch (_) {}
  document.addEventListener('connectivo:motion', event => {
    if (event.detail && typeof event.detail.enabled === 'boolean') {
      requestedMotion = event.detail.enabled;
      refreshMotion();
    }
  });

  function init() {
    const stage = document.querySelector('[data-bali-stage]');
    const object = stage && stage.querySelector('[data-bali-object]');
    const image = object && object.querySelector('img[data-bali-image]');
    const canvas = object && object.querySelector('canvas[data-bali-canvas]');
    if (!stage || !object || !image || !canvas) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const layer = stage.closest('[data-stack-layer]');
    const surface = stage.closest('[data-stack-surface]');
    const treatment = document.createElement('canvas');
    const mask = document.createElement('canvas');
    let ctx, treatmentContext, maskContext;
    try {
      ctx = canvas.getContext('2d', { alpha: true });
      treatmentContext = treatment.getContext('2d', { alpha: true });
      maskContext = mask.getContext('2d', { alpha: true });
    } catch (_) {}
    if (!ctx || !treatmentContext || !maskContext) {
      canvas.style.display = 'none';
      stage.dataset.baliReady = 'fallback';
      return;
    }

    canvas.style.pointerEvents = 'none';
    canvas.setAttribute('aria-hidden', 'true');
    const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
    const mediaListener = (query, fn) => {
      if (query.addEventListener) query.addEventListener('change', fn);
      else if (query.addListener) query.addListener(fn);
    };
    const inViewport = () => {
      const box = stage.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
    };
    const stackCovered = () => !!((layer && layer.dataset.stackCovered === 'true') || (surface && surface.inert));
    let motion = requestedMotion && !reduced.matches && !document.body.classList.contains('motion-paused');
    let visible = inViewport();
    let pageActive = true;
    let contextLost = false;
    let imageReady = false;
    let frame = 0;
    let lastFrame = 0;
    let needsSize = true;
    let size = { width: 0, height: 0, density: 1, pixelWidth: 0, pixelHeight: 0 };
    let bakedWidth = 0, bakedHeight = 0, bakedImage = '';
    let introTime = 0;
    let introStartedAt = null;
    let introFinished = !motion || !visible || document.hidden;
    let overlayVisible = false;
    let pointerInside = false;
    let pointerPending = false;
    let pointerX = 0, pointerY = 0;
    let targetRx = 0, targetRy = 0;
    let rx = 0, ry = 0, breath = 0;
    let lastSample = null;
    let trails = [];
    const INTRO_SECONDS = 1.05;
    const TRAIL_MS = 540;
    const MAX_TILT = 2.8;
    const canAnimate = () => motion && visible && pageActive && !document.hidden && !contextLost && !stackCovered();

    function clearOverlay() {
      if (overlayVisible) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      overlayVisible = false;
      if (canvas.dataset.baliActive !== 'false') canvas.dataset.baliActive = 'false';
    }

    function neutralTransform() {
      targetRx = targetRy = rx = ry = breath = 0;
      object.style.setProperty('--bali-rx', '0deg');
      object.style.setProperty('--bali-ry', '0deg');
      object.style.setProperty('--bali-float', '0px');
    }

    function settle(finishIntro = true) {
      if (frame) cancelAnimationFrame(frame);
      frame = lastFrame = 0;
      trails = [];
      lastSample = null;
      pointerInside = pointerPending = false;
      if (finishIntro) introFinished = true;
      clearOverlay();
      neutralTransform();
    }

    function schedule() {
      if (!frame && imageReady && canAnimate()) frame = requestAnimationFrame(tick);
    }

    function syncActive() {
      if (canAnimate()) schedule();
      else settle();
    }

    refreshMotion = () => {
      const next = requestedMotion && !reduced.matches && !document.body.classList.contains('motion-paused');
      if (next === motion) return;
      motion = next;
      if (!motion) settle();
      else { needsSize = true; schedule(); }
    };

    // Build the technical finish once per image / actual backing-size change.
    // Its alpha is the source image's alpha, including soft silhouette edges.
    function bakeTreatment() {
      const width = object.clientWidth;
      const height = object.clientHeight;
      if (width < 1 || height < 1 || !image.naturalWidth || !image.naturalHeight) return false;
      const density = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1000000 / (width * height)));
      const pixelWidth = Math.max(1, Math.floor(width * density));
      const pixelHeight = Math.max(1, Math.floor(height * density));
      size = { width, height, density, pixelWidth, pixelHeight };
      const source = image.currentSrc || image.src;
      if (bakedWidth === pixelWidth && bakedHeight === pixelHeight && bakedImage === source) return true;

      [canvas, treatment, mask].forEach(layerCanvas => {
        if (layerCanvas.width !== pixelWidth) layerCanvas.width = pixelWidth;
        if (layerCanvas.height !== pixelHeight) layerCanvas.height = pixelHeight;
      });
      overlayVisible = false;
      const scale = Math.min(pixelWidth / image.naturalWidth, pixelHeight / image.naturalHeight);
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;
      const left = (pixelWidth - imageWidth) * 0.5;
      const top = (pixelHeight - imageHeight) * 0.5;
      const drawSource = context => context.drawImage(image, left, top, imageWidth, imageHeight);
      const t = treatmentContext;
      t.setTransform(1, 0, 0, 1, 0, 0);
      t.globalCompositeOperation = 'source-over';
      t.globalAlpha = 1;
      t.clearRect(0, 0, pixelWidth, pixelHeight);
      // A neutral metallic body retains the original visor and surface detail.
      t.filter = 'grayscale(1) contrast(1.2) brightness(1.12)';
      drawSource(t);
      t.filter = 'none';
      t.globalCompositeOperation = 'source-atop';
      t.fillStyle = 'rgba(14,14,15,.17)';
      t.fillRect(0, 0, pixelWidth, pixelHeight);
      t.fillStyle = 'rgba(255,136,38,.055)';
      t.fillRect(0, 0, pixelWidth, pixelHeight);

      // Edge sampling is bounded to <= 420px on the long side, only at bake time.
      // No pixels are ever read during the animation loop.
      const edge = document.createElement('canvas');
      const edgeScale = Math.min(1, 420 / Math.max(pixelWidth, pixelHeight));
      edge.width = Math.max(2, Math.round(pixelWidth * edgeScale));
      edge.height = Math.max(2, Math.round(pixelHeight * edgeScale));
      try {
        const edgeContext = edge.getContext('2d', { willReadFrequently: true });
        if (edgeContext) {
          edgeContext.drawImage(image, left * edgeScale, top * edgeScale, imageWidth * edgeScale, imageHeight * edgeScale);
          const pixels = edgeContext.getImageData(0, 0, edge.width, edge.height);
          const input = pixels.data;
          const count = edge.width * edge.height;
          const luminance = new Float32Array(count);
          const alpha = new Uint8Array(count);
          for (let i = 0; i < count; i++) {
            const offset = i * 4;
            luminance[i] = input[offset] * 0.2126 + input[offset + 1] * 0.7152 + input[offset + 2] * 0.0722;
            alpha[i] = input[offset + 3];
          }
          for (let y = 0; y < edge.height; y++) for (let x = 0; x < edge.width; x++) {
            const i = y * edge.width + x;
            const offset = i * 4;
            const leftIndex = y * edge.width + Math.max(0, x - 1);
            const rightIndex = y * edge.width + Math.min(edge.width - 1, x + 1);
            const topIndex = Math.max(0, y - 1) * edge.width + x;
            const bottomIndex = Math.min(edge.height - 1, y + 1) * edge.width + x;
            const contrast = Math.abs(luminance[rightIndex] - luminance[leftIndex]) + Math.abs(luminance[bottomIndex] - luminance[topIndex]);
            const silhouette = Math.abs(alpha[rightIndex] - alpha[leftIndex]) + Math.abs(alpha[bottomIndex] - alpha[topIndex]);
            const strength = clamp((Math.max(contrast, silhouette * 0.75) - 11) / 104);
            input[offset] = 255;
            input[offset + 1] = 143 + Math.round(luminance[i] * 0.18);
            input[offset + 2] = 46 + Math.round(luminance[i] * 0.24);
            input[offset + 3] = Math.round(alpha[i] * Math.pow(strength, 0.72) * 0.9);
          }
          edgeContext.putImageData(pixels, 0, 0);
          t.drawImage(edge, 0, 0, pixelWidth, pixelHeight);
        }
      } catch (_) {
        // A restricted canvas still has the source-clipped scan-line fallback.
      }

      t.lineWidth = Math.max(1, density * 0.75);
      const rowStep = Math.max(5, 7 * density);
      for (let y = top, row = 0; y < top + imageHeight; y += rowStep, row++) {
        t.strokeStyle = row % 5 === 0 ? 'rgba(255,178,89,.5)' : 'rgba(255,155,61,.23)';
        t.beginPath();
        t.moveTo(left, y);
        t.lineTo(left + imageWidth, y);
        t.stroke();
      }
      t.strokeStyle = 'rgba(255,170,78,.17)';
      t.setLineDash([2 * density, 10 * density]);
      t.beginPath();
      for (let x = left + imageWidth * 0.15; x < left + imageWidth; x += 64 * density) {
        t.moveTo(x, top);
        t.lineTo(x, top + imageHeight);
      }
      t.stroke();
      t.setLineDash([]);
      t.globalCompositeOperation = 'source-over';
      bakedWidth = pixelWidth;
      bakedHeight = pixelHeight;
      bakedImage = source;
      trails = [];
      lastSample = null;
      stage.dataset.baliReady = 'true';
      return true;
    }

    function samplePointer(now) {
      if (!pointerPending || !pointerInside || !finePointer.matches) return;
      pointerPending = false;
      // Two reads only on a sampled pointer move; transforms are written later.
      const stageBox = stage.getBoundingClientRect();
      const objectBox = object.getBoundingClientRect();
      if (!stageBox.width || !stageBox.height || !objectBox.width || !objectBox.height) return;
      targetRy = clamp((pointerX - stageBox.left) / stageBox.width * 2 - 1, -1, 1) * MAX_TILT;
      targetRx = -clamp((pointerY - stageBox.top) / stageBox.height * 2 - 1, -1, 1) * MAX_TILT;
      const x = (pointerX - objectBox.left) / objectBox.width;
      const y = (pointerY - objectBox.top) / objectBox.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { lastSample = null; return; }
      const moved = !lastSample || Math.hypot((x - lastSample.x) * size.width, (y - lastSample.y) * size.height) > 2;
      if (!moved) return;
      // Add one midpoint for a fast stroke, keeping the entire trail bounded.
      if (lastSample && now - lastSample.time < 100) {
        const distance = Math.hypot((x - lastSample.x) * size.width, (y - lastSample.y) * size.height);
        if (distance > 40 && distance < 260) trails.push({ x: (x + lastSample.x) * 0.5, y: (y + lastSample.y) * 0.5, time: now - 10 });
      }
      trails.push({ x, y, time: now });
      if (trails.length > 22) trails.splice(0, trails.length - 22);
      lastSample = { x, y, time: now };
    }

    function drawOverlay(now) {
      trails = trails.filter(point => now - point.time < TRAIL_MS);
      const scanning = !introFinished;
      if (!scanning && !trails.length) { clearOverlay(); return; }
      const { pixelWidth: width, pixelHeight: height, density } = size;
      const m = maskContext;
      m.setTransform(1, 0, 0, 1, 0, 0);
      m.globalCompositeOperation = 'source-over';
      m.globalAlpha = 1;
      m.clearRect(0, 0, width, height);
      let scanY = -height;
      if (scanning) {
        const progress = clamp(introTime / INTRO_SECONDS);
        scanY = height * (-0.14 + progress * 1.28);
        const band = Math.max(62 * density, height * 0.145);
        const strength = Math.min(1, progress * 12, (1 - progress) * 10);
        const scan = m.createLinearGradient(0, scanY - band, 0, scanY + band * 0.45);
        scan.addColorStop(0, 'rgba(255,255,255,0)');
        scan.addColorStop(0.28, `rgba(255,255,255,${strength * 0.22})`);
        scan.addColorStop(0.67, `rgba(255,255,255,${strength * 0.94})`);
        scan.addColorStop(0.8, `rgba(255,255,255,${strength * 0.3})`);
        scan.addColorStop(1, 'rgba(255,255,255,0)');
        m.fillStyle = scan;
        m.fillRect(0, scanY - band, width, band * 1.45);
      }
      const baseRadius = clamp(Math.min(width, height) * 0.21, 48 * density, 112 * density);
      trails.forEach(point => {
        const life = clamp(1 - (now - point.time) / TRAIL_MS);
        const radius = baseRadius * (0.72 + life * 0.28);
        const x = point.x * width, y = point.y * height;
        const strength = Math.pow(life, 1.45) * 0.83;
        const glow = m.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, `rgba(255,255,255,${strength})`);
        glow.addColorStop(0.36, `rgba(255,255,255,${strength * 0.82})`);
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        m.fillStyle = glow;
        m.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      });

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(treatment, 0, 0);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(mask, 0, 0);
      // A thin warm glint travels over the actual metal, never the canvas box.
      if (scanning) {
        const glintWidth = Math.max(3 * density, height * 0.013);
        const glint = ctx.createLinearGradient(0, scanY - glintWidth, 0, scanY + glintWidth);
        glint.addColorStop(0, 'rgba(255,174,81,0)');
        glint.addColorStop(0.45, 'rgba(255,184,97,.34)');
        glint.addColorStop(0.5, 'rgba(255,242,215,.84)');
        glint.addColorStop(0.58, 'rgba(255,177,80,.3)');
        glint.addColorStop(1, 'rgba(255,174,81,0)');
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = glint;
        ctx.fillRect(0, scanY - glintWidth, width, glintWidth * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
      overlayVisible = true;
      const activeEffect = scanning ? 'scan' : 'trail';
      if (canvas.dataset.baliActive !== activeEffect) canvas.dataset.baliActive = activeEffect;
    }

    function tick(now) {
      frame = 0;
      if (!canAnimate()) { settle(); return; }
      if (lastFrame && now - lastFrame < 1000 / 30 - 0.5) { schedule(); return; }
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.064) : 1 / 30;
      lastFrame = now;
      try {
        if (needsSize) {
          needsSize = false;
          if (!bakeTreatment()) return;
        }
        if (!introFinished) {
          if (introStartedAt === null) introStartedAt = now;
          introTime = Math.min(INTRO_SECONDS, (now - introStartedAt) / 1000);
          if (introTime >= INTRO_SECONDS) introFinished = true;
        }
        samplePointer(now);
        drawOverlay(now);
        const ease = 1 - Math.exp(-dt * 7.5);
        rx += (targetRx - rx) * ease;
        ry += (targetRy - ry) * ease;
        breath += dt * 0.86;
        object.style.setProperty('--bali-rx', `${rx.toFixed(3)}deg`);
        object.style.setProperty('--bali-ry', `${ry.toFixed(3)}deg`);
        object.style.setProperty('--bali-float', `${(-Math.sin(breath) * 1.8).toFixed(3)}px`);
      } catch (_) {
        // Any unavailable drawing feature leaves the fully visible native image.
        motion = false;
        settle();
        canvas.style.display = 'none';
        stage.dataset.baliReady = 'fallback';
        return;
      }
      schedule();
    }

    stage.addEventListener('pointermove', event => {
      if (!finePointer.matches || !canAnimate() || event.pointerType === 'touch') return;
      pointerInside = pointerPending = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      schedule();
    }, { passive: true });
    const leavePointer = () => {
      pointerInside = pointerPending = false;
      targetRx = targetRy = 0;
      lastSample = null;
    };
    stage.addEventListener('pointerleave', leavePointer, { passive: true });
    stage.addEventListener('pointercancel', leavePointer, { passive: true });
    mediaListener(finePointer, () => {
      leavePointer();
      trails = [];
      clearOverlay();
      schedule();
    });
    mediaListener(reduced, refreshMotion);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        const entry = entries[0];
        if (!entry) return;
        visible = entry.isIntersecting && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0;
        syncActive();
      }, { threshold: [0, 0.05] }).observe(stage);
    }
    const onResize = () => {
      needsSize = true;
      if (!('IntersectionObserver' in window)) visible = inViewport();
      schedule();
    };
    if ('ResizeObserver' in window) {
      // Observe the CSS-sized object, never backing-store canvas dimensions.
      let observedWidth = -1, observedHeight = -1;
      new ResizeObserver(entries => {
        const entry = entries[0];
        if (!entry) return;
        const { width, height } = entry.contentRect;
        if (width === observedWidth && height === observedHeight) return;
        observedWidth = width;
        observedHeight = height;
        onResize();
      }).observe(object);
    }
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', () => {
      if (!('IntersectionObserver' in window)) visible = inViewport();
      syncActive();
    }, { passive: true });

    if ('MutationObserver' in window) {
      new MutationObserver(refreshMotion).observe(document.body, { attributes: true, attributeFilter: ['class'] });
      if (layer || surface) {
        let covered = stackCovered();
        const stackObserver = new MutationObserver(() => {
          const next = stackCovered();
          if (next === covered) return;
          covered = next;
          syncActive();
        });
        if (layer) stackObserver.observe(layer, { attributes: true, attributeFilter: ['data-stack-covered'] });
        if (surface) stackObserver.observe(surface, { attributes: true, attributeFilter: ['inert'] });
      }
    }
    window.addEventListener('storage', event => {
      if (event.key !== 'connectivo-motion') return;
      requestedMotion = event.newValue !== 'paused';
      refreshMotion();
    });
    document.addEventListener('visibilitychange', syncActive);
    window.addEventListener('pagehide', () => { pageActive = false; settle(); });
    window.addEventListener('pageshow', () => { pageActive = true; onResize(); syncActive(); });
    canvas.addEventListener('contextlost', event => {
      event.preventDefault();
      contextLost = true;
      settle();
    });
    canvas.addEventListener('contextrestored', () => {
      contextLost = false;
      bakedWidth = bakedHeight = 0;
      needsSize = true;
      schedule();
    });

    let imageLoad = 0;
    const prepareImage = async () => {
      const currentLoad = ++imageLoad;
      if (!image.naturalWidth || !image.naturalHeight) return;
      // Decode does not hide or delay the native image's own rendering.
      try { if (image.decode) await image.decode(); } catch (_) {}
      if (currentLoad !== imageLoad || !image.naturalWidth) return;
      imageReady = true;
      needsSize = true;
      bakedImage = '';
      if (!canAnimate()) {
        introFinished = true;
        stage.dataset.baliReady = 'static';
        settle();
      } else schedule();
    };
    image.addEventListener('load', prepareImage);
    image.addEventListener('error', () => {
      imageLoad++;
      imageReady = false;
      settle();
      stage.dataset.baliReady = 'fallback';
    });
    neutralTransform();
    canvas.dataset.baliActive = 'false';
    if (image.complete && image.naturalWidth) prepareImage();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
