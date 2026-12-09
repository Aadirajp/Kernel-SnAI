// js/hero/HeroCanvas.js
// Theme-adaptive S&AI visual fabric: neural/graph nodes, weighted edges,
// perplexity wave contours, and depth dust particles with mouse/scroll parallax.

(function () {
  class HeroCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      if (!canvas) return;
      this.ctx = canvas.getContext('2d');
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.pointer = { x: 0.5, y: 0.5 };
      this.scrollY = 0;
      this.rafId = null;
      this.t = 0;
      this.nodes = [];
      this.particles = [];
      this.initElements();
      this.bindEvents();
      this.resize();
      if (this.reducedMotion) {
        this.draw(0);
      } else {
        this.loop();
      }
    }

    getColors() {
      const s = getComputedStyle(document.documentElement);
      return {
        ink: s.getPropertyValue('--svg-ink').trim() || '#231F1B',
        muted: s.getPropertyValue('--svg-muted').trim() || '#645B52',
        grid: s.getPropertyValue('--svg-grid').trim() || '#E5DCCB',
        accent: s.getPropertyValue('--svg-accent').trim() || '#B8432A',
        blue: s.getPropertyValue('--svg-blue').trim() || '#1E5BB8',
        green: s.getPropertyValue('--svg-green').trim() || '#1E7A4E',
      };
    }

    initElements() {
      this.nodes = Array.from({ length: 22 }, (_, i) => ({
        bx: (0.08 + ((i * 37) % 84) / 100),
        by: (0.1 + ((i * 53) % 80) / 100),
        r: 2.5 + (i % 4),
        phase: i * 0.7,
        speed: 0.35 + (i % 5) * 0.12,
        layer: (i % 3) + 1
      }));
      this.particles = Array.from({ length: 28 }, (_, i) => ({
        x: ((i * 29) % 100) / 100,
        y: ((i * 61) % 100) / 100,
        r: 1 + (i % 2) * 0.8,
        speed: 0.00018 + (i % 4) * 0.00008
      }));
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('mousemove', (e) => {
        this.pointer.x = e.clientX / Math.max(1, window.innerWidth);
        this.pointer.y = e.clientY / Math.max(1, window.innerHeight);
      }, { passive: true });
      window.addEventListener('scroll', () => {
        this.scrollY = window.scrollY || 0;
      }, { passive: true });
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(300, rect.width);
      this.h = Math.max(300, rect.height);
      this.canvas.width = this.w * dpr;
      this.canvas.height = this.h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.reducedMotion) this.draw(0);
    }

    draw(time) {
      const ctx = this.ctx;
      const c = this.getColors();
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);

      const px = (this.pointer.x - 0.5) * 26;
      const py = (this.pointer.y - 0.5) * 18 - (this.scrollY * 0.08);

      // Subtle decision-boundary grid contours
      ctx.save();
      ctx.strokeStyle = c.grid;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = (px % step); x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = (py % step); y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.restore();

      // Smooth probability / loss wave contours
      ctx.save();
      for (let wave = 0; wave < 2; wave++) {
        ctx.beginPath();
        ctx.strokeStyle = wave === 0 ? c.accent : c.blue;
        ctx.globalAlpha = 0.14;
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= w; x += 12) {
          const norm = x / w;
          const gauss = Math.exp(-Math.pow((norm - 0.58) / 0.24, 2));
          const yOff = h * (0.64 + wave * 0.08) - gauss * 78 + Math.sin(norm * 6 + time * 0.9 + wave) * 10 + py * 0.35;
          if (x === 0) ctx.moveTo(x, yOff);
          else ctx.lineTo(x, yOff);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Compute node coordinates
      const coords = this.nodes.map((n) => {
        const dx = Math.sin(time * n.speed + n.phase) * 12 + px * (n.layer * 0.28);
        const dy = Math.cos(time * n.speed * 0.9 + n.phase) * 10 + py * (n.layer * 0.25);
        return { x: n.bx * w + dx, y: n.by * h + dy, r: n.r, layer: n.layer, phase: n.phase };
      });

      // Weighted connections
      ctx.save();
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const a = coords[i], b = coords[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 175) {
            ctx.strokeStyle = (i + j) % 3 === 0 ? c.accent : c.blue;
            ctx.globalAlpha = (1 - dist / 175) * 0.16;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Pulsing graph/neural nodes
      ctx.save();
      coords.forEach((n, idx) => {
        const pulse = 1 + Math.sin(time * 2 + n.phase) * 0.2;
        ctx.fillStyle = idx % 4 === 0 ? c.accent : (idx % 2 === 0 ? c.blue : c.green);
        ctx.globalAlpha = 0.36;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // Depth dust particles
      ctx.save();
      ctx.fillStyle = c.muted;
      this.particles.forEach((p, idx) => {
        if (!this.reducedMotion) {
          p.y = (p.y - p.speed + 1) % 1;
        }
        ctx.globalAlpha = 0.18 + (idx % 3) * 0.06;
        ctx.beginPath();
        ctx.arc(p.x * w + px * 0.15, p.y * h + py * 0.15, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    loop() {
      this.t += 0.016;
      this.draw(this.t);
      this.rafId = requestAnimationFrame(() => this.loop());
    }
  }

  window.HeroCanvas = HeroCanvas;
})();
