// data/mock-paper.js
// 50-Mark End-Semester Mock Exam Paper for 03 System & AI Essentials (Lectures 2–22)
window.SAI_MOCK_PAPER = {
  title: 'End-Semester Mock Examination — 03 System & AI Essentials',
  subtitle: 'NST Pune / ADYPU School of Engineering · Semester 1 · Full Syllabus (Lectures 2–22)',
  totalMarks: 50,
  durationMinutes: 120,
  instructions: [
    'All questions are compulsory. Total marks = 50 (Section A: 20, Section B: 16, Section C: 14).',
    'Write exact trace steps, units/bases, and sanity checks where applicable.',
    'All answers are hidden by default — attempt each question before clicking "Show Answer / Step-by-Step Solution".'
  ],
  sections: [
    {
      id: 'sec-a',
      title: 'Section A — Short Conceptual & Diagnostic Questions',
      marksNote: '10 × 2 = 20 Marks',
      questions: [
        {
          num: 'Q1',
          marks: 2,
          topic: 'L02 · Computer Systems',
          prompt: 'Why is a calculator considered a special-purpose computer whereas a mechanical fruit juicer is NOT a computer? Also explain what "One-Tool-ism" means.',
          subparts: [
            {
              label: '(a) Calculator vs Juicer (1 mark)',
              answer: 'A calculator executes stored math instructions (Input → Process → Output + minimal memory) with limited programming, whereas a juicer performs one fixed physical task and cannot be reprogrammed.'
            },
            {
              label: '(b) One-Tool-ism (1 mark)',
              answer: 'Relying on a single familiar tool limits both your solutions and the problems you can see ("to a hammer, every screw looks like a nail").'
            }
          ]
        },
        {
          num: 'Q2',
          marks: 2,
          topic: 'L03 · Hardware & Software',
          prompt: 'Contrast RAM vs SSD on volatility and speed, and explain why a GPU outperforms a CPU on AI matrix workloads.',
          subparts: [
            {
              label: '(a) RAM vs SSD (1 mark)',
              answer: 'RAM is high-speed primary working memory that is volatile (clears on power-off). An SSD is non-volatile flash secondary storage (no moving parts) that keeps data permanently.'
            },
            {
              label: '(b) CPU vs GPU (1 mark)',
              answer: 'A CPU has a few powerful cores suited for sequential branching, while a GPU has thousands of smaller cores executing massive parallel matrix calculations simultaneously.'
            }
          ]
        },
        {
          num: 'Q3',
          marks: 2,
          topic: 'L04 & L05 · CLI, GUI & API',
          prompt: 'Break down `fortune | cowsay -f tux | lolcat` into command/option/argument/operator, and explain how an API differs from a GUI.',
          subparts: [
            {
              label: '(a) CLI Anatomy (1 mark)',
              answer: '`fortune`, `cowsay`, `lolcat` are commands (programs); `-f` is an option/flag with argument `tux`; `|` pipes stdout of one command into stdin of the next.'
            },
            {
              label: '(b) API vs GUI (1 mark)',
              answer: 'A GUI lets humans interact visually via windows/icons/buttons (Xerox PARC → 1984 Mac), while an API acts like a restaurant menu allowing software programs to exchange structured requests/JSON directly.'
            }
          ]
        },
        {
          num: 'Q4',
          marks: 2,
          topic: 'L06 · OS Processes & Memory',
          prompt: 'Distinguish `ps` vs `ps aux`, and `kill <PID>` vs `kill -9 <PID>`.',
          subparts: [
            {
              label: '(a) ps vs ps aux (1 mark)',
              answer: '`ps` lists only processes in the current terminal session, whereas `ps aux` shows all running system processes with USER, PID, %CPU, %MEM, and COMMAND.'
            },
            {
              label: '(b) kill vs kill -9 (1 mark)',
              answer: '`kill <PID>` sends SIGTERM (15), politely asking the process to clean up and exit; `kill -9 <PID>` sends SIGKILL (9), forcing immediate termination without cleanup.'
            }
          ]
        },
        {
          num: 'Q5',
          marks: 2,
          topic: 'L08 · Compilers & Interpreters',
          prompt: 'Why is the reference Python interpreter named CPython ("Bootstrap Problem"), and how does JavaScript’s V8 JIT engine bridge compilation and interpretation?',
          subparts: [
            {
              label: '(a) Bootstrap & CPython (1 mark)',
              answer: 'Python cannot interpret itself before an interpreter exists; something already compiled to native CPU machine code must run underneath—C fills that role, hence CPython.'
            },
            {
              label: '(b) V8 JIT (1 mark)',
              answer: 'JIT (Just-In-Time) starts by interpreting code quickly, then compiles frequently run ("hot") code to native binary on the fly.'
            }
          ]
        },
        {
          num: 'Q6',
          marks: 2,
          topic: 'L10 & L11 · Git & GitHub',
          prompt: 'Explain why running `git commit -m "Update"` without `git add` fails to save a modified file, and state what `-u` does in `git push -u origin main`.',
          subparts: [
            {
              label: '(a) Staging Requirement (1 mark)',
              answer: '`git commit` only snapshots changes placed in the Staging Area via `git add`; edits remaining solely in the Working Directory are ignored.'
            },
            {
              label: '(b) Upstream Flag -u (1 mark)',
              answer: '`-u` records an upstream tracking link between local `main` and `origin/main` so subsequent pushes simply use `git push`.'
            }
          ]
        },
        {
          num: 'Q7',
          marks: 2,
          topic: 'L12 · Computer Networks',
          prompt: 'How many direct point-to-point cables would 10 computers need in a full mesh without a switch? Also explain why a `ping` timeout does not prove a website is down.',
          subparts: [
            {
              label: '(a) Mesh Cabling (1 mark)',
              answer: '`N(N−1)/2 = 10 × 9 / 2 = 45` direct cables (switches/routers eliminate this quadratic wiring growth).'
            },
            {
              label: '(b) Ping Behaviour (1 mark)',
              answer: 'Many production servers intentionally block ICMP `ping` packets for security while still serving HTTPS web requests on port 443 normally.'
            }
          ]
        },
        {
          num: 'Q8',
          marks: 2,
          topic: 'L13 & L15 · AI Intro & Coding 2.0',
          prompt: 'Why did modern AI land on "Acting Rationally" (Rational Agents) in Russell & Norvig’s 2×2 matrix? Give one situation where Coding 1.0 beats Coding 2.0.',
          subparts: [
            {
              label: '(a) Rational Agent (1 mark)',
              answer: 'Imitating humans copies human irrationality/errors, and pure formal logic is too slow for real-world uncertainty; Rational Agents pick optimal goal-directed actions.'
            },
            {
              label: '(b) Coding 1.0 vs 2.0 (1 mark)',
              answer: 'Use Coding 1.0 for exact deterministic rules with zero ambiguity (e.g., GST tax calculation or compound interest) rather than training an approximate ML model.'
            }
          ]
        },
        {
          num: 'Q9',
          marks: 2,
          topic: 'L18 · Tokens & Transformers',
          prompt: 'Contrast Auto-Regressive (GPT-style) vs Masked (BERT-style) models, and explain why Transformers need Positional Encoding.',
          subparts: [
            {
              label: '(a) GPT vs BERT (1 mark)',
              answer: 'Auto-regressive models predict the next token forward using prior context only (great for chat/code); Masked models fill `[MASK]` using both left and right context (great for search/classification).'
            },
            {
              label: '(b) Positional Encoding (1 mark)',
              answer: 'Because Transformers process all tokens simultaneously in parallel, they have no built-in order—Positional Encoding ensures `"Dog bites man"` ≠ `"Man bites dog"`.'
            }
          ]
        },
        {
          num: 'Q10',
          marks: 2,
          topic: 'L16 & L17 · Shannon & AlexNet',
          prompt: 'Why did adding a 9th pizza to an 8-pizza menu force Claude Shannon’s yes/no count up by 1 full bit? State the 3 ingredients behind AlexNet’s 2012 ImageNet drop (`26% → 15%`).',
          subparts: [
            {
              label: '(a) 8 vs 9 Pizzas (1 mark)',
              answer: '3 yes/no bits encode at most `2³ = 8` items; 9 items exceed 8 and therefore require 4 bits (`2⁴ = 16`).'
            },
            {
              label: '(b) AlexNet Recipe (1 mark)',
              answer: 'Deep multi-layer neural net + large labeled dataset (1.2M ImageNet photos) + parallel GPU hardware (2 gaming GPUs).'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-b',
      title: 'Section B — Numerical, Trace & Scenario Problems',
      marksNote: '4 × 4 = 16 Marks',
      questions: [
        {
          num: 'Q11',
          marks: 4,
          topic: 'L07 & L09 · Files, Permissions, Binary/Hex & Images',
          prompt: 'Solve all four parts cleanly showing intermediate steps:',
          subparts: [
            {
              label: '(a) Convert 25₁₀ to Binary and Hexadecimal, and explain what happens in an unsigned 8-bit register if 255 + 1 occurs. (1.5 marks)',
              answer: '25 ÷ 2 remainders bottom-up = `11001₂`. Pad to 8 bits: `0001 1001₂` → nibbles `1` and `9` = `0x19`. In 8 bits, `255 + 1 = 256` (`100000000₂`) overflows the 9th bit and wraps around to `00000000₂ = 0`.'
            },
            {
              label: '(b) Compute uncompressed byte size of a 1,000 × 1,000 8-bit RGB photo. (0.5 mark)',
              answer: '`1,000 × 1,000 × 3` channels = `3,000,000` bytes (3 MB).'
            },
            {
              label: '(c) Convert `-rwxr-x---` to numeric `chmod` format and `chmod 600 secret.txt` to symbolic form. (1 mark)',
              answer: '`-rwxr-x---` = `750` (Owner 4+2+1=7, Group 4+1=5, Others 0). `600` = `-rw-------` (Owner read/write only).'
            },
            {
              label: '(d) If `PATH=""`, why does `ls` fail while `/bin/ls` succeeds, and why does `./run_me.banana` execute after `chmod +x`? (1 mark)',
              answer: 'Bare `ls` searches `$PATH` (empty → command not found), whereas `/bin/ls` gives the exact filesystem path. Unix checks execute permission (`x`) and valid instructions—filename extensions don’t matter.'
            }
          ]
        },
        {
          num: 'Q12',
          marks: 4,
          topic: 'L16 · Perceptron Trace, Baseline Paradox & XOR',
          prompt: 'Raju’s spam perceptron computes `score = w_D·D + w_L·L` and fires SPAM if `score ≥ 2`. Weights start at `(w_D, w_L) = (0, 0)`. Update rule: missed SPAM → add `+1` to dials whose input is `1`; false alarm → subtract `−1` from active dials; right → no change.',
          subparts: [
            {
              label: '(a) Trace M1(D=1,L=1, SPAM), M2(D=0,L=1, real), M3(D=1,L=0, real), M4(D=1,L=1, SPAM). What rule did it learn? (2 marks)',
              answer: 'M1: score 0 (<2), wrong → dials `(1,1)`. M2: score 1 (<2), right → `(1,1)`. M3: score 1 (<2), right → `(1,1)`. M4: score 2 (≥2), right → `(1,1)`. Learned rule: fire SPAM iff `D AND L` (both ≥5 digits and ≥100 chars).'
            },
            {
              label: '(b) On 5,572 texts (4,825 real, 747 spam), the perceptron got 5,385 right (96.6%). Why must we check the lazy baseline before celebrating? (1 mark)',
              answer: 'A lazy model calling every message real scores `4,825 / 5,572 = 86.6%`—so 96.6% must be compared against 86.6%, and the perceptron still misses 150/747 (~20%) of real spam.'
            },
            {
              label: '(c) Why can a single perceptron NEVER learn the 2-switch staircase light (XOR)? (1 mark)',
              answer: 'A single perceptron draws one straight line, whereas XOR’s ON corners `(0,1)` and `(1,0)` sit diagonally opposite OFF corners `(0,0)` and `(1,1)`—requiring 2+ layers.'
            }
          ]
        },
        {
          num: 'Q13',
          marks: 4,
          topic: 'L16 & L17 · Lamport Clocks, Backpropagation & PageRank',
          prompt: 'Solve all three coordination and credit-assignment traces:',
          subparts: [
            {
              label: '(a) Amit takes Order 1 (clk=1), Order 2 (clk=2), then sends a slip at clk=3 to Bunty (whose local clk=1 after Order A). Find Bunty’s clock on receipt and state whether Order 1 and Order A are ordered or concurrent. (1.5 marks)',
              answer: 'Bunty’s clock = `max(1, 3) + 1 = 4`. Order 1 (clk 1) and Order A (clk 1) have no message chain between them, so they are **concurrent**.'
            },
            {
              label: '(b) In Raju’s 3-layer spam team, the boss assigns Helper A `3/4` of a mistake. Two junior helpers fed A `2` points and `6` points. Compute each junior’s exact share of the WHOLE mistake. (1.5 marks)',
              answer: 'Total input to A = `2 + 6 = 8`. Junior 1 = `(3/4) × (2/8) = 3/16` (18.75%); Junior 2 = `(3/4) × (6/8) = 9/16` (56.25%). Sanity check: `3/16 + 9/16 = 12/16 = 3/4`.'
            },
            {
              label: '(c) In PageRank (`A→C, B→C, C→D, D→C`, starting at 1 each), why does Raju (D) win Round 2 (`D=3, C=1`) despite having only ONE incoming link? (1 mark)',
              answer: 'In Round 1, C collected 3 votes (`A, B, D`) and D got 1. In Round 2, C passes all 3 of its points to D—showing that **who** links to you matters more than raw link count.'
            }
          ]
        },
        {
          num: 'Q14',
          marks: 4,
          topic: 'L20 & L22 · Bigrams, Negative Marking & Agent Reliability',
          prompt: 'Evaluate these language-model and agent metrics quantitatively:',
          subparts: [
            {
              label: '(a) Trained ONLY on `"chai bahut garam hai"` and `"coffee bahut thandi hai"`, which sentence can a Bigram model generate: `"chai bahut thandi hai"` or `"coffee hai"`? Why did the 4-sentence Hindi bigram produce `"wo canteen jaa raha hoon"`? (1.5 marks)',
              answer: '`"chai bahut thandi hai"`—all its adjacent pairs appeared in training (`"coffee hai"` needs unseen `(coffee, hai)`). `"wo canteen jaa raha hoon"` occurs because Bigrams have a 1-word "Ghajini" memory (`raha` forgets `wo`).'
            },
            {
              label: '(b) Under JEE marking (`+4 right, −1 wrong, 0 blank`), compare Model X (22R, 26W, 52 blank) vs Model Y (24R, 75W, 1 blank). What does this teach about hallucinations? (1.5 marks)',
              answer: 'Model X = `22×4 − 26 = 62`; Model Y = `24×4 − 75 = 21`. Zero-penalty tests encourage confident hallucinated guessing; rewarding `"I don’t know"` prevents wrong guesses.'
            },
            {
              label: '(c) If an agent is 90% accurate per step, compute full-run reliability at `N = 10` and `N = 20` steps (`0.9^N`), and name two fixes. (1 mark)',
              answer: '`0.9¹⁰ ≈ 35%`, `0.9²⁰ ≈ 12%`. Fixes: (1) use fewer steps, and (2) verify/check every step.'
            }
          ]
        }
      ]
    },
    {
      id: 'sec-c',
      title: 'Section C — Architecture & Synthesis Long Answers',
      marksNote: '2 × 7 = 14 Marks',
      questions: [
        {
          num: 'Q15',
          marks: 7,
          topic: 'L18, L19 & L20 · Modern LLM Pipeline, Inference & Evaluation',
          prompt: 'Walk through the complete lifecycle and evaluation of a Modern LLM:',
          subparts: [
            {
              label: '(a) Trace `"The capital of France is"` through the 5 inference steps (Tokenize → Embed + Position → Attention × N → Unembed/Sample → Repeat). Contrast Static vs Contextual Embeddings on `"bank"`. (3 marks)',
              answer: '1. Split into subword token IDs; 2. Look up embedding vectors + add Positional Encoding; 3. Run N Transformer layers (Self-Attention + Feed-Forward) so tokens attend across the prompt; 4. Unembed to next-token probabilities (`Paris` high) and pick one token; 5. Append & repeat. Static gives `"bank"` one fixed vector; Contextual shifts it toward `"river"` or `"money"` using surrounding words.'
            },
            {
              label: '(b) Contrast Pre-training, Instruction Tuning (SFT), and RLHF—and compute approximate VRAM for a 70B model at inference. (2 marks)',
              answer: 'Pre-training (self-supervised next-token prediction) builds a Base Model with language & facts (~98% compute). SFT trains on `(Instruction → Answer)` examples. RLHF aligns human-preferred tone & safety (<2% compute). At ~2 bytes/param, a 70B model needs `~140 GB` fast GPU memory.'
            },
            {
              label: '(c) Explain "Swiss-Cheese Intelligence" (`"strawberry"` r-counting) and name 4 Benchmark Pitfalls (Saturation, Contamination, Teaching-to-test, Jagged ability). (2 marks)',
              answer: 'LLMs read subword tokens (`straw+berry`) and do fixed compute per token, leaving odd holes despite high fluency (fix: tools/code). Pitfalls: Saturation (>90% MMLU ceiling), Contamination (16% MMLU in LLaMA-2 train data), Teaching-to-test (Volkswagen emissions), and Jagged ability (Olympiad math yet fails counting `r`s).'
            }
          ]
        },
        {
          num: 'Q16',
          marks: 7,
          topic: 'L21 & L22 · The AI Landscape & From LLM to Harness (Software 3.0)',
          prompt: 'Design and analyze a production AI assistant for your college:',
          subparts: [
            {
              label: '(a) Place AI, ML, Deep Learning, Generative AI, LLMs, Stable Diffusion, and 1997 Deep Blue onto the Concentric AI Map, and distinguish Model vs Product vs Agent. (2.5 marks)',
              answer: '`LLM/Diffusion ⊂ GenAI ⊂ DL ⊂ ML ⊂ AI`. Deep Blue sits inside AI yet outside ML (hand-coded rules + search). Stable Diffusion denoises random noise step-by-step. Model = raw weights; Product = Model + UI + guardrails + memory (`ChatGPT ≠ GPT`); Agent = Product + tools + action loop.'
            },
            {
              label: '(b) A student asks about your 180-page academic regulations (Section 7.2 medical leave). Diagnose Knowledge vs Behaviour Gap and trace the Cheapest-First ladder + 2-phase RAG pipeline. (2.5 marks)',
              answer: 'Private college rules = **Knowledge Gap** (fix: supply facts, not just tone prompting). Ladder: Prompting (5 moves: specific, role/audience, examples, format) → Context Engineering → RAG. RAG: (1) Chunk & index 180 pages by meaning once; (2) Search top-3 chunks per query (Section 7.2, p.46) and answer strictly from retrieved text.'
            },
            {
              label: '(c) Trace the ReAct loop for `"weather in 2030 Commonwealth Games host city"`, explain MCP, and justify when to build a Workflow instead of an Agent. (2 marks)',
              answer: 'ReAct: Think ("need host city") → Act `search(...)` → Observe `"Ahmedabad"` → Think ("get weather") → Act `weather("Ahmedabad")` → Observe `"31°C"` → Reply. MCP standardizes how harnesses connect tools/data. Use a deterministic **Workflow** for predictable scheduled tasks (e.g., 6pm email summary) and an **Agent** only when steps must adapt dynamically (`Agent = Model + Harness`).'
            }
          ]
        }
      ]
    }
  ]
};
