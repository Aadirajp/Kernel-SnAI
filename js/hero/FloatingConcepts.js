// js/hero/FloatingConcepts.js
// Soft parallax monospace expressions grounded strictly in the S&AI syllabus,
// positioned cleanly in perimeter zones so they never collide with hero text.

(function () {
  const CONCEPTS = [
    { text: 'w_D·D + w_L·L ≥ 2', top: '4%', left: '46%', depth: 0.35 },
    { text: 'Perplexity = 2^H', top: '5%', left: '80%', depth: 0.5 },
    { text: 'C_new = max(C_local, t_msg) + 1', top: '91%', left: '54%', depth: 0.45 },
    { text: 'Agent = Model + Harness', top: '91%', left: '80%', depth: 0.4 },
    { text: '25₁₀ = 11001₂ = 0x19', top: '92%', left: '22%', depth: 0.35 },
    { text: 'P(all right) = p^N', top: '4%', left: '64%', depth: 0.3 }
  ];

  class FloatingConcepts {
    constructor(container) {
      if (!container) return;
      this.container = container;
      this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.chips = [];
      this.render();
      if (!this.reduced) this.bind();
    }

    render() {
      this.container.innerHTML = '';
      this.chips = CONCEPTS.map((c) => {
        const el = document.createElement('span');
        el.className = 'float-chip';
        el.textContent = c.text;
        el.style.top = c.top;
        el.style.left = c.left;
        el.dataset.depth = String(c.depth);
        this.container.appendChild(el);
        return el;
      });
    }

    bind() {
      window.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
        const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
        this.chips.forEach((chip) => {
          const d = parseFloat(chip.dataset.depth || '0.4');
          chip.style.transform = `translate3d(${(-nx * 18 * d).toFixed(1)}px, ${(-ny * 14 * d).toFixed(1)}px, 0)`;
        });
      }, { passive: true });
    }
  }

  window.FloatingConcepts = FloatingConcepts;
})();
