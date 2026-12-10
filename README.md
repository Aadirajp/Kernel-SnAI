# Kernel — 03 System & AI Essentials Learning & Exam Portal

**Kernel** is a zero-build, 100% offline-capable interactive learning and exam-preparation portal built for **03 System & AI Essentials** (NST Pune / ADYPU School of Engineering · Semester 1 End-Semester Syllabus, Lectures 2–22).

Live Deployment: [kernel-snai.vercel.app](https://kernel-snai.vercel.app)  
Repository: [github.com/Aadirajp/Kernel-SnAI](https://github.com/Aadirajp/Kernel-SnAI)

---

## Key Features

- **21 Syllabus Modules Mapped 1:1 (Lectures 2–22):**
  - **Part I — Computer Systems & OS Foundations:** Computer Systems (`L02`), Hardware & Software (`L03`), CLI (`L04`), Interfaces & OS (`L05`), OS Processes & Memory (`L06`), OS Files, Permissions & `PATH` (`L07`), Compilers & Interpreters (`L08`), Number Representation & Data Encoding (`L09`).
  - **Part II — Version Control & Computer Networks:** Git (`L10`), GitHub & Pull Requests (`L11`), Computer Networks (`L12`).
  - **Part III — Foundations & Research Road to AI:** AI Introduction (`L13`), How AI Actually Works (`L14`), Coding 1.0 & 2.0 (`L15`), Research Road to AI Part 1 — Turing, Shannon, Rosenblatt, Minsky & Papert, Lamport (`L16`), Research Road to AI Part 2 — Backprop, PageRank, AlexNet, Attention, Scaling Laws / GPT-3 (`L17`).
  - **Part IV — Modern LLMs, Evaluation & AI Systems:** Tokens, Embeddings & Attention (`L18`), Transformers & LLMs (`L19`), Evaluating Language Models (`L20`), The AI Landscape (`L21`), From LLM to Harness / Software 3.0 (`L22`).
- **Complete Concept-by-Concept Guided Lessons:** Every module teaches through an everyday analogy, full slide-by-slide explanations, core formulas/rules with symbol breakdowns & usage boundaries, theme-adaptive inline SVG diagrams, dry-run trace tables, an interactive HTML5 Canvas simulator, progressive worked examples + 3 tiered practice problems, and high-frequency exam traps.
- **Last 20-Min Cram Sheet & Sticky Progress Bar:** Toggle any module into cram mode with persistent 4-point checklists, mark modules complete, and track **Completed vs. Remaining** modules live in the sticky top syllabus progress strip (`localStorage`).
- **126-MCQ Offline Quiz Bank & Custom Quiz Builder:** 6 MCQs per module (2 Basic, 2 Standard, 2 Tricky) with Fisher–Yates option shuffling, chapter/difficulty filters, timed/untimed modes, instant vs. end-of-exam grading, **Retry Incorrect**, **Practice Weakest Chapters**, and an in-chapter **Interactive Check | View All Q&A** toggle.
- **50-Mark Interactive End-Semester Mock Exam Paper:** 4-section full-syllabus exam (`10 MCQs × 1M`, `10 Fill-in-the-Blanks × 1M`, `5 Short Subjective × 3M`, `3 Long Subjective × 5M`) where students select/type answers directly, click **Submit Whole Paper** to auto-grade objective sections and reveal every required answer, and optionally click **✦ Check My Paper with AI** to grade subjective answers using their Groq API key.
- **Context-Aware Groq AI Doubt Solver:** Slide-over tutor drawer streaming from `https://api.groq.com/openai/v1/chat/completions` (defaulting to `qwen/qwen3.8-27b` with fallback models), featuring **Crisp (`<100` words)** vs. **Detailed** toggle, 1-click module context chips, and client-side `localStorage['groq_api_key']` storage.
- **3 Seamless Themes & Typography Controls:** Switch between **Warm Cream**, **Crisp Light**, and **Obsidian Noir**, plus **`Aa`** font family (`Sans` / `Serif`) and scale (`Compact` / `Standard` / `Comfortable`) preferences.
- **Downloadable Chapter Exam PDFs & Formula Vault (`Σ`):** 21 lightweight revision PDFs bundled in `pdfs/` and searchable inside the Formula & Concept Vault modal.

---

## Project Structure

```text
.
├── index.html                  # Zero-build static entry point
├── styles.css                  # Cream / Light / Noir themes, responsive layout, animations
├── app.js                      # Router, progress bar, lesson/cram renderer, quiz & mock paper UI
├── assets/
│   └── logo.svg                # Theme-adaptive AI sparkle brand icon & favicon
├── data/
│   ├── modules-part1.js        # Lectures 2–8 content, labs metadata, examples, cram sheets
│   ├── modules-part2.js        # Lectures 9–15 content
│   ├── modules-part3.js        # Lectures 16–22 content
│   ├── modules.js              # Combines all 21 modules into window.SAI_MODULES
│   ├── quiz-bank.js            # 126 structured MCQs (6 per module)
│   └── mock-paper.js           # 50-mark End-Semester Mock Examination
├── js/
│   ├── hero/
│   │   ├── HeroCanvas.js       # Animated neural/wave background canvas
│   │   ├── FloatingConcepts.js # Parallax syllabus expressions
│   │   └── InteractiveAiWidget.js # Perceptron/XOR, Temp/Perplexity & Agent p^N sandbox
│   ├── labs/
│   │   └── ModuleLabs.js       # 21 interactive HTML5 Canvas parameter labs
│   └── tutor/
│       └── GroqTutor.js        # Streaming Groq AI doubt solver drawer
└── pdfs/                       # 21 chapterwise Exam Notes PDFs (L02–L22)
```

---

## Running Locally & Deploying

Because **Kernel** has zero build steps or external framework dependencies:

1. **Open directly:** Double-click `index.html` in any modern browser.
2. **Or serve locally:**
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
3. **Deploy:** Push `main` to GitHub or deploy directly to Vercel / GitHub Pages with no build command required.
