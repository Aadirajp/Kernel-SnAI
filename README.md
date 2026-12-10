<div align="center">

<img src="assets/logo.svg" alt="Kernel — 03 System & AI Essentials Logo" width="84" height="84" />

# Kernel

**Zero-build, 100% offline-capable interactive learning & exam portal for `03 System & AI Essentials`**  
*NST Pune / ADYPU School of Engineering · Semester 1 End-Semester Syllabus (Lectures 1–21)*

[![Live Portal](https://img.shields.io/badge/Live_Portal-kernel--snai.vercel.app-1D4ED8?style=for-the-badge&logo=vercel&logoColor=white)](https://kernel-snai.vercel.app)
[![Syllabus Coverage](https://img.shields.io/badge/Modules-21_Lectures-B8432A?style=for-the-badge)](#syllabus-roadmap)
[![Offline Quiz Bank](https://img.shields.io/badge/Quiz_Bank-126_MCQs-15803D?style=for-the-badge)](#core-capabilities)
[![Mock Exam](https://img.shields.io/badge/Mock_Paper-50_Marks-6D28D9?style=for-the-badge)](#50-mark-interactive-mock-exam)
[![Zero Build](https://img.shields.io/badge/Stack-Zero_Build_JS-0F172A?style=for-the-badge)](#project-structure)

[Launch Live Portal ↗](https://kernel-snai.vercel.app) · [Features](#core-capabilities) · [Syllabus Roadmap](#syllabus-roadmap) · [Mock Exam](#50-mark-interactive-mock-exam) · [Groq AI Tutor](#groq-ai-tutor--privacy) · [Run Locally](#running-locally)

</div>

---

## Why Kernel?

**Kernel** maps every slide, concept, formula, dry-run trace, and exam edge case from Lectures 1–21 into a single fast static site that runs straight from `index.html`, localhost, GitHub Pages, or Vercel with **zero build tools or framework dependencies**.

| 21 | 21 | 126 | 50 Marks | 3 Themes | 21 PDFs |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Syllabus Modules (`L01–L20`) | HTML5 Canvas Simulators | Offline MCQs (`6` / module) | Interactive Full Exam (`28` Qs) | Warm Cream · Crisp Light · Noir | Printable Chapter Notes |

---

## Core Capabilities

| Area | What You Get |
| :--- | :--- |
| **Guided Lesson Mode** | Plain-English everyday analogy, full deck-by-deck concept walkthroughs (`deepDive`), key formulas/rules with symbol meanings & *"When to Use vs. Avoid"*, theme-adaptive inline SVG diagrams, dry-run trace tables, progressive examples (`Hint → Step → Full Solution → Sanity Check`), and common exam traps. |
| **21 Interactive Canvas Labs** | Every lecture embeds a dedicated HTML5 `<canvas>` parameter lab ([`js/labs/ModuleLabs.js`](js/labs/ModuleLabs.js))—ranging from `chmod` bitmasks and Git commit DAGs to Perceptron decision boundaries, Self-Attention weights, Perplexity curves, and Agent $p^N$ reliability. |
| **Cram Mode & Progress Bar** | One-click **Last 20-Min Cram Sheet** toggle with persistent 4-point checklists, per-module **Mark Complete** toggle, and a sticky top progress strip showing exact **Completed vs. Remaining** modules (`localStorage`). |
| **Offline Quiz Engine** | **126 MCQs** (`2` Basic, `2` Standard, `2` Tricky per module) with Fisher–Yates option shuffling, chapter/difficulty filters, timed exam mode, instant vs. submit-at-end grading, **Retry Incorrect**, **Practice Weakest Chapters**, and an in-chapter **Interactive Check \| View All Q&A** toggle. |
| **Formula Vault & PDFs** | Searchable **`Σ` Formula & Concept Vault** modal plus 21 bundled chapterwise exam revision PDFs in [`pdfs/`](pdfs/). |
| **Adaptive Themes & Typography** | Seamless **Warm Cream** (`#FBF7EF`), **Crisp Light** (`#F5F7FA`), and **Obsidian Noir** (`#0D0F12`) themes—every SVG diagram and Canvas reads CSS custom properties live—plus **`Aa`** controls (`Sans` / `Serif` and `Compact` / `Standard` / `Comfortable`). |

---

## 50-Mark Interactive Mock Exam

Located at the bottom of the syllabus sidebar, the **End-Semester Mock Examination** mirrors real exam conditions (`120`-minute countdown timer, hidden answer key by default) while letting you complete and check the entire paper in-browser:

| Section | Question Format | Count × Marks | Grading & Review Behavior |
| :--- | :--- | :---: | :--- |
| **Section A** | Multiple Choice Questions (`Q1–Q10`) | `10 × 1 = 10M` | Select A/B/C/D options; auto-graded on **Submit Whole Paper** |
| **Section B** | Fill in the Blanks (`Q11–Q20`) | `10 × 1 = 10M` | Type answers directly; exact/normalized match auto-graded on submit |
| **Section C** | Short Subjective (`Q21–Q25`) | `5 × 3 = 15M` | Multi-line response boxes; graded via **✦ Check My Paper with AI** or self-score |
| **Section D** | Long Subjective (`Q26–Q28`) | `3 × 5 = 15M` | Structured derivation/architecture boxes; graded with per-question AI feedback |

- **Submit Whole Paper** locks objective responses, reveals all **28 Required Answers**, highlights matches/misses, and computes section-by-section totals out of **50**.
- **✦ Check My Paper with AI** evaluates all typed subjective responses (and non-exact fill-ups) against model answers in `0.5`-mark increments using your Groq API key, returning per-question examiner feedback.

---

## Groq AI Tutor & Privacy

- **Context-Aware Drawer ([`js/tutor/GroqTutor.js`](js/tutor/GroqTutor.js)):** Automatically injects the active module's title, formulas, and exam traps alongside 1-click prompt chips (*Beginner analogy*, *Real-world use case*, *Step-by-step trace*, *Quiz me on a trap*).
- **Crisp by Default:** Uses `/no_think` on `qwen/qwen3.8-27b` (`max_tokens: 360`, `temperature: 0.25`) in **Crisp** mode for `<100`-word structured answers, with a **Crisp \| Detailed** toggle and model fallback selector.
- **100% Client-Side Key Handling:** Nothing is hardcoded or sent to any backend server. Your Groq API key (`gsk_...` from [console.groq.com/keys](https://console.groq.com/keys)), progress, typed exam answers, and theme preferences stay strictly in your browser's `localStorage`.

---

## Syllabus Roadmap

<details open>
<summary><strong>Part I — Computer Systems & OS Foundations (L01–L07 · 8 Modules)</strong></summary>

| ID | Lecture Topic | Interactive Canvas Lab |
| :---: | :--- | :--- |
| `L01` | Computer Systems | Reprogrammable Computer vs Fixed-Function Machine |
| `L02` | Computer Hardware and Software | CPU vs GPU Parallelism & Memory Hierarchy |
| `L03` | Command-Line Interface (CLI) | CLI Command Anatomy & Pipe Simulator |
| `L04` | Interfaces and Operating System | System Layers & Error Feedback Tracer (CLI / GUI / API / Kernel) |
| `L05` | Operating System: Processes and Memory | CPU Timeslicing Scheduler & Process Memory Isolation |
| `L06` | Operating System: Files | Unix `chmod` Permission Bitmask Calculator (`r=4, w=2, x=1`) |
| `L07` | Computer Software: Compilers and Interpreters | Compiler vs Interpreter vs JIT Execution Latency |
| `L08` | Number Representation & Data Encoding | 8-Bit Binary ↔ Decimal ↔ Hex & RGB Pixel Lab |

</details>

<details open>
<summary><strong>Part II — Version Control & Computer Networks (L08–L10 · 3 Modules)</strong></summary>

| ID | Lecture Topic | Interactive Canvas Lab |
| :---: | :--- | :--- |
| `L09` | Version Control: Git | Git Three-Area Workflow & Commit Snapshot Chain |
| `L10` | Version Control: GitHub | GitHub Branch, Push, Pull Request & Merge Flow |
| `L11` | Computer Networks | Packet Switching, DNS Lookup & Multi-Hop Routing |

</details>

<details open>
<summary><strong>Part III — Foundations & Research Road to AI (L11–L15 · 5 Modules)</strong></summary>

| ID | Lecture Topic | Interactive Canvas Lab |
| :---: | :--- | :--- |
| `L12` | Artificial Intelligence: Introduction | Russell & Norvig 2×2 AI Matrix & Hardware Parallelism |
| `L13` | How AI Actually Works | How AI Actually Works: The Ten-Paper Relay (`1936 → 2020`) |
| `L14` | Artificial Intelligence: Coding 1.0 and 2.0 | Coding 1.0 (Explicit Rules) vs Coding 2.0 (Learned Patterns) |
| `L15` | Research Road to AI (Part 1) | Perceptron Boundary, XOR Wall & Lamport Logical Clock |
| `L16` | Research Road to AI (Part 2) | Backpropagation Blame Flow & PageRank Vote Concentrator |

</details>

<details open>
<summary><strong>Part IV — Modern LLMs, Evaluation & AI Systems (L16–L20 · 5 Modules)</strong></summary>

| ID | Lecture Topic | Interactive Canvas Lab |
| :---: | :--- | :--- |
| `L17` | Tokens, Embeddings and Attention | Static vs Contextual Embeddings & Self-Attention Weights |
| `L18` | Transformers and Large Language Models | Model Scale vs Data (Overfitting) & 70B Inference Memory |
| `L19` | Evaluating Language Models | Loss Optimisation, Perplexity & Temperature Sampling Lab |
| `L20` | The AI Landscape | Gradient Descent Valley Walk & Concentric AI Map |
| `L21` | From LLM to Harness (Software 3.0) | RAG Chunk Selection vs Agent Reliability ($p^N$) Simulator |

</details>

---

## Project Structure

```text
.
├── index.html                  # Zero-build entry point (Hero, Topbar, Progress Strip, Workspace, Modals)
├── styles.css                  # Warm Cream / Crisp Light / Obsidian Noir design system & animations
├── app.js                      # View router, progress tracker, lessons, quiz engine, mock exam & AI grader
├── assets/
│   └── logo.svg                # Adaptive dark/light AI sparkle brand icon & favicon
├── data/
│   ├── modules-part1.js        # Lectures L01–L06 lessons, trace tables, labs metadata & cram sheets
│   ├── modules-part2.js        # Lectures L07–L13 content
│   ├── modules-part3.js        # Lectures L14–L20 content
│   ├── modules.js              # Aggregates parts into window.SAI_MODULES
│   ├── quiz-bank.js            # 126 structured MCQs (6 per module across 3 difficulty tiers)
│   └── mock-paper.js           # 50-mark Mock Exam (10 MCQ + 10 Fill-up + 5 Short + 3 Long Subjective)
├── js/
│   ├── hero/
│   │   ├── HeroCanvas.js       # Animated neural graph & wave background canvas
│   │   ├── FloatingConcepts.js # Parallax syllabus expressions
│   │   └── InteractiveAiWidget.js # Hero AI sandbox (Perceptron/XOR, Temp/Perplexity, Agent p^N)
│   ├── labs/
│   │   └── ModuleLabs.js       # 21 interactive HTML5 Canvas parameter labs
│   └── tutor/
│       └── GroqTutor.js        # Streaming Groq AI doubt solver drawer
└── pdfs/                       # 21 downloadable chapterwise exam notes PDFs (L01–L20)
```

---

## Running Locally

Because **Kernel** is pure HTML, CSS, and vanilla JavaScript with zero build step:

1. **Direct open:** Double-click `index.html` in any modern browser.
2. **Local static server (recommended):**
   ```bash
   git clone https://github.com/Aadirajp/Kernel-SnAI.git
   cd Kernel-SnAI
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000` in your browser.
3. **Deploy anywhere:** Push `main` directly to **Vercel**, **GitHub Pages**, or **Netlify**—no build command or environment variables needed.
