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
  },
  {
    id: 'L03',
    lectureLabel: 'Lecture 3',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Computer Hardware and Software',
    topics: ['Computer Hardware', 'Computer Software', 'Operating System'],
    pdfLink: './pdfs/L03-Computer-Hardware-and-Software.pdf',
    sourceDeck: '2nd - Computer Hardware and Software.pdf',
    analogy: 'Hardware is the physical kitchen (stove, knives, fridge, counter), Software is the recipe book, and the Operating System is the Head Chef who coordinates which dish gets burner time and counter space without chefs colliding.',
    deepDive: [
      {
        heading: 'Hardware: Input, Internal Compute, Output & Storage',
        body: '**Hardware** is the physical "body" of the computer—every part you can see and touch. Without software, hardware sits idle because the CPU doesn’t know what to compute and the monitor doesn’t know what to draw.',
        bullets: [
          '**Input Devices:** Send data or commands into the machine—keyboard, mouse, webcam, microphone, digital pen, touchscreen, scanner, game controller.',
          '**Output Devices:** Show results or feedback—monitor, printer, speakers, headset, projector.',
          '**Internal Hardware (on the Motherboard):** **CPU** (Central Processing Unit, mounted in a motherboard **socket**, acts as the brain for calculations and decisions), **GPU** (Graphics Processing Unit, handles high-speed visuals, 3D modeling, VR, video editing, and AI), **RAM** (primary memory), and **HDD / SSD** (secondary storage).'
        ],
        takeaway: 'Hardware falls into 4 functional buckets: Input, Compute (CPU/GPU + Motherboard), Memory/Storage (RAM + SSD/HDD), and Output.'
      },
      {
        heading: 'CPU vs. GPU and RAM vs. Secondary Storage (HDD / SSD)',
        body: 'Exam questions frequently test whether you confuse **memory** with **storage**, or **CPU** with **GPU**:',
        bullets: [
          '**CPU vs. GPU:** The **CPU** has a **few powerful cores** optimized for sequential logic, branching, and general OS decisions. The **GPU** has **thousands of smaller cores** optimized for doing massive parallel calculations at once (screen pixels, games, AI matrices).',
          '**RAM (Random Access Memory):** Fast, temporary primary working memory holding currently running programs and active data. RAM is **volatile**—when power turns off, everything in RAM is cleared.',
          '**Secondary Storage (HDD vs. SSD):** Non-volatile long-term storage that keeps data when powered off. **HDD (Hard Disk Drive)** uses spinning magnetic platters and mechanical read/write heads. **SSD (Solid State Drive)** uses electronic flash memory with **no moving parts**, making it dramatically faster than an HDD.'
        ],
        takeaway: 'RAM = volatile active workspace (fast, lost on power-off). SSD = flash permanent storage (fast). HDD = spinning magnetic disk (slower).'
      },
      {
        heading: 'System Software vs. Application Software (The 3-Layer Stack)',
        body: '**Software** is a collection of programs/instructions telling hardware what to do (e.g., playing music uses Spotify/VLC software driving CPU, RAM, and speakers). Software divides cleanly into two layers:',
        bullets: [
          '**System Software:** Controls and manages hardware and system resources, providing the platform other programs run on. Examples: **Operating Systems, Device Drivers, Compilers, Programming Languages, Package Managers, System Utilities**.',
          '**Application Software:** Lets users perform useful everyday tasks and relies on System Software to access hardware. Examples: **Chrome/Browsers, Spotify/Media Players, MS Word/Office tools, Games, Messaging apps, Databases**.',
          '**The 3-Layer Stack:** `[Applications (Chrome, Word)]` → `[Operating System (Windows, Linux, macOS)]` → `[Hardware (CPU, RAM, Disk)]`.'
        ],
        takeaway: 'Drivers, compilers, and package managers are **System Software**—not Application Software!'
      },
      {
        heading: 'The Operating System: Face of the Machine (Windows vs. macOS vs. Linux vs. Android)',
        body: 'When you power on a device, you interact with the **Operating System**, never bare CPU/RAM directly. Lecture 3 compares four major OSes and shows Ubuntu Linux running on the same physical laptop:',
        bullets: [
          '**macOS:** Runs on Apple MacBooks; tightly integrated with Apple hardware; very low learning curve, polished UX, minimal hardware customization.',
          '**GNU/Linux (e.g. Ubuntu):** Open-source OS powering laptops, servers, cloud infrastructure, and supercomputers worldwide; moderate-to-high learning curve, maximum customization and DIY control.',
          '**Microsoft Windows:** Most widely used desktop OS in homes, schools, and enterprises; broad app/game/hardware compatibility, user-friendly.',
          '**Android:** Mobile OS built for phones/tablets focusing on touch interaction, portability, and battery efficiency.',
          '**Same Hardware, Different Experience:** Booting Ubuntu Linux instead of Windows/macOS on the *exact same* CPU, RAM, and SSD changes the File Manager, Web Browser, and Process/Task Manager completely because the OS defines the machine’s personality.'
        ],
        takeaway: 'Same physical hardware feels and behaves completely differently when you swap the Operating System.'
      }
    ],
    formulas: [
      {
        name: 'The 3-Layer Software Stack',
        expr: 'Application Software (Chrome, Spotify) → System Software (OS, Drivers, Compilers) → Hardware (CPU, RAM, SSD)',
        symbols: [
          'Hardware: physical parts (CPU, GPU, RAM, SSD/HDD, I/O devices)',
          'System Software: OS, device drivers, compilers, package managers',
          'Application Software: user-facing programs relying on system software',
          'RAM: fast, volatile working memory (lost on power off)',
          'SSD/HDD: non-volatile secondary storage (SSD flash > HDD spinning disk)'
        ],
        whenToUse: [
          'Explaining how Spotify plays music (Spotify app → OS + audio driver → CPU/RAM/speakers).',
          'Deciding whether data survives a power outage (SSD/HDD yes, RAM no).'
        ],
        whenNotToUse: [
          'Never call RAM "permanent storage" or treat an OS as application software.'
        ],
        whyItWorks: 'Applications never talk directly to raw hardware pins; the OS abstracts hardware into safe, reusable services across Windows, macOS, and Linux.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="160" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="40" y="24" width="380" height="36" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="230" y="47" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Application Software (Chrome, VS Code, Spotify)</text>
      <rect x="40" y="72" width="380" height="36" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="230" y="95" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">System Software (OS: Linux/macOS/Windows, Drivers, Compilers)</text>
      <rect x="40" y="120" width="380" height="36" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="230" y="143" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">Physical Hardware (CPU, GPU, RAM, SSD/HDD, Motherboard)</text>
      <rect x="450" y="24" width="235" height="60" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="464" y="46" fill="var(--svg-amber)" font-size="11" font-weight="700">RAM (Primary Memory)</text>
      <text x="464" y="66" fill="var(--svg-ink)" font-size="11">Fast · Temporary · Volatile</text>
      <rect x="450" y="96" width="235" height="60" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="464" y="118" fill="var(--svg-green)" font-size="11" font-weight="700">SSD / HDD (Secondary)</text>
      <text x="464" y="138" fill="var(--svg-ink)" font-size="11">Flash (fast) / Disk · Persistent</text>
    </svg>`,
    traceTable: {
      caption: 'CPU vs GPU & RAM vs Secondary Storage',
      headers: ['Component', 'Architecture / Trait', 'Persistence', 'Best Workload'],
      rows: [
        ['CPU', 'Few powerful cores, mounted in motherboard socket', 'N/A (registers only)', 'General sequential tasks, OS decisions'],
        ['GPU', 'Thousands of smaller parallel cores', 'N/A (VRAM volatile)', 'Graphics, 3D rendering, AI matrix math'],
        ['RAM', 'High-speed electronic working memory', 'Volatile (clears on power off)', 'Active programs and open variables'],
        ['SSD vs HDD', 'SSD = flash (no moving parts); HDD = magnetic platters', 'Non-volatile (permanent)', 'Long-term OS, apps, and user files']
      ]
    },
    workedExample: {
      title: 'Tracing What Happens When You Play a Song on Spotify',
      prompt: 'Trace how Hardware, System Software, and Application Software interact when you click Play in Spotify on Ubuntu Linux.',
      hint: 'Start from mouse click input → OS → Spotify app → OS audio driver → speakers.',
      steps: [
        'Input hardware (mouse/trackpad) sends click coordinates to the OS via device drivers.',
        'The OS routes the click to Spotify (Application Software) whose code & song buffer sit in RAM.',
        'Spotify asks the OS (System Software) to decode/stream audio through the CPU and sound driver.',
        'Hardware (CPU, RAM, audio chip, speakers) converts digital bytes into sound output.'
      ],
      solution: 'Input → OS Driver → Spotify App (RAM) → CPU + OS Audio Stack → Speaker Output.',
      sanityCheck: 'Notice Spotify never touches speaker hardware pins directly — it goes through the OS.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Why is an SSD noticeably faster than an HDD when booting an OS or opening large files?',
        hint: 'Compare physical moving platters vs solid-state flash memory.',
        steps: ['HDD uses spinning magnetic platters and mechanical read/write heads.', 'SSD uses electronic flash memory with zero moving parts.', 'Electronic access eliminates seek/rotational mechanical delay.'],
        solution: 'SSDs use flash memory with no moving parts, giving much faster read/write speeds and lower latency than mechanical HDDs.',
        sanityCheck: 'Both are non-volatile secondary storage, only speed/mechanism differs.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'You have 16 GB RAM and a 512 GB SSD. You are editing an unsaved document when the battery dies completely. Which data survives and why?',
        hint: 'Check volatile vs non-volatile memory.',
        steps: ['Previously saved files live on the 512 GB SSD (non-volatile) → survive.', 'Unsaved edits in the editor sit only in RAM (volatile) → lost when power cuts.'],
        solution: 'Files written to the SSD survive; unsaved edits held only in volatile RAM are lost.',
        sanityCheck: 'RAM = volatile working desk; SSD = locked filing cabinet.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Two identical laptops (same CPU, RAM, SSD) run Windows and Ubuntu Linux respectively. Why do their File Manager, Browser, and Task Manager look and behave differently?',
        hint: 'Slide 40: "Same Hardware, Different Experience."',
        steps: ['Hardware only provides raw compute/memory/storage.', 'The Operating System (the "face of the machine") defines the interface, process/task scheduler, filesystem layout, and driver ecosystem.', 'Changing the OS changes the entire user and developer experience on identical hardware.'],
        solution: 'Because you interact with the OS, not bare hardware; different OSes provide different UI shells, utilities, and resource-management policies.',
        sanityCheck: 'Hardware didn’t change; System Software layer changed.'
      }
    ],
    traps: [
      'Calling RAM "storage" — RAM is temporary volatile memory; SSD/HDD is permanent secondary storage.',
      'Classifying Compilers or Device Drivers as Application Software — they are System Software.',
      'Forgetting that CPU has few powerful cores while GPU has thousands of smaller cores.'
    ],
    cram: {
      intuition: 'Hardware = physical body; System Software (OS/drivers/compilers) = manager; Application Software = user tools.',
      keyRules: [
        'RAM = volatile working memory; SSD (flash) & HDD (magnetic) = non-volatile storage.',
        'CPU (few fast cores, branching) vs GPU (thousands of parallel cores, AI/graphics).',
        'OS acts as the face of the machine: macOS, GNU/Linux, Windows, Android.'
      ],
      limits: 'Without software, hardware cannot do anything; without an OS, apps cannot safely share hardware.',
      checklist: ['Distinguish RAM vs SSD/HDD', 'Give 3 System Software examples', 'Contrast CPU vs GPU cores', 'Explain the 3-layer stack']
    }
  }
];
