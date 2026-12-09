// app.js — Kernel S&AI Portal Controller
(function () {
  const MODULES = window.SAI_MODULES || [];
  const QUIZ_BANK = window.SAI_QUIZ_BANK || [];

  const state = {
    view: 'home', // 'home' | 'module'
    activeModuleId: MODULES[0]?.id || 'L02',
    lessonMode: 'guided', // 'guided' | 'cram'
    chapterQuizView: 'interactive', // 'interactive' | 'all'
    theme: localStorage.getItem('sai_theme') || 'cream',
    font: localStorage.getItem('sai_font') || 'sans',
    scale: localStorage.getItem('sai_scale') || 'standard',
    progress: JSON.parse(localStorage.getItem('sai_progress') || '{}'),
    checklist: JSON.parse(localStorage.getItem('sai_checklist') || '{}'),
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
  function showHome() {
    state.view = 'home';
    $('#home-view').classList.remove('hidden');
    $('#workspace-view').classList.remove('active');
    $('#sidebar').classList.remove('open');
    renderRoadmap();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (state.heroWidget) state.heroWidget.redraw();
    if (state.tutor) state.tutor.updateContext();
  }

  function openModule(moduleId) {
    const mod = MODULES.find((m) => m.id === moduleId) || MODULES[0];
    if (!mod) return;
    state.view = 'module';
    state.activeModuleId = mod.id;
    $('#home-view').classList.add('hidden');
    $('#workspace-view').classList.add('active');
    $('#sidebar').classList.remove('open');
    renderSidebar($('#sidebar-search').value);
    renderModuleStage(mod);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (state.tutor) state.tutor.updateContext();
  }

  // ==================== HOMEPAGE RENDERING ====================
  function renderHomepage() {
    const pills = [
      { label: 'Systems & OS (L2–L7)', target: 'L02' },
      { label: 'Compilers & Binary (L8–L9)', target: 'L08' },
      { label: 'Git & GitHub (L10–L11)', target: 'L10' },
      { label: 'Networks (L12)', target: 'L12' },
      { label: '10 Papers & Coding 2.0 (L13–L17)', target: 'L16' },
      { label: 'LLMs, Eval & Harness (L18–L22)', target: 'L18' }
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
            const cls = acc === null ? '' : acc >= 70 ? 'good' : 'weak';
            const txt = acc === null ? 'Not quizzed' : `${acc}% accuracy`;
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

  function updateStatsAndNav() {
    const attempted = MODULES.filter((m) => (state.progress[m.id]?.attempts || 0) > 0);
    const totalAttempts = attempted.reduce((s, m) => s + state.progress[m.id].attempts, 0);
    const totalCorrect = attempted.reduce((s, m) => s + state.progress[m.id].correct, 0);
    const overall = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const statEl = $('#hero-mastery-stat');
    if (statEl) {
      statEl.innerHTML = `<strong>${overall}%</strong> Accuracy (${attempted.length}/21 quizzed)`;
    }
    if (state.view === 'module') renderSidebar($('#sidebar-search').value);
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
      const statusCls = acc === null ? '' : acc >= 70 ? 'done' : 'weak';
      html += `
        <button type="button" class="nav-item ${m.id === state.activeModuleId ? 'active' : ''}" data-nav-mod="${m.id}">
          <span class="nav-num">${esc(m.id)}</span>
          <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.title)}</span>
          <span class="nav-status ${statusCls}" title="${acc === null ? 'Not quizzed' : acc + '%'}"></span>
        </button>
      `;
    });

    $('#sidebar-nav').innerHTML = html || '<p style="padding:0.75rem;font-size:0.82rem;color:var(--ink-muted);">No matching lectures.</p>';
    $$('#sidebar-nav [data-nav-mod]').forEach((b) => {
      b.addEventListener('click', () => openModule(b.dataset.navMod));
    });
  }

  function renderModuleStage() {}
  function openVault() {}
  function openQuizBuilder() {}
  function closeQuizModal() {}

  // ==================== INITIALIZATION ====================
  function init() {
    applyPrefs();

    state.heroCanvas = new window.HeroCanvas($('#hero-canvas'));
    new window.FloatingConcepts($('#floating-concepts'));
    state.heroWidget = new window.InteractiveAiWidget($('#hero-widget-root'));
    state.tutor = new window.GroqTutor($('#tutor-drawer'), () =>
      state.view === 'module' ? MODULES.find((m) => m.id === state.activeModuleId) : null
    );

    renderHomepage();
    renderSidebar('');

    // Topbar actions
    $('#brand-home-btn').addEventListener('click', showHome);
    $('#mobile-menu-btn').addEventListener('click', () => {
      if (state.view === 'home') openModule(state.activeModuleId);
      else $('#sidebar').classList.toggle('open');
    });
    $('#open-vault-btn').addEventListener('click', openVault);
    $('#hero-vault-btn').addEventListener('click', openVault);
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
