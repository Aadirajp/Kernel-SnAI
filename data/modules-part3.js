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
  }
];
