// data/modules-part3.js
// Syllabus Lectures 16–22 (Research Road Part 1 & 2, Tokens/Embeddings/Attention, Transformers/LLMs, Evaluation, AI Landscape, Harness)
window.SAI_MODULES_PART3 = [
  {
    id: 'L16',
    lectureLabel: 'Lecture 16',
    part: 'Part III',
    partTitle: 'Foundations & Research Road to AI',
    title: 'Research Road to AI (Part 1)',
    topics: ['Research Paper', 'Research Road to AI', 'Turing: Computer', 'Shannon: Information Theory', 'Rosenblatt: The Perceptron', 'Minsky & Papert: AI Winter', 'Lamport: Time, Clocks and the Ordering of Events'],
    pdfLink: './pdfs/L16-Research-Road-to-AI-Part-1.pdf',
    sourceDeck: 'How AI Actually Works/S&AI Lecture 15 Notes.pdf & Worksheet.pdf',
    analogy: 'Imagine Raju’s pizza shop phone receiving 5,572 text messages: Turing’s machine follows rules on a tape to add 1 order; Shannon measures each pizza choice in yes/no bits; Rosenblatt’s perceptron nudges two weight dials after every spam mistake; Minsky & Papert show one straight line fails the 2-switch staircase light (XOR); and Lamport gives Amit and Bunty logical counters so orders stay ordered without trusting wall watches.',
    deepDive: [
      {
        heading: 'Paper 1 — Alan Turing (1936): On Computable Numbers & The Rule-Follower',
        body: 'Before 1936, a "computer" meant a human doing math. At age 24, Alan Turing defined mechanical step-by-step computation with an abstract machine containing **an unbounded tape of cells**, a **read/write head**, and a **finite table of rules** (state + symbol read → symbol written + move left/right + next state).',
        bullets: [
          '**Binary `+1` Tape Trace (`0 1 1` = 3 → `1 0 0` = 4):** Start in state `GO` at cell 1 (`0`): move right past `0` and `1` and `1` until hitting `blank`, step left entering `ADD`, flip `1→0` left, flip `1→0` left, flip `0→1` and `STOP`! Final tape `1 0 0` = 4 in 7 steps.',
          '**Universal Insight:** Neither you nor the tape needs to "understand" addition—changing the rule table lets the **same** general-purpose machine act as a calculator, camera, or chat app.'
        ],
        takeaway: 'Turing (1936) gave us the theoretical general-purpose rule-following computer.'
      },
      {
        heading: 'Paper 2 — Claude Shannon (1948): Information Theory & Bits as Surprise',
        body: 'In *A Mathematical Theory of Communication* (1948), Shannon quantified **information** using the **bit**: the answer to **one yes/no question** that cuts remaining possibilities in half.',
        bullets: [
          '**Raju’s Pizza Menu:** 8 pizzas (Margherita, Corn, Paneer, Mushroom, Onion, Olive, Chicken, Cheese-burst) need **3 yes/no bits** (`2³=8`). Add a 9th pizza and 3 bits aren’t enough—you jump to **4 bits** (`2⁴=16`). 2 pizzas need 1 bit; 16 pizzas need 4 bits.',
          '**Information = Surprise (5,572 SMS Stats):** Most common letters in 5,572 real texts: `e (10.7%), o (8.9%), t (8.5%), a (7.7%), i (6.9%), n (6.6%)`; after `q`, `u` appears **75%** of the time! Predictable letters carry almost no information, while surprising ones carry lots of bits (the basis of text compression and phone next-word prediction).'
        ],
        takeaway: '1 bit = 1 yes/no split; predictable events carry tiny information, surprising events carry high information.'
      },
      {
        heading: 'Paper 3 — Frank Rosenblatt (1958): The Perceptron & The Lazy Baseline',
        body: 'Rosenblatt built the first machine that learned its own rules from mistakes instead of having rules hard-coded. Raju’s spam perceptron uses two inputs (`D=1` if ≥5 digits, `L=1` if ≥100 letters), two dials (`w_D, w_L` starting at `0`), and fires `SPAM` when **`w_D·D + w_L·L ≥ 2`**:',
        bullets: [
          '**Learning Loop (`GUESS → CHECK → ADJUST → REPEAT`):** If it missed a spam, **add `+1`** to dials with input `1`. If it falsely flagged a real order, **subtract `−1`** from active dials. If right, change nothing.',
          '**5-Message Trace:** `M1 (1,1) SPAM` → score 0, wrong → dials `(1,1)`. `M2 (0,1) real` → score 1, right → `(1,1)`. `M3 (1,0) real` → score 1, right → `(1,1)`. `M4 (1,1) SPAM` → score 2 ≥ 2, right → `(1,1)`. `M5 (0,0) real` → score 0, right. Final learned rule: **`D AND L`**!',
          '**5,572-Message Confusion Check & Lazy Baseline:** Tested on all 5,572 texts: `597` true spam, `150` missed spam (`20.1%`), `37` false-blocked real orders (`0.77%`), `4,788` true real → **`5,385 / 5,572 = 96.6%` accuracy**. Wait! A **lazy phone** that calls *every* message real gets **`4,825 / 5,572 = 86.6%`**! Always ask for the lazy baseline before trusting any accuracy number.'
        ],
        takeaway: 'Perceptrons adjust dials on mistakes; never celebrate accuracy without comparing against the majority-class baseline (86.6%).'
      },
      {
        heading: 'Paper 4 — Minsky & Papert (1969): XOR, Straight-Line Limits & AI Winter',
        body: 'In *Perceptrons* (1969), Marvin Minsky and Seymour Papert proved geometrically what a **single** perceptron can and cannot learn:',
        bullets: [
          '**One Straight Cut:** A 2-input perceptron draws **one straight line** on the square. It separates `D AND L` (`(1,1)` vs the other 3 corners) easily.',
          '**The Staircase Light (XOR) Wall:** With 2 switches (downstairs `A`, upstairs `B`), the bulb is ON when **exactly one** switch is up: `(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0`. The two ON corners sit diagonally opposite each other—**no single straight line** can separate them!',
          '**Two Layers & AI Winter:** Two straight lines (a **2-layer** network feeding a 3rd unit) solve XOR easily, yet nobody knew how to train multi-layer weights effectively until 1986. Funding and optimism cooled for ~17 years (**First AI Winter**).'
        ],
        takeaway: 'XOR breaks single perceptrons; solving it required multi-layer networks (and later Backpropagation).'
      },
      {
        heading: 'Paper 5 — Leslie Lamport (1978): Logical Clocks & Causal Ordering',
        body: 'Amit (counter) and Bunty (phone) take pizza orders in separate notebooks; Amit’s wristwatch is 4 minutes fast. Neither physical clock—nor internet watch syncing (due to drift and delays)—guarantees which order truly happened first:',
        bullets: [
          '**Lamport’s Rule:** Each node keeps an integer counter ticking `+1` on every local event. Every slip/message carries the sender’s counter `t_msg`. Upon receiving it, the receiver sets **`C_new = max(C_local, t_msg) + 1`**.',
          '**Trace:** Amit takes Order 1 (`clk=1`), Order 2 (`clk=2`), sends slip (`3`) to Bunty (who took Order A at `clk=1`). Bunty jumps to `max(1, 3) + 1 = 4`, then Order B gets `5`. Order 2 (`2`) is guaranteed before Order B (`5`), while Order 1 (`1`) and Order A (`1`) with no message between them are **concurrent**.',
          '**Connection to AI:** Thousands of GPUs training one AI model coordinate updates without relying on synchronized physical wall clocks.'
        ],
        takeaway: 'Logical clocks guarantee causal ordering (`send < receive`) across distributed computers without shared physical clocks.'
      }
    ],
    formulas: [
      {
        name: 'Perceptron Update & Lamport Logical Clock Rule',
        expr: 'Fire if (w_D·D + w_L·L ≥ θ)   |   Shannon bits = log₂(choices)   |   C_new = max(C_local, t_received) + 1',
        symbols: [
          'Turing (1936): Tape + Read/Write Head + Finite Rule Table (general-purpose rule-follower)',
          'Shannon (1948): 1 bit = 1 yes/no question; 8 pizzas → 3 bits, 9 pizzas → 4 bits; rare = high surprise',
          'Rosenblatt (1958): Perceptron updates dials on mistake (+1 if missed fire, −1 if false fire)',
          'Minsky & Papert (1969): Single perceptron = 1 straight line → fails XOR → First AI Winter (~17 yrs)',
          'Lamport (1978): Logical counter ticks +1 per event; on slip/message arrival, max(local, slip)+1'
        ],
        whenToUse: [
          'Tracing Turing machine tape steps, Shannon binary questions, Perceptron weight updates, and Lamport causal ordering.',
          'Checking baseline accuracy before celebrating (4,825/5,572 = 86.6% lazy baseline vs 96.6% perceptron!).'
        ],
        whenNotToUse: [
          'Never use a single-layer perceptron on non-linearly separable data like XOR.'
        ],
        whyItWorks: 'Together these 5 papers establish computation (1936), digital encoding (1948), weight-based learning (1958), the multi-layer motivation (1969), and distributed coordination (1978).'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="24" y="28" width="122" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="85" y="50" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">1. Turing 1936</text>
      <text x="85" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Tape + Head</text>
      <text x="85" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">+ Rule Table</text>
      <text x="85" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Rule-follower</text>
      <rect x="158" y="28" width="122" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="219" y="50" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">2. Shannon 1948</text>
      <text x="219" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Bit = Yes/No</text>
      <text x="219" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">8 pizzas = 3 bits</text>
      <text x="219" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Info = Surprise</text>
      <rect x="292" y="28" width="132" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="358" y="50" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">3. Rosenblatt 58</text>
      <text x="358" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Guess → Check</text>
      <text x="358" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">→ Adjust Dials</text>
      <text x="358" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="9">1 straight line</text>
      <rect x="436" y="28" width="128" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="500" y="50" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">4. Minsky 1969</text>
      <text x="500" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">XOR fails 1 line!</text>
      <text x="500" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Needs 2+ layers</text>
      <text x="500" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="9">1st AI Winter</text>
      <rect x="576" y="28" width="120" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="636" y="50" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">5. Lamport 1978</text>
      <text x="636" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Logical Clocks</text>
      <text x="636" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">max(c, t) + 1</text>
      <text x="636" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Causal ordering</text>
    </svg>`,
    traceTable: {
      caption: 'Raju’s Perceptron 5-Message Training Trace (D≥5 digits, L≥100 chars, Fire if score ≥ 2)',
      headers: ['Msg', '(D, L) & Truth', 'Dials Before', 'Score & Fires?', 'Right?', 'Dials After'],
      rows: [
        ['M1', '(1, 1) SPAM', '(0, 0)', '0 → No', 'Wrong (add +1,+1)', '(1, 1)'],
        ['M2', '(0, 1) real', '(1, 1)', '1 → No', 'Right (no change)', '(1, 1)'],
        ['M3', '(1, 0) real', '(1, 1)', '1 → No', 'Right (no change)', '(1, 1)'],
        ['M4', '(1, 1) SPAM', '(1, 1)', '2 → YES', 'Right (no change)', '(1, 1)'],
        ['M5', '(0, 0) real', '(1, 1)', '0 → No', 'Right → Rule: D AND L', '(1, 1)']
      ]
    },
    workedExample: {
      title: 'Lamport Logical Clock Trace & Baseline Check on 5,572 Messages',
      prompt: '(a) Amit takes Order 1 (clk=1), Order 2 (clk=2), sends a slip at clk=3 to Bunty (whose local clk=1 after Order A). What is Bunty’s clock on receiving the slip? (b) Why should Raju question "96.6% accuracy" on the 5,572-message dataset?',
      hint: 'Apply `max(local, slip) + 1`; compute what a lazy model saying "always real" scores (4,825 real out of 5,572).',
      steps: [
        'Bunty’s clock on slip arrival: `max(1, 3) + 1 = 4`. So Amit’s send (3) < Bunty’s receive (4) is guaranteed, while Order 1 (1) and Order A (1) with no message between them are concurrent.',
        'In the 5,572 messages, 4,825 are real and 747 are spam.',
        'A lazy model predicting "always real" already gets `4825 / 5572 = 86.6%` accuracy! And the perceptron still misses 150/747 (~20.1%) spam messages.'
      ],
      solution: '(a) Bunty’s clock becomes 4. (b) Always compare against the lazy baseline (86.6%) and check class errors (20% spam missed).',
      sanityCheck: '597 + 4,788 = 5,385 right → `5385 / 5572 = 96.6%`; `37 / 4825 = 0.77%` false alarm.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Raju’s menu has 8 pizzas (3 yes/no bits). He adds a 9th pizza. Why does 1 extra pizza require a whole extra bit?',
        hint: 'Check 2³ vs 2⁴.',
        steps: ['3 yes/no bits distinguish at most `2³ = 8` items.', '9 items exceed 8, so 3 bits cannot uniquely identify the 9th.', 'You must move to 4 bits (`2⁴ = 16` slots).'],
        solution: '3 bits only encode 8 choices (`2³=8`); 9 items require 4 bits (`2⁴=16`).',
        sanityCheck: 'For 16 pizzas you still need 4 bits; for 2 pizzas only 1 bit.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Why can’t a single perceptron learn the XOR truth table `(0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0`?',
        hint: 'Plot the 4 corners of a unit square and try separating diagonals with one straight line.',
        steps: ['A single perceptron computes `w₁x₁ + w₂x₂ ≥ θ`, which is geometrically ONE straight line.', 'On the square, the two ON corners `(0,1)` and `(1,0)` sit diagonally opposite each other, separated by the OFF corners `(0,0)` and `(1,1)`.', 'No single straight line can separate diagonal opposites—two lines (a 2-layer network) are required.'],
        solution: 'XOR points are not linearly separable; one straight line cannot divide diagonally opposite corners.',
        sanityCheck: 'Notice Minsky & Papert (1969) didn’t say neural nets were impossible—they showed *single-layer* perceptrons hit this wall.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Dev says: "Just sync Amit and Bunty’s watches via the internet every morning—then we don’t need Lamport logical clocks." Agree or disagree?',
        hint: 'Think clock drift, network delay, and what Lamport clocks actually guarantee.',
        steps: ['Disagree: physical clocks drift by milliseconds/seconds and network sync isn’t exact across thousands of distributed nodes.', 'Even a 10 ms skew can invert cause-and-effect timestamps when messages cross between servers.', 'Lamport logical clocks guarantee causal ordering (`send < receive`) purely via message counters, independent of physical time.'],
        solution: 'Disagree—physical clocks drift and cannot guarantee causal ordering across distributed nodes; Lamport counters guarantee `send < receive`.',
        sanityCheck: 'Events with no message chain between them are concurrent (no true causal order exists).'
      }
    ],
    traps: [
      'Believing Minsky & Papert (1969) proved multi-layer networks can’t solve XOR — they proved a *single* perceptron can’t.',
      'Assuming a Lamport clock measures real physical seconds — it is purely a causal event counter.',
      'Celebrating "96.6% accuracy" without checking the majority-class lazy baseline (86.6%) and missed spam rate (20%).'
    ],
    cram: {
      intuition: 'Papers 1–5 (1936–1978) built computation, bits, weight learning, exposed the XOR linear limit, and solved distributed ordering.',
      keyRules: [
        'Turing (36): tape+head+rules; Shannon (48): 1 bit = 1 yes/no question, rare = high info.',
        'Rosenblatt (58): Perceptron updates dials on mistakes; check lazy baseline first!',
        'Minsky & Papert (69): 1 line fails XOR → AI Winter; Lamport (78): `max(local, msg) + 1`.'
      ],
      limits: 'Single perceptron = straight line only; physical clocks cannot replace logical causal counters.',
      checklist: ['Trace Turing adder & Perceptron', 'Explain 8→9 pizza bit jump', 'Explain XOR vs 2 layers', 'Compute Lamport clock updates']
    }
  },
  {
    id: 'L17',
    lectureLabel: 'Lecture 17',
    part: 'Part III',
    partTitle: 'Foundations & Research Road to AI',
    title: 'Research Road to AI (Part 2)',
    topics: ['Hinton: Artificial Learning', 'Page & Brin: The Google', 'Hinton: Deep Neural Network', 'Attention Is All You Need', 'Scaling Laws'],
    pdfLink: './pdfs/L17-Research-Road-to-AI-Part-2.pdf',
    sourceDeck: 'How AI Actually Works/Lecture 16/Lecture 16 Notes.pdf & student-worksheet.pdf',
    analogy: 'Six months later, Raju’s shop goes online: Backpropagation shares blame backward through a 3-layer helper team (`share × share`); PageRank counts *who* recommends your pizza shop rather than fake link counts; AlexNet pairs deep layers + 1.2M photos + gaming GPUs to spot burnt crust; Attention lets `"it"` vote on `"pizza"` vs `"box"`; and GPT-3 learns new tasks from two examples in the prompt!',
    deepDive: [
      {
        heading: 'Paper 6 — Rumelhart, Hinton & Williams (1986): Backpropagation',
        body: 'How do you train a multi-layer network when the final answer is wrong? In Raju’s 3-helper team, Helper A (digits) gives **3**, Helper B (length) gives **0**, Helper C (FREE/WIN) gives **1**; the boss sums `3 + 0 + 1 = 4 ≥ 2` and wrongly marks a real order (`"call 98765 43210"`) as SPAM:',
        bullets: [
          '**Share Blame Backward:** A contributed `3/4` (75%) of the wrong score, C contributed `1/4` (25%), and B contributed `0/4` (0%)—so A changes most and B doesn’t change. In a 3-layer team, if the boss blames A with `3/4` and two junior helpers fed A `2` and `6` points (`8` total), Junior 1 gets `(3/4)×(2/8) = 3/16` and Junior 2 gets `(3/4)×(6/8) = 9/16`!',
          '**Two Separate Steps:** **Backpropagation** computes each weight’s share of the error backward (`PREDICT → COMPARE → WORK BACKWARD`); **Gradient Descent** uses those shares to nudge weights downhill (`ADJUST → REPEAT`).',
          '**Learned Representations:** Middle layers invent their own features (edges → shapes) automatically from examples—thawing the 17-year AI winter!'
        ],
        takeaway: 'Backpropagation sends error blame backward layer-by-layer (`share × share`), making deep networks trainable.'
      },
      {
        heading: 'Paper 7 — Page & Brin (1998): PageRank & Organising Web Text',
        body: 'Google didn’t taste Raju’s pizza—it ranked websites using **PageRank** (*The Anatomy of a Large-Scale Hypertextual Web Search Engine*):',
        bullets: [
          '**Links as Weighted Votes:** Every link from page X to Y is a vote—and **votes from important pages count for more**. In the 4-shop graph (`A→C, B→C, C→D, D→C`, everyone starts with `1` pt): Round 1 gives `A=0, B=0, C=3, D=1` (C leads). Round 2 passes Round 1 points: A & B give `0`, D gives `1` to C, and C gives **`3` to D** → **`D=3, C=1`**! Raju (D) wins with only ONE link because it came from important C!',
          '**Why Fake Websites Fail:** Creating 100 zero-authority fake sites linking to yourself adds virtually no PageRank weight.',
          '**Connection to AI:** PageRank itself ranks web pages (it doesn’t train LLMs), yet organizing the exploding World Wide Web created the massive cleaned, deduplicated digital text corpus modern LLMs train on.'
        ],
        takeaway: 'PageRank weights recommendations by sender importance; the organized web later fed LLM pre-training.'
      },
      {
        heading: 'Paper 8 — Krizhevsky, Sutskever & Hinton (2012): AlexNet & The GPU Moment',
        body: 'A photo is just a grid of pixel numbers: a tiny `7×7` oven icon is `49` numbers, and a `1,000 × 1,000` RGB camera photo is **`3,000,000` numbers**. Why did deep vision networks explode in **2012** instead of 1986?',
        bullets: [
          '**Three Ingredients Together:** Deep multi-layer CNN (**AlexNet**) + **1.2 million labeled ImageNet photos** + **2 gaming GPUs** executing millions of additions in parallel.',
          '**The 2012 Breakthrough:** Top-5 ImageNet error dropped from **~26%** (2011 hand-crafted features on CPUs) down to **~15%** in 2012—an overnight revolution proving old algorithms (backprop) soar once big data and parallel GPUs arrive.'
        ],
        takeaway: '2012 Deep Learning Recipe = Deep Layers + Big Labeled Data (ImageNet) + Parallel GPU Compute.'
      },
      {
        heading: 'Paper 9 — Vaswani et al. (2017): Attention Is All You Need',
        body: 'Compare two sentences differing by one word: *"The pizza didn’t fit in the box because it was too **big**"* (`it = pizza`) vs. *"because it was too **small**"* (`it = box`):',
        bullets: [
          '**Self-Attention:** Every word looks at every other word in the sentence **all at once in parallel** and assigns relevance points (`"it"` attends strongly to `"pizza"` vs `"box"` and `"big"`/`"small"`).',
          '**Why Transformers Beat Sequential Readers:** Older RNNs read left-to-right one word at a time and forgot early context by the end. Transformers process the whole sentence simultaneously—forming the **`T` in GPT**.'
        ],
        takeaway: 'Attention lets words vote on relevance across the entire sentence in parallel (echoing PageRank’s "votes"!).'
      },
      {
        heading: 'Paper 10 — Brown et al. (2020): Scaling Laws, GPT-3 & Few-Shot Learning',
        body: 'Combining the Transformer (2017) + web text (1998) + backprop (1986) + thousands of GPUs (2012) at **175 billion parameters** (~87.5 billion× larger than Raju’s 2-dial perceptron!) demonstrated **Scaling Laws** in action with **GPT-3**: scaling model size, dataset size, and compute together unlocked general capabilities without task-specific retraining:',
        bullets: [
          '**Few-Shot Learning:** Show 2 prompt examples with zero retraining (`cat→tac, dog→god, bird→drib`; `Margherita large→ML, Paneer small→PS, Corn large→CL`) and GPT-3 infers the pattern in-context!',
          '**Training vs. Prompting:** Training adjusts weights across huge datasets; Prompting keeps weights **frozen** and steers output via context.',
          '**Ambiguity & Fluency Trap:** Two examples (`1→1, 2→4, 3→?`) fit multiple rules (`n²→9`, `2^(n−1)→4`, `3n−2→7`). And **fluent ≠ correct**—next-token skill alone doesn’t mean true human understanding.'
        ],
        takeaway: 'Scale turned one next-token Transformer into a general few-shot task solver—without changing weights per prompt.'
      }
    ],
    formulas: [
      {
        name: 'Backpropagation Blame Sharing & The 2012 Deep Learning Recipe',
        expr: 'Blame(junior) = Blame(boss→parent) × Share(junior→parent)   |   Deep Learning = Deep Layers + Big Labeled Data + GPUs',
        symbols: [
          'Paper 6 (1986, Rumelhart, Hinton, Williams): Backpropagation computes each weight’s share of output error backward',
          'Gradient Descent: nudges each weight downhill based on backpropagation’s blame shares',
          'Paper 7 (1998, Page & Brin): PageRank ("a link is a vote"; votes from important pages weigh more)',
          'Paper 8 (2012, Krizhevsky, Sutskever, Hinton): AlexNet on ImageNet cut top-5 error 26% → 15% using 2 GPUs',
          'Paper 9 (2017, Vaswani et al.): Attention Is All You Need — parallel self-attention across all words',
          'Paper 10 (2020, Brown et al.): GPT-3 (175B params) — Few-Shot Learning via prompt without retraining weights'
        ],
        whenToUse: [
          'Tracing credit/blame assignment backward across multi-layer networks.',
          'Computing 2-round PageRank vote shifts and explaining how Scale + Attention unlocked Few-Shot Learning.'
        ],
        whenNotToUse: [
          'Remember Few-Shot Learning in a prompt does NOT update the model’s weights—unlike backpropagation training.'
        ],
        whyItWorks: 'Backprop solved Minsky & Papert’s 1969 training puzzle; the web supplied massive data; GPUs supplied parallel compute; Attention handled long-range language context.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="22" y="28" width="124" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="84" y="50" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">6. Backprop 1986</text>
      <text x="84" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Blame flows</text>
      <text x="84" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">backward layer</text>
      <text x="84" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="10">by layer</text>
      <rect x="158" y="28" width="124" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="220" y="50" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">7. PageRank 98</text>
      <text x="220" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Link = Vote</text>
      <text x="220" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Important voters</text>
      <text x="220" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="10">count more</text>
      <rect x="294" y="28" width="128" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="358" y="50" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">8. AlexNet 2012</text>
      <text x="358" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">1.2M photos</text>
      <text x="358" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">+ 2 Gaming GPUs</text>
      <text x="358" y="104" text-anchor="middle" fill="var(--svg-green)" font-size="10">26% → 15% err</text>
      <rect x="434" y="28" width="128" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="498" y="50" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">9. Attention 17</text>
      <text x="498" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">All words look</text>
      <text x="498" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">at all words</text>
      <text x="498" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="10">in parallel</text>
      <rect x="574" y="28" width="124" height="118" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="636" y="50" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">10. GPT-3 2020</text>
      <text x="636" y="72" text-anchor="middle" fill="var(--svg-ink)" font-size="10">175B params</text>
      <text x="636" y="88" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Few-shot tasks</text>
      <text x="636" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="10">via prompt</text>
    </svg>`,
    traceTable: {
      caption: 'PageRank 2-Round Vote Trace (A→C, B→C, C→D, D→C from Worksheet)',
      headers: ['Shop', 'Start Points', 'Round 1 Received', 'Round 2 Received (Passes R1 points)'],
      rows: [
        ['A (Pizza Hub)', '1', '0', '0'],
        ['B (Dominik’s)', '1', '0', '0'],
        ['C (Slice House)', '1', '3 (from A, B, D) ← R1 Winner', '1 (from D only)'],
        ['D (Raju’s Pizza)', '1', '1 (from C only)', '3 (from C!) ← R2 Winner!']
      ]
    },
    workedExample: {
      title: 'Computing Junior Helper Blame in Backpropagation + Few-Shot Ambiguity',
      prompt: '(a) The boss assigns Helper A ¾ of a mistake. Helper A was fed by two junior helpers contributing 2 points and 6 points (total 8). What share of the WHOLE mistake does each junior receive? (b) Give two rules fitting `1→1, 2→4, 3→?`.',
      hint: 'Multiply `share × share` for backprop; test squaring vs linear/exponential rules for `1→1, 2→4`.',
      steps: [
        'Junior 1 share of A = `2 / 8 = 1/4`. Total blame = `(3/4) × (1/4) = 3/16` (18.75%).',
        'Junior 2 share of A = `6 / 8 = 3/4`. Total blame = `(3/4) × (3/4) = 9/16` (56.25%). Notice `3/16 + 9/16 = 12/16 = 3/4`!',
        'Few-shot ambiguity: Rule `n²` gives `3 → 9`; Rule `3n − 2` gives `3 → 7`; Rule `2^(n−1)` gives `3 → 4`. Two examples can fit multiple rules!'
      ],
      solution: '(a) Junior 1 = `3/16`, Junior 2 = `9/16`. (b) Multiple valid patterns (`n²→9`, `2^(n−1)→4`, `3n−2→7`) fit the same 2 examples.',
      sanityCheck: 'Always verify junior shares sum back to their parent’s share (`3/16 + 9/16 = 3/4`).'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'In Raju’s oven camera (`1,000 × 1,000` pixels with 3 colors per pixel), how many numbers make up ONE photo?',
        hint: 'Multiply `width × height × 3`.',
        steps: ['1,000 × 1,000 = 1,000,000 pixels.', 'Each pixel has 3 RGB values → `3,000,000` numbers per photo.'],
        solution: '3,000,000 (3 million) numbers per photo.',
        sanityCheck: 'A tiny 7×7 grayscale grid already has 49 numbers.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Raju says: "I’ll create 100 fake websites all linking to Raju’s Pizza so PageRank puts me #1." Why does that fail?',
        hint: 'What determines the weight of a PageRank vote?',
        steps: ['In PageRank, a link’s value depends on the importance of the page giving the link.', '100 brand-new fake websites with zero incoming links from respected sites carry almost zero importance.', 'As seen in Round 2 above, ONE vote from a high-importance node (C) beats many weak votes.'],
        solution: 'Disagree—PageRank weights links by the rank/authority of the linking page, so 100 zero-authority fake pages carry negligible weight.',
        sanityCheck: 'This exact idea—"votes from important items"—mirrors Attention weights too!'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Contrast what happens to a model’s internal numbers during Backpropagation Training (1986) vs Few-Shot Prompting (GPT-3, 2020).',
        hint: 'Do weights change when you paste `cat→tac, dog→god, bird→?` into ChatGPT?',
        steps: ['During Training (Backpropagation + Gradient Descent), the model compares predictions to truth and permanently updates its billions of weights.', 'During Few-Shot Prompting (`cat→tac, dog→god, bird→?`), weights stay 100% frozen; the examples sit only in the prompt context for that single response.'],
        solution: 'Training updates weights via backpropagation; few-shot prompting steers behaviour in-context with weights completely frozen.',
        sanityCheck: 'GPT-3 has 175 billion parameters vs 2 parameters on Raju’s worksheet perceptron (~87.5 billion times larger!).'
      }
    ],
    traps: [
      'Thinking deep learning took off in 2012 because backpropagation was newly invented — backprop was 1986; 2012 added ImageNet (1.2M labels) + GPUs.',
      'Assuming every helper changes equally when a multi-layer network makes an error — blame is weighted by contribution (`share × share`).',
      'Thinking few-shot prompting retrains the model’s weights — weights remain frozen during inference.'
    ],
    cram: {
      intuition: 'Papers 6–10 thawed the AI winter via Backprop (86), web-scale text (98), GPUs/AlexNet (12), Attention (17), and GPT-3 scale (20).',
      keyRules: [
        'Backprop (1986): `Predict → Compare → Work Backward (share×share) → Adjust → Repeat`.',
        'PageRank (1998): importance = votes from important pages; Web = future LLM training text.',
        'AlexNet (2012): 26% → 15% ImageNet error; Attention (2017): parallel word relationships; GPT-3 (2020): 175B few-shot.'
      ],
      limits: 'Fluency from scale ≠ genuine understanding; 2 few-shot examples can still be ambiguous.',
      checklist: ['Compute backprop share×share', 'Trace PageRank rounds 1 & 2', 'Name 3 AlexNet pillars', 'Contrast training vs few-shot']
    }
  },
  {
    id: 'L18',
    lectureLabel: 'Lecture 18',
    part: 'Part IV',
    partTitle: 'Modern LLMs, Evaluation & AI Systems',
    title: 'Tokens, Embeddings and Attention',
    topics: ['Tokens', 'Embeddings', 'Static and Contextual Embeddings', 'Context Length', 'Vocabulary of AI', 'Embedding Length', 'Attention'],
    pdfLink: './pdfs/L18-Tokens-Embeddings-and-Attention.pdf',
    sourceDeck: '13th - Tokens, Embeddings and Attention.pdf (Inside the Modern LLM pp. 1–88)',
    analogy: 'An LLM can’t read raw letters like "c-a-t" directly—it breaks text into puzzle pieces (Tokens, like `un | believe | able`), looks up each piece’s GPS pin on a meaning map (Static Embedding), lets every word chat with every other word at once (Self-Attention) to move `"bank"` near `"river"` or `"money"` (Contextual Embedding), and tags seat numbers (Positional Encoding) so `"Dog bites man"` isn’t confused with `"Man bites dog"`.',
    deepDive: [
      {
        heading: 'What Is an LLM? & Why Subword Tokens Beat Letters or Whole Words',
        body: 'Demis Hassabis defines intelligence as converting unstructured information into useful, actionable knowledge. A **Large Language Model (LLM)** is a huge Transformer neural network trained on books, websites, articles, code, and conversations to do **one core task: predict the next token** (`The sun rises in the ___ → east`). Because computers only understand numbers, text is tokenized first:',
        bullets: [
          '**Letters (`u|n|b|e|l|i...`):** Too small—carry little meaning individually and make sequences overly long.',
          '**Whole Words (`unbelievable`):** Too many—vocabulary explodes across plurals, rare words, and typos.',
          '**Subword Tokens (`un | believe | able`):** Just right! Compact fixed list (**Vocabulary**) where every token gets a **Token ID** (`cat → #4921`, `pizza → #18374`, `ing → #287`, `Newton → #39120`).'
        ],
        takeaway: 'Tokens are the Goldilocks chunk size—compact enough to store, flexible enough to build any new word.'
      },
      {
        heading: 'Embeddings, Semantic Maps & Static vs. Contextual Embeddings',
        body: 'A Token ID (`king → 7615`) is just an arbitrary label. The model looks up that ID’s **Embedding**: a numerical vector (`[0.12, −0.83, 0.55, …]`) plotting meaning on a high-dimensional map where **distance = similarity** and **direction = relationships** (`cat`/`kitten`, `king`/`queen`, `doctor`/`hospital`, `teacher`/`classroom` stay close; `banana`/`airplane` stay far apart):',
        bullets: [
          '**Static Embedding:** Gives a token the exact same fixed starting vector every time it appears.',
          '**Contextual Embedding:** Compare *"She deposited money in the **bank**"* vs. *"The boy sat near the **river bank**"*. Starting from the same static vector, the model reads surrounding words and moves `"bank"` to the **money** region or **river** region!'
        ],
        takeaway: 'Static embeddings give a starting pin; Contextual embeddings adjust that pin using surrounding words.'
      },
      {
        heading: 'One Model, Three Distinct "Sizes"',
        body: 'Never mix up these three numbers when reading LLM specs:',
        bullets: [
          '**1. Vocabulary Size:** Total distinct tokens in the tokenizer (Llama 2: `32,000`; GPT-2: `50,257`; GPT-4: `~100,000`; Llama 3: `128,256`).',
          '**2. Context Length (Context Window):** Maximum tokens processed in one pass—**input prompt + generated output tokens SHARE this limit** (GPT-2: `1,024`; today: `8k–200k` up to `1M+`).',
          '**3. Embedding Length:** Dimensions (numbers) inside each token’s vector (typically hundreds to thousands).'
        ],
        takeaway: 'Input + output share the Context Window; Vocab Size counts tokenizer pieces; Embedding Length counts vector numbers.'
      },
      {
        heading: 'Self-Attention, Auto-Regressive vs. Masked, Positional Encoding & Generation Loop',
        body: 'Older sequential RNNs read `word 1 → word 2 → word 3` left-to-right, squeezing old clues out (failing *"I grew up in France, and after many years abroad, I still speak fluent ___"*). **Transformers (Vaswani et al., 2017)** fix this completely:',
        bullets: [
          '**Self-Attention:** In *"The animal didn’t cross the street because **it** was too tired"*, `"it"` looks directly at all tokens simultaneously and pulls high relevance from `"animal"` and `"tired"`.',
          '**Auto-Regressive (GPT-style) vs. Masked (BERT-style):** Both train by predicting hidden text—**Auto-regressive** predicts forward from prior words only (`I love pizza because it is → tasty`, best for chat/code/stories); **Masked** uses words on *both* sides (`I love [MASK] because it is tasty`, best for search/classification/sentiment).',
          '**Positional Encoding:** Because Transformers process all tokens in parallel, they lack inherent order—adding positional vectors prevents **`"Dog bites man"`** from collapsing into **`"Man bites dog"`**.',
          '**The 5-Step Generation Loop:** Read previous tokens → pass through `[Embed + Pos]` & `N` `[Self-Attention + Feed-Forward]` layers → compute next-token probabilities (`Paris` high) → pick 1 token → append and repeat (**probabilistic prediction, not deterministic recall**).'
        ],
        takeaway: 'Embeddings give meaning, Positional Encoding gives order, Self-Attention builds context, and the loop generates 1 probable token at a time.'
      }
    ],
    formulas: [
      {
        name: 'The Three LLM Sizes & Transformer Processing Pipeline',
        expr: 'Text → Tokens (Vocab IDs) → Static Embedding + Positional Encoding → [Self-Attention + Feed-Forward] × N Layers → Next-Token Probs',
        symbols: [
          'Vocabulary Size (V): distinct tokens in tokenizer (GPT-2: 50,257; Llama 3: 128,256)',
          'Context Length (L): max input + output tokens processed in one pass (1K to 1M+)',
          'Embedding Length (d): numbers per token vector (hundreds to thousands of dimensions)',
          'Static vs Contextual Embedding: fixed lookup vector vs context-updated meaning ("river bank" vs "money bank")',
          'Auto-regressive (GPT) vs Masked (BERT): predicts next token left-to-right vs fills `[MASK]` using both sides'
        ],
        whenToUse: [
          'Explaining why subword tokens beat single characters (too small/long) and whole words (vocabulary explosion).',
          'Explaining why Transformers beat RNNs (parallel processing + no squeezing long-distance memory).'
        ],
        whenNotToUse: [
          'Never assume an LLM reads character-by-character—tokenization explains why counting letters in `"strawberry"` can trip it up!'
        ],
        whyItWorks: 'Self-attention connects distant clues (`"I grew up in France... speak fluent ___"`) directly in parallel, while positional encoding preserves word order.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="22" y="42" width="115" height="68" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="79" y="66" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">1. Tokenise</text>
      <text x="79" y="85" text-anchor="middle" fill="var(--svg-ink)" font-size="10" font-family="monospace">un|believe|able</text>
      <text x="79" y="100" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Token IDs</text>
      <path d="M141 76 L163 76" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="167" y="42" width="138" height="68" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="236" y="64" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">2. Embed + Pos</text>
      <text x="236" y="83" text-anchor="middle" fill="var(--svg-ink)" font-size="10">[0.12, -0.83, …]</text>
      <text x="236" y="99" text-anchor="middle" fill="var(--svg-muted)" font-size="9">+ Order vector</text>
      <path d="M309 76 L331 76" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="335" y="34" width="175" height="84" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="422" y="58" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">3. Self-Attention × N</text>
      <text x="422" y="77" text-anchor="middle" fill="var(--svg-ink)" font-size="10">All tokens attend in</text>
      <text x="422" y="93" text-anchor="middle" fill="var(--svg-ink)" font-size="10">parallel → Contextual</text>
      <text x="422" y="108" text-anchor="middle" fill="var(--svg-muted)" font-size="9">+ Feed-Forward layer</text>
      <path d="M514 76 L536 76" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="540" y="42" width="155" height="68" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="617" y="64" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">4. Next Token</text>
      <text x="617" y="83" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Pick probable token</text>
      <text x="617" y="99" text-anchor="middle" fill="var(--svg-muted)" font-size="9">&amp; append → repeat</text>
      <text x="360" y="146" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Positional Encoding ensures "Dog bites man" ≠ "Man bites dog" under parallel attention.</text>
    </svg>`,
    traceTable: {
      caption: 'Auto-Regressive (GPT) vs Masked (BERT) & The Three Model Sizes',
      headers: ['Concept', 'Definition / Style', 'Concrete Example from Lecture'],
      rows: [
        ['Tokens', 'Subword chunks (Goldilocks zone between letters & whole words)', '`un | believe | able`, `cat → #4921`'],
        ['Vocab / Context / Embed', 'Distinct tokens / Max pass tokens / Vector length', 'GPT-2: V=50,257, L=1,024; Llama 3: V=128,256'],
        ['Auto-regressive (GPT)', 'Predicts next token forward using past words only', '`I love pizza because it is → tasty` (chat/code)'],
        ['Masked (BERT)', 'Fills `[MASK]` using words on BOTH left and right', '`I love [MASK] because it is tasty` (search/classify)']
      ]
    },
    workedExample: {
      title: 'Why Positional Encoding & Self-Attention Both Matter Together',
      prompt: '(a) In "The animal didn’t cross the street because it was too tired", how does Self-Attention resolve "it"? (b) Why would a Transformer without Positional Encoding treat "Dog bites man" and "Man bites dog" identically?',
      hint: 'Parallel processing sees a bag of tokens unless positions are tagged.',
      steps: [
        'Self-Attention lets `"it"` score relevance against every word in the sentence simultaneously, placing high attention weight on `"animal"` and `"tired"` rather than `"street"`.',
        'Because Transformers process all tokens in parallel (unlike sequential left-to-right RNNs), there is no built-in sense of word order.',
        'Adding Positional Encoding vectors to token embeddings distinguishes position 1 from position 3, separating "Dog bites man" from "Man bites dog".'
      ],
      solution: '(a) Self-attention links "it" directly to "animal"+"tired". (b) Parallel attention has no built-in sequence order without positional encoding.',
      sanityCheck: 'Embeddings give meaning; Positional Encoding gives sequence!'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Why don’t LLMs split text strictly into individual letters OR strictly into whole dictionary words?',
        hint: 'Think sequence length vs vocabulary explosion (`unbelievable`).',
        steps: ['Letters are too small: each letter carries little meaning and sequences become very long.', 'Whole words are too many: vocabulary explodes with plurals, rare words, and typos.', 'Subword tokens (`un | believe | able`) balance compact vocabulary with flexible recombination.'],
        solution: 'Tokens are the Goldilocks middle ground: meaningful chunks without an unmanageably huge vocabulary.',
        sanityCheck: 'Input tokens + generated output tokens share the same Context Length budget!'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Compare Static Embeddings vs Contextual Embeddings using the word `"bank"`.',
        hint: '"She deposited money in the bank" vs "The boy sat near the river bank."',
        steps: ['Lookup assigns `"bank"` one fixed starting vector (Static Embedding) regardless of sentence.', 'Attention reads surrounding words (`money`/`deposited` vs `river`) and updates the vector into two distinct Contextual Embeddings.', 'In the semantic map, similar meanings sit closer together (`doctor`/`hospital`, `teacher`/`classroom`).'],
        solution: 'Static embedding gives `"bank"` a fixed initial vector; contextual embedding shifts that vector based on surrounding words via attention.',
        sanityCheck: 'Token ID #4921 is just an arbitrary label; the embedding vector carries meaning.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Why did Vaswani et al.’s 2017 Transformer replace RNNs for long-range tasks like `"I grew up in France, and after many years abroad, I still speak fluent ___"`?',
        hint: 'Sequential memory bottleneck vs direct parallel self-attention.',
        steps: ['RNNs read word-by-word (`w₁ → w₂ → w₃`) squeezing the past into one small memory state—by the end, `"France"` gets squeezed out.', 'Transformers read all tokens in parallel and let the blank directly attend to `"France"` regardless of distance.', 'Parallel training also scales across thousands of GPUs cleanly.'],
        solution: 'Transformers eliminate RNN sequential forgetting and enable massive GPU parallelism via direct token-to-token self-attention.',
        sanityCheck: 'Next-token generation is probabilistic prediction, not deterministic recall.'
      }
    ],
    traps: [
      'Thinking Context Length only counts your input prompt — input tokens + generated output tokens SHARE the context window limit.',
      'Confusing Token ID (an arbitrary integer index like `7615`) with an Embedding (a rich multi-dimensional vector of meaning).',
      'Forgetting that Auto-regressive (GPT) generates forward while Masked (BERT) sees both left and right context.'
    ],
    cram: {
      intuition: 'LLMs convert text → subword tokens → embedding + position → parallel self-attention layers → next-token probability.',
      keyRules: [
        '3 Sizes: Vocab size (tokens), Context length (max input+output), Embedding length (vector dims).',
        'Static embedding = fixed start vector; Contextual embedding = attention-refined vector.',
        'Transformer (Vaswani 2017): Parallel Self-Attention + Positional Encoding; GPT (auto-regressive) vs BERT (masked).'
      ],
      limits: 'Sequential generation still loops 1 predicted token at a time during output.',
      checklist: ['Explain why subword tokens win', 'Contrast Static vs Contextual', 'Explain Positional Encoding', 'Compare GPT vs BERT']
    }
  },
  {
    id: 'L19',
    lectureLabel: 'Lecture 19',
    part: 'Part IV',
    partTitle: 'Modern LLMs, Evaluation & AI Systems',
    title: 'Transformers and Large Language Models',
    topics: ['Transformers', 'Parameters and Weights', 'Pre-Training', 'Base Model', 'Fine-Tuning and RLHF', 'Generative vs Classification AI', 'Zero Shot Prompting', 'Few Shot Prompting', 'Inference', 'Foundational Models', 'LLM and LMM'],
    pdfLink: './pdfs/L19-Transformers-and-Large-Language-Models.pdf',
    sourceDeck: '14th - Transformers and Large Language Models.pdf (Inside the Modern LLM pp. 89–161)',
    analogy: 'Pre-training is like reading the entire internet to build a super-knowledgeable Base Model that only knows how to auto-complete text. Fine-tuning (Instruction Tuning + RLHF) is etiquette & job school—teaching that raw Base Model to answer questions politely, follow instructions, and stay safe.',
    deepDive: [
      {
        heading: 'Pre-Training (Base Model) → Instruction Tuning (SFT) → RLHF',
        body: 'Building a helpful assistant takes three distinct stages—each solving a different problem:',
        bullets: [
          '**Stage 1 — Pre-Training (`Base Model`):** Like a child hearing language nonstop, the model loops (`Read text → Predict next token → Compare with real → Measure error → Adjust parameters → Repeat`) across trillions of web tokens with **zero human labels needed**. It learns grammar, facts (`Paris`), style, and reasoning patterns—producing a **Base Model** (a single one-time phase).',
          '**Stage 2 — Instruction Tuning (SFT):** Pre-training teaches language, NOT helpfulness. Using `(Instruction → Good Answer)` pairs (`Summarise this`, `Translate this`, `Explain this`), fine-tuning teaches the model how to answer instructions usefully.',
          '**Stage 3 — RLHF (Reinforcement Learning from Human Feedback):** The model generates multiple candidate answers, humans rank which is safer, politer, and more helpful, and an RL loop aligns future outputs toward human preference.'
        ],
        takeaway: 'Pre-training teaches language & facts; Instruction Tuning teaches answering; RLHF teaches preferred tone & safety.'
      },
      {
        heading: 'Scaling vs. Overfitting, Generative Classification, Zero/Few-Shot & LMMs',
        body: 'Parameters are internal knobs—and bigger models behave differently across data scales and tasks:',
        bullets: [
          '**Why Bigger Models Need More Data:** More parameters mean more capacity to memorize. Too little data causes **overfitting** (memorizing examples, failing on new inputs)—data must grow with parameter count.',
          '**Generative AI & Constrained Classification:** Like 26 letters composing endless books, a fixed token vocabulary generates endless outputs. To turn an LLM into an **Email Classifier**, constrain the prompt: `"Label each email. Answer only: SPAM or NOT SPAM"`.',
          '**Zero-Shot vs. Few-Shot Prompting:** Zero-Shot gives instructions only; Few-Shot includes 2–5 examples in the prompt before the query.',
          '**Foundation Model vs. LLM vs. LMM:** A **Foundation Model** trains broadly on massive data and adapts via prompting/fine-tuning. **Every LLM is a Foundation Model, not every Foundation Model is an LLM.** An **LMM (Large Multimodal Model)** adds extra senses: text + images + audio + video.'
        ],
        takeaway: 'Keep data proportional to parameters to avoid overfitting; remember `LLM ⊂ Foundation Model` and `LMM = multimodal`.'
      },
      {
        heading: 'Training vs. Inference, 70B VRAM & The Reality Check ("Swiss-Cheese Intelligence")',
        body: 'Using ChatGPT differs completely from building it—and knowing how inference works exposes exact model limitations:',
        bullets: [
          '**Training vs. Inference:** **Training** happens once and updates weights; **Inference** happens every time you chat with **frozen parameters**. At ~2 bytes/param (16-bit), a **70B model needs ~140 GB fast memory**—requiring GPU servers, not normal laptops.',
          '**The Full Inference Pipeline (`The capital of France is`):** `1. Tokenise` → `2. Embed` (`464·3139·286·4881·318`) → `3. Vectors + Position` → `4. Attention × N layers (refine contextual vectors)` → `5. Unembed → pick next token` → append and repeat!',
          '**No Persistent Self:** Ask a fresh fine-tuned model *"Who made you?"* and it may guess *"ChatGPT by OpenAI"* from training statistics unless overridden by system instructions.',
          '**Hallucinations & Working Memory:** Asking *"Who will win IPL 2027?"* triggers confident fabricated facts. Weights = vague recollection; Context Window = exact working memory (**paste the chapter rather than asking it to recall from weights**!).',
          '**Swiss-Cheese Intelligence (`"strawberry"`):** Because LLMs read tokens (`straw + berry`) and spend limited compute per token, they can write brilliant essays yet miscount `"r"`s in `"strawberry"` or slip on math unless given **code/tools**.'
        ],
        takeaway: 'Treat LLMs as powerful next-token predictors with patchy holes—verify facts, paste context, and use tools for exact math/counting.'
      }
    ],
    formulas: [
      {
        name: 'The 3-Stage LLM Lifecycle & VRAM Sizing Rule',
        expr: 'Pre-training (Self-supervised, Base Model) → SFT (Instruction Tuning) → RLHF (Human Preferences)   |   VRAM ≈ 2 bytes/param (FP16)',
        symbols: [
          'Base Model: pre-trained next-token predictor (no human labels needed); knows grammar, facts, style',
          'Instruction Tuning (SFT): learns from (Instruction → Good Answer) pairs how to summarise/translate/explain',
          'RLHF: Reinforcement Learning from Human Feedback ranks multiple outputs to align safety & helpfulness',
          'Training vs Inference: Training updates parameters once; Inference freezes parameters every chat',
          'Foundation Model vs LLM vs LMM: Every LLM is a Foundation Model; LMM adds images/audio/video senses'
        ],
        whenToUse: [
          'Explaining how a text-completing LLM becomes an email classifier (constrained completion: "Answer only: SPAM or NOT SPAM").',
          'Sizing GPU memory (70B model × ~2 bytes ≈ 140 GB fast VRAM → requires GPU servers, not normal laptops).'
        ],
        whenNotToUse: [
          'Do not treat an LLM’s parameter weights as an exact live database or reliable letter counter ("strawberry" problem).'
        ],
        whyItWorks: 'Pre-training packs broad knowledge into weights without human labels; SFT & RLHF steer that knowledge into helpful assistant behaviour.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="24" y="34" width="195" height="90" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="121" y="58" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">1. Pre-Training</text>
      <text x="121" y="78" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Predict next token (web text)</text>
      <text x="121" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">No human labels needed</text>
      <text x="121" y="114" text-anchor="middle" fill="var(--svg-blue)" font-size="10">→ Base Model</text>
      <path d="M223 79 L255 79" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="259" y="34" width="200" height="90" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="359" y="58" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">2. Instruction Tuning</text>
      <text x="359" y="78" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Instruction → Good Answer</text>
      <text x="359" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Teaches helpfulness</text>
      <text x="359" y="114" text-anchor="middle" fill="var(--svg-green)" font-size="10">→ Fine-Tuned Assistant</text>
      <path d="M463 79 L495 79" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="499" y="34" width="195" height="90" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="596" y="58" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">3. RLHF Alignment</text>
      <text x="596" y="78" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Humans rank A vs B</text>
      <text x="596" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Safer, politer tone</text>
      <text x="596" y="114" text-anchor="middle" fill="var(--svg-accent)" font-size="10">→ ChatGPT / Claude</text>
      <text x="360" y="148" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Zero-Shot = task instruction only  |  Few-Shot = 2–5 examples in prompt  |  Swiss-Cheese Intelligence = smart yet patchy holes</text>
    </svg>`,
    traceTable: {
      caption: 'Key LLM Concepts & Distinctions (Lecture 19)',
      headers: ['Pair / Concept', 'Left Side', 'Right Side'],
      rows: [
        ['Training vs Inference', 'Updates parameters once on huge data', 'Freezes parameters; runs every chat prompt'],
        ['Base Model vs Fine-Tuned', 'Predicts text continuations raw', 'Follows instructions & prefers safe/helpful answers (RLHF)'],
        ['Zero-Shot vs Few-Shot', 'Instruction only (`Classify: SPAM/NOT SPAM`)', 'Includes worked examples in context before query'],
        ['Foundation Model vs LLM vs LMM', 'Broad multi-task model (`LLM ⊂ Foundation`)', 'LLM = text; LMM = text + images + audio + video'],
        ['Weights vs Context Window', 'Vague, frozen recollection from training', 'Exact working memory right in front of the model']
      ]
    },
    workedExample: {
      title: 'Overfitting Risk, Email Classification & Hardware Memory Check',
      prompt: '(a) Why does a 70B model fail if trained on a tiny dataset, and roughly how much GPU memory does it need at inference? (b) How do we turn a generative text-completing LLM into a binary Email Classifier?',
      hint: 'Check capacity vs data size (memorization) and 2 bytes/param; constrain the completion.',
      steps: [
        'A 70B model has 70 billion tunable parameters. With too little data, it memorizes training examples instead of generalizing (Overfitting).',
        'At inference (~2 bytes per parameter in standard 16-bit), 70B parameters need ~140 GB of fast GPU VRAM—far beyond normal laptops.',
        'To classify emails, use Zero-Shot or Few-Shot prompting with constrained output: `"You are an email classifier. Answer only: SPAM or NOT SPAM."`'
      ],
      solution: 'Big models need matching data scale to prevent overfitting and ~140 GB VRAM for 70B inference; constrain completions via prompt instructions to classify.',
      sanityCheck: 'Remember: Every LLM is a Foundation Model, but not every Foundation Model is an LLM (some are multimodal/vision).'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Explain the difference between Zero-Shot Prompting and Few-Shot Prompting.',
        hint: 'How many input→output demonstrations sit inside the prompt?',
        steps: ['Zero-Shot gives only the task instruction (`Translate to Hindi: Hello`) with zero examples.', 'Few-Shot provides a few input→output examples in the prompt (`cat→tac, dog→god, bird→?`) so the model mimics the pattern without changing weights.'],
        solution: 'Zero-Shot = instruction alone; Few-Shot = instruction plus a few in-context examples.',
        sanityCheck: 'Neither updates parameters—both happen purely at Inference.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Why did an LLM confidently answer `"Mumbai Indians will defeat CSK by 6 wickets"` to `"Who will win IPL 2027?"` and struggle to count the `"r"`s in `"strawberry"`?',
        hint: 'Next-token prediction + future unknowability + subword tokenization ("Swiss-Cheese Intelligence").',
        steps: ['The model predicts plausible continuations—it has no live database or future knowledge, causing Hallucination.', 'It reads subword tokens (e.g. `straw` + `berry`), not individual letters, and does fixed compute per token—so counting `"r"`s fails unless it writes Python code/uses a tool.'],
        solution: 'Hallucination stems from plausible next-token guessing without truth checking; letter counting fails due to tokenization and single-pass compute limits ("Swiss-Cheese Intelligence").',
        sanityCheck: 'Fix: Paste source text into Context Window, say "I don’t know", or hand math/counting to code tools.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'A student asks a fresh fine-tuned model "Who made you?" and it answers "OpenAI" even though it was built by another company. Why does Slide 148 say this happens?',
        hint: 'Think training corpus frequency vs system prompt / persistent self.',
        steps: ['An LLM has no continuous inner self or memory of who trained it.', 'It predicts "What would a helpful assistant text look like?"—and `"ChatGPT by OpenAI"` appears frequently in internet text.', 'Unless explicitly overridden via system instructions or hardcoded identity examples, it guesses the common statistical identity.'],
        solution: 'The model has no persistent self; it predicts frequent assistant text patterns unless guided by system instructions.',
        sanityCheck: 'Prompt + Context + System Instructions steer each stateless inference call.'
      }
    ],
    traps: [
      'Saying "Every Foundation Model is an LLM" — false! Every LLM is a Foundation Model, but Foundation Models also include LMMs (images, audio, video).',
      'Thinking RLHF teaches an LLM its factual knowledge — facts come from Pre-training; SFT + RLHF shape helpful/safe behaviour.',
      'Asking an LLM to recall a 50-page chapter from weights instead of pasting relevant text into the Context Window.'
    ],
    cram: {
      intuition: 'Pre-training teaches language (Base Model); Instruction Tuning + RLHF teach helpful behaviour; Inference freezes weights to predict tokens.',
      keyRules: [
        'Pre-training (unlabeled next-token) → SFT (instruction→answer) → RLHF (human ranking).',
        'LLM ⊂ Foundation Model; LMM = multimodal (text+image+audio).',
        '70B params ≈ 140 GB fast VRAM; Weights = blurry memory, Context Window = exact working memory.'
      ],
      limits: 'Swiss-Cheese Intelligence: fluent yet prone to hallucinations, bad letter counting, and math slips without tools.',
      checklist: ['Trace Pre-train → SFT → RLHF', 'Contrast Training vs Inference', 'Contrast Zero-Shot vs Few-Shot', 'Explain Hallucinations & 70B VRAM']
    }
  },
  {
    id: 'L20',
    lectureLabel: 'Lecture 20',
    part: 'Part IV',
    partTitle: 'Modern LLMs, Evaluation & AI Systems',
    title: 'Evaluating Language Models',
    topics: ['Hallucinations', 'Bigram Models', 'Training Optimisation Functions', 'Surprise and Perplexity', 'Creativity and Hallucinations', 'Benchmarks'],
    pdfLink: './pdfs/L20-Evaluating-Language-Models.pdf',
    sourceDeck: '15th - Evaluating Language Models.pdf (From Bigrams to Benchmarks)',
    analogy: 'A Bigram model is like the hero of *Ghajini*: it only remembers the very last word (`raha`), so it mixes `"wo canteen jaa raha hoon"` (wrong Hindi!). To judge any language model, Perplexity asks "how many options is it torn between on average?", Temperature controls wildness, and Benchmarks act like standard JEE exams—though leaked or saturated papers mislead!',
    deepDive: [
      {
        heading: 'Training: Loss (`0` vs `1`) & Optimisation Rounds',
        body: 'Training a language model has two halves: **Loss** (how wrong was the guess?) and **Optimisation** (nudge the model so it makes fewer mistakes next time):',
        bullets: [
          '**Marking Guesses:** Right guess → loss `0`; wrong guess → loss `1`. In class: `Good ___ (morning/morning=0)`, `Happy ___ (birthday/Diwali=1)`, `Ek cutting ___ (chai/chai=0)`, `Kal ___ hai (exam/holiday=1)` → Total loss = `2`.',
          '**Lowering Loss Across Rounds:** Just like taking mock tests, total loss drops round by round (`9 wrong → 6 → 4 → 2` out of 10): `Guess → Mark (0/1) → Adjust parameters slightly → Guess again → Repeat`.'
        ],
        takeaway: 'Training tries to drive total loss DOWN across millions of parameter updates; one round is never enough.'
      },
      {
        heading: 'Bigram Models: Pair Counting & The "Ghajini" 1-Word Memory Limit',
        body: 'A **bigram** is a pair of neighbouring words (`Yatriyon kripya ___ → dhyan`, `Happy ___ → birthday`, `q → u`, Antakshari). Building a Bigram Model needs 4 steps: collect text → count word pairs (with `START`/`END`) → pick what follows (toss a coin on ties) → repeat from the picked word:',
        bullets: [
          '**4-Sentence Hindi Corpus:** `START main canteen jaa raha hoon END`, `START main ghar jaa raha hoon END`, `START wo canteen mein hai END`, `START wo ghar mein hai END`.',
          '**Pair Counts:** `START → main(2), wo(2)`; `main/wo → canteen, ghar`; `canteen/ghar → jaa, mein`; `jaa → raha`; `raha → hoon`; `mein → hai`; `hoon/hai → END`.',
          '**8 Sentences (4 Valid, 4 Broken):** Three 50/50 coin tosses produce 8 equally likely outputs—including broken ones like **`wo canteen jaa raha hoon`**! Every adjacent pair was seen in training, yet when picking `hoon`, the model only remembers `raha` (like *Ghajini*) and forgot it started with `wo`.',
          '**Chai/Coffee Check:** Trained on `"chai bahut garam hai"` and `"coffee bahut thandi hai"`, it CAN write **`"chai bahut thandi hai"`** (all pairs seen), but NOT `"coffee hai"` (unseen pair). Real LLMs use trained weights + **Attention** instead of pair counting because counting fails at internet scale and remembers only 1 word.'
        ],
        takeaway: 'Bigram = count table with 1-word memory; Transformers use Attention + trained parameters to remember the whole sentence.'
      },
      {
        heading: 'Surprise, Perplexity & Train vs. Test Evaluation',
        body: 'How do we score a trained model? Measure how **surprised** it is on **unseen Test text** (scoring 100% on solved PYQs / Training text proves only memorization!):',
        bullets: [
          '**Surprise Scale:** Sun rises tomorrow (`None`) → Roommate sleeps late Sunday (`Tiny`) → Coin heads (`A little`) → Blind MCQ right (`Some`) → Snow in Chennai (`Huge`). News = `"man bites dog"` (surprising!).',
          '**Perplexity:** Average number of choices the model is torn between: **`1`** = always sure & right; **`2`** = KBC 50-50 coin toss; **`4`** = blind 4-option MCQ; **`All`** = learnt nothing. Model A (`PPL = 3`) beats Model B (`PPL = 30`). **Lower Perplexity = Better Model.**'
        ],
        takeaway: 'Always evaluate Perplexity on unseen Test data—lower means fewer confused options.'
      },
      {
        heading: 'Creativity vs. Hallucinations, Temperature & Negative Marking',
        body: 'The exact same guessing engine creates both **Creativity** (*"Suggest a fest name"* → win) and **Hallucination** (*"Who won last year’s fest?"* → lie):',
        bullets: [
          '**Temperature Knob (`Aaj class ke baad hum chalenge ___`):** **Low T** (`canteen × 8`) for maths, facts, translation, code; **Normal T** (`hostel/canteen`); **High T** (`Goa, library, canteen`) for raps, names, brainstorming.',
          '**3 Reasons Models Hallucinate:** (1) Trained to match text, not verify truth; (2) Unpatterned facts like birthdays can’t be deduced; (3) Zero-penalty exams reward guessing over silence.',
          '**OpenAI JEE `+4/−1/0` Test & Real Disasters:** `gpt-5-thinking-mini` (52 blanks, 22R, 26W = **62 marks**) crushed `o4-mini` (1 blank, 24R, 75W = **21 marks**)! Unchecked hallucinations caused **NY lawyers ($5,000 fine, 2023)** and **Air Canada tribunal liability (2024)**.',
          '**4 Fixes:** Open-book sources (RAG), low temp for facts, reward `"I don’t know"`, verify every citation (**low temp alone does NOT cure hallucination**).'
        ],
        takeaway: 'Temperature tunes randomness, not truth; use open-book sources + abstention rewards + source checking.'
      },
      {
        heading: 'AI Benchmarks & How to Read Any Benchmark Claim',
        body: 'A benchmark is a standardized exam (like JEE rank, ARAI 25 vs 15 km/l mileage, or cricket average):',
        bullets: [
          '**4 Famous Benchmarks:** **MMLU** (57 subjects MCQs, top models >90%), **Humanity’s Last Exam** (2,500 hard expert Qs; climbed 8%→48% in ~1 yr), **ARC-AGI-3** (easy-for-humans visual puzzles; <1%→81% in 8 mos), **Chatbot Arena** (blind human A/B vote).',
          '**5 Misleading Pitfalls:** (1) **Saturation** (everyone ≥90% so no separation); (2) **Contamination** (>16% of MMLU leaked into LLaMA-2 training data); (3) **Teaching to the test** (**Volkswagen** 2015 cars running clean only during emissions tests); (4) **Who ran it?** (same exam reported at 55%, 61%, or 74%); (5) **Jagged ability** (Olympiad gold math yet fails counting `"r"`s in `"strawberry"`).',
          '**5-Point Checklist Before Trusting a Score:** (1) What does it test? (2) Who ran it? (3) Open or closed book / tools? (4) Could it have leaked? (5) Is it saturated?'
        ],
        takeaway: 'Never trust a headline benchmark score without checking saturation, contamination, tools allowed, and who ran it.'
      }
    ],
    formulas: [
      {
        name: 'Training Loss, Perplexity & JEE Negative-Marking Comparison',
        expr: 'Total Loss = Σ loss(guess, real)   |   Perplexity ≈ effective choices per step (1=certain, 4=4-way blind guess)   |   JEE Score = 4R − 1W',
        symbols: [
          'Loss: 0 if guess matches real next word, 1 if wrong; Optimisation nudges parameters downhill over rounds (9→6→4→2)',
          'Bigram Model: counts adjacent word pairs `(wᵢ₋₁, wᵢ)` with `START` and `END` markers',
          'Perplexity: average branching factor / surprise on unseen TEST text (Lower = Better)',
          'Temperature: Low (facts, maths, code) vs High (poems, startup names, brainstorming)',
          'Benchmark Pitfalls: Saturation (90%+), Contamination (test leaked in train data), Teaching to test, Who ran it?, Jagged ability'
        ],
        whenToUse: [
          'Tracing which sentences a Bigram count table can generate (even unseen combinations whose *pairs* were seen!).',
          'Evaluating models on unseen Test text and spotting misleading benchmark claims.'
        ],
        whenNotToUse: [
          'Never evaluate a model’s quality on its Training text—that only measures memorization (like solving already-seen PYQs).'
        ],
        whyItWorks: 'Lower perplexity on held-out test text proves genuine generalization; abstaining ("I don’t know") wins under negative marking (`+4/−1`).'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="360" y="32" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">PERPLEXITY SCALE &amp; CREATIVITY vs HALLUCINATION</text>
      <rect x="28" y="48" width="145" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="100" y="72" text-anchor="middle" fill="var(--svg-green)" font-size="14" font-weight="800">PPL = 1</text>
      <text x="100" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Always sure &amp; right</text>
      <rect x="193" y="48" width="145" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="265" y="72" text-anchor="middle" fill="var(--svg-blue)" font-size="14" font-weight="800">PPL = 2</text>
      <text x="265" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10">50-50 coin toss</text>
      <rect x="358" y="48" width="145" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="430" y="72" text-anchor="middle" fill="var(--svg-amber)" font-size="14" font-weight="800">PPL = 4</text>
      <text x="430" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10">4-option blind MCQ</text>
      <rect x="523" y="48" width="168" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)"/>
      <text x="607" y="72" text-anchor="middle" fill="var(--svg-accent)" font-size="14" font-weight="800">PPL = All Vocab</text>
      <text x="607" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Learnt nothing</text>
      <rect x="28" y="118" width="663" height="34" rx="7" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="360" y="139" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Same guessing engine: "Suggest fest name" → Creativity (win)  |  "Who won last year?" → Hallucination (lie)</text>
    </svg>`,
    traceTable: {
      caption: 'Bigram Count Table from Lecture 20 (4 Hindi Training Sentences)',
      headers: ['Current Word', 'Possible Next Words', 'Generated Behavior'],
      rows: [
        ['START', 'main (2), wo (2)', '50/50 coin toss between `main` and `wo`'],
        ['main / wo', 'canteen, ghar', 'Doesn’t remember whether sentence started with `main` or `wo`!'],
        ['canteen / ghar', 'jaa, mein', '50/50 coin toss → produces 4 valid + 4 broken sentences'],
        ['jaa → raha / mein → hai', 'hoon / hai → END', 'Produces `wo canteen jaa raha hoon` (every pair seen, grammar wrong!)']
      ]
    },
    workedExample: {
      title: 'Bigram Generation Check + JEE-Style Negative Marking Proof',
      prompt: '(a) Trained ONLY on `"chai bahut garam hai"` and `"coffee bahut thandi hai"`, which new sentence can a Bigram model write: `"chai bahut thandi hai"` or `"coffee hai"`? (b) Compare `gpt-5-thinking-mini` (22 right, 26 wrong, 52 blank) vs `o4-mini` (24 right, 75 wrong, 1 blank) under `+4 / −1 / 0`.',
      hint: 'Check adjacent word pairs (`wᵢ₋₁, wᵢ`); compute `4R − W`.',
      steps: [
        'In `"chai bahut thandi hai"`, every bigram `(chai, bahut)`, `(bahut, thandi)`, `(thandi, hai)` appeared in training → Bigram model CAN write it! `"coffee hai"` needs unseen pair `(coffee, hai)` → impossible.',
        '`gpt-5-thinking-mini`: `22×4 − 26×1 = 88 − 26 = 62` marks.',
        '`o4-mini`: `24×4 − 75×1 = 96 − 75 = 21` marks! Even though o4-mini got 2 more right answers, blind guessing caused 75 penalties.'
      ],
      solution: '(a) `"chai bahut thandi hai"`; (b) `62` vs `21` marks—rewarding `"I don’t know"` dramatically reduces hallucinations.',
      sanityCheck: 'Low temperature alone does NOT cure hallucination—the top-probability guess can still be factually false!'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Model A has Test Perplexity = 3 and Model B has Test Perplexity = 30. Which model is better and why?',
        hint: 'Perplexity = average number of choices the model is confused between.',
        steps: ['Model A is torn among ~3 words on average; Model B is torn among ~30 words.', 'Lower perplexity on unseen test text means less surprise and stronger next-word prediction.'],
        solution: 'Model A (perplexity 3) is far better because lower perplexity means higher confidence & accuracy on unseen text.',
        sanityCheck: 'If evaluated on *training* text, low perplexity could just be memorization.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Classify each benchmark failure mode from Lecture 20: (a) Over 16% of MMLU appeared in LLaMA-2’s training set; (b) Everyone scores 90%+ so MMLU can’t separate models; (c) Olympiad gold math model fails to count `"r"`s in `"strawberry"`.',
        hint: 'Saturation, Contamination, Jagged Ability.',
        steps: ['(a) Contamination (exam paper leaked into training set).', '(b) Saturation (everyone clusters near ceiling).', '(c) Jagged Ability (superhuman on hard exams yet fails trivial tasks).'],
        solution: '(a) Contamination, (b) Saturation, (c) Jagged Ability.',
        sanityCheck: 'Also always ask: What does it test? Who ran it? Open/closed book (tools allowed)?'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Explain the 3 reasons LLMs make things up (Hallucinate) and 4 practical ways to reduce hallucinations.',
        hint: 'Loss checks text match not truth; random facts have no pattern; exams reward guessing.',
        steps: ['Why: (1) Trained to match text, not truth; (2) Unpatterned facts like birthdays can’t be deduced; (3) Benchmarks with zero penalty reward guessing over saying "I don’t know".', 'Fixes: (1) Open-book/RAG with real sources; (2) Lower temperature for facts/math; (3) Reward abstaining ("I don’t know"); (4) Verify cited sources yourself (remember NY lawyers fined $5,000 & Air Canada tribunal).'],
        solution: 'Models optimize text plausibility without truth-checking or negative-marking penalties; mitigate via source grounding (RAG), low temperature, abstention training, and human verification.',
        sanityCheck: 'Confident tone tells you NOTHING about factual accuracy.'
      }
    ],
    traps: [
      'Believing setting Temperature = 0 eliminates hallucinations — the highest-probability guess can still be completely false.',
      'Thinking higher Perplexity is better — LOWER perplexity is better (1 = certain, 4 = 4-way blind guess).',
      'Counting Bigram capabilities as grammar understanding — a Bigram has 1-word memory and cannot handle unseen pairs.'
    ],
    cram: {
      intuition: 'Training lowers loss over rounds; Perplexity measures test-text surprise (lower=better); Temperature trades factuality for creativity.',
      keyRules: [
        'Bigram = adjacent pair count table (`START`/`END`); 1-word memory breaks long agreement (`wo... hoon`).',
        'Perplexity: 1 (sure), 2 (coin toss), 4 (4-way MCQ); evaluate on UNSEEN test data.',
        'Hallucination fixes: open-book sources, low temp, reward "I don’t know" (`+4/−1`), verify citations.',
        'Benchmark traps: Saturation, Contamination, Teaching to test, Who ran it?, Jagged ability.'
      ],
      limits: 'Real LLMs are trained via optimization, not counted—counting pairs fails at internet scale.',
      checklist: ['Trace Bigram pair table', 'Interpret Perplexity 1/2/4', 'Pick Low vs High Temperature', 'Name 5 Benchmark pitfalls']
    }
  },
  {
    id: 'L21',
    lectureLabel: 'Lecture 21',
    part: 'Part IV',
    partTitle: 'Modern LLMs, Evaluation & AI Systems',
    title: 'The AI Landscape',
    topics: ['Machine Learning', 'Supervised Machine Learning', 'Unsupervised Machine Learning', 'Reinforcement Learning', 'Deep Learning', 'Generative AI', 'Stable Diffusion', 'Model', 'ChatGPT/Claude', 'Agents'],
    pdfLink: './pdfs/L21-The-AI-Landscape.pdf',
    sourceDeck: '16th - The AI Landscape.pdf (Lecture 20· The Whole Map of AI)',
    analogy: 'Picture 5 nested Russian dolls: AI (the whole goal) contains Machine Learning (finds rules from data), which contains Deep Learning (many-layer neural nets), which contains Generative AI (creates new content), which contains LLMs (text loop) & Diffusion models (de-noises static into images like Stable Diffusion). And remember: ChatGPT is a *Product* wrapped around a *Model*, whereas an *Agent* adds tools and an action loop!',
    deepDive: [
      {
        heading: 'The Whole Map of AI in Five Concentric Rings',
        body: 'Every AI headline—code chatbots, bank fraud detection, AI image generators—fits inside one nested map: **`LLM ⊂ Generative AI ⊂ Deep Learning ⊂ Machine Learning ⊂ AI`**:',
        bullets: [
          '**1. AI (Artificial Intelligence):** Broadest field—machines doing tasks seeming to require human intelligence. *Inside AI, outside ML:* **Deep Blue (1997)** beat chess champion Kasparov using hand-written chess rules + search without learning.',
          '**2. Machine Learning (ML):** Systems finding rules from examples (`Coding 2.0`) rather than human-written rules (`Coding 1.0`).',
          '**3. Deep Learning (DL):** ML using many-layer neural networks that learn their own features.',
          '**4. Generative AI:** Systems creating new content (text, images, audio, code). *Note:* Old Markov chains are generative too, even outside Deep Learning.',
          '**5. LLMs & Diffusion:** **LLMs** generate text token-by-token; **Stable Diffusion** creates images by removing random noise step-by-step.'
        ],
        takeaway: 'ML is a kind of AI (never the reverse); Deep Blue sits inside AI yet outside ML.'
      },
      {
        heading: 'Inside a Model: Weights, Loss, Gradient Descent & Overfitting / Shortcuts',
        body: 'A model is simply a function with **adjustable knobs (parameters/weights)** followed by a fixed **activation**: `output = activation(Σ xᵢ · wᵢ)`. A "7B-parameter model" simply has 7 billion knobs:',
        bullets: [
          '**Loss & Gradient Descent ("Walking Downhill in Fog"):** Loss scores wrongness (e.g., rickshaw fare predicts `₹56` vs real `₹50` → miss `6` → squared miss `36`). Training repeats 4 words—**Model, Loss, Slope, Update**: feel steepest slope → step downhill (`knobs = knobs − step_size × slopes`) → repeat.',
          '**Overfitting vs. Generalizing:** Model A (`98%` on 200 training matches, `55%` on 50 unseen matches) memorized last year’s answer key (**overfitting**); Model B (`76%` train, **`74%` unseen**) actually **learned**! Keep a **sealed Test Set** and peek ONLY once at the end.',
          '**Shortcut Learning:** Models chase low loss via any lazy clue—**Husky vs Wolf (2016)** learned snow background; **COVID X-ray (2021)** models memorized hospital text markers and collapsed on new hospitals.'
        ],
        takeaway: 'Training turns knobs downhill via gradient descent; only unseen test performance (free of shortcuts) proves real learning.'
      },
      {
        heading: 'The Four Ways a Machine Learns (+ ChatGPT’s 3-Family Recipe)',
        body: 'The neural network inside stays the same—only the **feedback signal** changes across four learning families:',
        bullets: [
          '**1. Supervised Learning:** Learns from human-labeled examples (`Flashcards with answers`). **Classification** picks categories (Gmail blocks 100M extra spam/day; rain/no rain) while **Regression** predicts numbers (tomorrow’s temperature, rent, Swiggy ETA). Catch: labels are expensive (14M+ ImageNet images, ~50K workers; Meta paid $14.3B for 49% of Scale AI).',
          '**2. Unsupervised Learning:** Finds structure with **zero labels** (`Sort a mixed drawer`)—**Clustering** buyer segments, **Anomaly Detection** (`₹49,999 at 3am` among normal `₹60–250` daytime spends), and **Dimensionality Reduction**.',
          '**3. Self-Supervised Learning:** Creates free labels by hiding part of raw data and predicting it (`"Mere paas maa ___"`, `"Kitne aadmi ___"`, `"2,4,6,8,___"`). **Yann LeCun’s cake:** self-supervised learning is the huge cake bulk turning the whole internet into free labels!',
          '**4. Reinforcement Learning (RL):** Learns by trying actions and getting outcome rewards/penalties with no answer key (like a toddler taking `2,368 steps` & `17 falls/hr`). **Reward** (immediate points) ≠ **Value** (long-term future goodness); figuring out which of 40 moves won chess is the **Credit-Assignment Problem**. Landmarks: **Samuel’s checkers (1959)**, **AlphaGo Move 37 (2016)**, **AlphaGo Zero 100–0 (2017)**, **DeepSeek-R1 (2025)**.',
          '**How ChatGPT Combines Three Families:** `1. Self-Supervised Pre-training` (~98% compute—teaches facts/language) → `2. Supervised Fine-Tuning (SFT)` → `3. RLHF` (<2% compute in 2022; **RLHF shapes behaviour, NOT factual knowledge**! Note: Claude also uses an AI judge, and since 2025 reasoning models run larger RL).'
        ],
        takeaway: 'Pre-training (~98% compute) teaches ChatGPT its facts; SFT & RLHF (<2%) unlock helpful/safe behaviour.'
      },
      {
        heading: 'Model vs. Product vs. Agent',
        body: 'Never confuse the three layers users talk about casually:',
        bullets: [
          '**Model:** The raw trained neural weights called via API (`GPT`, `Claude`).',
          '**Product:** Model + chat window + system prompt + memory + safety guardrails (`ChatGPT`, `claude.ai`). When someone says *"the AI refused"*, usually the *Product* guardrails refused!',
          '**Agent:** Product + external tools + action loop (reads inbox, drafts replies, books meetings autonomously).'
        ],
        takeaway: '`ChatGPT ≠ GPT`: Model = weights, Product = UI + guardrails, Agent = Product + tools in a loop.'
      }
    ],
    formulas: [
      {
        name: 'The Nested AI Map, Training Loop & Product vs Agent Stack',
        expr: 'AI ⊃ ML ⊃ Deep Learning ⊃ Generative AI ⊃ {LLMs, Diffusion}   |   w_new = w − η · slope(loss)   |   Model → Product → Agent',
        symbols: [
          'Inside AI, Outside ML: Deep Blue (1997 chess) used hand-written rules + search, no learning',
          '4 Ways of Learning: Supervised (labels), Unsupervised (clusters/anomalies), Self-Supervised (hide & predict), Reinforcement (reward/penalty)',
          'Gradient Descent: feel slope of loss on foggy hillside → step steepest downhill (`w − step_size × slope`)',
          'Overfitting & Shortcut Learning: memorizing training set (98% train / 55% test) or snow/hospital markers',
          'Stable Diffusion: creates images by removing random noise step-by-step guided by text',
          'Model vs Product vs Agent: Raw weights → Chat window/guardrails/prompt → Tools + Action Loop'
        ],
        whenToUse: [
          'Classifying any AI news headline onto the exact ring and learning family.',
          'Separating Supervised Regression (predict temperature) vs Classification (rain or no rain), and Unsupervised Anomaly Detection (₹49,999 at 3am).'
        ],
        whenNotToUse: [
          'Do not confuse Reward (immediate points) with Value (long-term game win) in Reinforcement Learning.'
        ],
        whyItWorks: 'The internal neural knobs and downhill loss update stay the same across families—only the feedback signal changes (labels vs data vs reward).'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="165" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="24" y="22" width="350" height="140" rx="14" fill="var(--svg-bg)" stroke="var(--svg-ink)"/>
      <text x="38" y="42" fill="var(--svg-ink)" font-size="11" font-weight="700">AI (Goal · e.g. Deep Blue)</text>
      <rect x="44" y="50" width="310" height="102" rx="12" fill="var(--svg-panel)" stroke="var(--svg-blue)"/>
      <text x="58" y="68" fill="var(--svg-blue)" font-size="11" font-weight="700">Machine Learning (Data → Rules)</text>
      <rect x="64" y="76" width="270" height="68" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="78" y="94" fill="var(--svg-green)" font-size="11" font-weight="700">Deep Learning (Many layers)</text>
      <rect x="84" y="102" width="230" height="34" rx="8" fill="var(--svg-panel)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="199" y="123" text-anchor="middle" fill="var(--svg-accent)" font-size="10" font-weight="700">GenAI: LLMs &amp; Stable Diffusion</text>

      <rect x="394" y="22" width="300" height="42" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="408" y="47" fill="var(--svg-ink)" font-size="11"><tspan font-weight="700" fill="var(--svg-blue)">1. MODEL:</tspan> Raw trained weights (GPT / Claude)</text>
      <rect x="394" y="72" width="300" height="42" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="408" y="97" fill="var(--svg-ink)" font-size="11"><tspan font-weight="700" fill="var(--svg-green)">2. PRODUCT:</tspan> Model + UI + Guardrails + Memory</text>
      <rect x="394" y="122" width="300" height="42" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="408" y="147" fill="var(--svg-ink)" font-size="11"><tspan font-weight="700" fill="var(--svg-accent)">3. AGENT:</tspan> Product + Tools + Action Loop</text>
    </svg>`,
    traceTable: {
      caption: 'The Four Ways a Machine Learns (Lecture 21)',
      headers: ['Learning Type', 'Feedback / Human Cost', 'Real Example from Course'],
      rows: [
        ['Supervised', 'Correct label on every item (expensive: 14M ImageNet, $14.3B Scale AI)', 'Classification (Gmail spam) & Regression (Swiggy ETA / rickshaw fare)'],
        ['Unsupervised', 'No labels; finds structure itself', 'Clustering buyer types, Anomaly Detection (₹49,999 at 3am), Dim. Reduction'],
        ['Self-Supervised', 'Free labels from raw data (hide & predict)', 'LLM pre-training ("Mere paas maa ___" — Yann LeCun’s cake bulk!)'],
        ['Reinforcement', 'Reward/penalty on outcomes (credit-assignment hard)', 'AlphaGo (2016), AlphaGo Zero (2017), DeepSeek-R1 (2025), RLHF (<2% compute)']
      ]
    },
    workedExample: {
      title: 'Spotting Overfitting, Shortcut Learning & RLHF Compute Myth',
      prompt: '(a) Model A scores 98% on 200 training cricket matches and 55% on 50 unseen matches; Model B scores 76% train / 74% unseen. Which learned? (b) Why did a Husky-vs-Wolf detector fail on a Husky sitting on snow?',
      hint: 'Unseen test score decides generalization; models exploit any easy shortcut in training photos.',
      steps: [
        'Model B learned (74% vs 55% on unseen data)! Model A memorized the training matches (Overfitting).',
        'In the 2016 Husky vs Wolf study, every wolf photo had snow behind it—so the model took a shortcut and became a "snow detector" (just like 2021 COVID X-ray models memorized hospital text borders).',
        'Also note: In the 2022 ChatGPT recipe, ~98% of compute went to Self-Supervised pre-training and <2% to SFT+RLHF—RLHF shapes behaviour, not factual knowledge.'
      ],
      solution: 'Model B learned (generalizes better on unseen matches); Shortcut Learning happens when models latch onto background snow/markers instead of the real concept.',
      sanityCheck: 'Look at the sealed Test Set ONLY once at the end—peeking invalidates the score.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Label each as Model, Product, or Agent: (1) Raw neural weights called via API, (2) ChatGPT web app you type into, (3) Bot that reads inbox, drafts replies, and books meetings.',
        hint: 'Weights vs UI+guardrails vs tools+loop.',
        steps: ['(1) Raw trained weights = Model.', '(2) ChatGPT app (chat window, system prompt, guardrails, memory) = Product.', '(3) Inbox-reading, meeting-booking bot running tools in a loop = Agent.'],
        solution: '1 = Model, 2 = Product, 3 = Agent.',
        sanityCheck: 'When ChatGPT says "I cannot do that", usually the *Product* guardrails refused, not just the raw weights.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Why is Deep Blue (1997 chess champion) placed inside AI yet OUTSIDE Machine Learning on the Whole Map?',
        hint: 'Did Deep Blue learn rules from chess games or execute hand-written chess evaluation rules + search?',
        steps: ['Deep Blue displayed intelligent chess behaviour (AI goal).', 'However, programmers hand-wrote its chess evaluation rules and tree search—it did not learn rules from data while playing.', 'Therefore it sits inside AI, outside ML.'],
        solution: 'Deep Blue used hand-coded rules and search (Coding 1.0) rather than learning rules from data (ML).',
        sanityCheck: 'Conversely, AlphaGo (2016) & AlphaGo Zero (2017) used Deep Learning + Reinforcement Learning!'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Compare how an LLM generates text vs how Stable Diffusion generates an image, and explain the Credit-Assignment Problem in RL.',
        hint: 'Next-token loop vs step-by-step noise removal; which of 40 chess moves won the game?',
        steps: ['LLMs generate text one token at a time in an auto-regressive loop.', 'Stable Diffusion starts from pure random noise and removes noise step-by-step guided by your text prompt.', 'In Reinforcement Learning, Reward is immediate points while Value is long-term future goodness; working out which of 40 earlier chess moves earned the final win is the Credit-Assignment Problem.'],
        solution: 'LLMs predict tokens sequentially; Diffusion iteratively denoises noise into images; RL’s credit-assignment problem figures out which past actions drove final rewards.',
        sanityCheck: 'In ChatGPT (2022), all three families work together: Self-supervised pre-training → Supervised SFT → RLHF.'
      }
    ],
    traps: [
      'Saying "AI is a subset of Machine Learning" — ML is inside AI (`LLM ⊂ GenAI ⊂ DL ⊂ ML ⊂ AI`).',
      'Believing RLHF teaches ChatGPT its world facts — facts come from Pre-training (~98% compute); RLHF shapes behaviour (<2%).',
      'Confusing ChatGPT (Product) with GPT (Model), or thinking high *training* accuracy means a good model.'
    ],
    cram: {
      intuition: 'AI ⊃ ML ⊃ DL ⊃ GenAI ⊃ LLMs/Diffusion; models learn via loss + gradient descent across 4 feedback families.',
      keyRules: [
        'Gradient descent: `w_new = w − η · slope`; guard against Overfitting & Shortcut Learning.',
        '4 Learning Families: Supervised (Class/Reg), Unsupervised (Cluster/Anomaly), Self-Supervised (LLMs), RL (Reward vs Value).',
        'Stable Diffusion denoises images; ChatGPT = Pre-train + SFT + RLHF; Model ≠ Product ≠ Agent.'
      ],
      limits: 'Labels are expensive ($14.3B Scale AI); RL struggles with delayed credit assignment.',
      checklist: ['Draw 5 concentric AI rings', 'Distinguish 4 learning types', 'Explain Overfitting & Shortcuts', 'Contrast Model/Product/Agent']
    }
  },
  {
    id: 'L22',
    lectureLabel: 'Lecture 22',
    part: 'Part IV',
    partTitle: 'Modern LLMs, Evaluation & AI Systems',
    title: 'From LLM to Harness (Software 3.0)',
    topics: ['Making the Model Answer: Prompting, Context and RAG', 'Making the Model Act: Tools, Agents and MCP', 'Building the Harness'],
    pdfLink: './pdfs/L22-From-LLM-to-Harness.pdf',
    sourceDeck: '17th - From LLM to Harness (Software 3.0).pdf',
    analogy: 'An LLM alone is like a brilliant car engine sitting on a garage floor—powerful, yet it stops after emitting one burst of text. The Harness (prompts, RAG library lookup, tools, MCP connectors, verification loops, and guardrails) is the steering wheel, wheels, and brakes that turn the engine into a drivable car (an Agent)!',
    deepDive: [
      {
        heading: 'Making the Model Answer: Two Failure Gaps & The Cheapest-First Ladder',
        body: 'When you ask a chatbot about your college’s attendance rules and it answers wrongly, **name the gap before fixing anything**:',
        bullets: [
          '**Knowledge Gap vs. Behaviour Gap:** **Knowledge Gap** = it doesn’t know (college rules, last week’s news, private files) → **give it the facts**. **Behaviour Gap** = it knows, yet replies in the wrong format, tone, or length → **show it what you want**.',
          '**Weights vs. Context Window:** Knowledge in **weights** is permanent yet frozen at cutoff and blurry (like JEE prep in your head); text in the **context window** is temporary, updatable, and exact (like open-book notes in front of you!).',
          '**Three Techniques, Cheapest First:** `1. Prompting` (minutes) → `2. Context Engineering` (hours) → `3. RAG` (days). Start cheapest; escalate only when needed.',
          '**Prompting’s 5 Moves:** (1) Be specific, (2) Give a role & audience, (3) Show 2–3 input→output examples, (4) State exact format (`5 bullets under 80 words`), (5) Don’t leave choices for the model to guess (`"write about climate change"` → `"You are a science teacher. In 5 bullets under 80 words, explain to Class 8 students how climate change affects the monsoon..."`).',
          '**Context Engineering:** The context window holds far more than your prompt—**System prompt + chat history + examples + documents + tool descriptions + tool results + current question**.'
        ],
        takeaway: 'Diagnose Knowledge vs Behaviour gap first, then climb Cheapest-First: Prompting → Context Engineering → RAG.'
      },
      {
        heading: 'RAG (Retrieval-Augmented Generation): The Library Pipeline',
        body: 'Suppose a student asks about your college’s **180-page academic regulations**. Retraining is slow/costly/blurry; pasting all 180 pages is expensive/slow and gets **"lost in the middle"**. **RAG** fetches only the exact right page:',
        bullets: [
          '**Phase 1 — Setup the Library (Once in Advance):** Collect documents → cut into small chunks → shelve/index them by meaning (embeddings).',
          '**Phase 2 — Answer Every Question:** User asks *"Will my days in hospital count towards attendance?"* → semantic search grabs **top 3 matching chunks** (e.g. **Section 7.2, p.46**: *"Up to 10 days of medical leave count toward attendance with a doctor’s certificate within 7 days"*) → prompt instructs model: *"Answer using only the text below. If not there, say you don’t know."* → crisp grounded reply!'
        ],
        takeaway: 'RAG turns a static model into an accurate open-book assistant over private/large PDFs without retraining.'
      },
      {
        heading: 'Making the Model Act: Chatbot vs. Agent, ReAct Loop, Tools & MCP',
        body: 'A chatbot can *explain* how to book a train ticket on IRCTC and stop; an **Agent** can *actually book it* by running tools in a loop:',
        bullets: [
          '**ReAct Loop (`Reasoning + Acting`):** **`1. Think`** (plan next step) → **`2. Act`** (call a tool) → **`3. Observe`** (read tool output) → **`Repeat`** until goal completes.',
          '**2030 Commonwealth Games Weather Trace:** Goal: *"Weather in host city of 2030 CWG?"* → Think "need city" → Act `search(...)` → Observe `Ahmedabad` → Think "get weather" → Act `weather("Ahmedabad")` → Observe `31°C, sunny` → Final Answer.',
          '**MCP (Model Context Protocol):** Standardized protocol letting harnesses plug cleanly into external tools, files, APIs, and data sources.',
          '**Workflow vs. Agent:** In a **Workflow**, steps are fixed in advance (`summarise → translate → email` — predictable, cheap, easy to debug, e.g., daily 6pm email summary or Monday attendance reports). In an **Agent**, the **model chooses steps dynamically** (flexible for researching new topics or fixing a failing test, yet harder to predict).'
        ],
        takeaway: 'ReAct = Think → Act → Observe → Repeat; start with deterministic Workflows before reaching for autonomous Agents.'
      },
      {
        heading: 'When Agents Fail (`p^N`) & Building the Harness (Software 3.0)',
        body: 'Even if each step succeeds **90%** of the time, errors compound exponentially because a multi-step run succeeds **only if every single step succeeds (`P = p^N`)**:',
        bullets: [
          '**The `0.9^N` Collapse:** `1` step = **`90%`**, `3` steps = **`73%`**, `5` steps = **`59%`**, `10` steps = **`35%`**, `20` steps = **`12%`**! Two ways out: **(1) use fewer steps** and **(2) verify/check every step**.',
          '**Building the Harness (`Agent = Model + Harness`):** Two coding apps using the *same* LLM behave completely differently—one only explains a bug fix, while the other edits code and runs tests because of its **Harness**. *"If you’re not the model, you’re the harness."* Like an engine vs. a complete car!'
        ],
        takeaway: 'Software 3.0 isn’t just prompts—engineering reliable AI means building the **Harness** (context, RAG, tools/MCP, step limits, and verification).'
      }
    ],
    formulas: [
      {
        name: 'The Harness Equation & Agent Compound Reliability Law',
        expr: 'Agent = Model + Harness   |   P(full run right) = pᴺ   |   ReAct Loop: Think → Act (Tool) → Observe → Repeat',
        symbols: [
          'Knowledge Gap vs Behaviour Gap: "Doesn’t know" (fix: give facts via Context/RAG) vs "Acts wrong format/tone" (fix: Prompting)',
          'Cheapest-First Ladder: 1. Prompting (minutes) → 2. Context Engineering (hours) → 3. RAG (days)',
          'RAG Pipeline: Chunk docs → Embed/Index by meaning → Search top-K relevant chunks → Ground answer',
          'ReAct (Reasoning + Acting): Think → Act (call tool/MCP) → Observe result → Repeat until goal met',
          'Workflow vs Agent: Workflow = fixed steps in advance (predictable); Agent = model picks steps dynamically',
          'pᴺ Reliability Trap: At p = 90% per step, 1 step = 90%, 3 steps = 73%, 5 steps = 59%, 10 steps = 35%, 20 steps = 12%!'
        ],
        whenToUse: [
          'Diagnosing why an AI failed (Knowledge Gap vs Behaviour Gap) before picking Prompting, Context, or RAG.',
          'Deciding between a fixed Workflow (daily 6pm email summary) vs an Agent (researching or fixing a failing test).'
        ],
        whenNotToUse: [
          'Never build an open-ended 20-step Agent when a deterministic 3-step Workflow solves the job cheaper and more reliably.'
        ],
        whyItWorks: 'Grounding answers in retrieved RAG chunks bridges the Knowledge Gap without retraining, while keeping steps small and verified defeats the `p^N` reliability collapse.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="160" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="360" y="32" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">AGENT = MODEL + HARNESS (Software 3.0)</text>
      <rect x="26" y="48" width="205" height="96" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="128" y="70" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">1. Make It Answer</text>
      <text x="128" y="90" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Prompting (5 moves)</text>
      <text x="128" y="106" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Context Window</text>
      <text x="128" y="122" text-anchor="middle" fill="var(--svg-ink)" font-size="10">RAG (Chunk → Top-K)</text>
      <path d="M235 96 L262 96" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="266" y="48" width="205" height="96" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="368" y="70" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">2. Make It Act (ReAct)</text>
      <text x="368" y="90" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Think → Act → Observe</text>
      <text x="368" y="106" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Tools + MCP Connectors</text>
      <text x="368" y="122" text-anchor="middle" fill="var(--svg-muted)" font-size="10">IRCTC / Search / Weather</text>
      <path d="M475 96 L502 96" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="506" y="48" width="188" height="96" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="600" y="70" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">3. Guard &amp; Verify</text>
      <text x="600" y="90" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Beat p^N failure:</text>
      <text x="600" y="106" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Fewer steps + check each</text>
      <text x="600" y="122" text-anchor="middle" fill="var(--svg-green)" font-size="10">0.9^10 = 35% vs 0.9^1 = 90%</text>
      <text x="360" y="160" text-anchor="middle" fill="var(--svg-muted)" font-size="10">"If you're not the model, you're the harness." — Start with Prompting → Context → RAG before fine-tuning.</text>
    </svg>`,
    traceTable: {
      caption: 'Cheapest-First Engineering Ladder & Workflow vs Agent Guide',
      headers: ['Technique / Pattern', 'Effort & Role', 'Concrete Example from Lecture'],
      rows: [
        ['1. Prompting (5 Moves)', 'Minutes · Fixes Behaviour Gap', 'Specificity, Role/Audience, Few-shot Examples, Format ("5 bullets <80w")'],
        ['2. Context Engineering', 'Hours · Shapes Context Window', 'System prompt + chat + examples + docs + tool descriptions/results'],
        ['3. RAG Pipeline', 'Days · Fixes Knowledge Gap', '180-page regulations → chunk → search top-3 → Section 7.2 (10 days medical leave)'],
        ['Workflow vs Agent', 'Fixed Steps vs Dynamic Loop', 'Workflow: 6pm email summary; Agent: fix failing test / multi-hop search+weather']
      ]
    },
    workedExample: {
      title: 'Tracing RAG + Multi-Step ReAct Agent + Calculating `p^N` Collapse',
      prompt: '(a) A user asks: "What’s the weather in the city hosting the 2030 Commonwealth Games?" Trace the ReAct Agent steps. (b) If each tool step succeeds 90% of the time, what is the chance a 10-step vs 20-step agent finishes error-free?',
      hint: 'ReAct alternates Think → Act → Observe; multiply probabilities `0.9^N`.',
      steps: [
        'Step 1 (Think→Act→Observe): Think "need host city first" → `search("2030 Commonwealth Games host city")` → Observe `"Ahmedabad"`.',
        'Step 2 (Think→Act→Observe): Think "get weather there" → `weather("Ahmedabad")` → Observe `"31°C, sunny"` → Final Answer.',
        'Reliability check: `0.9¹⁰ ≈ 0.3487` (**35%**) for 10 steps; `0.9²⁰ ≈ 0.1216` (**12%**) for 20 steps! Only fewer steps + step verification saves it.'
      ],
      solution: 'ReAct chains `search` then `weather` via Think–Act–Observe. Compounding 90% accuracy drops to 35% at 10 steps and 12% at 20 steps.',
      sanityCheck: 'Check Slide 73: 1 step=90%, 3 steps=73%, 5 steps=59%, 10 steps=35%, 20 steps=12%.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Why does Lecture 22 recommend RAG over (a) retraining the model and (b) pasting all 180 pages of college regulations into the prompt?',
        hint: 'Compare cost, memory blurriness, speed, and "lost in the middle".',
        steps: ['Retraining is slow, costly, and still leaves only blurry weight memory.', 'Pasting 180 pages is expensive, slow, and key details get lost in the middle of a giant context.', 'RAG pre-chunks the PDF once and retrieves only the top ~3 exact chunks per question—fast, cheap, and exact.'],
        solution: 'RAG is cheaper and fresher than retraining, and sharper/faster than stuffing all 180 pages into context.',
        sanityCheck: 'RAG = Retrieval-Augmented Generation ("trip to the library").'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Classify each task as Workflow or Agent: (1) Every Monday send attendance report to each mentor; (2) Research a new topic and figure out how to explain it; (3) Fix a failing code test; (4) Every night at 6 pm summarise today’s emails.',
        hint: 'Who picks the steps: programmer in advance (Workflow) or model dynamically (Agent)?',
        steps: ['(1) Monday attendance report → Workflow (fixed steps).', '(2) Research & figure out explanation → Agent (adaptive steps).', '(3) Fix failing test → Agent (read error, edit, re-run loop).', '(4) 6pm email summary → Workflow (fixed pipeline).'],
        solution: 'Workflow: (1), (4); Agent: (2), (3).',
        sanityCheck: 'Start with the simplest Workflow that works—many "agents" are just workflows with one LLM step.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'What is MCP (Model Context Protocol) and how does "Agent = Model + Harness" explain why two apps using the exact same LLM behave completely differently?',
        hint: 'Engine vs car; standardized USB-C plug for tools/data.',
        steps: ['MCP provides a standard protocol connecting LLM harnesses cleanly to external tools, databases, and services.', 'Two apps with the same LLM differ entirely because of their Harness: system prompt, RAG index, available tools/MCP servers, verification checks, and retry loops.', 'One app only explains how to fix a bug (chatbot); the other reads files, edits code, and runs tests via its harness (agent).'],
        solution: 'MCP standardizes tool/context connections; the Harness wraps the raw engine (Model) with context, tools, verification, and loops to turn text generation into real action.',
        sanityCheck: 'Name the gap (Knowledge vs Behaviour) before choosing Prompting vs Context vs RAG vs Tools.'
      }
    ],
    traps: [
      'Calling an Agent when a predictable Workflow is needed — Workflows are cheaper, deterministic, and easier to debug.',
      'Assuming 90% per-step accuracy is "pretty reliable" for a 20-step agent — `0.9²⁰` is only 12%!',
      'Trying to fix a Knowledge Gap (private college rules) with Prompting tricks instead of giving facts via Context/RAG.'
    ],
    cram: {
      intuition: 'Alone, an LLM emits text and stops; the Harness adds Prompting, Context, RAG, Tools/MCP, and ReAct loops with verification.',
      keyRules: [
        'Knowledge Gap (needs facts → Context/RAG) vs Behaviour Gap (needs format/tone → Prompting).',
        'Cheapest first: Prompting (5 moves) → Context Engineering → RAG (chunk → search top-K → answer).',
        'ReAct = Think → Act → Observe; `P(run) = p^N` (0.9¹⁰=35%, 0.9²⁰=12%) → fewer steps + check every step.'
      ],
      limits: 'Agents are harder to predict and compound errors exponentially with step count `N`.',
      checklist: ['Contrast Knowledge vs Behaviour gap', 'Trace RAG 2-phase pipeline', 'Trace ReAct + MCP role', 'Compute 0.9^N reliability']
    }
  }
];
