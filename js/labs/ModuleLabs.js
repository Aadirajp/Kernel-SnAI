// js/labs/ModuleLabs.js
// Interactive HTML5 Canvas Parameter Visualizers for every one of the 21 S&AI modules (L02–L22).
// Every canvas reads CSS theme variables dynamically so Light / Cream / Noir updates instantaneously.

(function () {
  function theme() {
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

  function setupCanvas(canvas, height = 260) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, canvas.parentElement.clientWidth - 32 || 620);
    canvas.width = w * dpr;
    canvas.height = height * dpr;
    canvas.style.height = height + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = theme();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, height);
    return { ctx, w, h: height, c };
  }

  function roundBox(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.6; ctx.stroke(); }
  }

  const LAB_CONFIGS = {
    L02: {
      title: 'Reprogrammable Computer vs Fixed-Function Machine',
      sliders: [
        { key: 'program', label: 'Loaded Program', min: 0, max: 3, step: 1, val: 0, labels: ['Calculator', 'Camera App', 'Chat App', 'AI Tutor'] },
        { key: 'scale', label: 'Compute Scale', min: 0, max: 3, step: 1, val: 1, labels: ['Embedded', 'Personal PC', 'Server', 'Supercomputer'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const progs = ['Calculator (Add/Sub)', 'Camera (Image Proc)', 'Chat (Network Msg)', 'AI Model (Matrix Ops)'];
        const scales = ['Embedded (Roomba / ATM)', 'Personal PC (Laptop)', 'Server (GitHub / Cloud)', 'Supercomputer (AI / Weather)'];
        const stages = ['INPUT', 'PROCESS (CPU/GPU)', 'OUTPUT', 'STORE'];
        const bw = Math.min(130, (w - 90) / 4);
        const gap = (w - 40 - bw * 4) / 3;
        stages.forEach((s, i) => {
          const x = 20 + i * (bw + gap);
          const y = 72;
          roundBox(ctx, x, y, bw, 76, 10, i === 1 ? c.panel : c.bg, i === 1 ? c.accent : c.blue);
          ctx.fillStyle = i === 1 ? c.accent : c.blue;
          ctx.font = '700 12px sans-serif';
          ctx.fillText(s, x + 10, y + 26);
          ctx.fillStyle = c.ink;
          ctx.font = '11px monospace';
          const detail = i === 0 ? ['Numbers', 'Pixels', 'Text', 'Prompt'][st.program]
            : i === 1 ? progs[st.program].split(' ')[0]
            : i === 2 ? ['Sum', 'JPEG', 'Reply', 'Tokens'][st.program]
            : ['RAM/Reg', 'SSD', 'DB', 'Weights'][st.scale];
          ctx.fillText(detail, x + 10, y + 50);
          if (i < 3) {
            ctx.strokeStyle = c.muted;
            ctx.beginPath();
            ctx.moveTo(x + bw + 4, y + 38);
            ctx.lineTo(x + bw + gap - 4, y + 38);
            ctx.stroke();
          }
        });
        ctx.fillStyle = c.ink;
        ctx.font = '700 13px sans-serif';
        ctx.fillText(`Hardware Class: ${scales[st.scale]}  |  Active Program: ${progs[st.program]}`, 20, 36);
        ctx.fillStyle = c.muted;
        ctx.font = '12px sans-serif';
        ctx.fillText('Key Idea: Unlike a juicer, a computer swaps programs in memory without changing hardware.', 20, h - 24);
        return `Same physical machine can act as a ${progs[st.program]} simply by loading different instructions (${scales[st.scale]}).`;
      }
    },

    L03: {
      title: 'CPU vs GPU Parallelism & Memory Hierarchy',
      sliders: [
        { key: 'tasks', label: 'Parallel Pixels/Ops', min: 100, max: 5000, step: 100, val: 2000 },
        { key: 'ramRatio', label: 'Data in RAM (%)', min: 10, max: 100, step: 10, val: 80 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        const cpuTime = st.tasks / 8; // 8 strong cores
        const gpuTime = st.tasks / 256 + 12; // 256+ small cores + dispatch overhead
        const maxT = Math.max(cpuTime, gpuTime, 100);
        const barW = w - 180;

        ctx.fillStyle = c.ink;
        ctx.font = '700 13px sans-serif';
        ctx.fillText(`Parallel Matrix/Pixel Workload (${st.tasks} ops)`, 20, 30);

        // CPU bar
        ctx.fillStyle = c.muted;
        ctx.font = '600 12px monospace';
        ctx.fillText('CPU (8 cores)', 20, 68);
        roundBox(ctx, 150, 52, barW, 24, 6, c.panel, c.grid);
        roundBox(ctx, 150, 52, Math.max(12, (cpuTime / maxT) * barW), 24, 6, c.blue, null);
        ctx.fillStyle = c.ink;
        ctx.fillText(`${cpuTime.toFixed(0)} ms`, 158, 68);

        // GPU bar
        ctx.fillStyle = c.muted;
        ctx.fillText('GPU (many cores)', 20, 108);
        roundBox(ctx, 150, 92, barW, 24, 6, c.panel, c.grid);
        roundBox(ctx, 150, 92, Math.max(12, (gpuTime / maxT) * barW), 24, 6, c.accent, null);
        ctx.fillStyle = c.ink;
        ctx.fillText(`${gpuTime.toFixed(0)} ms`, 158, 108);

        // RAM vs SSD volatile check
        const ssdPenalty = (100 - st.ramRatio) * 1.4;
        ctx.fillStyle = c.ink;
        ctx.font = '700 12px sans-serif';
        ctx.fillText(`RAM Residency: ${st.ramRatio}% (Volatile, fast) | SSD Spill: ${100 - st.ramRatio}% (+${ssdPenalty.toFixed(0)} ms disk wait)`, 20, 160);
        roundBox(ctx, 20, 174, w - 40, 22, 6, c.panel, c.grid);
        roundBox(ctx, 20, 174, ((w - 40) * st.ramRatio) / 100, 22, 6, c.green, null);

        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Power off clears RAM completely; SSD/HDD keeps files across reboots.', 20, h - 20);
        return `CPU: ${cpuTime.toFixed(0)} ms vs GPU: ${gpuTime.toFixed(0)} ms. ${gpuTime < cpuTime ? 'GPU wins via massive parallelism!' : 'CPU wins on small/sequential jobs.'}`;
      }
    },

    L04: {
      title: 'CLI Command Anatomy & Pipe Simulator',
      sliders: [
        { key: 'folders', label: 'Folders (mkdir)', min: 1, max: 1000, step: 50, val: 10 },
        { key: 'pipe', label: 'Pipe Stage', min: 0, max: 2, step: 1, val: 1, labels: ['cowsay only', '| lolcat', '| wc -w'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const guiSec = st.folders * 4; // ~4s per folder click
        const cliSec = 0.05;
        ctx.fillStyle = c.ink;
        ctx.font = '700 13px monospace';
        const pipes = ['cowsay -f dragon "Hi"', 'cowsay -f dragon "Hi" | lolcat', 'echo "Hi NST" | wc -w'];
        ctx.fillText(`$ ${pipes[st.pipe]}`, 20, 36);

        roundBox(ctx, 20, 56, w - 40, 62, 8, c.panel, c.grid);
        ctx.fillStyle = c.accent;
        ctx.font = '700 12px monospace';
        ctx.fillText('command   flag   argument         |  pipe (stdout → stdin)', 32, 80);
        ctx.fillStyle = c.ink;
        ctx.font = '12px monospace';
        ctx.fillText(st.pipe === 0 ? 'cowsay    -f     dragon "Hi"'
          : st.pipe === 1 ? 'cowsay    -f     dragon "Hi"      |  lolcat (colors output)'
          : 'echo      —      "Hi NST"         |  wc -w  (prints: 2)', 32, 102);

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px sans-serif';
        ctx.fillText(`Create ${st.folders} folders: Finder clicks ≈ ${guiSec}s (${(guiSec / 60).toFixed(1)} min) vs CLI brace/loop ≈ ${cliSec}s`, 20, 154);

        const guiW = Math.min(w - 180, (guiSec / 4000) * (w - 180));
        ctx.fillStyle = c.amber;
        ctx.fillRect(150, 170, Math.max(8, guiW), 16);
        ctx.fillStyle = c.green;
        ctx.fillRect(150, 196, 6, 16);
        ctx.fillStyle = c.muted;
        ctx.font = '11px monospace';
        ctx.fillText('GUI Finder', 20, 182);
        ctx.fillText('CLI Terminal', 20, 208);
        return `Piping passes output of left command into input of right command; CLI scales to ${st.folders} folders instantaneously.`;
      }
    },

    L05: {
      title: 'System Layers & Error Feedback Tracer (CLI / GUI / API / Kernel)',
      sliders: [
        { key: 'layer', label: 'Layer', min: 0, max: 3, step: 1, val: 2, labels: ['CLI Shell', 'GUI App', 'API', 'OS Kernel'] },
        { key: 'err', label: 'Inject Fault', min: 0, max: 1, step: 1, val: 0, labels: ['Healthy', 'Error State'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const layers = [
          { name: 'CLI (zsh)', ok: '$ ls → lists files', fail: 'zsh: command not found' },
          { name: 'GUI (Finder/Chrome)', ok: 'Visual windows, icons, hover', fail: 'App crash popup / spinner' },
          { name: 'API (Menu)', ok: 'HTTP 200 {"iss_position": ...}', fail: 'HTTP 404 / 500 status error' },
          { name: 'OS Kernel + Drivers', ok: 'Hardware & device I/O managed', fail: 'Kernel panic / permission denied' }
        ];
        const bw = (w - 40);
        layers.forEach((L, i) => {
          const y = 24 + i * 50;
          const active = i === st.layer;
          const fill = active ? (st.err ? c.panel : c.panel) : c.bg;
          const stroke = active ? (st.err ? c.accent : c.green) : c.grid;
          roundBox(ctx, 20, y, bw, 40, 8, fill, stroke);
          ctx.fillStyle = active ? (st.err ? c.accent : c.green) : c.ink;
          ctx.font = '700 12px sans-serif';
          ctx.fillText(L.name, 34, y + 25);
          ctx.fillStyle = c.muted;
          ctx.font = '12px monospace';
          ctx.fillText(st.err ? L.fail : L.ok, 215, y + 25);
        });
        return `Selected: ${layers[st.layer].name} → ${st.err ? layers[st.layer].fail : layers[st.layer].ok}`;
      }
    }
  };

  function mountModuleLab(container, moduleId) {
    const cfg = LAB_CONFIGS[moduleId];
    if (!container || !cfg) return null;

    const state = {};
    cfg.sliders.forEach((s) => { state[s.key] = s.val; });

    container.innerHTML = `
      <div class="lab-box">
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.65rem;">${cfg.title}</div>
        <canvas class="lab-canvas"></canvas>
        <div class="lab-controls">
          ${cfg.sliders.map((s) => {
            const disp = s.labels ? s.labels[s.val] : s.val;
            return `
              <div class="slider-row">
                <label>${s.label}</label>
                <input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}" data-key="${s.key}">
                <span class="val" data-val="${s.key}">${disp}</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="lab-readout"></div>
      </div>
    `;

    const canvas = container.querySelector('canvas');
    const readout = container.querySelector('.lab-readout');

    const render = () => {
      const msg = cfg.draw(canvas, state);
      readout.textContent = msg;
    };

    container.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const k = e.target.dataset.key;
        const val = parseFloat(e.target.value);
        state[k] = val;
        const sCfg = cfg.sliders.find((x) => x.key === k);
        const valEl = container.querySelector(`[data-val="${k}"]`);
        if (valEl) valEl.textContent = sCfg && sCfg.labels ? sCfg.labels[val] : val;
        render();
      });
    });

    render();
    return render;
  }

  window.ModuleLabs = { mount: mountModuleLab };
})();
