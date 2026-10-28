/*
 * Go Connectivo — original ambient colour field.
 * Native WebGL 1, with no external renderer or asset dependencies.
 * Decorative only: all content stays in the document and CSS supplies fallback.
 */
(() => {
  'use strict';

  let requestedMotion = true;
  let updateMotion = () => {};
  document.addEventListener('connectivo:motion', (event) => {
    if (event.detail && typeof event.detail.enabled === 'boolean') {
      requestedMotion = event.detail.enabled;
      updateMotion();
    }
  });

  const init = () => {
    const canvas = document.getElementById('hero-shader');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    canvas.setAttribute('aria-hidden', 'true');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const originalOpacity = canvas.style.opacity;
    const frameInterval = 1000 / 30;
    let gl = null;
    let program = null;
    let buffer = null;
    let timeUniform = null;
    let resolutionUniform = null;
    let frameId = 0;
    let resizeId = 0;
    let lastFrame = 0;
    let elapsed = 10;
    let inView = true;
    let pageActive = true;
    let lost = false;
    let disposed = false;

    const vertexSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Three broad noise octaves produce soft pigment-like folds, not objects.
    const fragmentSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)),
                       hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float field(vec2 p) {
        float n = 0.55 * noise(p);
        p = mat2(0.80, -0.60, 0.60, 0.80) * p * 2.02;
        n += 0.29 * noise(p + 12.7);
        p = mat2(0.80, -0.60, 0.60, 0.80) * p * 2.03;
        n += 0.16 * noise(p + 7.4);
        return n;
      }

      void main() {
        vec2 uv = v_uv;
        float aspect = u_resolution.x / max(u_resolution.y, 1.0);
        vec2 p = (uv - 0.5) * vec2(min(aspect, 2.3), 1.0);
        float t = u_time * 0.045;

        vec2 warp = vec2(
          field(p * 1.05 + vec2(t, 2.4 - t * 0.32)),
          field(p * 1.13 + vec2(8.2 - t * 0.28, t * 0.51))
        );
        vec2 q = p + (warp - 0.5) * 1.35;

        float a = field(q * 1.65 + vec2(2.3, t * 0.34));
        float b = field(q * 1.28 + vec2(7.4 - t * 0.18, 4.2));
        float fold = sin(q.x * 2.1 + q.y * 1.5 + a * 3.0 + t * 0.4);

        vec3 cream = vec3(0.991, 0.974, 0.949);
        vec3 peach = vec3(1.000, 0.780, 0.637);
        vec3 lilac = vec3(0.801, 0.779, 0.953);
        vec3 mint = vec3(0.822, 0.920, 0.868);

        float peachWeight = smoothstep(0.30, 0.71, a + (0.5 - uv.y) * 0.17);
        float lilacWeight = smoothstep(0.36, 0.76, b + uv.x * 0.13);
        float mintWeight = smoothstep(0.50, 0.88, 0.5 + fold * 0.35)
                         * smoothstep(0.18, 0.95, uv.y);

        vec3 colour = mix(cream, peach, peachWeight * 0.71);
        colour = mix(colour, lilac, lilacWeight * 0.64);
        colour = mix(colour, mint, mintWeight * 0.31);
        colour += (a - 0.5) * 0.035;

        // Keep the headline edge quiet; let colour collect around the work.
        float leftVeil = 1.0 - smoothstep(0.0, 0.78, uv.x);
        colour = mix(colour, cream, leftVeil * 0.52);
        float edgeVeil = smoothstep(0.82, 1.0, uv.y) * 0.12;
        colour = mix(colour, cream, edgeVeil);

        // Static sub-pixel grain prevents banding without visual flicker.
        float grain = hash(gl_FragCoord.xy * 0.23) - 0.5;
        colour += grain * 0.006;
        gl_FragColor = vec4(clamp(colour, 0.0, 1.0), 1.0);
      }
    `;

    const cancelFrame = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    };

    const failQuietly = () => {
      cancelFrame();
      disposed = true;
      canvas.style.opacity = '0';
      canvas.dataset.webglState = 'unavailable';
    };

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const build = () => {
      let vertex = null;
      let fragment = null;
      try {
        gl = canvas.getContext('webgl', {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          preserveDrawingBuffer: false,
          powerPreference: 'low-power'
        });
        if (!gl) return false;
        vertex = compile(gl.VERTEX_SHADER, vertexSource);
        fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
        if (!vertex || !fragment) return false;
        program = gl.createProgram();
        if (!program) return false;
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
        gl.useProgram(program);
        buffer = gl.createBuffer();
        if (!buffer) return false;
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        // One oversized triangle: no seam and no indexed geometry.
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const position = gl.getAttribLocation(program, 'a_position');
        if (position < 0) return false;
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        timeUniform = gl.getUniformLocation(program, 'u_time');
        resolutionUniform = gl.getUniformLocation(program, 'u_resolution');
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        canvas.style.opacity = originalOpacity;
        canvas.dataset.webglState = 'ready';
        return true;
      } catch (_) {
        return false;
      } finally {
        if (gl && vertex) gl.deleteShader(vertex);
        if (gl && fragment) gl.deleteShader(fragment);
      }
    };

    const draw = () => {
      if (!gl || !program || lost || disposed || document.hidden) return;
      try {
        gl.uniform1f(timeUniform, elapsed);
        gl.uniform2f(resolutionUniform, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } catch (_) {
        failQuietly();
      }
    };

    const resize = () => {
      resizeId = 0;
      if (!gl || lost || disposed) return;
      const rect = canvas.getBoundingClientRect();
      // A soft colour field gains little from ultra-wide pixel counts.
      const pixelBudget = Math.sqrt(1200000 / Math.max(1, rect.width * rect.height));
      const density = Math.min(window.devicePixelRatio || 1, 1.5, pixelBudget);
      const width = Math.max(1, Math.round(rect.width * density));
      const height = Math.max(1, Math.round(rect.height * density));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      draw();
    };

    const queueResize = () => {
      if (!resizeId) resizeId = requestAnimationFrame(resize);
    };

    const canAnimate = () => requestedMotion && !reduced.matches &&
      inView && pageActive && !document.hidden && !lost && !disposed;

    const tick = (now) => {
      frameId = 0;
      if (!canAnimate()) return;
      if (!lastFrame) lastFrame = now;
      const delta = now - lastFrame;
      if (delta >= frameInterval - 0.5) {
        elapsed += Math.min(delta / 1000, 0.1);
        lastFrame = now - (delta % frameInterval);
        draw();
      }
      if (canAnimate()) frameId = requestAnimationFrame(tick);
    };

    updateMotion = () => {
      if (!gl || !program || lost || disposed) return;
      if (canAnimate()) {
        canvas.dataset.webglState = 'running';
        if (!frameId) frameId = requestAnimationFrame(tick);
      } else {
        cancelFrame();
        canvas.dataset.webglState = reduced.matches || !requestedMotion ? 'static' : 'paused';
      }
    };

    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      lost = true;
      cancelFrame();
      canvas.style.opacity = '0';
      canvas.dataset.webglState = 'context-lost';
    });

    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      disposed = false;
      if (!build()) {
        failQuietly();
        return;
      }
      resize();
      updateMotion();
    });

    if (!build()) {
      failQuietly();
      return;
    }

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(queueResize);
      observer.observe(canvas);
    }
    window.addEventListener('resize', queueResize, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        updateMotion();
      }, { threshold: 0 });
      observer.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) resize();
      updateMotion();
    });
    if (typeof reduced.addEventListener === 'function') {
      reduced.addEventListener('change', updateMotion);
    } else if (typeof reduced.addListener === 'function') {
      reduced.addListener(updateMotion);
    }
    window.addEventListener('pagehide', () => {
      pageActive = false;
      cancelFrame();
    });
    window.addEventListener('pageshow', () => {
      pageActive = true;
      resize();
      updateMotion();
    });

    resize();
    updateMotion();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
