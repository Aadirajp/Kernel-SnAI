// js/tutor/GroqTutor.js
// Slide-over Groq AI Doubt Solver defaulting to qwen/qwen3.8-27b with Crisp (<100w) vs Detailed toggle.

(function () {
  const DEFAULT_MODEL = 'qwen/qwen3.8-27b';
  const FALLBACK_MODELS = [
    { id: 'qwen/qwen3.8-27b', label: 'qwen/qwen3.8-27b (Default)' },
    { id: 'qwen/qwen3-32b', label: 'qwen/qwen3-32b' },
    { id: 'llama-3.3-70b-versatile', label: 'llama-3.3-70b-versatile' },
    { id: 'llama-3.1-8b-instant', label: 'llama-3.1-8b-instant (Fast)' }
  ];

  class GroqTutor {
    constructor(drawerEl, getActiveModuleFn) {
      this.drawer = drawerEl;
      this.getActiveModule = getActiveModuleFn;
      this.mode = localStorage.getItem('groq_tutor_mode') || 'crisp'; // 'crisp' | 'detailed'
      this.model = localStorage.getItem('groq_tutor_model') || DEFAULT_MODEL;
      this.history = [];
      this.streaming = false;
      this.render();
    }

    getApiKey() {
      return localStorage.getItem('groq_api_key') || '';
    }

    setApiKey(k) {
      if (k) localStorage.setItem('groq_api_key', k.trim());
      else localStorage.removeItem('groq_api_key');
      this.updateKeyStatus();
    }

    render() {
      this.drawer.innerHTML = `
        <div class="tutor-head">
          <div>
            <div class="tutor-head-title">✦ Kernel AI S&amp;AI Tutor</div>
            <div style="font-size:0.72rem;color:var(--ink-muted);" id="tutor-model-sub">${this.model}</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.35rem;">
            <div class="mode-toggle" style="padding:2px;">
              <button type="button" data-tmode="crisp" class="${this.mode === 'crisp' ? 'active' : ''}" style="padding:0.2rem 0.55rem;font-size:0.72rem;">Crisp</button>
              <button type="button" data-tmode="detailed" class="${this.mode === 'detailed' ? 'active' : ''}" style="padding:0.2rem 0.55rem;font-size:0.72rem;">Detailed</button>
            </div>
            <button type="button" class="icon-btn" id="tutor-key-btn" title="Update / Clear Groq API Key" style="padding:0.28rem 0.55rem;">🔑</button>
            <button type="button" class="icon-btn" id="tutor-close-btn" title="Close" style="padding:0.28rem 0.6rem;">✕</button>
          </div>
        </div>
        <div class="tutor-context-bar">
          <span id="tutor-ctx-label">Context: Full S&amp;AI Syllabus</span>
          <span id="tutor-key-badge" style="font-weight:600;"></span>
        </div>
        <div class="tutor-settings" id="tutor-settings">
          <div style="font-size:0.76rem;color:var(--ink-muted);">
            Stored locally in <code>localStorage['groq_api_key']</code>. Get a free key at
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>.
          </div>
          <div style="display:flex;gap:0.4rem;">
            <input type="password" id="tutor-key-input" placeholder="gsk_..." value="${this.getApiKey()}">
            <button type="button" class="pill-btn primary" id="tutor-save-key">Save</button>
            <button type="button" class="pill-btn" id="tutor-clear-key">Clear</button>
          </div>
          <select id="tutor-model-select">
            ${FALLBACK_MODELS.map((m) => `<option value="${m.id}" ${m.id === this.model ? 'selected' : ''}>${m.label}</option>`).join('')}
          </select>
        </div>
        <div class="tutor-messages" id="tutor-messages">
          <div class="msg bot">
            <strong>Ready to help with S&amp;AI!</strong><br>
            Ask any doubt from Lectures 1–21. <em>Crisp</em> mode gives exam-ready answers under 100 words; switch to <em>Detailed</em> anytime.
          </div>
        </div>
        <div class="tutor-quick-row">
          <button type="button" class="doubt-chip" data-q="Explain like I'm a complete beginner">Beginner analogy</button>
          <button type="button" class="doubt-chip" data-q="Show a real-world AI use case">Real-world case</button>
          <button type="button" class="doubt-chip" data-q="Walk through a trace/numerical step-by-step">Step-by-step trace</button>
          <button type="button" class="doubt-chip" data-q="Quiz me on an exam trap">Exam trap</button>
        </div>
        <form class="tutor-form" id="tutor-form">
          <input type="text" id="tutor-input" placeholder="Ask a System &amp; AI doubt..." autocomplete="off">
          <button type="submit" class="pill-btn primary" id="tutor-send">Send</button>
        </form>
      `;

      this.messagesEl = this.drawer.querySelector('#tutor-messages');
      this.settingsEl = this.drawer.querySelector('#tutor-settings');
      this.inputEl = this.drawer.querySelector('#tutor-input');
      this.keyInput = this.drawer.querySelector('#tutor-key-input');

      this.drawer.querySelector('#tutor-close-btn').addEventListener('click', () => this.close());
      this.drawer.querySelector('#tutor-key-btn').addEventListener('click', () => {
        this.settingsEl.classList.toggle('open');
      });
      this.drawer.querySelector('#tutor-save-key').addEventListener('click', () => {
        this.setApiKey(this.keyInput.value);
        this.settingsEl.classList.remove('open');
      });
      this.drawer.querySelector('#tutor-clear-key').addEventListener('click', () => {
        this.keyInput.value = '';
        this.setApiKey('');
      });
      this.drawer.querySelector('#tutor-model-select').addEventListener('change', (e) => {
        this.model = e.target.value;
        localStorage.setItem('groq_tutor_model', this.model);
        this.drawer.querySelector('#tutor-model-sub').textContent = this.model;
      });
      this.drawer.querySelectorAll('[data-tmode]').forEach((b) => {
        b.addEventListener('click', () => {
          this.mode = b.dataset.tmode;
          localStorage.setItem('groq_tutor_mode', this.mode);
          this.drawer.querySelectorAll('[data-tmode]').forEach((x) => x.classList.toggle('active', x.dataset.tmode === this.mode));
        });
      });
      this.drawer.querySelectorAll('.tutor-quick-row .doubt-chip').forEach((b) => {
        b.addEventListener('click', () => this.ask(b.dataset.q));
      });
      this.drawer.querySelector('#tutor-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const q = this.inputEl.value.trim();
        if (q) {
          this.inputEl.value = '';
          this.ask(q);
        }
      });

      this.updateKeyStatus();
    }

    updateKeyStatus() {
      const badge = this.drawer.querySelector('#tutor-key-badge');
      const hasKey = Boolean(this.getApiKey());
      badge.textContent = hasKey ? 'Key saved ✓' : 'Key needed on send';
      badge.style.color = hasKey ? 'var(--green)' : 'var(--amber)';
    }

    updateContext() {
      const mod = this.getActiveModule ? this.getActiveModule() : null;
      const lbl = this.drawer.querySelector('#tutor-ctx-label');
      lbl.textContent = mod ? `Context: ${mod.lectureLabel} — ${mod.title}` : 'Context: Full S&AI Syllabus (L1–L20)';
    }

    open(prefillQuestion) {
      this.updateContext();
      this.drawer.classList.add('open');
      if (prefillQuestion) {
        this.ask(prefillQuestion);
      } else {
        setTimeout(() => this.inputEl.focus(), 120);
      }
    }

    close() {
      this.drawer.classList.remove('open');
    }

    appendMsg(role, html) {
      const div = document.createElement('div');
      div.className = `msg ${role}`;
      div.innerHTML = html;
      this.messagesEl.appendChild(div);
      this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
      return div;
    }

    formatSimpleMarkdown(text) {
      const esc = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return esc
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');
    }

    buildSystemPrompt() {
      const mod = this.getActiveModule ? this.getActiveModule() : null;
      const ctxInfo = mod
        ? `Active Module: ${mod.lectureLabel} — ${mod.title}\nTopics: ${mod.topics.join(', ')}\nKey Rules: ${(mod.formulas || []).map((f) => f.expr).join(' | ')}\nExam Traps: ${(mod.traps || []).join(' | ')}`
        : 'Course: 03 System & AI Essentials (Lectures 1–21: Computer Systems, OS, CLI, Compilers, Binary/Hex, Git/GitHub, Networks, AI History, 10 Papers, Tokens/Embeddings/Attention, Transformers, Bigrams/Perplexity/Benchmarks, ML/DL/RL, Prompting/RAG/Agents/Harness).';

      if (this.mode === 'crisp') {
        return `You are Kernel, an S&AI exam tutor. ${ctxInfo}
STRICT CRISP FORMAT (< 100 words, zero filler intros):
**Core Idea:** (1 sentence)
**Formula / Rule:** (1 line)
**Key Steps:**
- (2-3 ultra-short bullets)
**Final Answer / Trap:** (1 crisp line)`;
      }
      return `You are Kernel, an S&AI exam tutor. ${ctxInfo}
Provide a clear, beginner-friendly, structured explanation grounded in the active module with intuitive analogy, exact rules/commands, step-by-step trace, and common exam traps.`;
    }

    async ask(question) {
      if (this.streaming) return;
      this.updateContext();

      if (!this.getApiKey()) {
        this.settingsEl.classList.add('open');
        this.appendMsg('bot', 'Please paste your Groq API key (<code>gsk_...</code>) above to send questions. You can create one free at <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>.');
        this.keyInput.focus();
        return;
      }

      this.appendMsg('user', this.formatSimpleMarkdown(question));
      const botEl = this.appendMsg('bot', '<em>Thinking…</em>');
      this.streaming = true;

      const userPrompt = (this.mode === 'crisp' && this.model.startsWith('qwen/'))
        ? `${question}\n/no_think`
        : question;

      const messages = [
        { role: 'system', content: this.buildSystemPrompt() },
        ...this.history.slice(-4),
        { role: 'user', content: userPrompt }
      ];

      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.getApiKey()}`
          },
          body: JSON.stringify({
            model: this.model,
            stream: true,
            temperature: this.mode === 'crisp' ? 0.25 : 0.45,
            max_tokens: this.mode === 'crisp' ? 360 : 900,
            messages
          })
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`HTTP ${res.status}: ${errText.slice(0, 180)}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let fullText = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const data = trimmed.slice(5).trim();
            if (data === '[DONE]') continue;
            try {
              const json = JSON.parse(data);
              const delta = json.choices?.[0]?.delta?.content || '';
              if (delta) {
                fullText += delta;
                const clean = fullText.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
                botEl.innerHTML = this.formatSimpleMarkdown(clean || '…');
                this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
              }
            } catch (_) {}
          }
        }

        const finalClean = fullText.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        botEl.innerHTML = this.formatSimpleMarkdown(finalClean || '(Empty response)');
        this.history.push({ role: 'user', content: question }, { role: 'assistant', content: finalClean });
      } catch (err) {
        botEl.innerHTML = `<span style="color:var(--red);"><strong>Error:</strong> ${this.formatSimpleMarkdown(err.message)}</span><br><small>Check your Groq API key (🔑) or switch fallback model.</small>`;
      } finally {
        this.streaming = false;
      }
    }
  }

  window.GroqTutor = GroqTutor;
})();
