// js/hero/InteractiveAiWidget.js
// Live S&AI Interactive Sandbox Card on the Homepage with 3 syllabus-grounded modes:
// 1) Perceptron & XOR Boundary (Lecture 15)
// 2) LLM Temperature & Perplexity (Lecture 19)
// 3) Agent Reliability p^N (Lecture 21)

(function () {
  class InteractiveAiWidget {
    constructor(root) {
      if (!root) return;
      this.root = root;
      this.mode = 'perceptron';
      this.state = {
        wD: 1.0,
        wL: 1.0,
        theta: 1.5,
        task: 'spam', // 'spam' or 'xor'
        temp: 0.7,
        pStep: 0.9,
        steps: 10
      };
      this.renderShell();
      this.redraw();
    }

    getTheme() {
      const s = getComputedStyle(document.documentElement);
      return {
        bg: s.getPropertyValue('--svg-bg').trim() || '#FFFDF8',
        panel: s.getPropertyValue('--svg-panel').trim() || '#F5EFE3',
        ink: s.getPropertyValue('--svg-ink').trim() || '#231F1B',
        muted: s.getPropertyValue('--svg-muted').trim() || '#645B52',
        grid: s.getPropertyValue('--svg-grid').trim() || '#E5DCCB',
        accent: s.getPropertyValue('--svg-accent').trim() || '#B8432A',
        blue: s.getPropertyValue('--svg-blue').trim() || '#1E5BB8',
        amber: s.getPropertyValue('--svg-amber').trim() || '#B7791F',
        green: s.getPropertyValue('--svg-green').trim() || '#1E7A4E',
      };
    }

    renderShell() {
      this.root.innerHTML = `
        <div class="hero-card-head">
          <div class="hero-card-title">Interactive S&AI Sandbox</div>
          <div class="widget-tabs" role="tablist">
            <button type="button" data-mode="perceptron" class="active">Perceptron &amp; XOR</button>
            <button type="button" data-mode="temp">Temp &amp; Perplexity</button>
            <button type="button" data-mode="agent">Agent p^N</button>
          </div>
        </div>
        <canvas class="hero-widget-canvas" width="480" height="220"></canvas>
        <div class="hero-widget-controls"></div>
        <div class="widget-readout"></div>
      `;

      this.canvas = this.root.querySelector('canvas');
      this.ctx = this.canvas.getContext('2d');
      this.controlsEl = this.root.querySelector('.hero-widget-controls');
      this.readoutEl = this.root.querySelector('.widget-readout');

      this.root.querySelectorAll('.widget-tabs button').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.root.querySelectorAll('.widget-tabs button').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          this.mode = btn.dataset.mode;
          this.renderControls();
          this.redraw();
        });
      });

      this.renderControls();
    }

    renderControls() {
      if (this.mode === 'perceptron') {
        this.controlsEl.innerHTML = `
          <div class="slider-row">
            <label>w_D (Digits)</label>
            <input type="range" min="-2" max="3" step="0.5" value="${this.state.wD}" data-k="wD">
            <span class="val" id="hw-wD">${this.state.wD.toFixed(1)}</span>
          </div>
          <div class="slider-row">
            <label>w_L (Length)</label>
            <input type="range" min="-2" max="3" step="0.5" value="${this.state.wL}" data-k="wL">
            <span class="val" id="hw-wL">${this.state.wL.toFixed(1)}</span>
          </div>
          <div class="slider-row">
            <label>Threshold θ</label>
            <input type="range" min="-1" max="4" step="0.5" value="${this.state.theta}" data-k="theta">
            <span class="val" id="hw-theta">${this.state.theta.toFixed(1)}</span>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:2px;">
            <button type="button" class="filter-chip ${this.state.task === 'spam' ? 'active' : ''}" data-task="spam">Raju Spam (D AND L)</button>
            <button type="button" class="filter-chip ${this.state.task === 'xor' ? 'active' : ''}" data-task="xor">Staircase Light (XOR)</button>
          </div>
        `;
      } else if (this.mode === 'temp') {
        this.controlsEl.innerHTML = `
          <div class="slider-row">
            <label>Temperature T</label>
            <input type="range" min="0.1" max="1.8" step="0.05" value="${this.state.temp}" data-k="temp">
            <span class="val" id="hw-temp">${this.state.temp.toFixed(2)}</span>
          </div>
        `;
      } else {
        this.controlsEl.innerHTML = `
          <div class="slider-row">
            <label>Step Acc (p)</label>
            <input type="range" min="0.70" max="0.99" step="0.01" value="${this.state.pStep}" data-k="pStep">
            <span class="val" id="hw-pStep">${Math.round(this.state.pStep * 100)}%</span>
          </div>
          <div class="slider-row">
            <label>Steps (N)</label>
            <input type="range" min="1" max="20" step="1" value="${this.state.steps}" data-k="steps">
            <span class="val" id="hw-steps">${this.state.steps}</span>
          </div>
        `;
      }

      this.controlsEl.querySelectorAll('input[type="range"]').forEach((inp) => {
        inp.addEventListener('input', (e) => {
          const k = e.target.dataset.k;
          this.state[k] = parseFloat(e.target.value);
          const lbl = this.controlsEl.querySelector(`#hw-${k}`);
          if (lbl) {
            lbl.textContent = k === 'pStep' ? `${Math.round(this.state[k] * 100)}%`
              : k === 'steps' ? `${this.state[k]}`
              : k === 'temp' ? this.state[k].toFixed(2)
              : this.state[k].toFixed(1);
          }
          this.redraw();
        });
      });

      this.controlsEl.querySelectorAll('[data-task]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.state.task = btn.dataset.task;
          this.renderControls();
          this.redraw();
        });
      });
    }

    redraw() {
      const ctx = this.ctx;
      const c = this.getTheme();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = this.canvas.getBoundingClientRect();
      const w = Math.max(300, rect.width || 440);
      const h = 220;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      if (this.mode === 'perceptron') this.drawPerceptron(ctx, w, h, c);
      else if (this.mode === 'temp') this.drawTemp(ctx, w, h, c);
      else this.drawAgent(ctx, w, h, c);
    }

    drawPerceptron(ctx, w, h, c) {
      const padL = 64, padB = 34, padT = 22, padR = 30;
      const plotW = Math.min(w - padL - padR, 180);
      const plotH = h - padT - padB;
      const ox = padL + (w - padL - padR - plotW) / 2;
      const oy = padT + plotH;

      // Grid square [-0.3 .. 1.3]
      const toX = (x) => ox + ((x + 0.3) / 1.6) * plotW;
      const toY = (y) => oy - ((y + 0.3) / 1.6) * plotH;

      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.strokeRect(ox, padT, plotW, plotH);

      // Shade decision region
      const { wD, wL, theta, task } = this.state;
      for (let gx = 0; gx < plotW; gx += 6) {
        for (let gy = 0; gy < plotH; gy += 6) {
          const vx = (gx / plotW) * 1.6 - 0.3;
          const vy = (1 - gy / plotH) * 1.6 - 0.3;
          const fire = (wD * vx + wL * vy) >= theta;
          ctx.fillStyle = fire ? c.accent : c.blue;
          ctx.globalAlpha = 0.08;
          ctx.fillRect(ox + gx, padT + gy, 6, 6);
        }
      }
      ctx.globalAlpha = 1;

      // Decision line wD*x + wL*y = theta
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (Math.abs(wL) > 0.05) {
        const y0 = (theta - wD * (-0.3)) / wL;
        const y1 = (theta - wD * 1.3) / wL;
        ctx.moveTo(toX(-0.3), toY(y0));
        ctx.lineTo(toX(1.3), toY(y1));
      } else if (Math.abs(wD) > 0.05) {
        const xv = theta / wD;
        ctx.moveTo(toX(xv), toY(-0.3));
        ctx.lineTo(toX(xv), toY(1.3));
      }
      ctx.stroke();

      // Points
      const pts = task === 'spam'
        ? [[0,0,0,'(0,0)'], [0,1,0,'(0,1)'], [1,0,0,'(1,0)'], [1,1,1,'(1,1) SPAM']]
        : [[0,0,0,'(0,0) OFF'], [0,1,1,'(0,1) ON'], [1,0,1,'(1,0) ON'], [1,1,0,'(1,1) OFF']];

      let correct = 0;
      pts.forEach(([px, py, label, txt]) => {
        const pred = (wD * px + wL * py) >= theta ? 1 : 0;
        if (pred === label) correct++;
        const cx = toX(px), cy = toY(py);
        ctx.fillStyle = label ? c.accent : c.blue;
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pred === label ? c.green : c.ink;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = c.ink;
        ctx.font = '600 10px sans-serif';
        ctx.fillText(txt, cx + 11, cy + 4);
      });

      ctx.fillStyle = c.muted;
      ctx.font = '600 11px monospace';
      ctx.fillText('D (Digits)', ox + plotW / 2 - 28, h - 10);
      ctx.fillText('L', ox - 20, padT + plotH / 2);

      this.readoutEl.innerHTML = `
        <span>Rule: <code>${wD.toFixed(1)}·D + ${wL.toFixed(1)}·L ≥ ${theta.toFixed(1)}</code></span>
        <strong>${correct}/4 corners right ${task === 'xor' ? '(1 line can never get 4/4 on XOR!)' : ''}</strong>
      `;
    }

    drawTemp(ctx, w, h, c) {
      // Base logits from Lecture 19 ("Aaj class ke baad hum chalenge ___")
      const items = [
        { tok: 'canteen', logit: 2.6 },
        { tok: 'hostel',  logit: 1.5 },
        { tok: 'library', logit: 0.6 },
        { tok: 'Goa',     logit: 0.1 }
      ];
      const T = Math.max(0.1, this.state.temp);
      const exps = items.map((it) => Math.exp(it.logit / T));
      const sum = exps.reduce((a, b) => a + b, 0);
      const probs = exps.map((e) => e / sum);
      const entropy = -probs.reduce((acc, p) => acc + (p > 1e-9 ? p * Math.log2(p) : 0), 0);
      const perplexity = Math.pow(2, entropy);

      ctx.fillStyle = c.muted;
      ctx.font = '600 11px sans-serif';
      ctx.fillText('"Aaj class ke baad hum chalenge ___" — Next-Token Probabilities', 16, 24);

      const barLeft = 92;
      const maxBar = w - barLeft - 68;
      probs.forEach((p, i) => {
        const y = 46 + i * 40;
        ctx.fillStyle = c.ink;
        ctx.font = '600 12px monospace';
        ctx.fillText(items[i].tok, 16, y + 17);

        ctx.fillStyle = c.panel;
        ctx.fillRect(barLeft, y, maxBar, 24);

        ctx.fillStyle = i === 0 ? c.accent : (i === 1 ? c.blue : c.green);
        ctx.fillRect(barLeft, y, Math.max(2, maxBar * p), 24);

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        ctx.fillText(`${(p * 100).toFixed(1)}%`, barLeft + maxBar + 8, y + 17);
      });

      this.readoutEl.innerHTML = `
        <span>Perplexity: <strong>${perplexity.toFixed(2)}</strong> options</span>
        <span>${T <= 0.45 ? 'Low T → Facts / Code (deterministic)' : T >= 1.1 ? 'High T → Creative / Risky' : 'Balanced sampling'}</span>
      `;
    }

    drawAgent(ctx, w, h, c) {
      const { pStep, steps } = this.state;
      const padL = 44, padR = 20, padT = 26, padB = 34;
      const pw = w - padL - padR;
      const ph = h - padT - padB;

      // Grid lines
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      [0, 0.25, 0.5, 0.75, 1].forEach((yv) => {
        const y = padT + ph * (1 - yv);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + pw, y);
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.font = '10px monospace';
        ctx.fillText(`${Math.round(yv * 100)}%`, 8, y + 3);
      });

      // Curve p^k for k=1..20
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let k = 1; k <= 20; k++) {
        const x = padL + ((k - 1) / 19) * pw;
        const val = Math.pow(pStep, k);
        const y = padT + ph * (1 - val);
        if (k === 1) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Highlight selected N
      const selX = padL + ((steps - 1) / 19) * pw;
      const selVal = Math.pow(pStep, steps);
      const selY = padT + ph * (1 - selVal);
      ctx.fillStyle = c.blue;
      ctx.beginPath();
      ctx.arc(selX, selY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = c.ink;
      ctx.font = '700 12px monospace';
      ctx.fillText(`${(selVal * 100).toFixed(1)}%`, Math.min(w - 54, selX + 8), Math.max(20, selY - 8));
      ctx.fillStyle = c.muted;
      ctx.font = '11px monospace';
      ctx.fillText('Steps N (1 → 20)', padL + pw / 2 - 52, h - 8);

      this.readoutEl.innerHTML = `
        <span><code>${pStep.toFixed(2)}^${steps}</code> = <strong>${(selVal * 100).toFixed(1)}%</strong> full-run success</span>
        <span>${selVal < 0.5 ? 'Too fragile — verify each step!' : 'Reliable range'}</span>
      `;
    }
  }

  window.InteractiveAiWidget = InteractiveAiWidget;
})();
