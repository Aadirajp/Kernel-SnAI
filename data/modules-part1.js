// data/modules-part1.js
// Syllabus Lectures 2–8 (Part I: Computer Systems, Hardware/Software, CLI, Interfaces, OS & Compilers)
window.SAI_MODULES_PART1 = [
  {
    id: 'L02',
    lectureLabel: 'Lecture 2',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Computer Systems',
    topics: ['Input–Process–Output–Store', 'Reprogrammability', 'Embedded, PC, Server, Supercomputer', 'CPU / GPU / TPU', 'History: Babbage, ENIAC, IBM PC, Mac'],
    pdfLink: './pdfs/L02-Computer-Systems.pdf',
    sourceDeck: '1st - Computer Systems.pdf',
    analogy: 'Think of a computer like a versatile kitchen chef rather than a juice machine. A juicer only crushes oranges (one fixed job). A computer can act as a calculator, camera, medical scanner, or AI tutor simply by swapping the recipe (program) you hand it.',
    deepDive: [
      {
        heading: 'One-Tool-ism & What Truly Defines a Computer',
        body: 'Lecture 2 opens with **One-Tool-ism**: "Tools don’t just limit your solutions—they limit the problems you can see. To a hammer, a screw isn’t a screw; it’s a nail that won’t behave." From a mobile phone, MRI machine, robotic hand, and server datacenter, they all rely on computers.',
        bullets: [
          '**Input → Process → Output → Store:** A computer is an electronic device that takes input, processes it according to stored instructions (a program), produces output, and stores information.',
          '**Juicer vs. Computer:** A juicer takes oranges (input), crushes them (process), and outputs juice—yet it is **not** a computer because it performs one fixed mechanical task and cannot be reprogrammed.',
          '**Is a Calculator a Computer?** **Yes**—calculators are *special-purpose computers* designed for math operations with fixed/limited programming, a simple interface, and minimal memory.'
        ],
        takeaway: 'The defining superpower of a computer is **reprogrammability**: load different programs and the exact same hardware solves totally different problems.'
      },
      {
        heading: 'Computers Everywhere: Healthcare, Infrastructure, Space & Frontier Tech',
        body: 'Modern society runs on specialized computing systems hidden in plain sight across critical industries:',
        bullets: [
          '**Healthcare:** Smartwatches monitor heart rate continuously; **MRI machines** reconstruct detailed body images; **pacemakers** regulate heartbeats in real time.',
          '**Critical Infrastructure:** Nuclear power plants use computerized safety interlocks; **air traffic control** coordinates thousands of flights; **power grids** balance electricity supply and demand every second.',
          '**Space Exploration:** **Mars rovers** run embedded computers; the **James Webb Space Telescope** processes and transmits space data; **SpaceX rockets** land autonomously via guidance software.',
          '**Frontier Tech & Everyday Life:** **Robots** sense (sensors), think (computers), and act (motors) in factories, hospitals, and warehouses. **Social media** (Instagram, Facebook, X) uses smart algorithms for feeds, ads, and recommendations. **3D printing** builds physical layers from digital designs (IIT Madras built India’s first 500 sq. ft. 3D-printed house in 21 days; Icon + Lennar in Texas). **AR vs VR & Metaverse:** Augmented Reality overlays digital objects onto the real world, while Virtual Reality creates an entirely virtual world (such as the **metaverse**, a shared virtual space, or VR room-color previews; Apple Vision Pro blends both as Mixed Reality).'
        ],
        takeaway: 'Every domain—from pacemakers to rockets to social feeds—relies on software instructing specialized or general computers.'
      },
      {
        heading: 'Four Scale Classes of Computers + Quantum & Processor Types',
        body: 'Computers are sized and optimized for their jobs—from invisible single-chip controllers inside appliances up to room-sized AI supercomputers.',
        bullets: [
          '**Embedded Systems:** Small computers built inside a machine to control its operation (e.g., **Roomba** controlling sensors, wheels, motors, navigation; **washing machine, refrigerator, smartwatch, traffic lights, microwave, ATM**). A **Tesla car** is not one computer—it contains **many** small embedded computers working together for cameras, braking, battery, navigation, and self-driving.',
          '**Personal Computers (PCs):** Designed for a single person (desktops, laptops, smartphones) for browsing, documents, coding, games, and media.',
          '**Servers & Datacenters:** Powerful machines storing and serving websites, data, and apps to thousands/millions of users simultaneously over networks.',
          '**Supercomputers:** Extremely fast machines (e.g., **IBM Blue Gene/P**) used for weather forecasting, scientific simulation, space research, and large-scale AI training.',
          '**Quantum Computing:** Traditional computers evaluate one classical path/possibility at a time, whereas quantum computers leverage quantum physics to process many possibilities simultaneously for specialized problems.',
          '**Three Key Processors:** **CPU** (Central Processing Unit—general brain on the motherboard inside the CPU cabinet), **GPU** (Graphics Processing Unit—pixels, video, parallel math), and **TPU** (Tensor Processing Unit—custom Google processor built specifically for AI & ML).'
        ],
        takeaway: 'Know what sits inside each machine: Roomba = 1 embedded system; Tesla = many networked embedded computers; Server = multi-user host; Supercomputer = massive scientific/AI cluster.'
      },
      {
        heading: 'History of Computing Milestones',
        body: 'Computing evolved from mechanical designs in the 1800s to room-sized electronics and personal desktop machines:',
        bullets: [
          '**19th Century — Charles Babbage:** Called the "father of the computer" for the **Difference Engine** and **Analytical Engine** (a mechanical general-purpose computer vision).',
          '**1940s — ENIAC:** Electronic Numerical Integrator and Computer—the first general-purpose **electronic digital** computer, filling an entire room.',
          '**1981 — IBM PC:** Established the personal computer standard with an **open architecture**.',
          '**1984 — Apple Macintosh:** Popularized personal computing with a sleek design and an intuitive **Graphical User Interface (GUI)**.'
        ],
        takeaway: 'Babbage (1800s mechanical) → ENIAC (1940s electronic) → IBM PC (1981 open PC) → Macintosh (1984 GUI).'
      }
    ],
    formulas: [
      {
        name: 'Core Computer Cycle & Reprogrammability Rule',
        expr: 'Computer = Hardware + Stored Program → [Input → Process → Output] + Store',
        symbols: [
          'Input: raw data or user commands (keyboard, sensor, mic)',
          'Process: CPU/GPU/TPU executing loaded instructions',
          'Output: transformed result (screen, motor, audio)',
          'Store: keeping data & instructions in memory/storage',
          'Reprogrammable: same hardware runs many tasks by changing software'
        ],
        whenToUse: [
          'Distinguishing true computers (laptop, smartphone, calculator) from fixed appliances (juicer, toaster).',
          'Classifying systems by scale: Embedded → PC → Server → Supercomputer.'
        ],
        whenNotToUse: [
          'Do not treat a non-reprogrammable mechanical device as a general-purpose computer.'
        ],
        whyItWorks: 'Once instructions live as data in memory, changing the program transforms what the physical machine does without rewiring circuits.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="704" height="159" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="28" y="42" width="135" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="95" y="72" text-anchor="middle" fill="var(--svg-blue)" font-size="13" font-weight="700">1. INPUT</text>
      <text x="95" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Data + Program</text>
      <path d="M168 78 L198 78" stroke="var(--svg-ink)" stroke-width="2" marker-end="url(#arr)"/>
      <rect x="202" y="34" width="165" height="88" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="284" y="66" text-anchor="middle" fill="var(--svg-accent)" font-size="13" font-weight="700">2. PROCESS</text>
      <text x="284" y="86" text-anchor="middle" fill="var(--svg-ink)" font-size="11">CPU / GPU / TPU</text>
      <text x="284" y="104" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Follows instructions</text>
      <path d="M372 78 L402 78" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="406" y="42" width="135" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="473" y="72" text-anchor="middle" fill="var(--svg-green)" font-size="13" font-weight="700">3. OUTPUT</text>
      <text x="473" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Screen / Action</text>
      <path d="M546 78 L572 78" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="576" y="42" width="120" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="636" y="72" text-anchor="middle" fill="var(--svg-amber)" font-size="13" font-weight="700">4. STORE</text>
      <text x="636" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Memory / Disk</text>
      <text x="360" y="148" text-anchor="middle" fill="var(--svg-muted)" font-size="11">One-Tool-ism warning: Don't confuse fixed-purpose machines (juicer) with reprogrammable computers.</text>
    </svg>`,
    traceTable: {
      caption: 'Computer Scale & Processor Comparison (from Lecture 2)',
      headers: ['System Type', 'Primary Purpose', 'Real Example', 'Key Processor Focus'],
      rows: [
        ['Embedded System', 'Small dedicated computer inside a device', 'Roomba, MRI, pacemaker, Tesla ECUs', 'Microcontroller / low-power CPU'],
        ['Personal Computer (PC)', 'Single-user general tasks', 'Laptop, Desktop, Smartphone', 'CPU + integrated/discrete GPU'],
        ['Server / Datacenter', 'Serves data/websites to many users simultaneously', 'GitHub servers, cloud racks', 'Multi-core server CPUs + GPUs'],
        ['Supercomputer', 'Massive scientific & AI workloads', 'IBM Blue Gene/P, weather & AI clusters', 'Thousands of CPUs + GPUs / TPUs']
      ]
    },
    workedExample: {
      title: 'Classifying Everyday Machines: Juicer vs Roomba vs Tesla',
      prompt: 'A student claims: (a) a fruit juicer is a computer because it takes oranges as input and outputs juice, and (b) a Tesla car is just one big computer. Evaluate both claims.',
      hint: 'Check reprogrammability and whether a machine contains one or many embedded computers.',
      steps: [
        'Check (a) Juicer: It performs Input → Process → Output mechanically, but it cannot load or run different programs. It is NOT a computer.',
        'Check (b) Tesla: Inside a modern car, separate embedded computers handle cameras, braking, battery management, navigation, and infotainment.',
        'Also note: A calculator IS a special-purpose computer (fixed/limited programming), and a Roomba is an embedded computer controlling sensors, wheels, and navigation.'
      ],
      solution: 'Both claims are false: a juicer lacks stored-program reprogrammability, and a Tesla contains many networked embedded computers working together.',
      sanityCheck: 'Verify: Can you install a different algorithm on a juicer? No. Can a Roomba sense, compute, and drive motors via code? Yes (embedded system).'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Why is a Google TPU built separately from a standard CPU?',
        hint: 'Think about what mathematical workload dominates AI/ML training vs general branching tasks.',
        steps: ['CPU handles general control flow and OS tasks.', 'GPU excels at parallel graphics/pixels.', 'TPU (Tensor Processing Unit) is custom-designed by Google specifically for AI/ML matrix & tensor operations.'],
        solution: 'TPUs are specialized hardware accelerators optimized for tensor math in AI/ML, achieving far higher throughput per watt than general CPUs.',
        sanityCheck: 'CPU = general brain, GPU = graphics/parallel, TPU = Google custom AI tensor chip.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Order these computing milestones chronologically and state each one’s significance: Apple Macintosh, Analytical Engine, ENIAC, IBM PC.',
        hint: '19th century mechanical → 1940s electronic → early 1980s PCs.',
        steps: ['1830s: Charles Babbage designed the Analytical Engine (mechanical general computer concept).', '1940s: ENIAC (first general-purpose electronic digital computer, room-sized).', '1981: IBM PC (open-architecture personal computer standard).', '1984: Apple Macintosh (mainstream intuitive GUI).'],
        solution: 'Analytical Engine (19th c.) → ENIAC (1940s) → IBM PC (1981) → Apple Macintosh (1984).',
        sanityCheck: 'IBM PC preceded Macintosh by 3 years (1981 vs 1984).'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Explain "One-Tool-ism" from the lecture and how it applies when choosing between CPU, GPU, and Quantum computers.',
        hint: 'To a hammer, every problem looks like a nail.',
        steps: ['One-Tool-ism means relying on a single familiar tool limits which problems you even notice or solve well.', 'Using only a CPU for massive neural networks is slow; using a quantum computer for simple web browsing makes no sense.', 'Match the architecture (Embedded, PC, Server, GPU/TPU, Quantum) to the problem constraints.'],
        solution: 'One-Tool-ism blinds engineers to specialized solutions. Classical CPUs excel at sequential logic, GPUs/TPUs at parallel AI/graphics, and Quantum computers at specific physics/search problems.',
        sanityCheck: 'Quantum computers process superpositions of possibilities for specific problems, not everyday apps.'
      }
    ],
    traps: [
      'Calling any IPO device (like a juicer) a computer — a computer must execute stored programs / be reprogrammable.',
      'Confusing GPU (graphics + parallel math) with TPU (Google custom AI tensor chip).',
      'Thinking AR and VR are identical: AR overlays digital content onto the real world; VR creates an entirely virtual environment.'
    ],
    cram: {
      intuition: 'A computer is an electronic reprogrammable machine: Input → Process → Output + Store.',
      keyRules: [
        'Embedded (Roomba, ATM) vs PC (laptop) vs Server (cloud) vs Supercomputer (AI/weather).',
        'CPU = general logic; GPU = massive parallelism; TPU = custom AI tensors.',
        'History: Babbage (Analytical Engine) → ENIAC (1940s) → IBM PC (1981) → Macintosh (1984).'
      ],
      limits: 'Quantum computers only beat classical ones on specific problem classes; avoid One-Tool-ism.',
      checklist: ['Explain reprogrammability vs juicer', 'Contrast CPU vs GPU vs TPU', 'Name 4 types of computers', 'Recall 1940s ENIAC & 1981/1984 PCs']
    }
  }
];
