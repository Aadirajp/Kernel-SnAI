// app.js — Kernel S&AI Portal Controller
(function () {
  const MODULES = window.SAI_MODULES || [];
  const QUIZ_BANK = window.SAI_QUIZ_BANK || [];
  const MOCK_PAPER = window.SAI_MOCK_PAPER || null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  // One-time migration for users who saved progress when modules were numbered L02–L22
  (function migrateModuleIdsToL01() {
    try {
      if (localStorage.getItem('sai_renumbered_l01') === '1') return;
      const shiftId = (id) => {
        const m = String(id || '').match(/^L(0[2-9]|1[0-9]|2[0-2])(.*)$/);
        if (!m) return id;
        const n = parseInt(m[1], 10) - 1;
        return 'L' + String(n).padStart(2, '0') + m[2];
      };
      ['sai_completed', 'sai_progress', 'sai_checklist', 'sai_chapter_answers'].forEach((k) => {
        const obj = loadJson(k, null);
        if (!obj || typeof obj !== 'object') return;
        if (k !== 'sai_chapter_answers' && 'L01' in obj) return;
        const shifted = {};
        Object.entries(obj).forEach(([key, val]) => { shifted[shiftId(key)] = val; });
        saveJson(k, shifted);
      });
      const curMod = localStorage.getItem('sai_active_module');
      if (curMod) localStorage.setItem('sai_active_module', shiftId(curMod));
      const qs = loadJson('sai_quiz_session', null);
      if (qs && Array.isArray(qs.questions)) {
        qs.questions = qs.questions.map((q) => ({ ...q, id: shiftId(q.id), moduleId: shiftId(q.moduleId) }));
        if (qs.answers) {
          const ans = {};
          Object.entries(qs.answers).forEach(([ak, av]) => { ans[shiftId(ak)] = av; });
          qs.answers = ans;
        }
        if (qs.cfg?.moduleIds) qs.cfg.moduleIds = qs.cfg.moduleIds.map(shiftId);
        saveJson('sai_quiz_session', qs);
      }
      localStorage.setItem('sai_renumbered_l01', '1');
    } catch (_) {}
  })();

  const state = {
    view: localStorage.getItem('sai_view') || 'home', // 'home' | 'module' | 'mock'
    activeModuleId: localStorage.getItem('sai_active_module') || MODULES[0]?.id || 'L01',
    lessonMode: localStorage.getItem('sai_lesson_mode') || 'guided', // 'guided' | 'cram'
    chapterQuizView: localStorage.getItem('sai_chapter_quiz_view') || 'interactive', // 'interactive' | 'all'
    theme: localStorage.getItem('sai_theme') || 'cream',
    font: localStorage.getItem('sai_font') || 'sans',
    scale: localStorage.getItem('sai_scale') || 'standard',
    progress: loadJson('sai_progress', {}),
    completed: loadJson('sai_completed', {}),
    checklist: loadJson('sai_checklist', {}),
    chapterAnswers: loadJson('sai_chapter_answers', {}), // qId -> chosen option text
    mockScores: loadJson('sai_mock_scores', {}),
    mockAnswers: loadJson('sai_mock_answers', {}),
    mockSubmitted: localStorage.getItem('sai_mock_submitted') === '1',
    mockAiEval: loadJson('sai_mock_ai_eval', {}),
    mockAiBusy: false,
    mockShowKeyBox: false,
    mockTimer: {
      running: false,
      secondsLeft: (() => {
        const saved = parseInt(localStorage.getItem('sai_mock_timer_left') || '', 10);
        const def = (MOCK_PAPER?.durationMinutes || 120) * 60;
        return Number.isFinite(saved) && saved >= 0 ? saved : def;
      })(),
      id: null
    },
    mockRevealAll: localStorage.getItem('sai_mock_reveal_all') === '1',
    activeLabRedraw: null,
    heroCanvas: null,
    heroWidget: null,
    tutor: null,
    quizSession: null
  };

  // ==================== HELPERS ====================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmt(str) {
    return esc(str)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareQuestion(q) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answerIndex }));
    const shuffled = shuffleArray(indexed);
    return {
      ...q,
      shuffledOptions: shuffled.map((o) => o.text),
      correctIdx: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function saveProgress(moduleId, isCorrect) {
    const cur = state.progress[moduleId] || { attempts: 0, correct: 0 };
    cur.attempts += 1;
    if (isCorrect) cur.correct += 1;
    state.progress[moduleId] = cur;
    localStorage.setItem('sai_progress', JSON.stringify(state.progress));
    updateStatsAndNav();
  }

  function getModAccuracy(moduleId) {
    const p = state.progress[moduleId];
    if (!p || !p.attempts) return null;
    return Math.round((p.correct / p.attempts) * 100);
  }

  // ==================== THEME & READER PREFS ====================
  function applyPrefs() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-font', state.font);
    document.documentElement.setAttribute('data-scale', state.scale);

    $$('[data-set-theme]').forEach((b) => b.classList.toggle('active', b.dataset.setTheme === state.theme));
    $$('[data-set-font]').forEach((b) => b.classList.toggle('active', b.dataset.setFont === state.font));
    $$('[data-set-scale]').forEach((b) => b.classList.toggle('active', b.dataset.setScale === state.scale));

    if (state.heroWidget) state.heroWidget.redraw();
    if (state.heroCanvas) state.heroCanvas.draw(state.heroCanvas.t || 0);
    if (state.activeLabRedraw) state.activeLabRedraw();
  }

  // ==================== VIEW ROUTING ====================
  function persistViewState() {
    localStorage.setItem('sai_view', state.view);
    localStorage.setItem('sai_active_module', state.activeModuleId);
    const targetHash = state.view === 'mock' ? '#mock' : state.view === 'module' ? `#${state.activeModuleId}` : '#home';
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
  }

  function setSidebarOpen(open) {
    $('#sidebar')?.classList.toggle('open', open);
    $('#sidebar-backdrop')?.classList.toggle('open', open);
  }

  function showHome(scrollTop = true) {
    state.view = 'home';
    persistViewState();
    $('#home-view').classList.remove('hidden');
    $('#workspace-view').classList.remove('active');
    setSidebarOpen(false);
    renderRoadmap();
    if (scrollTop) {
      localStorage.setItem('sai_scroll_pos', '0');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (state.heroWidget) state.heroWidget.redraw();
    if (state.tutor) state.tutor.updateContext();
  }

  function openModule(moduleId, scrollTop = true) {
    const mod = MODULES.find((m) => m.id === moduleId) || MODULES[0];
    if (!mod) return;
    state.view = 'module';
    state.activeModuleId = mod.id;
    persistViewState();
    $('#home-view').classList.add('hidden');
    $('#workspace-view').classList.add('active');
    setSidebarOpen(false);
    renderSidebar($('#sidebar-search').value);
    renderModuleStage(mod);
    if (scrollTop) {
      localStorage.setItem('sai_scroll_pos', '0');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (state.tutor) state.tutor.updateContext();
  }

  // ==================== HOMEPAGE RENDERING ====================
  function renderHomepage() {
    const pills = [
      { label: 'Systems & OS (L1–L6)', target: 'L01' },
      { label: 'Compilers & Binary (L7–L8)', target: 'L07' },
      { label: 'Git & GitHub (L08–L09)', target: 'L09' },
      { label: 'Networks (L11)', target: 'L11' },
      { label: '10 Papers & Coding 2.0 (L11–L15)', target: 'L15' },
      { label: 'LLMs, Eval & Harness (L16–L20)', target: 'L17' }
    ];
    $('#subject-pills').innerHTML = pills
      .map((p) => `<button type="button" class="subject-pill" data-jump="${p.target}">${esc(p.label)}</button>`)
      .join('');
    $$('#subject-pills [data-jump]').forEach((b) => {
      b.addEventListener('click', () => openModule(b.dataset.jump));
    });

    renderRoadmap();
    updateStatsAndNav();
  }

  function renderRoadmap() {
    const parts = [];
    MODULES.forEach((m) => {
      let grp = parts.find((p) => p.part === m.part);
      if (!grp) {
        grp = { part: m.part, partTitle: m.partTitle, items: [] };
        parts.push(grp);
      }
      grp.items.push(m);
    });

    $('#roadmap-container').innerHTML = parts.map((grp) => `
      <div class="part-block">
        <div class="part-header">
          <span class="part-tag">${esc(grp.part)}</span>
          <h3>${esc(grp.partTitle)}</h3>
        </div>
        <div class="module-grid">
          ${grp.items.map((m) => {
            const acc = getModAccuracy(m.id);
            const isDone = Boolean(state.completed[m.id]);
            const cls = isDone || (acc !== null && acc >= 70) ? 'good' : acc !== null ? 'weak' : '';
            const txt = isDone
              ? (acc !== null ? `Done ✓ (${acc}%)` : 'Done ✓')
              : (acc === null ? 'Remaining' : `${acc}% accuracy`);
            return `
              <button type="button" class="roadmap-card" data-open-mod="${m.id}">
                <div class="roadmap-card-top">
                  <span class="lec-badge">${esc(m.lectureLabel)}</span>
                  <span class="mastery-dot ${cls}">${txt}</span>
                </div>
                <h4>${esc(m.title)}</h4>
                <p>${esc(m.topics.slice(0, 4).join(' · '))}${m.topics.length > 4 ? ' …' : ''}</p>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    $$('#roadmap-container [data-open-mod]').forEach((b) => {
      b.addEventListener('click', () => openModule(b.dataset.openMod));
    });
  }

  function toggleModuleComplete(moduleId, forceVal = null) {
    const next = forceVal === null ? !state.completed[moduleId] : Boolean(forceVal);
    if (next) state.completed[moduleId] = true;
    else delete state.completed[moduleId];
    localStorage.setItem('sai_completed', JSON.stringify(state.completed));
    updateStatsAndNav();
  }

  function updateStatsAndNav() {
    const totalMods = MODULES.length || 21;
    const doneCount = MODULES.filter((m) => Boolean(state.completed[m.id])).length;
    const remCount = totalMods - doneCount;
    const pct = totalMods ? Math.round((doneCount / totalMods) * 100) : 0;

    const fillEl = $('#prog-fill');
    const compEl = $('#prog-completed-txt');
    const remEl = $('#prog-remaining-txt');
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (compEl) compEl.innerHTML = `Completed: <strong>${doneCount} / ${totalMods}</strong> (${pct}%)`;
    if (remEl) {
      remEl.innerHTML = remCount === 0
        ? `<strong>All ${totalMods} Done!</strong>`
        : `Remaining: <strong>${remCount}</strong>`;
    }

    const attempted = MODULES.filter((m) => (state.progress[m.id]?.attempts || 0) > 0);
    const totalAttempts = attempted.reduce((s, m) => s + state.progress[m.id].attempts, 0);
    const totalCorrect = attempted.reduce((s, m) => s + state.progress[m.id].correct, 0);
    const overall = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const statEl = $('#hero-mastery-stat');
    if (statEl) {
      statEl.innerHTML = `<strong>${overall}%</strong> Accuracy (${attempted.length}/21 quizzed)`;
    }
    if (state.view === 'module' || state.view === 'mock') renderSidebar($('#sidebar-search').value);
    else if (state.view === 'home') renderRoadmap();
  }

  // ==================== SIDEBAR ====================
  function renderSidebar(filterText = '') {
    const q = filterText.trim().toLowerCase();
    let html = '';
    let lastPart = '';

    MODULES.forEach((m) => {
      const hay = `${m.lectureLabel} ${m.title} ${m.topics.join(' ')}`.toLowerCase();
      if (q && !hay.includes(q)) return;

      if (m.part !== lastPart) {
        lastPart = m.part;
        html += `<div class="sidebar-part">${esc(m.part)} · ${esc(m.partTitle)}</div>`;
      }
      const acc = getModAccuracy(m.id);
      const isDone = Boolean(state.completed[m.id]);
      const statusCls = isDone || (acc !== null && acc >= 70) ? 'done' : acc !== null ? 'weak' : '';
      html += `
        <button type="button" class="nav-item ${state.view === 'module' && m.id === state.activeModuleId ? 'active' : ''}" data-nav-mod="${m.id}">
          <span class="nav-num">${esc(m.id)}</span>
          <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.title)}</span>
          <span class="nav-status ${statusCls}" title="${isDone ? 'Completed' : acc === null ? 'Remaining' : acc + '%'}"></span>
        </button>
      `;
    });

    if (MOCK_PAPER && (!q || 'mock exam paper 50 marks'.includes(q))) {
      html += `
        <div class="sidebar-divider">
          <div class="sidebar-part" style="padding-left:0;">End-Sem Practice</div>
          <button type="button" class="nav-item mock-nav ${state.view === 'mock' ? 'active' : ''}" id="sidebar-mock-btn">
            <span class="nav-num">50M</span>
            <span style="flex:1;">Mock Exam Paper</span>
          </button>
        </div>
      `;
    }

    $('#sidebar-nav').innerHTML = html || '<p style="padding:0.75rem;font-size:0.82rem;color:var(--ink-muted);">No matching lectures.</p>';
    $$('#sidebar-nav [data-nav-mod]').forEach((b) => {
      b.addEventListener('click', () => openModule(b.dataset.navMod));
    });
    const mockBtn = $('#sidebar-mock-btn');
    if (mockBtn) mockBtn.addEventListener('click', openMockPaper);
  }

  // ==================== 50-MARK MOCK EXAM PAPER VIEW ====================
  function openMockPaper(scrollTop = true) {
    if (!MOCK_PAPER) return;
    state.view = 'mock';
    state.activeLabRedraw = null;
    persistViewState();
    $('#home-view').classList.add('hidden');
    $('#workspace-view').classList.add('active');
    setSidebarOpen(false);
    renderSidebar($('#sidebar-search').value);
    renderMockPaper();
    if (scrollTop) {
      localStorage.setItem('sai_scroll_pos', '0');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if (state.tutor) state.tutor.updateContext();
  }

  function formatClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function normalizeMockStr(s) {
    return String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function allMockQuestions() {
    return (MOCK_PAPER?.sections || []).flatMap((sec) => sec.questions || []);
  }

  function getMockSectionSummary() {
    const out = { mcq: { got: 0, max: 0 }, fill: { got: 0, max: 0 }, subjective: { got: 0, max: 0 }, attempted: 0, total: 0 };
    allMockQuestions().forEach((q) => {
      out.total += 1;
      const ans = state.mockAnswers[q.num];
      const hasAns = q.type === 'mcq' ? ans !== undefined && ans !== null && ans !== '' : String(ans ?? '').trim().length > 0;
      if (hasAns) out.attempted += 1;
      const sc = parseFloat(state.mockScores[q.num]);
      const val = Number.isNaN(sc) ? 0 : sc;
      if (q.type === 'mcq') { out.mcq.max += q.marks; out.mcq.got += val; }
      else if (q.type === 'fill') { out.fill.max += q.marks; out.fill.got += val; }
      else { out.subjective.max += q.marks; out.subjective.got += val; }
    });
    return out;
  }

  function autoGradeObjectiveQuestions() {
    allMockQuestions().forEach((q) => {
      if (q.type === 'mcq') {
        const chosen = state.mockAnswers[q.num];
        state.mockScores[q.num] = chosen === q.answerIndex ? q.marks : 0;
      } else if (q.type === 'fill') {
        const typed = normalizeMockStr(state.mockAnswers[q.num]);
        const accepted = (q.acceptedAnswers || []).map(normalizeMockStr);
        state.mockScores[q.num] = typed && accepted.includes(typed) ? q.marks : 0;
      }
    });
    localStorage.setItem('sai_mock_scores', JSON.stringify(state.mockScores));
  }

  async function evaluateMockWithGroq() {
    const apiKey = (localStorage.getItem('groq_api_key') || '').trim();
    if (!apiKey) {
      state.mockShowKeyBox = true;
      renderMockPaper();
      const inp = $('#mock-inline-key');
      if (inp) inp.focus();
      showToast('Enter your Groq API key to grade your paper with AI.');
      return;
    }

    if (!state.mockSubmitted) {
      autoGradeObjectiveQuestions();
      state.mockSubmitted = true;
      localStorage.setItem('sai_mock_submitted', '1');
      if (state.mockTimer.running) {
        clearInterval(state.mockTimer.id);
        state.mockTimer.running = false;
      }
    }

    const qs = allMockQuestions();
    const toGrade = qs.filter((q) => {
      if (q.type === 'subjective') return true;
      // Also allow AI semantic check for fill-ups that didn't match exact string when non-empty
      if (q.type === 'fill') {
        const typed = String(state.mockAnswers[q.num] ?? '').trim();
        return typed.length > 0 && (state.mockScores[q.num] || 0) === 0;
      }
      return false;
    });

    if (!toGrade.length) {
      showToast('All objective answers are already auto-graded!');
      renderMockPaper();
      return;
    }

    state.mockAiBusy = true;
    renderMockPaper();

    try {
      const model = localStorage.getItem('groq_tutor_model') || 'qwen/qwen3.8-27b';
      const isQwen = /qwen/i.test(model);
      const items = toGrade.map((q) => ({
        num: q.num,
        type: q.type,
        maxMarks: q.marks,
        question: q.prompt,
        requiredAnswer: q.answer,
        studentAnswer: String(state.mockAnswers[q.num] ?? '').trim() || '(No answer written)'
      }));

      const systemMsg =
        (isQwen ? '/no_think\n' : '') +
        'You are a generous, encouraging, and lenient university grader checking "03 System & AI Essentials". ' +
        'Grade based on core understanding rather than exact wording or textbook phrasing. ' +
        'LENIENT RUBRIC: ' +
        '(1) For subjective questions: if the student captures the core idea even briefly or in informal/plain language, award generous marks (80%-100% of maxMarks). Do NOT penalize minor typos, missing extra examples, or slightly shorter answers. If an answer is partially right or shows relevant reasoning, still award encouraging partial credit (at least 50%-70% of maxMarks). ' +
        '(2) For fill-in-the-blank items: accept synonyms, equivalent phrasing, or minor spelling mistakes for full marks. ' +
        '(3) Only award 0 when studentAnswer is "(No answer written)" or completely unrelated/wrong. ' +
        'Round marksAwarded in 0.5 increments (always rounding up on borderline answers) between 0 and maxMarks. ' +
        'Return ONLY valid JSON matching {"results":[{"num":"Q21","marksAwarded":3,"feedback":"1-2 encouraging sentences highlighting what they got right and a quick tip if anything minor helps."}]}.';

      const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 1400,
          messages: [
            { role: 'system', content: systemMsg },
            { role: 'user', content: JSON.stringify({ items }) }
          ]
        })
      });

      if (!resp.ok) {
        const errTxt = await resp.text().catch(() => '');
        throw new Error(`Groq API ${resp.status}: ${errTxt.slice(0, 180) || resp.statusText}`);
      }

      const data = await resp.json();
      let raw = data.choices?.[0]?.message?.content || '';
      raw = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Model response did not contain valid JSON grading results.');
      const parsed = JSON.parse(jsonMatch[0]);
      const results = Array.isArray(parsed.results) ? parsed.results : [];

      const qMap = Object.fromEntries(qs.map((q) => [q.num, q]));
      results.forEach((r) => {
        const q = qMap[r.num];
        if (!q) return;
        const awarded = Math.max(0, Math.min(q.marks, Math.round((parseFloat(r.marksAwarded) || 0) * 2) / 2));
        state.mockScores[q.num] = awarded;
        state.mockAiEval[q.num] = {
          marksAwarded: awarded,
          feedback: String(r.feedback || '').trim()
        };
      });

      localStorage.setItem('sai_mock_scores', JSON.stringify(state.mockScores));
      localStorage.setItem('sai_mock_ai_eval', JSON.stringify(state.mockAiEval));
      showToast('AI checking complete! Review per-question marks and feedback below.');
    } catch (err) {
      showToast(`AI Check failed: ${err.message}`);
    } finally {
      state.mockAiBusy = false;
      renderMockPaper();
    }
  }

  function renderMockPaper() {
    const stage = $('#main-stage');
    const summary = getMockSectionSummary();
    const totalAwarded = summary.mcq.got + summary.fill.got + summary.subjective.got;
    const answersUnlocked = state.mockSubmitted || state.mockRevealAll;
    const hasKey = Boolean((localStorage.getItem('groq_api_key') || '').trim());

    stage.innerHTML = `
      <div class="module-hero">
        <div class="module-meta">
          <span class="module-kicker">END-SEMESTER PRACTICE · ${MOCK_PAPER.totalMarks} MARKS · ${summary.attempted}/${summary.total} ANSWERED</span>
          <span class="lec-badge">Duration: ${MOCK_PAPER.durationMinutes} min</span>
        </div>
        <h1 class="module-title">${esc(MOCK_PAPER.title)}</h1>
        <p style="margin:0 0 0.65rem;color:var(--ink-muted);font-size:0.92rem;">${esc(MOCK_PAPER.subtitle)}</p>
        <ul style="margin:0;padding-left:1.2rem;font-size:0.86rem;color:var(--ink-muted);">
          ${MOCK_PAPER.instructions.map((ins) => `<li>${fmt(ins)}</li>`).join('')}
        </ul>

        <div class="mock-toolbar">
          <div class="mock-timer-box">
            <span id="mock-clock">⏱ ${formatClock(state.mockTimer.secondsLeft)}</span>
            <button type="button" class="reveal-btn" id="mock-timer-toggle">${state.mockTimer.running ? 'Pause' : 'Start Timer'}</button>
            <button type="button" class="reveal-btn" id="mock-timer-reset">Reset</button>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <span class="mastery-dot good" id="mock-total-badge">Score: ${totalAwarded} / ${MOCK_PAPER.totalMarks}</span>
            <button type="button" class="pill-btn primary" id="mock-submit-top-btn">
              ${state.mockSubmitted ? 'Re-grade Objective Answers' : 'Submit Whole Paper'}
            </button>
            <button type="button" class="pill-btn" id="mock-ai-check-btn" ${state.mockAiBusy ? 'disabled' : ''}>
              ${state.mockAiBusy ? 'Checking with AI...' : '✦ Check My Paper with AI'}
            </button>
            <button type="button" class="pill-btn ${state.mockRevealAll ? 'primary' : ''}" id="mock-reveal-all-btn">
              ${state.mockRevealAll ? 'Hide Key' : 'Reveal Key'}
            </button>
            <button type="button" class="pill-btn" id="mock-key-toggle-btn" title="Set or update Groq API key">🔑 ${hasKey ? 'Key Saved' : 'Set API Key'}</button>
            <button type="button" class="pill-btn" id="mock-reset-paper-btn">Retake Paper</button>
          </div>
        </div>

        ${state.mockShowKeyBox ? `
          <div class="mock-key-inline">
            <input type="password" id="mock-inline-key" value="${esc(localStorage.getItem('groq_api_key') || '')}" placeholder="Paste Groq API key (gsk_...) to check subjective answers">
            <button type="button" class="pill-btn primary" id="mock-save-key-btn">Save Key</button>
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener" style="font-size:0.8rem;color:var(--accent);font-weight:600;">Get free Groq key ↗</a>
          </div>
        ` : ''}

        ${state.mockSubmitted ? `
          <div class="mock-summary-banner">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <strong>Paper Submitted — Required Answers Unlocked</strong>
              <span style="font-size:0.84rem;color:var(--ink-muted);">MCQs & exact Fill-ups are auto-graded; use <strong>✦ Check My Paper with AI</strong> to grade subjective answers via Groq.</span>
            </div>
            <div class="mock-summary-grid">
              <div class="mock-stat-card"><strong>MCQs (Sec A):</strong> ${summary.mcq.got} / ${summary.mcq.max}</div>
              <div class="mock-stat-card"><strong>Fill-ups (Sec B):</strong> ${summary.fill.got} / ${summary.fill.max}</div>
              <div class="mock-stat-card"><strong>Subjective (Sec C+D):</strong> ${summary.subjective.got} / ${summary.subjective.max}</div>
              <div class="mock-stat-card"><strong>Total Score:</strong> ${totalAwarded} / ${MOCK_PAPER.totalMarks}</div>
            </div>
          </div>
        ` : ''}
      </div>

      ${MOCK_PAPER.sections.map((sec) => `
        <article class="lesson-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.85rem;">
            <h3 style="margin:0;">${esc(sec.title)}</h3>
            <span class="part-tag">${esc(sec.marksNote)}</span>
          </div>
          ${sec.questions.map((q) => {
            const savedAns = state.mockAnswers[q.num];
            const savedScore = state.mockScores[q.num] ?? '';
            const aiEval = state.mockAiEval[q.num];

            let statusPill = '';
            if (state.mockSubmitted) {
              if (q.type === 'mcq') {
                const ok = savedAns === q.answerIndex;
                statusPill = `<span class="mock-status-pill ${ok ? 'correct' : 'wrong'}">${ok ? 'Correct' : 'Incorrect'}</span>`;
              } else if (q.type === 'fill') {
                const ok = (parseFloat(state.mockScores[q.num]) || 0) > 0;
                statusPill = `<span class="mock-status-pill ${ok ? 'correct' : 'wrong'}">${ok ? 'Matched' : 'Review Key'}</span>`;
              } else {
                statusPill = aiEval
                  ? `<span class="mock-status-pill correct">AI Graded: ${aiEval.marksAwarded}/${q.marks}</span>`
                  : `<span class="mock-status-pill pending">Run AI Check or Self-Score</span>`;
              }
            }

            let inputHtml = '';
            if (q.type === 'mcq') {
              inputHtml = `
                <div class="quiz-options">
                  ${(q.options || []).map((opt, idx) => {
                    const isSelected = savedAns === idx;
                    let cls = 'quiz-opt';
                    if (answersUnlocked) {
                      if (idx === q.answerIndex) cls += ' correct';
                      else if (isSelected) cls += ' wrong';
                    } else if (isSelected) {
                      cls += ' selected';
                    }
                    return `<button type="button" class="${cls}" data-mcq-q="${q.num}" data-opt-idx="${idx}" ${state.mockSubmitted ? 'disabled' : ''}><strong>${String.fromCharCode(65 + idx)}.</strong> ${fmt(opt)}</button>`;
                  }).join('')}
                </div>
              `;
            } else if (q.type === 'fill') {
              let fillCls = 'mock-fill-input';
              if (state.mockSubmitted) {
                fillCls += (parseFloat(state.mockScores[q.num]) || 0) > 0 ? ' correct' : ' wrong';
              }
              inputHtml = `
                <input type="text" class="${fillCls}" data-fill-q="${q.num}" value="${esc(savedAns || '')}" placeholder="Type your fill-in-the-blank answer..." ${state.mockSubmitted ? 'readonly' : ''}>
              `;
            } else {
              inputHtml = `
                <textarea class="mock-textarea" data-subj-q="${q.num}" placeholder="Type your structured answer here (${q.marks} marks)..." ${state.mockSubmitted ? 'readonly' : ''}>${esc(savedAns || '')}</textarea>
              `;
            }

            return `
              <div class="problem-card" data-mq="${q.num}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.4rem;">
                  <span>
                    <strong style="color:var(--accent);font-family:var(--font-mono);">${esc(q.num)}</strong>
                    <span class="topic-tag" style="margin-left:0.35rem;">${esc(q.topic)}</span>
                    ${statusPill}
                  </span>
                  <span style="display:inline-flex;align-items:center;gap:0.4rem;font-size:0.8rem;">
                    <strong>[${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}]</strong>
                    <label style="color:var(--ink-muted);">Score:</label>
                    <input type="number" min="0" max="${q.marks}" step="0.5" class="score-input" data-score-q="${q.num}" value="${esc(savedScore)}" placeholder="0">
                  </span>
                </div>
                <div style="font-size:0.94rem;margin-bottom:0.45rem;">${fmt(q.prompt)}</div>
                ${inputHtml}
                <div class="reveal-panel ${answersUnlocked ? 'open' : ''}" data-mock-ans="${q.num}">
                  <strong>Required Answer:</strong> ${fmt(q.answer)}
                </div>
                ${aiEval ? `
                  <div class="mock-ai-feedback">
                    <strong>✦ AI Examiner (${aiEval.marksAwarded}/${q.marks}M):</strong> ${fmt(aiEval.feedback)}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </article>
      `).join('')}

      <div class="mock-submit-bar">
        <div>
          <strong>Finished writing?</strong>
          <div style="font-size:0.84rem;color:var(--ink-muted);">Submit to reveal every required answer and auto-grade Sections A & B, then run AI Check for Sections C & D.</div>
        </div>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
          <button type="button" class="pill-btn primary" id="mock-submit-bottom-btn">
            ${state.mockSubmitted ? 'Update Objective Grading' : 'Submit Whole Paper'}
          </button>
          <button type="button" class="pill-btn" id="mock-ai-bottom-btn" ${state.mockAiBusy ? 'disabled' : ''}>
            ${state.mockAiBusy ? 'Checking with AI...' : '✦ Check My Paper with AI'}
          </button>
        </div>
      </div>
    `;

    function submitPaper() {
      autoGradeObjectiveQuestions();
      state.mockSubmitted = true;
      localStorage.setItem('sai_mock_submitted', '1');
      if (state.mockTimer.running) {
        clearInterval(state.mockTimer.id);
        state.mockTimer.running = false;
      }
      renderMockPaper();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Whole paper submitted! Required answers unlocked.');
    }

    // Timer controls
    $('#mock-timer-toggle', stage).addEventListener('click', () => {
      if (state.mockTimer.running) {
        clearInterval(state.mockTimer.id);
        state.mockTimer.running = false;
        localStorage.setItem('sai_mock_timer_left', String(state.mockTimer.secondsLeft));
      } else {
        state.mockTimer.running = true;
        state.mockTimer.id = setInterval(() => {
          if (state.mockTimer.secondsLeft > 0) {
            state.mockTimer.secondsLeft -= 1;
            localStorage.setItem('sai_mock_timer_left', String(state.mockTimer.secondsLeft));
            const clk = $('#mock-clock');
            if (clk) clk.textContent = `⏱ ${formatClock(state.mockTimer.secondsLeft)}`;
          } else {
            clearInterval(state.mockTimer.id);
            state.mockTimer.running = false;
            localStorage.setItem('sai_mock_timer_left', '0');
            showToast('Time is up! Submit your paper to review answers.');
          }
        }, 1000);
      }
      renderMockPaper();
    });

    $('#mock-timer-reset', stage).addEventListener('click', () => {
      clearInterval(state.mockTimer.id);
      state.mockTimer.running = false;
      state.mockTimer.secondsLeft = MOCK_PAPER.durationMinutes * 60;
      localStorage.setItem('sai_mock_timer_left', String(state.mockTimer.secondsLeft));
      renderMockPaper();
    });

    $('#mock-submit-top-btn', stage).addEventListener('click', submitPaper);
    $('#mock-submit-bottom-btn', stage).addEventListener('click', submitPaper);
    $('#mock-ai-check-btn', stage).addEventListener('click', evaluateMockWithGroq);
    $('#mock-ai-bottom-btn', stage).addEventListener('click', evaluateMockWithGroq);

    $('#mock-key-toggle-btn', stage).addEventListener('click', () => {
      state.mockShowKeyBox = !state.mockShowKeyBox;
      renderMockPaper();
    });

    const saveKeyBtn = $('#mock-save-key-btn', stage);
    if (saveKeyBtn) {
      saveKeyBtn.addEventListener('click', () => {
        const val = ($('#mock-inline-key', stage)?.value || '').trim();
        if (val) {
          localStorage.setItem('groq_api_key', val);
          state.mockShowKeyBox = false;
          showToast('Groq API key saved locally!');
          if (state.tutor && state.tutor.keyInput) state.tutor.keyInput.value = val;
        } else {
          localStorage.removeItem('groq_api_key');
          showToast('Groq API key cleared.');
        }
        renderMockPaper();
      });
    }

    // Confirmation-gated Reveal Key toggle (for peeking without formal submission)
    $('#mock-reveal-all-btn', stage).addEventListener('click', () => {
      if (!state.mockRevealAll) {
        const ok = window.confirm('Reveal ALL required answers without submitting first?');
        if (!ok) return;
      }
      state.mockRevealAll = !state.mockRevealAll;
      localStorage.setItem('sai_mock_reveal_all', state.mockRevealAll ? '1' : '0');
      renderMockPaper();
    });

    // Reset / Retake Paper
    $('#mock-reset-paper-btn', stage).addEventListener('click', () => {
      const ok = window.confirm('Clear all typed answers, scores, and AI feedback to retake the 50-mark paper?');
      if (!ok) return;
      state.mockAnswers = {};
      state.mockSubmitted = false;
      state.mockScores = {};
      state.mockAiEval = {};
      state.mockRevealAll = false;
      state.mockTimer.secondsLeft = MOCK_PAPER.durationMinutes * 60;
      localStorage.removeItem('sai_mock_answers');
      localStorage.removeItem('sai_mock_submitted');
      localStorage.removeItem('sai_mock_scores');
      localStorage.removeItem('sai_mock_ai_eval');
      localStorage.removeItem('sai_mock_reveal_all');
      localStorage.removeItem('sai_mock_timer_left');
      renderMockPaper();
      showToast('Mock exam reset for a fresh attempt.');
    });

    // MCQ option selection
    $$('[data-mcq-q]', stage).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.mockSubmitted) return;
        const qn = btn.dataset.mcqQ;
        const idx = parseInt(btn.dataset.optIdx, 10);
        state.mockAnswers[qn] = idx;
        localStorage.setItem('sai_mock_answers', JSON.stringify(state.mockAnswers));
        renderMockPaper();
      });
    });

    // Fill-in-the-blank & Subjective live save
    $$('[data-fill-q], [data-subj-q]', stage).forEach((el) => {
      el.addEventListener('input', () => {
        const qn = el.dataset.fillQ || el.dataset.subjQ;
        state.mockAnswers[qn] = el.value;
        localStorage.setItem('sai_mock_answers', JSON.stringify(state.mockAnswers));
      });
    });

    // Self-score manual override inputs
    $$('[data-score-q]', stage).forEach((inp) => {
      inp.addEventListener('input', () => {
        const qn = inp.dataset.scoreQ;
        const max = parseFloat(inp.max);
        let val = parseFloat(inp.value);
        if (Number.isNaN(val)) delete state.mockScores[qn];
        else state.mockScores[qn] = Math.max(0, Math.min(max, val));
        localStorage.setItem('sai_mock_scores', JSON.stringify(state.mockScores));
        const s = getMockSectionSummary();
        const tot = s.mcq.got + s.fill.got + s.subjective.got;
        $('#mock-total-badge').textContent = `Score: ${tot} / ${MOCK_PAPER.totalMarks}`;
      });
    });
  }

  // ==================== MODULE STAGE RENDERING ====================
  function renderModuleStage(mod) {
    const idx = MODULES.findIndex((m) => m.id === mod.id);
    const prevMod = idx > 0 ? MODULES[idx - 1] : null;
    const nextMod = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;

    const stage = $('#main-stage');
    stage.innerHTML = `
      <div class="module-hero">
        <div class="module-meta">
          <span class="module-kicker">${esc(mod.part)} · ${esc(mod.lectureLabel)}</span>
          <span style="font-size:0.76rem;color:var(--ink-muted);">Deck: <code>${esc(mod.sourceDeck)}</code></span>
        </div>
        <h1 class="module-title">${esc(mod.title)}</h1>
        <div class="module-topics">
          ${mod.topics.map((t) => `<span class="topic-tag">${esc(t)}</span>`).join('')}
        </div>
        <div class="module-toolbar">
          <div class="mode-toggle" role="tablist">
            <button type="button" data-lmode="guided" class="${state.lessonMode === 'guided' ? 'active' : ''}">Guided Lesson</button>
            <button type="button" data-lmode="cram" class="${state.lessonMode === 'cram' ? 'active' : ''}">Last 20-Min Cram Sheet</button>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="pill-btn ${state.completed[mod.id] ? 'primary' : ''}" id="mod-complete-btn">
              ${state.completed[mod.id] ? '✓ Completed' : 'Mark Completed'}
            </button>
            <a class="pill-btn" href="${esc(mod.pdfLink)}" target="_blank" rel="noopener">📄 Exam Notes PDF</a>
            <button type="button" class="pill-btn" id="mod-quiz-btn">📝 Chapter Quiz</button>
          </div>
        </div>
      </div>

      <div class="doubt-chips">
        <button type="button" class="doubt-chip" data-ask="Explain ${esc(mod.title)} like I'm a complete beginner">✦ Explain like I'm a complete beginner</button>
        <button type="button" class="doubt-chip" data-ask="Show a real-world AI or engineering use case for ${esc(mod.title)}">✦ Show a real-world AI use case</button>
        <button type="button" class="doubt-chip" data-ask="Walk through a trace or numerical example for ${esc(mod.title)} step-by-step">✦ Walk through a trace/numerical step-by-step</button>
        <button type="button" class="doubt-chip" data-ask="Quiz me on a common exam trap in ${esc(mod.title)}">✦ Quiz me on an exam trap</button>
      </div>

      <div id="lesson-body"></div>

      <div class="module-pager">
        ${prevMod ? `<button type="button" class="pill-btn" data-go-mod="${prevMod.id}">← ${esc(prevMod.lectureLabel)}: ${esc(prevMod.title)}</button>` : '<span></span>'}
        ${nextMod ? `<button type="button" class="pill-btn primary" id="mod-next-complete-btn" data-go-mod="${nextMod.id}">${state.completed[mod.id] ? '' : 'Complete & '}Next: ${esc(nextMod.lectureLabel)} →</button>` : `<button type="button" class="pill-btn primary" id="mod-finish-mock-btn">Complete &amp; Open 50M Mock Exam →</button>`}
      </div>
    `;

    $$('[data-lmode]', stage).forEach((b) => {
      b.addEventListener('click', () => {
        state.lessonMode = b.dataset.lmode;
        localStorage.setItem('sai_lesson_mode', state.lessonMode);
        renderModuleStage(mod);
      });
    });

    $$('.doubt-chip', stage).forEach((b) => {
      b.addEventListener('click', () => state.tutor.open(b.dataset.ask));
    });

    $('#mod-complete-btn', stage).addEventListener('click', () => {
      toggleModuleComplete(mod.id);
      renderModuleStage(mod);
      showToast(state.completed[mod.id] ? `${mod.lectureLabel} marked completed!` : `${mod.lectureLabel} marked remaining.`);
    });
    $('#mod-quiz-btn', stage).addEventListener('click', () => openQuizBuilder(mod.id));
    $$('[data-go-mod]', stage).forEach((b) => {
      b.addEventListener('click', () => {
        if (b.id === 'mod-next-complete-btn' && !state.completed[mod.id]) {
          toggleModuleComplete(mod.id, true);
        }
        openModule(b.dataset.goMod);
      });
    });
    const finMock = $('#mod-finish-mock-btn', stage);
    if (finMock) {
      finMock.addEventListener('click', () => {
        if (!state.completed[mod.id]) toggleModuleComplete(mod.id, true);
        openMockPaper();
      });
    }

    const body = $('#lesson-body', stage);
    if (state.lessonMode === 'cram') {
      state.activeLabRedraw = null;
      renderCramSheet(body, mod);
    } else {
      renderGuidedLesson(body, mod);
    }
  }

  function renderGuidedLesson(container, mod) {
    const chQuestions = QUIZ_BANK.filter((q) => q.moduleId === mod.id);

    container.innerHTML = `
      <!-- 1. Everyday Analogy -->
      <article class="lesson-card">
        <h3><span class="section-icon">1</span>Everyday Analogy First ("Think of it like…")</h3>
        <div class="analogy-box">
          <strong>Intuition:</strong> ${fmt(mod.analogy)}
        </div>
      </article>

      <!-- 2. Complete Concept-by-Concept Lesson (Full PDF Coverage) -->
      ${mod.deepDive && mod.deepDive.length ? `
      <article class="lesson-card">
        <h3><span class="section-icon">2</span>Complete Concept-by-Concept Walkthrough (Full Deck Coverage)</h3>
        ${mod.deepDive.map((sec, sIdx) => `
          <div class="deep-section">
            <h4><span>${sIdx + 1}.</span> ${esc(sec.heading)}</h4>
            ${sec.body ? `<p>${fmt(sec.body)}</p>` : ''}
            ${sec.bullets && sec.bullets.length ? `<ul>${sec.bullets.map((b) => `<li>${fmt(b)}</li>`).join('')}</ul>` : ''}
            ${sec.code ? `<pre><code>${esc(sec.code)}</code></pre>` : ''}
            ${sec.takeaway ? `<div class="deep-takeaway"><strong>Key Takeaway:</strong> ${fmt(sec.takeaway)}</div>` : ''}
          </div>
        `).join('')}
      </article>` : ''}

      <!-- 3. Clear Formula / Algorithm Breakdown -->
      <article class="lesson-card">
        <h3><span class="section-icon">3</span>Core Rules, Formulas &amp; Decision Boundaries</h3>
        ${mod.formulas.map((f) => `
          <div class="formula-box">
            <div class="formula-head">
              <strong>${esc(f.name)}</strong>
              <small style="color:var(--ink-muted);">Click expression to copy</small>
            </div>
            <code class="formula-expr" data-copy="${esc(f.expr)}">${esc(f.expr)}</code>
            <p style="margin:0.6rem 0 0.35rem;font-size:0.84rem;font-weight:700;">Symbol &amp; Term Breakdown:</p>
            <ul style="margin:0 0 0.7rem;padding-left:1.2rem;font-size:0.87rem;">
              ${f.symbols.map((s) => `<li>${fmt(s)}</li>`).join('')}
            </ul>
            <div class="grid-2">
              <div class="use-box do">
                <h4>✓ When to Use</h4>
                <ul>${f.whenToUse.map((u) => `<li>${fmt(u)}</li>`).join('')}</ul>
              </div>
              <div class="use-box dont">
                <h4>✕ When NOT to Use / Caution</h4>
                <ul>${f.whenNotToUse.map((u) => `<li>${fmt(u)}</li>`).join('')}</ul>
              </div>
            </div>
            <p style="margin:0.65rem 0 0;font-size:0.86rem;color:var(--ink-muted);"><strong>Why it works:</strong> ${fmt(f.whyItWorks)}</p>
          </div>
        `).join('')}
      </article>

      <!-- 3. S&AI Visuals & Dry-Run Trace Table -->
      <article class="lesson-card">
        <h3><span class="section-icon">4</span>Visual Architecture &amp; Dry-Run Trace Table</h3>
        <div class="svg-wrap">${mod.visualSvg}</div>
        <div style="font-size:0.84rem;font-weight:700;margin:0.8rem 0 0.25rem;">${esc(mod.traceTable.caption)}</div>
        <div class="table-wrap">
          <table class="sai-table">
            <thead><tr>${mod.traceTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>
              ${mod.traceTable.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      </article>

      <!-- 4. Interactive Parameter Visualizer -->
      <article class="lesson-card">
        <h3><span class="section-icon">5</span>Interactive Parameter Lab (HTML5 Canvas)</h3>
        <div id="module-lab-mount"></div>
      </article>

      <!-- 5. Worked Example & Tiered Practice Problems -->
      <article class="lesson-card">
        <h3><span class="section-icon">6</span>Worked Example &amp; Tiered Exam Practice</h3>
        ${renderProgressiveProblem(mod.workedExample, 'Worked Example', 'tier-standard', 'we')}
        ${mod.practiceProblems.map((p, i) => {
          const tierCls = p.tier.includes('Basic') ? 'tier-basic' : p.tier.includes('Tricky') ? 'tier-tricky' : 'tier-standard';
          return renderProgressiveProblem(p, p.tier, tierCls, `pp-${i}`);
        }).join('')}
      </article>

      <!-- 6. Common Exam Traps -->
      <article class="lesson-card">
        <h3><span class="section-icon">7</span>Common S&amp;AI Exam Traps</h3>
        <div class="trap-list">
          ${mod.traps.map((t, i) => `<div class="trap-item"><strong>Trap ${i + 1}:</strong> ${fmt(t)}</div>`).join('')}
        </div>
      </article>

      <!-- 7. Chapter Quick Check & Study Bank -->
      <article class="lesson-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.8rem;">
          <h3 style="margin:0;"><span class="section-icon">8</span>Chapter Check &amp; Study Bank (${chQuestions.length} MCQs)</h3>
          <div class="mode-toggle" style="padding:2px;">
            <button type="button" data-qview="interactive" class="${state.chapterQuizView === 'interactive' ? 'active' : ''}" style="padding:0.25rem 0.65rem;font-size:0.76rem;">Interactive Check</button>
            <button type="button" data-qview="all" class="${state.chapterQuizView === 'all' ? 'active' : ''}" style="padding:0.25rem 0.65rem;font-size:0.76rem;">View All Q&amp;A</button>
          </div>
        </div>
        <div id="chapter-quiz-mount"></div>
      </article>
    `;

    // Click-to-copy formulas
    $$('[data-copy]', container).forEach((el) => {
      el.addEventListener('click', () => {
        navigator.clipboard?.writeText(el.dataset.copy).catch(() => {});
        showToast('Expression copied to clipboard!');
      });
    });

    // Mount Canvas Lab
    state.activeLabRedraw = window.ModuleLabs.mount($('#module-lab-mount', container), mod.id);

    // Progressive problem reveal wiring
    wireProgressiveProblems(container);

    // Chapter quiz wiring
    $$('[data-qview]', container).forEach((b) => {
      b.addEventListener('click', () => {
        state.chapterQuizView = b.dataset.qview;
        localStorage.setItem('sai_chapter_quiz_view', state.chapterQuizView);
        $$('[data-qview]', container).forEach((x) => x.classList.toggle('active', x.dataset.qview === state.chapterQuizView));
        renderChapterQuiz($('#chapter-quiz-mount', container), mod.id);
      });
    });
    renderChapterQuiz($('#chapter-quiz-mount', container), mod.id);
  }

  function renderProgressiveProblem(prob, label, badgeCls, uid) {
    return `
      <div class="problem-card" data-prob="${uid}" data-step-idx="0">
        <span class="tier-badge ${badgeCls}">${esc(label)}</span>
        ${prob.title ? `<div style="font-weight:700;margin-bottom:0.25rem;">${esc(prob.title)}</div>` : ''}
        <div style="font-size:0.92rem;">${fmt(prob.prompt)}</div>
        <div class="reveal-actions">
          <button type="button" class="reveal-btn" data-act="hint">Show Hint</button>
          <button type="button" class="reveal-btn" data-act="step">Reveal Step 1 / ${prob.steps.length}</button>
          <button type="button" class="reveal-btn" data-act="sol">Show Full Solution</button>
          <button type="button" class="reveal-btn" data-act="sanity">Sanity Check</button>
        </div>
        <div class="reveal-panel" data-panel="hint"><strong>Hint:</strong> ${fmt(prob.hint)}</div>
        <div class="reveal-panel" data-panel="steps">
          <strong>Step-by-Step:</strong>
          <ol style="margin:0.35rem 0 0;padding-left:1.2rem;">
            ${prob.steps.map((s, idx) => `<li data-step-li="${idx}" style="display:none;margin-bottom:0.25rem;">${fmt(s)}</li>`).join('')}
          </ol>
        </div>
        <div class="reveal-panel" data-panel="sol"><strong>Final Answer:</strong> ${fmt(prob.solution)}</div>
        <div class="reveal-panel" data-panel="sanity"><strong>Sanity / Edge-Case Check:</strong> ${fmt(prob.sanityCheck)}</div>
      </div>
    `;
  }

  function wireProgressiveProblems(root) {
    $$('[data-prob]', root).forEach((card) => {
      const stepLis = $$('[data-step-li]', card);
      const stepBtn = $('[data-act="step"]', card);
      const stepsPanel = $('[data-panel="steps"]', card);

      $('[data-act="hint"]', card).addEventListener('click', () => {
        $('[data-panel="hint"]', card).classList.toggle('open');
      });
      $('[data-act="sol"]', card).addEventListener('click', () => {
        stepsPanel.classList.add('open');
        stepLis.forEach((li) => { li.style.display = 'list-item'; });
        card.dataset.stepIdx = String(stepLis.length);
        stepBtn.textContent = `All ${stepLis.length} Steps Shown`;
        $('[data-panel="sol"]', card).classList.toggle('open');
      });
      $('[data-act="sanity"]', card).addEventListener('click', () => {
        $('[data-panel="sanity"]', card).classList.toggle('open');
      });
      stepBtn.addEventListener('click', () => {
        let cur = parseInt(card.dataset.stepIdx || '0', 10);
        stepsPanel.classList.add('open');
        if (cur < stepLis.length) {
          stepLis[cur].style.display = 'list-item';
          cur += 1;
          card.dataset.stepIdx = String(cur);
          stepBtn.textContent = cur < stepLis.length
            ? `Reveal Step ${cur + 1} / ${stepLis.length}`
            : `All ${stepLis.length} Steps Shown`;
        }
      });
    });
  }

  function renderChapterQuiz(mount, moduleId) {
    const raw = QUIZ_BANK.filter((q) => q.moduleId === moduleId);
    if (state.chapterQuizView === 'all') {
      mount.innerHTML = raw.map((q, idx) => `
        <div class="quiz-q-card">
          <div style="display:flex;justify-content:space-between;gap:0.5rem;margin-bottom:0.35rem;">
            <strong>Q${idx + 1}. ${fmt(q.question)}</strong>
            <span class="tier-badge ${q.difficulty === 'basic' ? 'tier-basic' : q.difficulty === 'tricky' ? 'tier-tricky' : 'tier-standard'}">${esc(q.difficulty)}</span>
          </div>
          <div style="font-size:0.86rem;color:var(--green);font-weight:700;margin-bottom:0.3rem;">✓ Answer: ${fmt(q.options[q.answerIndex])}</div>
          <div style="font-size:0.83rem;color:var(--ink-muted);"><strong>Rule:</strong> <code>${esc(q.rule)}</code></div>
          <div style="font-size:0.84rem;margin-top:0.25rem;">${fmt(q.explanation)} <em>(${fmt(q.sanityCheck)})</em></div>
        </div>
      `).join('');
      return;
    }

    const prepared = raw.map(prepareQuestion);
    const hasSavedAny = prepared.some((q) => state.chapterAnswers[q.id] !== undefined);
    mount.innerHTML = prepared.map((q, idx) => `
      <div class="quiz-q-card" data-cq="${q.id}">
        <div style="display:flex;justify-content:space-between;gap:0.5rem;">
          <strong>Q${idx + 1}. ${fmt(q.question)}</strong>
          <span class="tier-badge ${q.difficulty === 'basic' ? 'tier-basic' : q.difficulty === 'tricky' ? 'tier-tricky' : 'tier-standard'}">${esc(q.difficulty)}</span>
        </div>
        <div class="quiz-options">
          ${q.shuffledOptions.map((opt, oi) => `<button type="button" class="quiz-opt" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${fmt(opt)}</button>`).join('')}
        </div>
        <div class="quiz-expl" style="display:none;"></div>
      </div>
    `).join('') + (hasSavedAny ? `<div style="display:flex;justify-content:flex-end;margin-top:0.5rem;"><button type="button" class="reveal-btn" id="reset-ch-quiz-btn">↻ Reset Chapter Check</button></div>` : '');

    function applyChapterAnswer(q, card, chosen, recordStats) {
      if (card.dataset.answered) return;
      card.dataset.answered = '1';
      const opts = $$('.quiz-opt', card);
      const expl = $('.quiz-expl', card);
      const ok = chosen === q.correctIdx;
      opts.forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.correctIdx) b.classList.add('correct');
        else if (idx === chosen) b.classList.add('wrong');
      });
      expl.style.display = 'block';
      expl.innerHTML = `
        <strong style="color:${ok ? 'var(--green)' : 'var(--red)'};">${ok ? '✓ Correct!' : '✕ Incorrect'}</strong>
        <div style="margin-top:0.25rem;"><strong>Rule:</strong> <code>${esc(q.rule)}</code></div>
        <div style="margin-top:0.25rem;">${fmt(q.explanation)}</div>
        <div style="margin-top:0.2rem;color:var(--ink-muted);"><em>Sanity check: ${fmt(q.sanityCheck)}</em></div>
      `;
      if (recordStats) {
        state.chapterAnswers[q.id] = q.shuffledOptions[chosen];
        saveJson('sai_chapter_answers', state.chapterAnswers);
        saveProgress(moduleId, ok);
        const answeredInCard = $$('[data-answered="1"]', mount).length;
        if (answeredInCard === prepared.length && !state.completed[moduleId]) {
          toggleModuleComplete(moduleId, true);
        }
        if (!$('#reset-ch-quiz-btn', mount)) {
          const wrap = document.createElement('div');
          wrap.style.cssText = 'display:flex;justify-content:flex-end;margin-top:0.5rem;';
          wrap.innerHTML = '<button type="button" class="reveal-btn" id="reset-ch-quiz-btn">↻ Reset Chapter Check</button>';
          mount.appendChild(wrap);
          wrap.firstElementChild.addEventListener('click', () => {
            prepared.forEach((pq) => delete state.chapterAnswers[pq.id]);
            saveJson('sai_chapter_answers', state.chapterAnswers);
            renderChapterQuiz(mount, moduleId);
          });
        }
      }
    }

    prepared.forEach((q) => {
      const card = $(`[data-cq="${q.id}"]`, mount);
      const savedText = state.chapterAnswers[q.id];
      if (savedText !== undefined) {
        const savedIdx = q.shuffledOptions.indexOf(savedText);
        if (savedIdx !== -1) applyChapterAnswer(q, card, savedIdx, false);
      }
      $$('.quiz-opt', card).forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = parseInt(btn.dataset.oi, 10);
          applyChapterAnswer(q, card, chosen, true);
        });
      });
    });

    const resetBtn = $('#reset-ch-quiz-btn', mount);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        prepared.forEach((q) => delete state.chapterAnswers[q.id]);
        saveJson('sai_chapter_answers', state.chapterAnswers);
        renderChapterQuiz(mount, moduleId);
      });
    }
  }

  function renderCramSheet(container, mod) {
    const savedChecks = state.checklist[mod.id] || {};
    container.innerHTML = `
      <div class="cram-grid">
        <article class="lesson-card">
          <h3><span class="section-icon">⚡</span>Core Intuition (10-Second Summary)</h3>
          <p style="margin:0;font-size:0.96rem;">${fmt(mod.cram.intuition)}</p>
        </article>
        <article class="lesson-card">
          <h3><span class="section-icon">Σ</span>Key Equations, Commands &amp; Rules</h3>
          <ul style="margin:0;padding-left:1.2rem;">
            ${mod.cram.keyRules.map((r) => `<li style="margin-bottom:0.35rem;">${fmt(r)}</li>`).join('')}
          </ul>
        </article>
        <div class="grid-2">
          <article class="lesson-card" style="margin:0;">
            <h3><span class="section-icon">!</span>Assumptions &amp; Limits</h3>
            <p style="margin:0;font-size:0.9rem;">${fmt(mod.cram.limits)}</p>
          </article>
          <article class="lesson-card" style="margin:0;">
            <h3><span class="section-icon">⚠</span>Top Exam Traps</h3>
            <ul style="margin:0;padding-left:1.1rem;font-size:0.88rem;">
              ${mod.traps.map((t) => `<li style="margin-bottom:0.3rem;">${fmt(t)}</li>`).join('')}
            </ul>
          </article>
        </div>
        <article class="lesson-card">
          <h3><span class="section-icon">✓</span>4-Point Quick Exam Checklist</h3>
          ${mod.cram.checklist.map((item, i) => `
            <label class="cram-check">
              <input type="checkbox" data-chk="${i}" ${savedChecks[i] ? 'checked' : ''}>
              <span>${esc(item)}</span>
            </label>
          `).join('')}
        </article>
      </div>
    `;
    $$('[data-chk]', container).forEach((cb) => {
      cb.addEventListener('change', () => {
        const cur = state.checklist[mod.id] || {};
        cur[cb.dataset.chk] = cb.checked;
        state.checklist[mod.id] = cur;
        localStorage.setItem('sai_checklist', JSON.stringify(state.checklist));
      });
    });
  }

  // ==================== FORMULA & CONCEPT VAULT MODAL ====================
  function openVault() {
    $('#vault-modal').classList.add('open');
    renderVault($('#vault-search').value);
  }

  function renderVault(query = '') {
    const q = query.trim().toLowerCase();
    const rows = [];
    MODULES.forEach((m) => {
      m.formulas.forEach((f) => {
        const hay = `${m.lectureLabel} ${m.title} ${f.name} ${f.expr} ${f.symbols.join(' ')}`.toLowerCase();
        if (!q || hay.includes(q)) {
          rows.push({ mod: m, f });
        }
      });
    });

    $('#vault-content').innerHTML = rows.length ? rows.map(({ mod, f }) => `
      <div class="formula-box">
        <div class="formula-head">
          <span><strong>${esc(mod.lectureLabel)}: ${esc(mod.title)}</strong> — ${esc(f.name)}</span>
          <span style="display:flex;gap:0.4rem;">
            <a class="reveal-btn" href="${esc(mod.pdfLink)}" target="_blank" rel="noopener">📄 PDF</a>
            <button type="button" class="reveal-btn" data-vault-jump="${mod.id}">Open Lesson</button>
          </span>
        </div>
        <code class="formula-expr" data-copy="${esc(f.expr)}">${esc(f.expr)}</code>
        <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:0.35rem;">${esc(f.symbols.slice(0, 3).join(' · '))}</div>
      </div>
    `).join('') : '<p style="color:var(--ink-muted);">No matching formulas or concepts found.</p>';

    $$('[data-copy]', $('#vault-content')).forEach((el) => {
      el.addEventListener('click', () => {
        navigator.clipboard?.writeText(el.dataset.copy).catch(() => {});
        showToast('Copied!');
      });
    });
    $$('[data-vault-jump]', $('#vault-content')).forEach((b) => {
      b.addEventListener('click', () => {
        $('#vault-modal').classList.remove('open');
        openModule(b.dataset.vaultJump);
      });
    });
  }

  // ==================== QUIZ BUILDER MODAL ====================
  function openQuizBuilder(preselectModuleId = null) {
    $('#quiz-modal').classList.add('open');
    renderQuizConfig(preselectModuleId);
  }

  function renderQuizConfig(preselectModuleId = null) {
    const scope = preselectModuleId ? 'single' : 'all';
    const selectedIds = new Set(preselectModuleId ? [preselectModuleId] : []);
    const weakMods = MODULES.filter((m) => {
      const acc = getModAccuracy(m.id);
      return acc !== null && acc < 70;
    });

    const card = $('#quiz-modal-card');
    card.innerHTML = `
      <div class="modal-head">
        <h2>📝 Custom Quiz Builder (126-Question Bank)</h2>
        <button type="button" class="icon-btn" id="close-quiz-btn">✕</button>
      </div>
      <div class="form-row">
        <div class="form-field">
          <label>Scope</label>
          <select id="qb-scope">
            <option value="all" ${scope === 'all' ? 'selected' : ''}>Full Syllabus / Mixed (L1–L20)</option>
            <option value="single" ${scope === 'single' ? 'selected' : ''}>Single Chapter</option>
            <option value="multi">Specific Chapters (Pick Below)</option>
          </select>
        </div>
        <div class="form-field" id="qb-single-wrap" style="display:${scope === 'single' ? 'block' : 'none'};">
          <label>Select Chapter</label>
          <select id="qb-single-select">
            ${MODULES.map((m) => `<option value="${m.id}" ${m.id === preselectModuleId ? 'selected' : ''}>${esc(m.lectureLabel)}: ${esc(m.title)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label>Question Count</label>
          <select id="qb-count">
            <option value="5">5 Questions</option>
            <option value="10" selected>10 Questions</option>
            <option value="15">15 Questions</option>
            <option value="20">20 Questions</option>
            <option value="all">All Matching</option>
          </select>
        </div>
      </div>

      <div id="qb-multi-wrap" style="display:none;margin-bottom:0.9rem;">
        <div style="font-size:0.76rem;font-weight:700;color:var(--ink-muted);margin-bottom:0.35rem;">Select Chapters:</div>
        <div class="chip-grid" id="qb-chips">
          ${MODULES.map((m) => `<button type="button" class="filter-chip ${selectedIds.has(m.id) ? 'active' : ''}" data-chip-mod="${m.id}">${esc(m.id)} · ${esc(m.title)}</button>`).join('')}
        </div>
      </div>

      <div class="form-row">
        <div class="form-field">
          <label>Difficulty Filter</label>
          <select id="qb-diff">
            <option value="mixed">Mixed (Basic + Standard + Tricky)</option>
            <option value="basic">Basic / Conceptual</option>
            <option value="standard">Standard Exam Numerical / Trace</option>
            <option value="tricky">Multi-Concept / Tricky</option>
          </select>
        </div>
        <div class="form-field">
          <label>Timer</label>
          <select id="qb-timer">
            <option value="0">Untimed Practice</option>
            <option value="5">Timed Exam (5 min)</option>
            <option value="10">Timed Exam (10 min)</option>
            <option value="20">Timed Exam (20 min)</option>
          </select>
        </div>
        <div class="form-field">
          <label>Reveal Mode</label>
          <select id="qb-reveal">
            <option value="instant">Instant Check (per question)</option>
            <option value="end">Exam Mode — Submit at End</option>
          </select>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-top:0.5rem;">
        ${weakMods.length ? `<button type="button" class="pill-btn" id="qb-weak-btn">⚡ Practice Weakest Chapters (${weakMods.length})</button>` : '<span style="font-size:0.8rem;color:var(--ink-muted);">All options Fisher–Yates shuffled each attempt.</span>'}
        <button type="button" class="pill-btn primary" id="qb-start-btn">Start Quiz →</button>
      </div>
    `;

    $('#close-quiz-btn', card).addEventListener('click', closeQuizModal);
    const scopeSel = $('#qb-scope', card);
    scopeSel.addEventListener('change', () => {
      $('#qb-single-wrap', card).style.display = scopeSel.value === 'single' ? 'block' : 'none';
      $('#qb-multi-wrap', card).style.display = scopeSel.value === 'multi' ? 'block' : 'none';
    });
    $$('[data-chip-mod]', card).forEach((ch) => {
      ch.addEventListener('click', () => ch.classList.toggle('active'));
    });

    if (weakMods.length) {
      $('#qb-weak-btn', card).addEventListener('click', () => {
        startQuizSession({
          moduleIds: weakMods.map((m) => m.id),
          count: '15',
          diff: 'mixed',
          minutes: 0,
          reveal: 'instant'
        });
      });
    }

    $('#qb-start-btn', card).addEventListener('click', () => {
      let moduleIds = MODULES.map((m) => m.id);
      if (scopeSel.value === 'single') moduleIds = [$('#qb-single-select', card).value];
      else if (scopeSel.value === 'multi') {
        const picked = $$('[data-chip-mod].active', card).map((x) => x.dataset.chipMod);
        if (picked.length) moduleIds = picked;
      }
      startQuizSession({
        moduleIds,
        count: $('#qb-count', card).value,
        diff: $('#qb-diff', card).value,
        minutes: parseInt($('#qb-timer', card).value, 10) || 0,
        reveal: $('#qb-reveal', card).value
      });
    });
  }

  function saveQuizSession() {
    if (!state.quizSession) {
      localStorage.removeItem('sai_quiz_session');
      return;
    }
    const { cfg, questions, answers, submitted, secondsLeft } = state.quizSession;
    saveJson('sai_quiz_session', { cfg, questions, answers, submitted, secondsLeft });
  }

  function closeQuizModal() {
    if (state.quizSession?.timerId) clearInterval(state.quizSession.timerId);
    state.quizSession = null;
    localStorage.removeItem('sai_quiz_session');
    $('#quiz-modal').classList.remove('open');
  }

  function startQuizTimer() {
    if (!state.quizSession || state.quizSession.secondsLeft === null || state.quizSession.submitted) return;
    if (state.quizSession.timerId) clearInterval(state.quizSession.timerId);
    state.quizSession.timerId = setInterval(() => {
      if (!state.quizSession || state.quizSession.submitted) return;
      state.quizSession.secondsLeft -= 1;
      saveQuizSession();
      const tel = $('#quiz-timer-readout');
      if (tel) {
        const m = Math.floor(state.quizSession.secondsLeft / 60);
        const s = String(state.quizSession.secondsLeft % 60).padStart(2, '0');
        tel.textContent = `⏱ ${m}:${s}`;
      }
      if (state.quizSession.secondsLeft <= 0) {
        submitQuizSession();
      }
    }, 1000);
  }

  function startQuizSession(cfg, customQuestions = null) {
    let pool = customQuestions || QUIZ_BANK.filter((q) =>
      cfg.moduleIds.includes(q.moduleId) && (cfg.diff === 'mixed' || q.difficulty === cfg.diff)
    );
    pool = shuffleArray(pool);
    if (cfg.count !== 'all') {
      const n = parseInt(cfg.count, 10);
      if (!Number.isNaN(n)) pool = pool.slice(0, n);
    }
    if (!pool.length) {
      showToast('No questions matched that filter.');
      return;
    }

    const questions = pool.map(prepareQuestion);
    if (state.quizSession?.timerId) clearInterval(state.quizSession.timerId);
    state.quizSession = {
      cfg,
      questions,
      answers: {}, // qId -> chosenIdx
      submitted: false,
      secondsLeft: cfg.minutes > 0 ? cfg.minutes * 60 : null,
      timerId: null
    };

    saveQuizSession();
    startQuizTimer();
    renderActiveQuiz();
  }

  function renderActiveQuiz() {
    const sess = state.quizSession;
    const card = $('#quiz-modal-card');
    const timeStr = sess.secondsLeft !== null
      ? `⏱ ${Math.floor(sess.secondsLeft / 60)}:${String(sess.secondsLeft % 60).padStart(2, '0')}`
      : 'Untimed';

    card.innerHTML = `
      <div class="modal-head">
        <div>
          <h2 style="margin:0;">Active Quiz (${sess.questions.length} Qs)</h2>
          <small style="color:var(--ink-muted);" id="quiz-timer-readout">${timeStr} · ${sess.cfg.reveal === 'instant' ? 'Instant Check' : 'Exam Mode'}</small>
        </div>
        <div style="display:flex;gap:0.4rem;">
          <button type="button" class="pill-btn" id="quiz-back-cfg">⚙ Settings</button>
          <button type="button" class="icon-btn" id="close-quiz-btn">✕</button>
        </div>
      </div>

      <div id="quiz-q-list">
        ${sess.questions.map((q, i) => {
          const chosen = sess.answers[q.id];
          const revealed = sess.submitted || (sess.cfg.reveal === 'instant' && chosen !== undefined);
          return `
            <div class="quiz-q-card" data-aq="${q.id}">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;">
                <strong>Q${i + 1} [${esc(q.moduleId)}]. ${esc(q.question)}</strong>
                <span class="tier-badge ${q.difficulty === 'basic' ? 'tier-basic' : q.difficulty === 'tricky' ? 'tier-tricky' : 'tier-standard'}">${esc(q.difficulty)}</span>
              </div>
              <div class="quiz-options">
                ${q.shuffledOptions.map((opt, oi) => {
                  let cls = '';
                  if (revealed) {
                    if (oi === q.correctIdx) cls = 'correct';
                    else if (oi === chosen) cls = 'wrong';
                  } else if (oi === chosen) {
                    cls = 'selected';
                  }
                  return `<button type="button" class="quiz-opt ${cls}" ${revealed ? 'disabled' : ''} data-qoi="${oi}">${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
                }).join('')}
              </div>
              ${revealed ? `
                <div class="quiz-expl">
                  <strong style="color:${chosen === q.correctIdx ? 'var(--green)' : 'var(--red)'};">${chosen === q.correctIdx ? '✓ Correct!' : chosen === undefined ? '— Unanswered' : '✕ Incorrect'}</strong>
                  <div style="margin-top:0.2rem;"><strong>Rule:</strong> <code>${esc(q.rule)}</code></div>
                  <div>${esc(q.explanation)} <em>(${esc(q.sanityCheck)})</em></div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:1rem;">
        ${sess.submitted ? '' : `<button type="button" class="pill-btn primary" id="quiz-submit-btn">Submit &amp; View Breakdown →</button>`}
      </div>
      <div id="quiz-results"></div>
    `;

    $('#close-quiz-btn', card).addEventListener('click', closeQuizModal);
    $('#quiz-back-cfg', card).addEventListener('click', () => {
      if (state.quizSession?.timerId) clearInterval(state.quizSession.timerId);
      state.quizSession = null;
      localStorage.removeItem('sai_quiz_session');
      renderQuizConfig();
    });

    sess.questions.forEach((q) => {
      const qEl = $(`[data-aq="${q.id}"]`, card);
      $$('[data-qoi]', qEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          const oi = parseInt(btn.dataset.qoi, 10);
          sess.answers[q.id] = oi;
          if (sess.cfg.reveal === 'instant') {
            saveProgress(q.moduleId, oi === q.correctIdx);
          }
          saveQuizSession();
          renderActiveQuiz();
        });
      });
    });

    const subBtn = $('#quiz-submit-btn', card);
    if (subBtn) subBtn.addEventListener('click', submitQuizSession);
    if (sess.submitted) renderQuizResults();
  }

  function submitQuizSession() {
    const sess = state.quizSession;
    if (!sess || sess.submitted) return;
    sess.submitted = true;
    if (sess.timerId) clearInterval(sess.timerId);
    if (sess.cfg.reveal === 'end') {
      sess.questions.forEach((q) => {
        const chosen = sess.answers[q.id];
        if (chosen !== undefined) saveProgress(q.moduleId, chosen === q.correctIdx);
      });
    }
    saveQuizSession();
    renderActiveQuiz();
  }

  function renderQuizResults() {
    const sess = state.quizSession;
    const total = sess.questions.length;
    let right = 0;
    const wrongList = [];
    const byChap = {};
    const byDiff = {};

    sess.questions.forEach((q) => {
      const ok = sess.answers[q.id] === q.correctIdx;
      if (ok) right += 1;
      else wrongList.push(q);

      byChap[q.moduleId] = byChap[q.moduleId] || { ok: 0, tot: 0 };
      byChap[q.moduleId].tot += 1;
      if (ok) byChap[q.moduleId].ok += 1;

      byDiff[q.difficulty] = byDiff[q.difficulty] || { ok: 0, tot: 0 };
      byDiff[q.difficulty].tot += 1;
      if (ok) byDiff[q.difficulty].ok += 1;
    });

    const pct = Math.round((right / total) * 100);
    const weakChaps = Object.keys(byChap).filter((k) => byChap[k].ok / byChap[k].tot < 0.7);
    const resEl = $('#quiz-results');
    resEl.innerHTML = `
      <div class="lesson-card" style="margin-top:1rem;background:var(--bg-subtle);">
        <h3 style="margin-top:0;">Results: ${right} / ${total} (${pct}%)</h3>
        <div class="grid-2" style="margin-bottom:0.8rem;">
          <div>
            <strong>By Difficulty:</strong>
            <ul style="margin:0.3rem 0;padding-left:1.1rem;font-size:0.85rem;">
              ${Object.entries(byDiff).map(([d, v]) => `<li>${esc(d)}: ${v.ok}/${v.tot} (${Math.round((v.ok / v.tot) * 100)}%)</li>`).join('')}
            </ul>
          </div>
          <div>
            <strong>By Chapter:</strong>
            <ul style="margin:0.3rem 0;padding-left:1.1rem;font-size:0.85rem;">
              ${Object.entries(byChap).map(([c, v]) => `<li>${esc(c)}: ${v.ok}/${v.tot}</li>`).join('')}
            </ul>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
          ${wrongList.length ? `<button type="button" class="pill-btn primary" id="retry-wrong-btn">↻ Retry Incorrect (${wrongList.length})</button>` : ''}
          ${weakChaps.length ? `<button type="button" class="pill-btn" id="practice-weak-btn">⚡ Practice Weakest Chapters (${weakChaps.length})</button>` : ''}
          <button type="button" class="pill-btn" id="new-quiz-btn">New Quiz</button>
        </div>
      </div>
    `;

    const rw = $('#retry-wrong-btn', resEl);
    if (rw) {
      rw.addEventListener('click', () => {
        startQuizSession({ ...sess.cfg, count: 'all', minutes: 0, reveal: 'instant' }, wrongList);
      });
    }
    const pw = $('#practice-weak-btn', resEl);
    if (pw) {
      pw.addEventListener('click', () => {
        startQuizSession({ moduleIds: weakChaps, count: '10', diff: 'mixed', minutes: 0, reveal: 'instant' });
      });
    }
    $('#new-quiz-btn', resEl).addEventListener('click', () => renderQuizConfig());
  }

  // ==================== INITIALIZATION ====================
  function init() {
    applyPrefs();

    state.heroCanvas = new window.HeroCanvas($('#hero-canvas'));
    new window.FloatingConcepts($('#floating-concepts'));
    state.heroWidget = new window.InteractiveAiWidget($('#hero-widget-root'));
    state.tutor = new window.GroqTutor($('#tutor-drawer'), () => {
      if (state.view === 'module') return MODULES.find((m) => m.id === state.activeModuleId);
      if (state.view === 'mock' && MOCK_PAPER) {
        return {
          lectureLabel: 'Mock Exam (50 Marks)',
          title: MOCK_PAPER.title,
          topics: ['Full Syllabus L01–L20', '10 MCQs (10M)', '10 Fill-ups (10M)', '5 Short (15M)', '3 Long (15M)'],
          formulas: [],
          traps: ['Check bases, chmod octal sums, lazy baseline, p^N, and RAG vs Prompting']
        };
      }
      return null;
    });

    renderHomepage();
    renderSidebar('');

    // Restore exact view & scroll position on reload (hash overrides saved view if explicitly set)
    const rawHash = window.location.hash.replace('#', '').trim();
    const savedScroll = parseInt(localStorage.getItem('sai_scroll_pos') || '0', 10) || 0;
    if (rawHash === 'mock') {
      openMockPaper(false);
    } else if (rawHash && rawHash !== 'home' && MODULES.some((m) => m.id === rawHash)) {
      openModule(rawHash, false);
    } else if (rawHash === 'home') {
      showHome(false);
    } else if (state.view === 'mock' && MOCK_PAPER) {
      openMockPaper(false);
    } else if (state.view === 'module') {
      openModule(state.activeModuleId, false);
    }
    if (savedScroll > 0) {
      requestAnimationFrame(() => window.scrollTo({ top: savedScroll, behavior: 'instant' }));
    }

    const savedQuiz = loadJson('sai_quiz_session', null);
    if (savedQuiz && Array.isArray(savedQuiz.questions) && savedQuiz.questions.length) {
      state.quizSession = { ...savedQuiz, timerId: null };
      $('#quiz-modal').classList.add('open');
      startQuizTimer();
      renderActiveQuiz();
    }

    let scrollSaveTimer = null;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        try { localStorage.setItem('sai_scroll_pos', String(Math.round(window.scrollY))); } catch (_) {}
      }, 150);
    }, { passive: true });
    window.addEventListener('beforeunload', () => {
      try {
        localStorage.setItem('sai_scroll_pos', String(Math.round(window.scrollY)));
        localStorage.setItem('sai_mock_timer_left', String(state.mockTimer.secondsLeft));
      } catch (_) {}
    });

    // Topbar actions
    $('#brand-home-btn').addEventListener('click', showHome);
    $('#mobile-menu-btn').addEventListener('click', () => {
      if (state.view === 'home') {
        openModule(state.activeModuleId);
        setSidebarOpen(true);
      } else {
        setSidebarOpen(!$('#sidebar').classList.contains('open'));
      }
    });
    $('#sidebar-backdrop')?.addEventListener('click', () => setSidebarOpen(false));
    $('#close-sidebar-btn')?.addEventListener('click', () => setSidebarOpen(false));
    $('#open-vault-btn').addEventListener('click', openVault);
    $('#hero-vault-btn').addEventListener('click', openVault);
    const heroMockBtn = $('#hero-mock-btn');
    if (heroMockBtn) heroMockBtn.addEventListener('click', openMockPaper);
    $('#close-vault-btn').addEventListener('click', () => $('#vault-modal').classList.remove('open'));
    $('#vault-search').addEventListener('input', (e) => renderVault(e.target.value));

    $('#open-quiz-btn').addEventListener('click', () => openQuizBuilder(state.view === 'module' ? state.activeModuleId : null));
    $('#roadmap-quiz-btn').addEventListener('click', () => openQuizBuilder(null));
    $('#open-tutor-btn').addEventListener('click', () => state.tutor.open());
    $('#hero-tutor-btn').addEventListener('click', () => state.tutor.open());
    $('#hero-explore-btn').addEventListener('click', () => openModule(MODULES[0].id));

    // Theme & Aa popovers
    $$('[data-set-theme]').forEach((b) => {
      b.addEventListener('click', () => {
        state.theme = b.dataset.setTheme;
        localStorage.setItem('sai_theme', state.theme);
        applyPrefs();
      });
    });

    $('#aa-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('#aa-popover').classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.aa-wrap')) $('#aa-popover').classList.remove('open');
    });

    $$('[data-set-font]').forEach((b) => {
      b.addEventListener('click', () => {
        state.font = b.dataset.setFont;
        localStorage.setItem('sai_font', state.font);
        applyPrefs();
      });
    });
    $$('[data-set-scale]').forEach((b) => {
      b.addEventListener('click', () => {
        state.scale = b.dataset.setScale;
        localStorage.setItem('sai_scale', state.scale);
        applyPrefs();
      });
    });

    // Sidebar filter & backdrop closes
    $('#sidebar-search').addEventListener('input', (e) => renderSidebar(e.target.value));
    $('#vault-modal').addEventListener('click', (e) => {
      if (e.target === $('#vault-modal')) $('#vault-modal').classList.remove('open');
    });
    $('#quiz-modal').addEventListener('click', (e) => {
      if (e.target === $('#quiz-modal')) closeQuizModal();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
