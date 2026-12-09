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
    },

    L06: {
      title: 'CPU Timeslicing Scheduler & Process Memory Isolation',
      sliders: [
        { key: 'slice', label: 'Time Slice (ms)', min: 2, max: 20, step: 2, val: 6 },
        { key: 'procs', label: 'Active Processes', min: 2, max: 5, step: 1, val: 4 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        const names = ['Chrome', 'VS Code', 'Spotify', 'Slack', 'Python'];
        const cols = [c.accent, c.blue, c.green, c.amber, c.ink];
        const active = names.slice(0, st.procs);

        ctx.fillStyle = c.ink;
        ctx.font = '700 13px sans-serif';
        ctx.fillText(`Single-Core CPU Timeline (Quantum = ${st.slice} ms per turn)`, 20, 28);

        const slots = 8;
        const sw = (w - 40) / slots;
        for (let i = 0; i < slots; i++) {
          const pIdx = i % active.length;
          const x = 20 + i * sw;
          roundBox(ctx, x + 2, 46, sw - 4, 48, 6, c.panel, cols[pIdx]);
          ctx.fillStyle = cols[pIdx];
          ctx.font = '700 11px sans-serif';
          ctx.fillText(active[pIdx], x + 8, 68);
          ctx.fillStyle = c.muted;
          ctx.font = '10px monospace';
          ctx.fillText(`${i * st.slice}ms`, x + 8, 84);
        }

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px sans-serif';
        ctx.fillText('Isolated RAM Regions (OS prevents cross-process access):', 20, 132);
        const mw = (w - 40 - (active.length - 1) * 8) / active.length;
        active.forEach((n, i) => {
          const x = 20 + i * (mw + 8);
          roundBox(ctx, x, 148, mw, 64, 8, c.bg, cols[i]);
          ctx.fillStyle = cols[i];
          ctx.font = '700 11px sans-serif';
          ctx.fillText(`${n} RAM`, x + 8, 170);
          ctx.fillStyle = c.muted;
          ctx.font = '10px monospace';
          ctx.fillText(`PID ${1200 + i * 73}`, x + 8, 190);
        });
        return `1 cycle across ${st.procs} processes takes ${st.procs * st.slice} ms. Each process gets isolated RAM; SIGKILL (kill -9) terminates immediately.`;
      }
    },

    L07: {
      title: 'Unix chmod Permission Bitmask Calculator (r=4, w=2, x=1)',
      sliders: [
        { key: 'owner', label: 'Owner (u)', min: 0, max: 7, step: 1, val: 7 },
        { key: 'group', label: 'Group (g)', min: 0, max: 7, step: 1, val: 5 },
        { key: 'other', label: 'Others (o)', min: 0, max: 7, step: 1, val: 4 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const toRwx = (n) => ((n & 4) ? 'r' : '-') + ((n & 2) ? 'w' : '-') + ((n & 1) ? 'x' : '-');
        const permStr = `-${toRwx(st.owner)}${toRwx(st.group)}${toRwx(st.other)}`;
        const oct = `${st.owner}${st.group}${st.other}`;

        ctx.fillStyle = c.ink;
        ctx.font = '700 18px monospace';
        ctx.fillText(`chmod ${oct} script.sh   →   ${permStr}`, 20, 42);

        const groups = [
          { title: 'Owner', val: st.owner, col: c.accent },
          { title: 'Group', val: st.group, col: c.blue },
          { title: 'Others', val: st.other, col: c.green }
        ];
        const gw = (w - 64) / 3;
        groups.forEach((g, idx) => {
          const x = 20 + idx * (gw + 12);
          roundBox(ctx, x, 68, gw, 112, 10, c.panel, g.col);
          ctx.fillStyle = g.col;
          ctx.font = '700 13px sans-serif';
          ctx.fillText(`${g.title} (${g.val})`, x + 12, 92);
          ctx.fillStyle = c.ink;
          ctx.font = '12px monospace';
          ctx.fillText(`r (4): ${(g.val & 4) ? 'ON ' : 'OFF'}`, x + 12, 118);
          ctx.fillText(`w (2): ${(g.val & 2) ? 'ON ' : 'OFF'}`, x + 12, 140);
          ctx.fillText(`x (1): ${(g.val & 1) ? 'ON ' : 'OFF'}`, x + 12, 162);
        });

        ctx.fillStyle = c.muted;
        ctx.font = '12px sans-serif';
        ctx.fillText('Note: Even with valid script content, OS blocks ./script.sh if x bit is 0!', 20, h - 22);
        return `Numeric: ${oct} | Symbolic: ${permStr} | Owner executable: ${(st.owner & 1) ? 'YES' : 'NO (Permission denied)'}`;
      }
    },

    L08: {
      title: 'Compiler vs Interpreter vs JIT Execution Latency',
      sliders: [
        { key: 'runs', label: 'Program Runs', min: 1, max: 50, step: 1, val: 10 },
        { key: 'lines', label: 'Code Lines', min: 50, max: 1000, step: 50, val: 200 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        // Model: Compiled = high compile once + tiny run each; Interpreted = 0 compile + high run each; JIT = medium warmup + fast run
        const compTotal = st.lines * 0.4 + st.runs * (st.lines * 0.005);
        const interpTotal = st.runs * (st.lines * 0.12);
        const jitTotal = st.lines * 0.12 + st.runs * (st.lines * 0.025);
        const maxV = Math.max(compTotal, interpTotal, jitTotal, 10);
        const bw = w - 190;

        const rows = [
          { name: 'Compiled (C)', val: compTotal, col: c.green },
          { name: 'JIT (V8 / PyPy)', val: jitTotal, col: c.blue },
          { name: 'Interpreted (CPython)', val: interpTotal, col: c.accent }
        ];
        ctx.fillStyle = c.ink;
        ctx.font = '700 13px sans-serif';
        ctx.fillText(`Total Time across ${st.runs} executions (${st.lines} lines)`, 20, 30);

        rows.forEach((r, i) => {
          const y = 56 + i * 48;
          ctx.fillStyle = c.ink;
          ctx.font = '600 12px monospace';
          ctx.fillText(r.name, 20, y + 18);
          roundBox(ctx, 175, y, bw, 26, 6, c.panel, c.grid);
          roundBox(ctx, 175, y, Math.max(10, (r.val / maxV) * bw), 26, 6, r.col, null);
          ctx.fillStyle = c.ink;
          ctx.fillText(`${r.val.toFixed(1)} ms`, 183, y + 18);
        });
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('1972 (C): machine time scarce → compile once. 1989 (Python): developer time scarce → interpret line-by-line.', 20, h - 22);
        return `Across ${st.runs} runs: Compiled=${compTotal.toFixed(1)}ms, JIT=${jitTotal.toFixed(1)}ms, Interpreted=${interpTotal.toFixed(1)}ms.`;
      }
    },

    L09: {
      title: '8-Bit Binary ↔ Decimal ↔ Hex & RGB Pixel Lab',
      sliders: [
        { key: 'val', label: '8-bit Value', min: 0, max: 256, step: 1, val: 25 },
        { key: 'green', label: 'Pixel Green', min: 0, max: 255, step: 5, val: 120 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        const overflow = st.val === 256;
        const wrapped = st.val % 256;
        const bin = wrapped.toString(2).padStart(8, '0');
        const hex = wrapped.toString(16).toUpperCase().padStart(2, '0');
        const hi = bin.slice(0, 4), lo = bin.slice(4);

        ctx.fillStyle = c.ink;
        ctx.font = '700 15px monospace';
        ctx.fillText(`Decimal: ${st.val}${overflow ? ' → OVERFLOW (8-bit wraps to 0!)' : ''}   |   Hex: 0x${hex}`, 20, 36);

        // 8 bit boxes (2 nibbles)
        const boxW = Math.min(48, (w - 80) / 8);
        for (let i = 0; i < 8; i++) {
          const x = 20 + i * (boxW + 4) + (i >= 4 ? 14 : 0);
          const bit = bin[i];
          roundBox(ctx, x, 58, boxW, 48, 6, bit === '1' ? c.accent : c.panel, c.grid);
          ctx.fillStyle = bit === '1' ? '#FFF' : c.ink;
          ctx.font = '700 16px monospace';
          ctx.fillText(bit, x + boxW / 2 - 5, 86);
          ctx.fillStyle = c.muted;
          ctx.font = '10px monospace';
          ctx.fillText(Math.pow(2, 7 - i), x + 6, 122);
        }

        // Nibble hex labels
        ctx.fillStyle = c.blue;
        ctx.font = '700 12px monospace';
        ctx.fillText(`Nibble 1: ${hi} = 0x${hex[0]}`, 20, 148);
        ctx.fillText(`Nibble 2: ${lo} = 0x${hex[1]}`, 200, 148);

        // RGB Pixel preview
        const pxCol = `rgb(${wrapped}, ${st.green}, 180)`;
        roundBox(ctx, 20, 168, 56, 56, 8, pxCol, c.ink);
        ctx.fillStyle = c.ink;
        ctx.font = '600 12px monospace';
        ctx.fillText(`RGB(${wrapped}, ${st.green}, 180) = #${hex}${st.green.toString(16).toUpperCase().padStart(2, '0')}B4`, 90, 192);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('1 byte = 2 nibbles = 2 hex digits (3 bytes per RGB pixel)', 90, 214);
        return `Value ${wrapped}₁₀ = ${bin}₂ = 0x${hex}₁₆. ${overflow ? '8-bit overflow: 256 needs 9 bits so 8 bits wrap to 00000000!' : ''}`;
      }
    },

    L10: {
      title: 'Git Three-Area Workflow & Commit Snapshot Chain',
      sliders: [
        { key: 'stage', label: 'Workflow Step', min: 0, max: 3, step: 1, val: 2, labels: ['Untracked/Modified', 'git add', 'git commit -m', 'git log'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const areas = ['Working Directory', 'Staging Area (Index)', '.git Repository'];
        const bw = (w - 80) / 3;
        areas.forEach((a, i) => {
          const x = 20 + i * (bw + 20);
          const active = (st.stage === 0 && i === 0) || (st.stage === 1 && i === 1) || (st.stage >= 2 && i === 2);
          roundBox(ctx, x, 36, bw, 92, 10, active ? c.panel : c.bg, active ? c.accent : c.grid);
          ctx.fillStyle = active ? c.accent : c.ink;
          ctx.font = '700 12px sans-serif';
          ctx.fillText(a, x + 12, 62);
          ctx.fillStyle = c.muted;
          ctx.font = '11px monospace';
          const stateTxt = i === 0 ? (st.stage === 0 ? 'notes.txt (modified)' : 'working tree clean')
            : i === 1 ? (st.stage === 1 ? 'notes.txt (staged!)' : '(empty)')
            : (st.stage >= 2 ? 'C1 → C2 (saved)' : 'C1');
          ctx.fillText(stateTxt, x + 12, 92);
        });

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        const cmds = [
          '$ git status  →  modified: notes.txt (not staged)',
          '$ git add notes.txt  →  Changes to be committed',
          '$ git commit -m "Update notes"  →  Snapshot C2 saved in .git',
          '$ git log  →  C2 (HEAD) ← C1 (Initial commit)'
        ];
        ctx.fillText(cmds[st.stage], 20, 175);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Never delete or edit .git manually — it stores your full snapshot history.', 20, 208);
        return cmds[st.stage];
      }
    },

    L11: {
      title: 'GitHub Branch, Push, Pull Request & Merge Flow',
      sliders: [
        { key: 'step', label: 'Collaboration Stage', min: 0, max: 3, step: 1, val: 2, labels: ['Local Branch', 'git push origin', 'Open Pull Request', 'Merge & git pull'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        // main line
        ctx.strokeStyle = c.blue;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(40, 75);
        ctx.lineTo(w - 40, 75);
        ctx.stroke();

        // feature branch curve
        ctx.strokeStyle = c.accent;
        ctx.beginPath();
        ctx.moveTo(110, 75);
        ctx.quadraticCurveTo(140, 150, 200, 150);
        ctx.lineTo(w - 170, 150);
        if (st.step === 3) {
          ctx.quadraticCurveTo(w - 110, 150, w - 85, 75);
        }
        ctx.stroke();

        // Commits
        [[50, 75, c.blue, 'C1'], [110, 75, c.blue, 'main'], [230, 150, c.accent, 'feat-1'], [340, 150, c.accent, 'feat-2']].forEach(([x, y, col, lbl]) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = c.ink;
          ctx.font = '600 11px monospace';
          ctx.fillText(lbl, x - 14, y - 14);
        });
        if (st.step === 3) {
          ctx.fillStyle = c.green;
          ctx.beginPath();
          ctx.arc(w - 85, 75, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = c.green;
          ctx.fillText('Merged!', w - 108, 56);
        }

        const msg = [
          '1. Work on feature-login locally without breaking main',
          '2. git push -u origin feature-login uploads commits to GitHub',
          '3. Open Pull Request on GitHub → teammates review & comment',
          '4. PR approved & merged into main → teammates run git pull'
        ];
        ctx.fillStyle = c.ink;
        ctx.font = '700 12px sans-serif';
        ctx.fillText(msg[st.step], 20, 208);
        return msg[st.step];
      }
    },

    L12: {
      title: 'Packet Switching, DNS Lookup & Multi-Hop Routing',
      sliders: [
        { key: 'hops', label: 'Router Hops', min: 1, max: 6, step: 1, val: 4 },
        { key: 'packets', label: 'Data Packets', min: 1, max: 8, step: 1, val: 4 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const startX = 45, endX = w - 65;
        const stepX = (endX - startX) / (st.hops + 1);
        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        ctx.fillText('DNS: github.com → 140.82.121.4:443 (HTTPS)  |  IPv4 = 4 octets (0–255)', 20, 28);

        // Draw path
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(startX, 110);
        ctx.lineTo(endX, 110);
        ctx.stroke();

        // Laptop & Server + Routers
        for (let i = 0; i <= st.hops + 1; i++) {
          const x = startX + i * stepX;
          const isEnd = i === 0 || i === st.hops + 1;
          roundBox(ctx, x - 22, 90, 44, 40, 8, isEnd ? c.panel : c.bg, isEnd ? c.blue : c.accent);
          ctx.fillStyle = c.ink;
          ctx.font = '700 10px monospace';
          ctx.fillText(i === 0 ? 'Laptop' : i === st.hops + 1 ? 'GitHub' : `R${i}`, x - 16, 114);
        }

        // Packets
        for (let p = 0; p < st.packets; p++) {
          const px = startX + 35 + ((p + 0.5) / st.packets) * (endX - startX - 70);
          roundBox(ctx, px - 12, 152, 24, 18, 4, c.accent, null);
          ctx.fillStyle = '#FFF';
          ctx.font = '700 10px monospace';
          ctx.fillText(`P${p + 1}`, px - 7, 165);
        }

        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText(`Mesh cables for N devices = N(N-1)/2. Routers forward ${st.packets} independent packets across ${st.hops} hops.`, 20, 212);
        return `Data split into ${st.packets} packets routed across ${st.hops} routers to IP:Port 443.`;
      }
    },

    L13: {
      title: 'Russell & Norvig 2×2 AI Matrix & Hardware Parallelism',
      sliders: [
        { key: 'quad', label: 'AI Approach', min: 0, max: 3, step: 1, val: 3, labels: ['Thinking Humanly', 'Acting Humanly', 'Thinking Rationally', 'Acting Rationally'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        const quads = [
          { t: 'Thinking Humanly', d: 'Cognitive modeling — mimic human brain steps', x: 0, y: 0 },
          { t: 'Thinking Rationally', d: 'Pure formal logic — often too slow for real world', x: 1, y: 0 },
          { t: 'Acting Humanly', d: 'Turing Test (1950) — imitate human behaviour', x: 0, y: 1 },
          { t: 'Acting Rationally (Modern AI)', d: 'Rational Agent — pick best action to achieve goal', x: 1, y: 1 }
        ];
        const cw = (w - 60) / 2, ch = 82;
        quads.forEach((q, idx) => {
          const x = 20 + q.x * (cw + 20);
          const y = 34 + q.y * (ch + 16);
          const active = idx === st.quad;
          roundBox(ctx, x, y, cw, ch, 10, active ? c.panel : c.bg, active ? c.accent : c.grid);
          ctx.fillStyle = active ? c.accent : c.ink;
          ctx.font = '700 12px sans-serif';
          ctx.fillText(q.t, x + 12, y + 28);
          ctx.fillStyle = c.muted;
          ctx.font = '11px sans-serif';
          ctx.fillText(q.d.slice(0, 44), x + 12, y + 52);
        });
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Left col: Human-measured  |  Right col: Rationality-measured  |  Modern AI focuses on Rational Agents.', 20, h - 14);
        return `${quads[st.quad].t}: ${quads[st.quad].d}`;
      }
    },

    L14: {
      title: 'How AI Actually Works: The Ten-Paper Relay (1936 → 2020)',
      sliders: [
        { key: 'idx', label: 'Milestone Paper', min: 1, max: 10, step: 1, val: 9 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const papers = [
          '1936 Turing: General-purpose tape + rules machine',
          '1948 Shannon: Digital information as bits (0 & 1)',
          '1958 Rosenblatt: Perceptron adjusts weights from mistakes',
          '1969 Minsky & Papert: Single line fails XOR → AI Winter',
          '1978 Lamport: Logical clocks order distributed compute',
          '1986 Rumelhart/Hinton: Backprop trains deep layers',
          '1998 Page & Brin: PageRank organizes web text',
          '2012 AlexNet: Deep net + ImageNet + GPUs (26%→15% err)',
          '2017 Vaswani et al.: Attention & Transformer architecture',
          '2020 Brown et al.: GPT-3 (175B params) few-shot learning'
        ];
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(30, 82);
        ctx.lineTo(w - 30, 82);
        ctx.stroke();

        const step = (w - 60) / 9;
        for (let i = 0; i < 10; i++) {
          const x = 30 + i * step;
          const active = (i + 1) === st.idx;
          ctx.fillStyle = active ? c.accent : (i + 1 < st.idx ? c.blue : c.panel);
          ctx.beginPath();
          ctx.arc(x, 82, active ? 11 : 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = c.ink;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = c.muted;
          ctx.font = '10px monospace';
          ctx.fillText(papers[i].slice(0, 4), x - 12, 108);
        }

        roundBox(ctx, 20, 130, w - 40, 74, 10, c.panel, c.accent);
        ctx.fillStyle = c.accent;
        ctx.font = '700 13px sans-serif';
        ctx.fillText(`Paper ${st.idx} of 10`, 34, 155);
        ctx.fillStyle = c.ink;
        ctx.font = '13px sans-serif';
        ctx.fillText(papers[st.idx - 1], 34, 180);
        return papers[st.idx - 1];
      }
    },

    L15: {
      title: 'Coding 1.0 (Explicit Rules) vs Coding 2.0 (Learned Patterns)',
      sliders: [
        { key: 'mode', label: 'Paradigm', min: 0, max: 1, step: 1, val: 1, labels: ['Coding 1.0 (Rules)', 'Coding 2.0 (ML)'] },
        { key: 'ex', label: 'Training Examples', min: 5, max: 5000, step: 250, val: 1005 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        roundBox(ctx, 20, 32, w - 40, 118, 10, c.panel, st.mode === 0 ? c.blue : c.accent);
        ctx.fillStyle = st.mode === 0 ? c.blue : c.accent;
        ctx.font = '700 14px sans-serif';
        if (st.mode === 0) {
          ctx.fillText('Coding 1.0 — Human Writes the "How" (Rule-Follower)', 34, 60);
          ctx.fillStyle = c.ink;
          ctx.font = '12px monospace';
          ctx.fillText('if digits >= 5 and length >= 100: return "SPAM"', 34, 92);
          ctx.fillStyle = c.muted;
          ctx.font = '12px sans-serif';
          ctx.fillText('Great for tax/math; breaks on cats in photos or messy real-world spam.', 34, 124);
        } else {
          ctx.fillText('Coding 2.0 — Machine Finds the "How" (Pattern-Predictor)', 34, 60);
          ctx.fillStyle = c.ink;
          ctx.font = '12px monospace';
          ctx.fillText(`Inputs + Labels (${st.ex} examples) → Learning Algorithm → Weights/Rules`, 34, 92);
          ctx.fillStyle = c.muted;
          ctx.font = '12px sans-serif';
          ctx.fillText('Performance (P) on Task (T) improves with Experience (E) — Tom Mitchell (1997).', 34, 124);
        }
        const acc = st.mode === 0 ? 72 : Math.min(97, 65 + Math.log10(st.ex) * 8.5);
        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        ctx.fillText(`Estimated Cat/Spam Generalization: ${acc.toFixed(1)}%`, 20, 190);
        return st.mode === 0 ? 'Coding 1.0: deterministic rules written by humans.' : `Coding 2.0: learns rules from ${st.ex} labeled examples.`;
      }
    },

    L16: {
      title: 'Perceptron Boundary, XOR Wall & Lamport Logical Clock',
      sliders: [
        { key: 'wD', label: 'Dial w_D (Digits)', min: -1, max: 3, step: 0.5, val: 1 },
        { key: 'wL', label: 'Dial w_L (Length)', min: -1, max: 3, step: 0.5, val: 1 },
        { key: 'bunty', label: 'Bunty Local Clock', min: 1, max: 8, step: 1, val: 1 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        // Left: Perceptron square
        const ox = 36, oy = 185, sz = 135;
        ctx.strokeStyle = c.grid;
        ctx.strokeRect(ox, oy - sz, sz, sz);
        const toX = (x) => ox + ((x + 0.25) / 1.5) * sz;
        const toY = (y) => oy - ((y + 0.25) / 1.5) * sz;
        const th = 2.0;
        ctx.strokeStyle = c.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        if (Math.abs(st.wL) > 0.1) {
          ctx.moveTo(toX(-0.25), toY((th - st.wD * (-0.25)) / st.wL));
          ctx.lineTo(toX(1.25), toY((th - st.wD * 1.25) / st.wL));
        }
        ctx.stroke();
        [[0,0,0],[0,1,0],[1,0,0],[1,1,1]].forEach(([x,y,lbl]) => {
          ctx.fillStyle = lbl ? c.accent : c.blue;
          ctx.beginPath();
          ctx.arc(toX(x), toY(y), 6, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = c.ink;
        ctx.font = '700 11px sans-serif';
        ctx.fillText(`Perceptron: ${st.wD}D + ${st.wL}L ≥ 2`, 24, 28);

        // Right: Lamport Clock (Amit slip=3)
        const rx = Math.max(220, w * 0.45);
        const slip = 3;
        const newClk = Math.max(st.bunty, slip) + 1;
        roundBox(ctx, rx, 36, w - rx - 20, 165, 10, c.panel, c.blue);
        ctx.fillStyle = c.blue;
        ctx.font = '700 12px sans-serif';
        ctx.fillText('Lamport Logical Clock (1978)', rx + 14, 62);
        ctx.fillStyle = c.ink;
        ctx.font = '12px monospace';
        ctx.fillText(`Amit sends slip timestamp = ${slip}`, rx + 14, 92);
        ctx.fillText(`Bunty local counter       = ${st.bunty}`, rx + 14, 116);
        ctx.fillStyle = c.accent;
        ctx.font = '700 13px monospace';
        ctx.fillText(`New = max(${st.bunty}, ${slip}) + 1 = ${newClk}`, rx + 14, 150);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Guarantees receive > send causally.', rx + 14, 178);
        return `Perceptron fires at (1,1) if ${st.wD + st.wL >= 2 ? 'YES' : 'NO'}. Lamport clock jumps to ${newClk}.`;
      }
    },

    L17: {
      title: 'Backpropagation Blame Flow & PageRank Vote Concentrator',
      sliders: [
        { key: 'helperA', label: 'Helper A Points', min: 1, max: 6, step: 1, val: 3 },
        { key: 'round', label: 'PageRank Round', min: 1, max: 2, step: 1, val: 2 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        // Backprop credit assignment (A, B=0, C=1)
        const total = st.helperA + 1;
        const shareA = st.helperA / total;
        const shareC = 1 / total;

        roundBox(ctx, 20, 26, (w - 56) / 2, 185, 10, c.panel, c.accent);
        ctx.fillStyle = c.accent;
        ctx.font = '700 12px sans-serif';
        ctx.fillText('Backprop Blame Share (1986)', 34, 52);
        ctx.fillStyle = c.ink;
        ctx.font = '12px monospace';
        ctx.fillText(`Boss wrong total = ${st.helperA} + 0 + 1 = ${total}`, 34, 84);
        ctx.fillText(`Helper A blame: ${st.helperA}/${total} (${(shareA * 100).toFixed(0)}%)`, 34, 112);
        ctx.fillText(`Helper B blame: 0/${total} (0%)`, 34, 136);
        ctx.fillText(`Helper C blame: 1/${total} (${(shareC * 100).toFixed(0)}%)`, 34, 160);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Blame flows backward layer by layer.', 34, 190);

        // PageRank (A->C, B->C, C->D, D->C)
        const rx = 20 + (w - 56) / 2 + 16;
        roundBox(ctx, rx, 26, (w - 56) / 2, 185, 10, c.panel, c.blue);
        ctx.fillStyle = c.blue;
        ctx.font = '700 12px sans-serif';
        ctx.fillText(`PageRank Votes (Round ${st.round})`, rx + 14, 52);
        ctx.fillStyle = c.ink;
        ctx.font = '12px monospace';
        if (st.round === 1) {
          ctx.fillText('A=0  B=0  C=3  D=1', rx + 14, 92);
          ctx.fillText('Winner: C (Slice House)', rx + 14, 122);
        } else {
          ctx.fillText('A=0  B=0  C=1  D=3', rx + 14, 92);
          ctx.fillText('Winner: D (Raju!) — 1 big vote', rx + 14, 122);
        }
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Who recommends you > how many.', rx + 14, 190);
        return `Backprop: Helper A takes ${(shareA * 100).toFixed(0)}% blame. PageRank Round ${st.round}: ${st.round === 1 ? 'C=3, D=1' : 'D=3, C=1'}.`;
      }
    },

    L18: {
      title: 'Static vs Contextual Embeddings & Self-Attention Weights',
      sliders: [
        { key: 'ctxWord', label: 'Sentence Context', min: 0, max: 1, step: 1, val: 1, labels: ['"river bank"', '"deposited in bank"'] },
        { key: 'adj', label: 'Trophy Sentence', min: 0, max: 1, step: 1, val: 0, labels: ['"...too big"', '"...too small"'] }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        // 2D Semantic map on left
        const mw = Math.min(240, w * 0.42);
        roundBox(ctx, 20, 26, mw, 190, 10, c.panel, c.grid);
        ctx.fillStyle = c.ink;
        ctx.font = '700 11px sans-serif';
        ctx.fillText('Contextual Embedding Shift', 32, 46);

        const bankX = st.ctxWord === 0 ? 78 : 195;
        const bankY = st.ctxWord === 0 ? 92 : 168;
        ctx.fillStyle = c.blue; ctx.beginPath(); ctx.arc(65, 80, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.muted; ctx.font = '11px monospace'; ctx.fillText('river', 74, 84);
        ctx.fillStyle = c.green; ctx.beginPath(); ctx.arc(185, 175, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.muted; ctx.fillText('money', 194, 179);

        ctx.fillStyle = c.accent;
        ctx.beginPath(); ctx.arc(bankX, bankY, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = c.accent; ctx.font = '700 11px monospace'; ctx.fillText('bank*', bankX + 10, bankY + 4);

        // Self-attention bars on right
        const rx = mw + 36;
        const rw = w - rx - 20;
        roundBox(ctx, rx, 26, rw, 190, 10, c.panel, c.blue);
        ctx.fillStyle = c.blue;
        ctx.font = '700 12px sans-serif';
        ctx.fillText('Self-Attention Score for "it"', rx + 14, 48);
        const wTrophy = st.adj === 0 ? 0.65 : 0.12;
        const wSuit = st.adj === 0 ? 0.12 : 0.65;
        const wAdj = 0.23;
        [['trophy', wTrophy], ['suitcase', wSuit], [st.adj === 0 ? 'big' : 'small', wAdj]].forEach(([tok, val], idx) => {
          const y = 70 + idx * 42;
          ctx.fillStyle = c.ink; ctx.font = '12px monospace'; ctx.fillText(tok, rx + 14, y + 15);
          ctx.fillStyle = c.bg; ctx.fillRect(rx + 85, y, rw - 140, 20);
          ctx.fillStyle = val > 0.5 ? c.accent : c.blue;
          ctx.fillRect(rx + 85, y, (rw - 140) * val, 20);
          ctx.fillStyle = c.ink; ctx.fillText(`${Math.round(val * 100)}%`, rx + rw - 46, y + 15);
        });
        return `Context moves "bank" near ${st.ctxWord === 0 ? 'river' : 'money'}. "it" attends mainly to "${st.adj === 0 ? 'trophy' : 'suitcase'}".`;
      }
    },

    L19: {
      title: 'Model Scale vs Data (Overfitting) & 70B Inference Memory',
      sliders: [
        { key: 'paramsB', label: 'Parameters (B)', min: 1, max: 175, step: 1, val: 70 },
        { key: 'dataRatio', label: 'Data Coverage %', min: 10, max: 100, step: 10, val: 80 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 240);
        const vramGB = st.paramsB * 2; // FP16 ~2 bytes/param (70B -> ~140 GB)
        const memGap = Math.max(0, (100 - st.dataRatio) * 0.45);
        const trainAcc = Math.min(99, 72 + st.paramsB * 0.15);
        const testAcc = Math.max(40, trainAcc - memGap - 4);

        ctx.fillStyle = c.ink;
        ctx.font = '700 13px monospace';
        ctx.fillText(`Model: ${st.paramsB}B params  →  Fast GPU Memory needed ≈ ${vramGB} GB (FP16)`, 20, 34);

        roundBox(ctx, 20, 56, w - 40, 74, 10, c.panel, st.dataRatio < 45 ? c.accent : c.green);
        ctx.fillStyle = c.ink;
        ctx.font = '600 12px monospace';
        ctx.fillText(`Training Score: ${trainAcc.toFixed(1)}%   |   Unseen Test Score: ${testAcc.toFixed(1)}%`, 34, 86);
        ctx.fillStyle = st.dataRatio < 45 ? c.accent : c.green;
        ctx.fillText(st.dataRatio < 45 ? 'WARNING: Too little data for model size → Overfitting (Memorising)!' : 'Healthy generalization: enough data to fill parameter capacity.', 34, 112);

        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Pre-training = self-supervised next-token prediction. SFT + RLHF = helpful & safe behaviour.', 20, 174);
        ctx.fillText('Inference freezes parameters; training updates parameters.', 20, 198);
        return `${st.paramsB}B model needs ~${vramGB} GB VRAM. Train=${trainAcc.toFixed(1)}% vs Test=${testAcc.toFixed(1)}%.`;
      }
    },

    L20: {
      title: 'Loss Optimisation, Perplexity & Temperature Sampling Lab',
      sliders: [
        { key: 'temp', label: 'Temperature T', min: 0.1, max: 1.8, step: 0.1, val: 0.5 },
        { key: 'round', label: 'Training Round', min: 1, max: 4, step: 1, val: 4 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        // Left: Loss curve over rounds (9, 6, 4, 2 wrong out of 10 from Lecture 20)
        const losses = [9, 6, 4, 2];
        const lw = Math.min(240, w * 0.42);
        roundBox(ctx, 20, 24, lw, 196, 10, c.panel, c.grid);
        ctx.fillStyle = c.ink; ctx.font = '700 11px sans-serif';
        ctx.fillText('Training Loss (Mistakes / 10)', 32, 46);
        for (let r = 0; r < 4; r++) {
          const x = 44 + r * ((lw - 60) / 4);
          const bh = (losses[r] / 10) * 115;
          ctx.fillStyle = (r + 1) <= st.round ? c.accent : c.grid;
          ctx.fillRect(x, 185 - bh, 26, bh);
          ctx.fillStyle = c.ink; ctx.font = '10px monospace';
          ctx.fillText(`R${r + 1}:${losses[r]}`, x - 2, 202);
        }

        // Right: Temperature & Perplexity
        const rx = lw + 36, rw = w - rx - 20;
        const toks = [['canteen', 2.5], ['hostel', 1.4], ['library', 0.5], ['Goa', 0.1]];
        const exps = toks.map(([, l]) => Math.exp(l / st.temp));
        const s = exps.reduce((a, b) => a + b, 0);
        const probs = exps.map((e) => e / s);
        const ppl = Math.pow(2, -probs.reduce((a, p) => a + (p > 1e-9 ? p * Math.log2(p) : 0), 0));
        roundBox(ctx, rx, 24, rw, 196, 10, c.panel, c.blue);
        ctx.fillStyle = c.blue; ctx.font = '700 12px sans-serif';
        ctx.fillText(`T=${st.temp.toFixed(1)} | Perplexity=${ppl.toFixed(2)}`, rx + 14, 46);
        probs.forEach((p, i) => {
          const y = 66 + i * 36;
          ctx.fillStyle = c.ink; ctx.font = '11px monospace'; ctx.fillText(toks[i][0], rx + 14, y + 14);
          ctx.fillStyle = c.bg; ctx.fillRect(rx + 78, y, rw - 135, 18);
          ctx.fillStyle = i === 0 ? c.accent : c.green;
          ctx.fillRect(rx + 78, y, (rw - 135) * p, 18);
          ctx.fillStyle = c.ink; ctx.fillText(`${(p * 100).toFixed(0)}%`, rx + rw - 46, y + 14);
        });
        return `Round ${st.round} loss = ${losses[st.round - 1]}/10. Perplexity = ${ppl.toFixed(2)} effective choices (lower = less surprised).`;
      }
    },

    L21: {
      title: 'Gradient Descent Valley Walk & Concentric AI Map',
      sliders: [
        { key: 'stepSize', label: 'Step Size (η)', min: 0.05, max: 0.95, step: 0.05, val: 0.25 },
        { key: 'iters', label: 'Gradient Steps', min: 0, max: 12, step: 1, val: 5 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        // Plot Loss = (w - 0.5)^2 valley
        const ox = 40, ow = w - 80, oy = 195, oh = 135;
        ctx.strokeStyle = c.blue;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let px = 0; px <= ow; px += 6) {
          const xNorm = (px / ow) * 2 - 1; // -1..1
          const loss = xNorm * xNorm;
          const y = oy - loss * oh;
          if (px === 0) ctx.moveTo(ox + px, y);
          else ctx.lineTo(ox + px, y);
        }
        ctx.stroke();

        // Simulate GD from w0 = -0.85
        let pos = -0.85;
        const pts = [pos];
        for (let i = 0; i < st.iters; i++) {
          const grad = 2 * pos;
          pos = pos - st.stepSize * grad;
          pos = Math.max(-1.05, Math.min(1.05, pos));
          pts.push(pos);
        }
        pts.forEach((p, idx) => {
          const cx = ox + ((p + 1) / 2) * ow;
          const cy = oy - (p * p) * oh;
          ctx.fillStyle = idx === pts.length - 1 ? c.accent : c.green;
          ctx.beginPath();
          ctx.arc(cx, cy, idx === pts.length - 1 ? 7 : 4, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        ctx.fillText(`Current Knob w = ${pos.toFixed(3)} | Loss = ${(pos * pos).toFixed(4)}`, 24, 30);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText(st.stepSize > 0.85 ? 'Overshooting! Step size η too large.' : 'Walking downhill in fog: w_new = w - η · slope', 24, h - 16);
        return `After ${st.iters} steps (η=${st.stepSize.toFixed(2)}), Loss = ${(pos * pos).toFixed(4)}.`;
      }
    },

    L22: {
      title: 'RAG Chunk Selection vs Agent Reliability (p^N) Simulator',
      sliders: [
        { key: 'pStep', label: 'Step Acc (p)', min: 0.70, max: 0.99, step: 0.01, val: 0.90 },
        { key: 'steps', label: 'Agent Steps (N)', min: 1, max: 20, step: 1, val: 10 },
        { key: 'ragChunks', label: 'RAG Top-K Chunks', min: 1, max: 10, step: 1, val: 3 }
      ],
      draw(canvas, st) {
        const { ctx, w, h, c } = setupCanvas(canvas, 250);
        const prob = Math.pow(st.pStep, st.steps);
        const padL = 44, padT = 32, pw = w - 80, ph = 150;
        ctx.strokeStyle = c.grid;
        ctx.strokeRect(padL, padT, pw, ph);
        ctx.strokeStyle = c.accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let k = 1; k <= 20; k++) {
          const x = padL + ((k - 1) / 19) * pw;
          const y = padT + ph * (1 - Math.pow(st.pStep, k));
          if (k === 1) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const sx = padL + ((st.steps - 1) / 19) * pw;
        const sy = padT + ph * (1 - prob);
        ctx.fillStyle = c.blue;
        ctx.beginPath();
        ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.ink;
        ctx.font = '700 12px monospace';
        ctx.fillText(`Full-Run Success = ${st.pStep.toFixed(2)}^${st.steps} = ${(prob * 100).toFixed(1)}%   |   RAG Top-K = ${st.ragChunks} chunks (vs 180 pages)`, 20, 20);
        ctx.fillStyle = c.muted;
        ctx.font = '11px sans-serif';
        ctx.fillText('Agent = Model + Harness (Prompting → Context → RAG → Tools → Verification Loop).', 20, h - 18);
        return `At ${(st.pStep * 100).toFixed(0)}% per step over ${st.steps} steps, end-to-end reliability drops to ${(prob * 100).toFixed(1)}%!`;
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
