// data/mock-paper.js
// 50-Mark End-Semester Mock Exam Paper (10 MCQs + 10 Fill-in-the-Blanks + 5 Short Subjective + 3 Long Subjective)
window.SAI_MOCK_PAPER = {
  title: 'End-Semester Mock Examination — 03 System & AI Essentials',
  subtitle: 'NST Pune / ADYPU School of Engineering · Semester 1 · Full Syllabus (Lectures 1–21)',
  totalMarks: 50,
  durationMinutes: 120,
  instructions: [
    'All 28 questions are compulsory across 4 sections (Total = 50 Marks): 10 MCQs (10M) + 10 Fill-in-the-Blanks (10M) + 5 Short Subjective (15M) + 3 Long Subjective (15M).',
    'Select options for MCQs and type your answers directly in the Fill-in-the-Blank and Subjective boxes (auto-saved locally).',
    'Click "Submit Whole Paper" at the bottom (or top) to lock answers, reveal every required model answer, auto-grade MCQs & Fill-ups, and optionally run "✦ Check My Paper with AI" using your Groq API key.'
  ],
  sections: [
    {
      id: 'sec-mcq',
      title: 'Section A — Multiple Choice Questions (MCQs)',
      marksNote: '10 × 1 = 10 Marks',
      questions: [
        {
          num: 'Q1', type: 'mcq', marks: 1, topic: 'L01 · Computer Systems',
          prompt: 'Which property distinguishes a general-purpose computer from a fixed mechanical appliance like a fruit juicer?',
          options: ['It uses electric power', 'It has a power switch', 'It is reprogrammable via stored instructions', 'It converts input into output'],
          answerIndex: 2,
          answer: 'Reprogrammability via stored instructions: a computer can become a calculator, camera, or chat app just by loading a different program.'
        },
        {
          num: 'Q2', type: 'mcq', marks: 1, topic: 'L02 · Hardware & Software',
          prompt: 'Which combination lists ONLY System Software?',
          options: ['Chrome, Spotify, MS Word', 'Operating System, Device Drivers, Compilers', 'RAM, SSD, GPU', 'VLC, Games, Databases'],
          answerIndex: 1,
          answer: 'Operating Systems, Device Drivers, Compilers, Package Managers, and Utilities are System Software; Chrome/Spotify/Word are Application Software.'
        },
        {
          num: 'Q3', type: 'mcq', marks: 1, topic: 'L05 · OS Processes',
          prompt: 'What does `kill -9 <PID>` send to a running process?',
          options: ['SIGTERM (15) — polite stop with cleanup', 'SIGKILL (9) — immediate forced termination without cleanup', 'List all processes in the current shell', 'Pause CPU timeslicing'],
          answerIndex: 1,
          answer: '`kill <PID>` sends SIGTERM (15); `kill -9 <PID>` sends SIGKILL (9) forcing the kernel to stop the process immediately.'
        },
        {
          num: 'Q4', type: 'mcq', marks: 1, topic: 'L06 · OS Files & Permissions',
          prompt: 'Which numeric `chmod` mode grants Read+Write+Execute to Owner, Read+Execute to Group, and Read-only to Others (`-rwxr-xr--`)?',
          options: ['644', '755', '754', '600'],
          answerIndex: 2,
          answer: 'Owner `rwx` = 4+2+1 = 7; Group `r-x` = 4+0+1 = 5; Others `r--` = 4 → `754`.'
        },
        {
          num: 'Q5', type: 'mcq', marks: 1, topic: 'L08 · Number Systems',
          prompt: 'If an unsigned 8-bit integer currently holds `255` (`11111111₂`) and you add `1`, what value remains in those 8 bits?',
          options: ['256', '0 (Binary Overflow)', '1', '255'],
          answerIndex: 1,
          answer: '256 = `100000000₂` (9 bits). An 8-bit register drops the 9th carry bit and wraps around to `00000000₂ = 0`.'
        },
        {
          num: 'Q6', type: 'mcq', marks: 1, topic: 'L11 · Computer Networks',
          prompt: 'Which of the following is an INVALID IPv4 address?',
          options: ['192.168.1.1', '8.8.8.8', '192.168.300.1', '10.0.0.255'],
          answerIndex: 2,
          answer: 'IPv4 consists of four 8-bit octets (`0–255` each); `300` exceeds `255`, making `192.168.300.1` invalid.'
        },
        {
          num: 'Q7', type: 'mcq', marks: 1, topic: 'L15 · Perceptron & AI History',
          prompt: 'Which truth table is geometrically IMPOSSIBLE for a single Rosenblatt perceptron to separate with one straight line?',
          options: ['AND', 'OR', 'XOR (staircase light)', 'NOT'],
          answerIndex: 2,
          answer: 'Minsky & Papert (1969) highlighted that XOR’s ON corners `(0,1)` and `(1,0)` sit diagonally opposite OFF corners, requiring 2+ layers.'
        },
        {
          num: 'Q8', type: 'mcq', marks: 1, topic: 'L18 · LLMs & Hardware',
          prompt: 'Approximately how much fast GPU memory (VRAM) does a 70B-parameter LLM need just to hold its weights at inference (~2 bytes/param)?',
          options: ['14 GB', '70 GB', '140 GB', '700 GB'],
          answerIndex: 2,
          answer: '70 billion parameters × ~2 bytes (16-bit) ≈ 140 GB fast VRAM, requiring GPU servers rather than standard laptops.'
        },
        {
          num: 'Q9', type: 'mcq', marks: 1, topic: 'L19 · Evaluating LLMs',
          prompt: 'In language model evaluation on unseen test text, what does a LOWER Perplexity score mean?',
          options: ['Worse, more confused predictions', 'Better model, torn between fewer options on average', 'Higher sampling temperature', 'Severe benchmark contamination'],
          answerIndex: 1,
          answer: 'Perplexity measures average effective choices (`1` = always certain & right; `4` = blind 4-option MCQ guess). Lower perplexity = better.'
        },
        {
          num: 'Q10', type: 'mcq', marks: 1, topic: 'L20 · The AI Landscape',
          prompt: 'In the 2022 ChatGPT training recipe, which stage used ~98% of compute and actually taught the model its factual & language knowledge?',
          options: ['RLHF', 'Self-Supervised Pre-training', 'Prompt Engineering', 'Supervised Fine-Tuning (SFT)'],
          answerIndex: 1,
          answer: 'Pre-training (~98% compute) teaches language and facts; SFT + RLHF (<2%) unlock helpful/safe assistant behaviour.'
        }
      ]
    },
    {
      id: 'sec-fill',
      title: 'Section B — Fill in the Blanks',
      marksNote: '10 × 1 = 10 Marks',
      questions: [
        {
          num: 'Q11', type: 'fill', marks: 1, topic: 'L03 · CLI Operators',
          prompt: 'In `fortune | cowsay -f tux | lolcat`, the `|` symbol is called a ______ operator (passing stdout of one command as stdin to the next).',
          acceptedAnswers: ['pipe', 'piping'],
          answer: 'pipe (or piping)'
        },
        {
          num: 'Q12', type: 'fill', marks: 1, topic: 'L04 · Interfaces',
          prompt: 'The default Command-Line Interface shell on modern macOS Terminal is ______.',
          acceptedAnswers: ['zsh', 'z shell', 'z-shell'],
          answer: 'zsh (Z Shell)'
        },
        {
          num: 'Q13', type: 'fill', marks: 1, topic: 'L07 · Compilers & Interpreters',
          prompt: 'The reference Python interpreter written in C to solve the bootstrap problem is called ______.',
          acceptedAnswers: ['cpython'],
          answer: 'CPython'
        },
        {
          num: 'Q14', type: 'fill', marks: 1, topic: 'L08 · Number Systems',
          prompt: 'Decimal `25` converts to `0x`______ in hexadecimal (two hex digits, omitting the `0x` prefix).',
          acceptedAnswers: ['19', '0x19'],
          answer: '19 (since 25₁₀ = 0001 1001₂ = 0x19)'
        },
        {
          num: 'Q15', type: 'fill', marks: 1, topic: 'L09 · Version Control: Git',
          prompt: 'Running `git init` creates a hidden ______ folder inside the project directory to store all Git history.',
          acceptedAnswers: ['.git', 'git'],
          answer: '.git'
        },
        {
          num: 'Q16', type: 'fill', marks: 1, topic: 'L11 · Computer Networks',
          prompt: 'The World Wide Web (WWW) was created in 1989 at CERN by ______.',
          acceptedAnswers: ['tim berners-lee', 'tim berners lee', 'berners-lee', 'berners lee'],
          answer: 'Tim Berners-Lee'
        },
        {
          num: 'Q17', type: 'fill', marks: 1, topic: 'L14 · Coding 1.0 & 2.0',
          prompt: 'In Tom Mitchell’s 1997 learning definition, a program learns if its Performance (P) on a ______ (T) improves with Experience (E).',
          acceptedAnswers: ['task'],
          answer: 'Task'
        },
        {
          num: 'Q18', type: 'fill', marks: 1, topic: 'L16 · Research Road Part 2',
          prompt: 'In 1986, Rumelhart, Hinton, and Williams popularized ______ to compute how each weight in a multi-layer network contributed to the error.',
          acceptedAnswers: ['backpropagation', 'back-propagation', 'back propagation', 'backprop'],
          answer: 'Backpropagation'
        },
        {
          num: 'Q19', type: 'fill', marks: 1, topic: 'L17 · Tokens & Attention',
          prompt: 'The landmark 2017 Transformer paper by Vaswani et al. is titled "______ Is All You Need".',
          acceptedAnswers: ['attention'],
          answer: 'Attention'
        },
        {
          num: 'Q20', type: 'fill', marks: 1, topic: 'L21 · Software 3.0',
          prompt: 'The agent execution loop `Think → Act → Observe → Repeat` is known as ______ (Reasoning + Acting).',
          acceptedAnswers: ['react'],
          answer: 'ReAct'
        }
      ]
    },
    {
      id: 'sec-short',
      title: 'Section C — Short Subjective Questions',
      marksNote: '5 × 3 = 15 Marks',
      questions: [
        {
          num: 'Q21', type: 'subjective', marks: 3, topic: 'L05 & L06 · OS Processes, Permissions & PATH',
          prompt: '(a) Explain why `ps` shows only 2 processes while `ps aux` shows hundreds. (1 mark)\n(b) Why does `./hello.txt` fail right after `touch hello.txt && echo "echo hi" > hello.txt`, and why does `./run_me.banana` work after `chmod +x` and `mv`? (2 marks)',
          answer: '(a) Bare `ps` lists only processes attached to the current Terminal session, whereas `ps aux` lists every process across all users/system daemons.\n(b) Newly created files have `-rw-r--r--` (644) permissions with the execute bit (`x`) OFF for safety. `chmod +x` sets the execute bit; renaming to `.banana` preserves permissions & instructions because Unix checks execute permission + content, not file extensions.'
        },
        {
          num: 'Q22', type: 'subjective', marks: 3, topic: 'L10 & L11 · GitHub Collaboration & DNS/Packets',
          prompt: '(a) How does a team avoid overwriting each other’s code on GitHub using feature branches and Pull Requests? (1.5 marks)\n(b) Trace how your laptop resolves `https://github.com/newton-school/project` and sends data over packet switching. (1.5 marks)',
          answer: '(a) Developers work on isolated branches (e.g. `feature-login`), push to GitHub, open a Pull Request for teammate code review, merge into `main` once approved, and sync locally with `git pull`.\n(b) DNS translates `github.com` into its IPv4 address; data is split into small packets encrypted via HTTPS (TCP port `443`) and forwarded hop-by-hop across routers from LAN/MAN/WAN to GitHub’s server.'
        },
        {
          num: 'Q23', type: 'subjective', marks: 3, topic: 'L15 · Perceptron Trace & Lazy Baseline',
          prompt: 'Raju’s perceptron (`score = w_D·D + w_L·L`, fire SPAM if `score ≥ 2`, dials start at `0, 0`) processes M1(1,1, SPAM), M2(0,1, real), M3(1,0, real), M4(1,1, SPAM). Trace the dials after each message. Then explain why 96.6% accuracy on 5,572 texts (4,825 real, 747 spam) must be checked against the lazy baseline.',
          answer: 'Trace: M1 score=0 (<2), wrong → add (+1,+1) → dials (1,1). M2 score=1, right → (1,1). M3 score=1, right → (1,1). M4 score=2 (≥2), right → (1,1). Learned rule: `D AND L`. Baseline: A lazy phone predicting "always real" already scores `4,825 / 5,572 = 86.6%`, and the perceptron still misses 150/747 (~20%) spam messages—so always compare accuracy against the majority-class baseline.'
        },
        {
          num: 'Q24', type: 'subjective', marks: 3, topic: 'L15 & L16 · Lamport Clocks & Backpropagation Shares',
          prompt: '(a) Amit’s clock is 3 when he sends a slip to Bunty whose local clock is 1. Compute Bunty’s clock on receipt and state what "concurrent events" means. (1.5 marks)\n(b) In Raju’s 3-layer team, the boss blames Helper A with `3/4` of a mistake, and A was fed by two junior helpers giving `2` and `6` points. Compute each junior’s exact share of the WHOLE mistake. (1.5 marks)',
          answer: '(a) Bunty’s clock = `max(1, 3) + 1 = 4`. Events with no causal slip/message chain between them (e.g. Amit Order 1 and Bunty Order A, both clk 1) are concurrent—no true causal order exists.\n(b) Total input to A = `2+6 = 8`. Junior 1 = `(3/4)×(2/8) = 3/16` (18.75%); Junior 2 = `(3/4)×(6/8) = 9/16` (56.25%). Sanity check: `3/16 + 9/16 = 3/4`.'
        },
        {
          num: 'Q25', type: 'subjective', marks: 3, topic: 'L19 · Bigrams, Negative Marking & Benchmark Pitfalls',
          prompt: '(a) Trained ONLY on `"chai bahut garam hai"` and `"coffee bahut thandi hai"`, can a Bigram model write `"chai bahut thandi hai"` or `"coffee hai"`? Why? (1.5 marks)\n(b) Under `+4/−1/0` JEE marking, Model X gets 22R, 26W, 52 blank vs Model Y getting 24R, 75W, 1 blank. Compute both scores and explain the lesson on hallucinations. (1.5 marks)',
          answer: '(a) It CAN write `"chai bahut thandi hai"` (all pairs `(chai,bahut)`, `(bahut,thandi)`, `(thandi,hai)` appeared in training), NOT `"coffee hai"` (unseen pair `(coffee,hai)`).\n(b) Model X = `22×4 − 26 = 62` marks; Model Y = `24×4 − 75 = 21` marks. Zero-penalty tests reward hallucinated guessing, while rewarding `"I don’t know"` prevents confident errors.'
        }
      ]
    },
    {
      id: 'sec-long',
      title: 'Section D — Long Architecture & Synthesis Questions',
      marksNote: '3 × 5 = 15 Marks',
      questions: [
        {
          num: 'Q26', type: 'subjective', marks: 5, topic: 'L17 & L18 · Inside the Modern LLM (Tokens → Inference)',
          prompt: 'Explain step-by-step how an LLM processes `"The capital of France is"` during inference, covering: (1) Why subword tokens beat characters and whole words, (2) Static vs Contextual Embeddings (using `"bank"`), (3) Why Positional Encoding & Self-Attention are both required, and (4) Why LLMs suffer from "Swiss-Cheese Intelligence" (e.g. `"strawberry"`).',
          answer: '1. Subword tokens balance vocabulary size (compact 32K–128K) and flexibility (`un|believe|able`).\n2. Token IDs map to Static Embeddings, then Self-Attention shifts them into Contextual Embeddings (`"river bank"` vs `"money bank"`).\n3. Positional Encoding adds order so parallel attention distinguishes `"Dog bites man"` vs `"Man bites dog"`; Self-Attention connects long-range clues across all tokens simultaneously.\n4. Inference pipeline: Tokenise → Embed + Pos → `N` Attention+FFN layers → Unembed to next-token probs → sample & repeat.\n5. Swiss-Cheese Intelligence: because models read subword tokens and spend fixed compute per token, they fail exact letter counting (`"strawberry"`) or multi-step arithmetic unless handed to code/tools.'
        },
        {
          num: 'Q27', type: 'subjective', marks: 5, topic: 'L20 · The AI Landscape, Gradient Descent & Learning Families',
          prompt: '(a) Place AI, ML, Deep Learning, Generative AI, LLMs, Stable Diffusion, and 1997 Deep Blue onto the Concentric Map, and distinguish Model vs Product vs Agent. (2.5 marks)\n(b) Explain Gradient Descent ("walking downhill in fog"), Overfitting vs Generalizing, Shortcut Learning (Husky vs Wolf), and the 4 Learning Families. (2.5 marks)',
          answer: '(a) `LLM/Diffusion ⊂ GenAI ⊂ DL ⊂ ML ⊂ AI`. Deep Blue (1997) sits inside AI yet outside ML (hand-written chess rules + search). Stable Diffusion generates images by removing noise step-by-step. Model = raw weights; Product = Model + UI/guardrails/memory (`ChatGPT ≠ GPT`); Agent = Product + tools + loop.\n(b) Gradient Descent updates weights downhill (`knobs − step_size × slope`) to minimize loss. Overfitting memorizes training data (`98% train / 55% test`) instead of generalizing (`76% / 74%`). Shortcut Learning latches onto snow backgrounds (Husky/Wolf) or hospital markers (COVID X-rays). 4 Families: Supervised (labels: Class/Reg), Unsupervised (clusters/anomalies), Self-Supervised (hide & predict—LLM pre-training), Reinforcement (reward/penalty, credit-assignment).'
        },
        {
          num: 'Q28', type: 'subjective', marks: 5, topic: 'L21 · From LLM to Harness (Software 3.0)',
          prompt: 'You are building a college assistant for 180-page academic regulations (`Section 7.2` medical leave) and automated student workflows:\n(a) Diagnose Knowledge vs Behaviour Gap and trace Prompting (5 moves) → Context Engineering → 2-phase RAG. (2.5 marks)\n(b) Trace the ReAct loop (`2030 Commonwealth Games` weather example), explain MCP, distinguish Workflow vs Agent, and calculate `0.9^10` and `0.9^20` to explain why harnesses check every step (`Agent = Model + Harness`). (2.5 marks)',
          answer: '(a) Missing private college regulations = **Knowledge Gap** (fix: supply facts via Context/RAG, not just tone prompting). Ladder: Prompting (specific, role/audience, examples, format, constraints) → Context Engineering → RAG (Phase 1: collect, chunk, index by meaning; Phase 2: retrieve top-3 chunks like Section 7.2 p.46 and answer strictly from text).\n(b) ReAct: Think → Act `search("2030 CWG host")` → Observe `"Ahmedabad"` → Think → Act `weather("Ahmedabad")` → Observe `"31°C"` → Reply. MCP standardizes tool/data connections. Workflows run fixed steps (6pm email summary); Agents choose steps dynamically (fix failing test). Compound reliability: `0.9¹⁰ ≈ 35%`, `0.9²⁰ ≈ 12%`—so harnesses minimize steps and verify every step (`Agent = Model + Harness`).'
        }
      ]
    }
  ]
};
