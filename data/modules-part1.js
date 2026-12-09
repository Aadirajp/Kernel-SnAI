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
  },
  {
    id: 'L04',
    lectureLabel: 'Lecture 4',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Command-Line Interface (CLI)',
    topics: ['Terminal', 'CLI File & Directory Management', 'CLI Package Management', 'CLI Flags, Options & Operators'],
    pdfLink: './pdfs/L04-Command-Line-Interface-CLI.pdf',
    sourceDeck: '3rd - Command-Line Interface (CLI).pdf',
    analogy: 'A GUI (Finder) is like pointing at items on a restaurant picture menu one by one; the CLI (Terminal) is like speaking fluent shorthand to the chef—one typed line can create 1,000 folders or chain tools together in a blink.',
    deepDive: [
      {
        heading: 'Why Terminal Beats Clicking (The 1,000-Folder Challenge)',
        body: 'In the class activity, creating `terminal-practice` and 10 subfolders (`folder_1` to `folder_10`) manually in Finder quickly feels repetitive—and creating **1,000 folders** by hand would take hours. A **Command-Line Interface (CLI)** lets you drive the OS by typing exact text commands in **Terminal** (`⌘ Command + Space` → type `Terminal` → Enter on macOS).',
        bullets: [
          '**`pwd` (Print Working Directory):** Tells you the exact **absolute path** of where you currently stand inside the computer.',
          '**`mkdir <name>` (Make Directory):** Creates a new folder (or 1,000 folders in a single command/loop!).',
          '**`cd <folder>` (Change Directory):** Moves you from your current folder into another—like walking into another room in your house.',
          '**`ls` (List):** Displays files and folders inside the current directory (returns nothing if the folder is empty).'
        ],
        code: 'mkdir terminal-practice\ncd terminal-practice\npwd\nls',
        takeaway: 'CLI turns tedious repetitive GUI clicking into fast, repeatable one-line commands.'
      },
      {
        heading: 'Creating, Writing, Reading, Copying, Moving & Deleting Files',
        body: 'Once inside a directory, six core commands cover almost all everyday file manipulation:',
        bullets: [
          '**`touch hello.txt`:** Creates a new empty file.',
          '**`echo "Hello" > hello.txt`:** Prints text and redirects (`>`) it into `hello.txt` (note: `>` **overwrites** existing file content; `>>` appends).',
          '**`cat hello.txt`:** Reads and displays file contents directly in the terminal.',
          '**`cp a.txt b.txt`:** Copies `a.txt` to `b.txt`, preserving `a.txt` (if `b.txt` exists, its content is overwritten by `a.txt`).',
          '**`mv` (Move & Rename):** Moves files/folders to a new path OR renames them in place (e.g., `mv alphabets letters`, `mv hello.txt modifiedName.txt`).',
          '**`rm <file>` (Remove):** Permanently deletes files/directories from the filesystem—there is **no Trash / Recycle Bin** safety net!'
        ],
        code: 'touch notes.txt\necho "First line" > notes.txt\ncat notes.txt\ncp notes.txt backup.txt\nmv notes.txt renamed.txt',
        takeaway: 'Know the crucial difference: `cp` preserves the original, `mv` moves/renames it, and `rm` permanently deletes it.'
      },
      {
        heading: 'Commands Are Programs & Package Managers (`brew`, `apt`, `choco`)',
        body: 'In class, typing `say "hello"` worked immediately on macOS, while `cowsay "hello"` failed! Why? Because **a command is just an executable program**. `say` ships with macOS, whereas `cowsay` isn’t installed yet, so Terminal can’t find it.',
        bullets: [
          '**Package:** A bundled collection of software components ready to install.',
          '**Package Manager:** Automated CLI tool that finds, downloads, installs, updates, and removes software packages cleanly.',
          '**Across Operating Systems:** **Homebrew (`brew`)** on macOS (`https://brew.sh/`); **apt**, **yum**, **pacman**, **flatpak** on Linux; **Chocolatey** on Windows.',
          '**Class Examples:** Installing `fortune`, `cowsay`, `sl`, `lolcat`, and `telnet` via `brew install ...`—even watching Simon Jansen’s 1997 ASCII Star Wars via `telnet towel.blinkenlights.nl`!'
        ],
        takeaway: 'Terminal commands are not magic keywords—they are installed programs managed by tools like `brew` or `apt`.'
      },
      {
        heading: 'Command Anatomy (Options/Arguments) & Piping (`|`)',
        body: 'Every CLI invocation follows a structured grammar, and commands can be chained together so one program feeds the next:',
        bullets: [
          '**Structure:** `command` + `option/flag` + `argument`. In `cowsay -f dragon "I am a dragon"`, `cowsay` is the command, `-f` is an option modifying behavior (choose figure), and `dragon` + `"I am a dragon"` are arguments.',
          '**Piping (`|`):** Passes the standard output of the command on the left directly as the standard input of the command on the right (e.g. `cowsay -f tux "Linux penguin" | lolcat` or `fortune | cowsay | lolcat`).'
        ],
        code: 'cowsay -f dragon "I am a dragon"\nfortune | cowsay -f tux | lolcat',
        takeaway: 'Options (`-f`, `-l`) tune how a command behaves; pipes (`|`) connect small commands into powerful pipelines.'
      }
    ],
    formulas: [
      {
        name: 'Command Anatomy & Piping Operator',
        expr: 'command  [options/flags]  [arguments]   |   command2   >   file.txt',
        symbols: [
          'command: program name on PATH (e.g., cowsay, mkdir, ls)',
          'option/flag: modifies behavior (e.g., -f dragon, -l, -a)',
          'argument: target input (e.g., "I am a dragon", folder_1)',
          '| (pipe): sends stdout of left command as stdin of right command',
          '> (redirect): writes stdout into a file (overwriting); >> appends'
        ],
        whenToUse: [
          'Automating repetitive tasks (creating 1,000 folders, batch renaming, chaining tools).',
          'Installing CLI software cleanly via package managers (brew on macOS, apt on Ubuntu).'
        ],
        whenNotToUse: [
          'Remember rm permanently deletes files without moving them to Trash!'
        ],
        whyItWorks: 'Every CLI command is just an executable program found by the shell; flags customize it, and pipes compose small tools into powerful pipelines.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="145" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="30" y="38" fill="var(--svg-muted)" font-size="11" font-weight="700">COMMAND PIPELINE ANATOMY</text>
      <rect x="28" y="54" width="130" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="93" y="77" text-anchor="middle" fill="var(--svg-accent)" font-size="13" font-family="monospace" font-weight="700">cowsay</text>
      <text x="93" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Command</text>
      <rect x="172" y="54" width="110" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="227" y="77" text-anchor="middle" fill="var(--svg-blue)" font-size="13" font-family="monospace" font-weight="700">-f</text>
      <text x="227" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Option / Flag</text>
      <rect x="296" y="54" width="175" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="383" y="77" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-family="monospace" font-weight="700">dragon "Hello"</text>
      <text x="383" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Arguments</text>
      <text x="488" y="88" text-anchor="middle" fill="var(--svg-amber)" font-size="22" font-weight="800">|</text>
      <rect x="508" y="54" width="180" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="598" y="77" text-anchor="middle" fill="var(--svg-amber)" font-size="13" font-family="monospace" font-weight="700">lolcat</text>
      <text x="598" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Receives stdout via Pipe</text>
      <text x="360" y="136" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Package managers: Homebrew (macOS), apt/yum/pacman/flatpak (Linux), Chocolatey (Windows)</text>
    </svg>`,
    traceTable: {
      caption: 'Essential CLI Commands from Lecture 4',
      headers: ['Command', 'Meaning', 'Example', 'Effect'],
      rows: [
        ['pwd', 'Print Working Directory', 'pwd', 'Shows exact current path (e.g. /Users/dev/Desktop)'],
        ['ls / cd', 'List / Change Directory', 'cd terminal-practice && ls', 'Enters folder and lists contents'],
        ['mkdir / touch', 'Make Folder / Empty File', 'mkdir proj && touch a.txt', 'Creates directory & empty file'],
        ['echo / cat', 'Write / Read File', 'echo "hi" > a.txt && cat a.txt', 'Writes text into a.txt, prints it'],
        ['cp / mv / rm', 'Copy / Move-Rename / Delete', 'mv hello.txt run.txt', 'Renames or moves; rm deletes permanently'],
        ['brew install', 'Package Manager (macOS)', 'brew install cowsay', 'Finds, downloads & installs CLI program']
      ]
    },
    workedExample: {
      title: 'Why "say" Worked Out-of-the-Box While "cowsay" Failed Initially',
      prompt: 'On macOS Terminal, typing `say "hi"` works immediately, whereas `cowsay "hi"` prints `command not found`. Why, and how does Homebrew fix it?',
      hint: 'A command is just a program file installed on the machine.',
      steps: [
        'Every terminal command is simply an executable program.',
        'macOS bundles `say` by default, so the terminal finds it right away.',
        '`cowsay` is not pre-installed, so the shell fails to locate it.',
        'Running `brew install cowsay` uses Homebrew (macOS package manager) to find, download, and install `cowsay` into a directory the terminal searches.'
      ],
      solution: 'Commands are programs; `say` is built into macOS while `cowsay` must be installed via Homebrew (`brew install cowsay`).',
      sanityCheck: 'Verify: Does `brew` work on Ubuntu? No — Ubuntu uses `apt`, Arch uses `pacman`, Windows uses `chocolatey`/`winget`.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What is the difference between `cp a.txt b.txt` and `mv a.txt b.txt`?',
        hint: 'Does `a.txt` still exist afterward?',
        steps: ['`cp` duplicates `a.txt` into `b.txt`, keeping `a.txt` intact.', '`mv` moves/renames `a.txt` to `b.txt`, so `a.txt` no longer exists at the old path.', 'In both cases, if `b.txt` already existed, its contents are overwritten.'],
        solution: '`cp` copies (original preserved); `mv` moves/renames (original path removed).',
        sanityCheck: 'Use `mv` to rename folders too: `mv alphabets letters`.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Trace the output of: `touch notes.txt && echo "Line 1" > notes.txt && echo "Line 2" > notes.txt && cat notes.txt`.',
        hint: 'Notice `>` vs `>>`!',
        steps: ['`touch notes.txt` creates an empty file.', '`>` redirects and overwrites `notes.txt` with "Line 1".', 'The second `>` overwrites `notes.txt` again with "Line 2".', '`cat notes.txt` prints only "Line 2". (To keep both, use `>>`.)'],
        solution: 'Output is only `Line 2` because single `>` overwrites the file.',
        sanityCheck: 'Use `>>` whenever you want to append rather than overwrite.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Break down `fortune | cowsay -f tux | lolcat` into commands, options, arguments, and operators.',
        hint: 'Look at each `|` boundary separately.',
        steps: ['`fortune`: command generating a random quote (stdout).', '`|`: pipe passing `fortune` output as stdin to `cowsay`.', '`cowsay -f tux`: command=`cowsay`, option=`-f`, argument=`tux` (penguin).', '`| lolcat`: pipe coloring the ASCII art rainbow.'],
        solution: 'Three chained programs connected by two `|` pipes; `-f` is an option taking `tux` as its argument.',
        sanityCheck: 'Piping avoids creating temporary files between commands.'
      }
    ],
    traps: [
      'Confusing `>` (overwrite) with `>>` (append) when writing text via `echo`.',
      'Assuming `rm` sends files to Trash/Recycle Bin — `rm` deletes permanently.',
      'Thinking `say` or `cowsay` is "magic syntax" rather than a normal program installed on disk.'
    ],
    cram: {
      intuition: 'Terminal lets you drive the OS with text commands that scale effortlessly (1,000 folders in 1 command) and chain via pipes.',
      keyRules: [
        'Navigation/files: `pwd`, `ls`, `cd`, `mkdir`, `touch`, `echo`, `cat`, `cp`, `mv`, `rm`.',
        'Structure: `command [options/flags] [arguments]`; `|` pipes stdout → stdin.',
        'Package Managers: Homebrew (macOS), apt/yum/pacman/flatpak (Linux), Chocolatey (Windows).'
      ],
      limits: '`rm` has no undo; typing errors in paths or flags fail immediately.',
      checklist: ['Know cp vs mv vs rm', 'Know > vs >> vs |', 'Label command/option/argument', 'Name OS package managers']
    }
  },
  {
    id: 'L05',
    lectureLabel: 'Lecture 5',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Interfaces and Operating System',
    topics: ['Interfaces', 'Command-Line Interface (CLI)', 'Graphical User Interface (GUI)', 'Application Programming Interface (API)', 'Operating System', 'Operating System Architecture', 'Device Management'],
    pdfLink: './pdfs/L05-Interfaces-and-Operating-System.pdf',
    sourceDeck: '4th - Interfaces and Operating System.pdf',
    analogy: 'An interface is a "face-to-face" meeting point—like a steering wheel between driver and car, or a restaurant menu between customer and kitchen. You never walk into the kitchen to cook; you order through the menu (API).',
    deepDive: [
      {
        heading: 'What Is an Interface? (User↔Machine & Machine↔Machine)',
        body: 'Think of an **interface** as a "face-to-face"—any common boundary where a human meets a machine (a car steering wheel or TV remote) or where one piece of software meets another. Computers expose three primary interfaces:',
        bullets: [
          '**CLI (Command-Line Interface):** Text-based interaction where the OS provides a **shell** prompt (`zsh` on macOS, `bash` on Linux) for typing commands and reading text responses.',
          '**GUI (Graphical User Interface):** Visual interaction through windows, icons, buttons, and menus.',
          '**API (Application Programming Interface):** Program-to-program communication with zero buttons or screens.'
        ],
        takeaway: 'CLI & GUI connect humans to machines; APIs connect programs to other programs.'
      },
      {
        heading: 'CLI Trade-offs vs. The Birth & Design of the GUI',
        body: 'Why didn’t everyone stick to CLI forever? Because memorizing commands (and debugging tiny syntax errors in tools like `htop` or shell scripts) is hard for everyday users:',
        bullets: [
          '**Birth of GUI:** Pioneered in the **1970s at Xerox PARC** and popularized by the **1984 Apple Macintosh** using a **real-world office desk metaphor**—files look like **paper documents**, folders look like **office folders**, and deleting moves items to a **Trash Can**.',
          '**4 Traits of a "Good" GUI:** (1) **Hides Complexity** (shows only what is needed right now), (2) **Makes the Right Action Obvious** (clear buttons, hierarchy, navigation), (3) **Gives Feedback** (loading spinners, success, errors, hover states), and (4) **Speaks the User’s Language** (familiar words & real-world icons over jargon).',
          '**Designer Responsibility:** The OS gives developers a canvas—how clear or confusing an app feels depends on human design decisions.'
        ],
        takeaway: '1970s Xerox PARC → 1984 Macintosh brought the desktop metaphor; good GUIs hide complexity, clarify actions, give instant feedback, and speak human language.'
      },
      {
        heading: 'APIs: How Applications Talk (The Restaurant Menu Analogy)',
        body: 'Just as a restaurant **menu** sits between the **Customer** and the **Kitchen**, an **API** lets one application request data or services from another without needing to know how the other program works internally.',
        bullets: [
          '**Live CLI Example:** Running `curl http://api.open-notify.org/iss-now.json` sends a request from your terminal program to an astronomy server and returns clean JSON: `{"timestamp": 1788100039, "iss_position": {"longitude": "-128.3012", "latitude": "41.0496"}, "message": "success"}`.',
          '**Key Insight:** Here, you used the **CLI** (`curl`) to talk to a remote **API**—proving CLI and API work cleanly together.'
        ],
        code: 'curl http://api.open-notify.org/iss-now.json',
        takeaway: 'An API exposes what a program can do (the menu) while hiding its internal kitchen code.'
      },
      {
        heading: 'Operating System Architecture, Device Management & Error Layers',
        body: 'Beneath CLI, GUI, and apps sits the **OS Kernel**, which bridges software and physical hardware:',
        bullets: [
          '**Device Management:** The OS communicates with keyboards, mice, printers, monitors, and drives through **Device Drivers**—translators that hide vendor-specific hardware quirks from apps.',
          '**Errors as Feedback Across Layers:** Every layer responds differently when something breaks—**Shell** → command errors (`command not found`), **Applications** → crashes or pop-ups, **APIs** → HTTP response/status errors (`404`, `500`), **Kernel** → system-level hardware/driver failures.'
        ],
        takeaway: 'Knowing which layer emitted an error (Shell vs App vs API vs Kernel) tells you immediately where to debug.'
      }
    ],
    formulas: [
      {
        name: 'Three Computer Interfaces & OS Layering',
        expr: 'Human ↔ [GUI (visual) / CLI (shell)] ↔ OS Kernel & Device Drivers ↔ Hardware  |  App ↔ [API] ↔ App',
        symbols: [
          'CLI: text shell (e.g. zsh on macOS, bash on Linux)',
          'GUI: windows, icons, menus, desktop metaphor (1970s Xerox PARC → 1984 Mac)',
          'API: structured contract (like a menu) letting programs request services without seeing internals',
          'Device Drivers: OS modules translating generic commands into hardware-specific signals',
          'Error Layers: Shell (cmd errors), Apps (crashes/popups), APIs (HTTP status errors), Kernel (system failures)'
        ],
        whenToUse: [
          'Choosing CLI for automation/scripting, GUI for visual intuitive workflows, API for program-to-program data exchange.',
          'Diagnosing where an error originated (Shell vs App vs API vs Kernel).'
        ],
        whenNotToUse: [
          'Do not say APIs are for human clicking—APIs are for software-to-software communication.'
        ],
        whyItWorks: 'Good interfaces hide internal complexity, make the right action obvious, give clear feedback, and speak the user’s language.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="28" y="28" width="200" height="118" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="128" y="54" text-anchor="middle" fill="var(--svg-blue)" font-size="13" font-weight="700">CLI (Text Shell)</text>
      <text x="128" y="76" text-anchor="middle" fill="var(--svg-ink)" font-size="11">User ↔ Machine via text</text>
      <text x="128" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">macOS: zsh · Linux: bash</text>
      <text x="128" y="118" text-anchor="middle" fill="var(--svg-amber)" font-size="10">Fast/scriptable, steep curve</text>
      <rect x="260" y="28" width="200" height="118" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="360" y="54" text-anchor="middle" fill="var(--svg-green)" font-size="13" font-weight="700">GUI (Desktop Metaphor)</text>
      <text x="360" y="76" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Windows, Icons, Menus</text>
      <text x="360" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">1970s Xerox PARC → 1984 Mac</text>
      <text x="360" y="118" text-anchor="middle" fill="var(--svg-green)" font-size="10">Hides complexity, feedback</text>
      <rect x="492" y="28" width="200" height="118" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="592" y="54" text-anchor="middle" fill="var(--svg-accent)" font-size="13" font-weight="700">API (Program Menu)</text>
      <text x="592" y="76" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Program ↔ Program</text>
      <text x="592" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">curl api.open-notify.org/...</text>
      <text x="592" y="118" text-anchor="middle" fill="var(--svg-accent)" font-size="10">JSON request/response</text>
    </svg>`,
    traceTable: {
      caption: 'Four Pillars of Good GUI & System Error Layers',
      headers: ['Layer / Pillar', 'Role / Meaning', 'Example'],
      rows: [
        ['Hides Complexity', 'Shows only what user needs right now', 'Settings collapsed under clean menus'],
        ['Obvious Action + Feedback', 'Clear affordances + loading/hover/error states', 'Disabled/active Save button, spinner'],
        ['User Language (Metaphor)', 'Real-world office desk icons', 'Files=paper, Folders=folders, Delete=Trash'],
        ['API vs CLI vs GUI', 'App-to-App vs Human-Text vs Human-Visual', 'curl JSON API vs zsh vs Finder']
      ]
    },
    workedExample: {
      title: 'Reading an API Request & Response (`iss-now.json`)',
      prompt: 'When you run `curl http://api.open-notify.org/iss-now.json` and get `{"timestamp": 1788100039, "iss_position": {"longitude": "-128.3012", "latitude": "41.0496"}, "message": "success"}`, why is this an API?',
      hint: 'Check who is talking to whom and whether internals are hidden.',
      steps: [
        'Your `curl` program sends a structured request over HTTP without opening a GUI or knowing the server’s database code.',
        'The server returns structured JSON data (`iss_position`, `message: success`).',
        'Just like a restaurant menu, the endpoint exposes what can be requested while hiding the kitchen (backend implementation).'
      ],
      solution: 'It lets one program request live ISS coordinates from another program cleanly via a defined endpoint and JSON response.',
      sanityCheck: 'Notice `curl` itself runs in the CLI, while the endpoint it calls is an API!'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What are the 4 traits that make a GUI "good" according to Lecture 5?',
        hint: 'Think complexity, action, feedback, language.',
        steps: ['1. Hides Complexity (shows only what’s needed now).', '2. Makes the Right Action Obvious (clear buttons/hierarchy).', '3. Gives Feedback (loading, success, errors, hover).', '4. Speaks the User’s Language (familiar icons/metaphors).'],
        solution: 'Hides complexity, makes right action obvious, gives visual feedback, and uses real-world metaphors.',
        sanityCheck: 'Think of Xerox PARC (1970s) & Macintosh (1984): paper, folders, trash can.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'How does the OS manage hardware devices like a keyboard, printer, or monitor across different brands?',
        hint: 'What sits inside the OS to translate for specific hardware models?',
        steps: ['Hardware vendors make thousands of distinct devices.', 'The OS uses Device Drivers—specialized software adapters that translate generic OS I/O requests into device-specific instructions.', 'Applications only talk to the OS, not to raw printer protocols.'],
        solution: 'Through Device Drivers managed by the OS Kernel, abstracting hardware differences away from user applications.',
        sanityCheck: 'Drivers are System Software, not Application Software.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Match each failure to its system layer (Shell, Application, API, Kernel): (a) HTTP 404 JSON error, (b) `zsh: command not found`, (c) Browser tab crash dialog, (d) System freeze/panic on driver fault.',
        hint: 'Slide 32: Different Layers, Different Errors.',
        steps: ['(a) HTTP 404 → API layer (response/status error).', '(b) `command not found` → Shell / CLI layer.', '(c) Crash popup → Application layer.', '(d) Driver/hardware fault → Kernel layer.'],
        solution: '(a) API, (b) Shell, (c) Application, (d) Kernel.',
        sanityCheck: 'Each layer communicates problems in its own way as feedback.'
      }
    ],
    traps: [
      'Thinking GUI was invented in 1984 — it started at Xerox PARC in the 1970s and was popularized by the 1984 Macintosh.',
      'Confusing CLI (text shell like zsh) with API (program-to-program interface).',
      'Forgetting that the OS manages 4 core roles: Processes & Memory, Files & Storage, User Interface, and Devices (via drivers).'
    ],
    cram: {
      intuition: 'Interfaces bridge user↔machine (CLI/GUI) or app↔app (API); the OS kernel & drivers manage devices underneath.',
      keyRules: [
        'CLI (zsh/bash): fast, scriptable, steep curve; GUI: desktop metaphor (Xerox PARC 1970s → Mac 1984).',
        'API = restaurant menu between programs (request → JSON response).',
        'OS 4 roles: Process/Memory, Files/Storage, UI, Device Management (drivers).'
      ],
      limits: 'Poor GUI design ruins usability even on a great OS; APIs return status errors instead of visual popups.',
      checklist: ['Compare CLI vs GUI vs API', 'List 4 traits of a good GUI', 'Explain OS device drivers', 'Map error types to 4 layers']
    }
  },
  {
    id: 'L06',
    lectureLabel: 'Lecture 6',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Operating System: Processes and Memory',
    topics: ['Process Management', 'Memory Management'],
    pdfLink: './pdfs/L06-Operating-System-Processes-and-Memory.pdf',
    sourceDeck: '5th - Operating System - Processes and Memory.pdf',
    analogy: 'A Program on disk is a frozen recipe in a book; a Process is that recipe actively being cooked on the stove with its own prep bowl (RAM). With Timeslicing, one fast chef (CPU) stirs Chrome for 6 ms, VS Code for 6 ms, and Spotify for 6 ms so fast that all dishes seem to cook at once.',
    deepDive: [
      {
        heading: 'The OS Manager & Its Four Core Responsibilities',
        body: 'Even when you sit idle, your computer is running background services, managing memory, handling network traffic, monitoring hardware, and scheduling CPU time. The **Operating System** is the bridge/manager between user and hardware with four core duties:',
        bullets: [
          '**1. Manage Process & Memory:** Creates, schedules, and isolates running programs in RAM.',
          '**2. Manage Devices:** Controls keyboards, mice, printers, monitors, and storage via device drivers.',
          '**3. Manage Files & Storage:** Organizes folders/files on SSDs and HDDs and enforces access control.',
          '**4. Provide User Interface:** Exposes GUI and CLI shells so humans can run applications.'
        ],
        takeaway: 'Every OS balances four jobs: Processes/Memory, Devices, Files/Storage, and User Interface.'
      },
      {
        heading: 'Program vs. Process & Parent/Child Hierarchies',
        body: 'Understanding the exact distinction between a static file and a live execution unit is an exam staple:',
        bullets: [
          '**Program:** A passive collection of instructions stored on disk (e.g., Google Chrome installed once).',
          '**Process:** A program currently loaded into RAM and executing, containing code, data, function calls, and OS resources.',
          '**One Program → Many Processes:** Opening two Chrome windows creates two separate processes with independent memory. Double-clicking a `.txt` or Word file prompts the OS to find the editor on disk, load it into RAM, create a process, and render your file.',
          '**Parent & Child Processes:** A parent process spawns one or more child processes. In **Chrome**, the main browser process spawns **1 child process per tab**—so if one tab crashes, the remaining tabs keep running smoothly! In **CLI**, the `Shell (Parent)` spawns `pwd`, `ls`, `mkdir`, `touch`, and `cat` as child processes.'
        ],
        takeaway: 'Program = passive on disk. Process = active in RAM. Child processes isolate tab crashes!'
      },
      {
        heading: 'CPU Timeslicing: How One CPU Runs Dozens of Processes',
        body: 'How does a single CPU core run Chrome, VS Code, Spotify, Slack, and Python simultaneously? Through **Timeslicing**:',
        bullets: [
          '**Time Slice (Quantum):** The OS scheduler grants each process a tiny turn on the CPU (e.g., 6 ms: `0 ms Chrome → 6 ms VS Code → 12 ms Spotify → 18 ms Chrome → 24 ms Slack → 30 ms Python`).',
          '**Illusion of Simultaneity:** Because switching happens thousands of times per second, humans perceive every application running concurrently.'
        ],
        takeaway: 'Rapid timeslicing shares CPU cores fairly so no single app freezes the whole OS.'
      },
      {
        heading: 'Inspecting & Terminating Processes (`ps`, `ps aux`, `top`, `htop`, `kill`)',
        body: 'You don’t need GUI Activity Monitor to control processes—Terminal gives you exact visibility and kill signals:',
        bullets: [
          '**`ps` vs `ps aux`:** Bare `ps` ONLY shows processes attached to your current Terminal session! Running **`ps aux`** displays ALL processes across the entire system with columns **`USER`**, **`PID`** (Process ID), **`%CPU`**, **`%MEM`**, and **`COMMAND`**.',
          '**`top` & `htop`:** `top` gives a live updating view of CPU/RAM usage (press `q` to quit); **`htop`** adds an interactive color-coded view with visual CPU bars.',
          '**`kill <PID>` vs `kill -9 <PID>`:** `kill <PID>` sends **`SIGTERM (15)`**—a polite stop request allowing cleanup before exit. `kill -9 <PID>` sends **`SIGKILL (9)`**—forcing immediate termination without cleanup.',
          '**Runaway Process Lab:** Running a CPU-hungry Python loop pushes Python to the top of `htop`/Activity Monitor and slows the machine, yet Chrome/Spotify still work (thanks to timeslicing). Running `kill -9 <PID>` removes the process and instantly restores CPU usage to normal.'
        ],
        code: 'ps aux\nhtop\nkill 2341     # SIGTERM (15) polite\nkill -9 2341  # SIGKILL (9) forced',
        takeaway: 'Use `ps aux` / `htop` to find the PID, try `kill` (SIGTERM 15) first, and use `kill -9` (SIGKILL 9) if stuck.'
      },
      {
        heading: 'Memory Management: Per-Process RAM Isolation',
        body: 'When the OS launches a process, it allocates an exclusive slice of RAM holding that process’s **code, variables/data, function calls, and temporary working data**.',
        bullets: [
          '**Exclusive Isolation:** Chrome Memory, VS Code Memory, and Apple Music Memory sit strictly separated—Chrome cannot directly read VS Code’s RAM, and Apple Music cannot overwrite Chrome’s data.'
        ],
        takeaway: 'Per-process RAM isolation prevents buggy or malicious apps from corrupting neighboring apps.'
      }
    ],
    formulas: [
      {
        name: 'Program → Process Lifecycle & Signals',
        expr: 'Program (Disk) → Load into RAM → Process (PID + Isolated Memory) → Timeslicing (Δt ms/proc)',
        symbols: [
          'Program: passive instructions stored on disk (e.g. Chrome binary)',
          'Process: active running instance in RAM with code, data, stack & PID',
          'Parent / Child: Chrome main process spawns 1 child process per tab (crash isolation)',
          'SIGTERM (kill <PID>, signal 15): polite stop request allowing cleanup',
          'SIGKILL (kill -9 <PID>, signal 9): immediate forced termination, no cleanup'
        ],
        whenToUse: [
          'Monitoring runaway CPU tasks with `ps`, `ps aux`, `top`, or `htop`.',
          'Stopping hung processes gracefully first (`kill <PID>`) before forcing (`kill -9 <PID>`).'
        ],
        whenNotToUse: [
          'Avoid jumping straight to `kill -9` on databases or editors unless `SIGTERM` fails—unsaved state won’t flush.'
        ],
        whyItWorks: 'The OS isolates every process’s RAM so Spotify cannot corrupt Chrome’s memory, and uses rapid timeslicing to share CPU cores fairly.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="26" y="34" fill="var(--svg-ink)" font-size="12" font-weight="700">CPU TIMESLICING (6 ms slices) &amp; PROCESS RAM ISOLATION</text>
      <rect x="26" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="78" y="67" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">0ms Chrome</text>
      <text x="78" y="80" text-anchor="middle" fill="var(--svg-muted)" font-size="9">PID 101</text>
      <rect x="139" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="191" y="67" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">6ms VS Code</text>
      <text x="191" y="80" text-anchor="middle" fill="var(--svg-muted)" font-size="9">PID 204</text>
      <rect x="252" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="304" y="67" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">12ms Spotify</text>
      <text x="304" y="80" text-anchor="middle" fill="var(--svg-muted)" font-size="9">PID 318</text>
      <rect x="365" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="417" y="67" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">18ms Chrome</text>
      <rect x="478" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="530" y="67" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">24ms Slack</text>
      <rect x="591" y="48" width="105" height="38" rx="6" fill="var(--svg-bg)" stroke="var(--svg-ink)" stroke-width="1.5"/>
      <text x="643" y="67" text-anchor="middle" fill="var(--svg-ink)" font-size="11" font-weight="700">30ms Python</text>
      <rect x="26" y="106" width="215" height="44" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)"/>
      <text x="133" y="132" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Chrome RAM (Code, Data, Stack)</text>
      <rect x="253" y="106" width="215" height="44" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="360" y="132" text-anchor="middle" fill="var(--svg-ink)" font-size="11">VS Code RAM (Isolated!)</text>
      <rect x="480" y="106" width="216" height="44" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="588" y="132" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Spotify RAM (Isolated!)</text>
    </svg>`,
    traceTable: {
      caption: 'CLI Process Monitoring & Termination Commands',
      headers: ['Command', 'Scope / Signal', 'Key Columns / Behavior'],
      rows: [
        ['ps', 'Current Terminal session only', 'Shows PID, TTY, TIME, CMD for this shell'],
        ['ps aux', 'All processes across entire system', 'USER, PID, %CPU, %MEM, COMMAND'],
        ['top / htop', 'Live real-time CPU & memory monitor', 'htop adds interactive color CPU bars; press q to quit'],
        ['kill <PID>', 'SIGTERM (signal 15)', 'Polite request allowing cleanup before exit'],
        ['kill -9 <PID>', 'SIGKILL (signal 9)', 'Immediate forced kill without cleanup']
      ]
    },
    workedExample: {
      title: 'Handling a Runaway Python Process',
      prompt: 'A student runs an infinite-loop Python script; the laptop slows down, though Chrome and Spotify still respond. How do you find and stop it cleanly vs forcefully?',
      hint: 'Check `ps aux` or `htop` for %CPU and PID, then distinguish `kill` vs `kill -9`.',
      steps: [
        'Because of OS timeslicing, the Python script cannot freeze the whole CPU permanently—the OS still gives slices to Chrome and Terminal.',
        'Run `htop` or `ps aux` to find the Python process PID (e.g. `2341`) with highest `%CPU`.',
        'Try `kill 2341` (SIGTERM 15) first; if it ignores the polite signal, run `kill -9 2341` (SIGKILL 9) to terminate it immediately.'
      ],
      solution: 'Locate PID via `htop`/`ps aux`, try `kill <PID>` (SIGTERM), and use `kill -9 <PID>` (SIGKILL) if unresponsive.',
      sanityCheck: 'CPU usage drops back to normal immediately while isolated Chrome/Spotify memory remains untouched.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What is the difference between a Program and a Process? Can one program produce multiple processes?',
        hint: 'Think Google Chrome installed once vs two open windows or multiple tabs.',
        steps: ['A program is static code sitting on disk (installed once).', 'A process is a program actively loaded into RAM and executing.', 'Opening two Chrome windows or multiple tabs creates independent child processes, each with its own isolated memory.'],
        solution: 'Program = passive file on disk; Process = active execution in RAM. Yes, one program can spawn many independent processes.',
        sanityCheck: 'If one Chrome tab crashes, other tabs survive because each tab is a separate child process.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'You run `ps` in Terminal and only see 2 items (`zsh` and `ps`), yet Activity Monitor shows 300+ processes. Why?',
        hint: 'What flag/options does `ps` need to show all users and background daemons?',
        steps: ['Bare `ps` only lists processes attached to the current Terminal session.', 'Background services and GUI apps live outside this shell.', 'Running `ps aux` displays all running system processes with USER, PID, %CPU, %MEM, and COMMAND.'],
        solution: '`ps` defaults to the current terminal session; use `ps aux` (or `top`/`htop`) to inspect all system processes.',
        sanityCheck: 'Remember: `Shell` is the parent process of commands you launch inside it.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Why can’t Apple Music directly read or overwrite Chrome’s passwords in RAM even though both are loaded in the same physical RAM sticks?',
        hint: 'Think OS Memory Management (Slide 40–41).',
        steps: ['When the OS creates a process, it allocates an exclusive, isolated memory space to that PID.', 'The OS hardware/memory manager blocks any process from directly accessing another process’s allocated RAM.', 'Processes can only communicate via controlled OS mechanisms (files, pipes, IPC, sockets).'],
        solution: 'The OS enforces strict per-process memory isolation in RAM, preventing cross-process tampering or snooping.',
        sanityCheck: 'Each process’s RAM holds its code, variables/data, function calls, and temporary working info.'
      }
    ],
    traps: [
      'Confusing `ps` (current terminal only) with `ps aux` (all processes on the system).',
      'Saying `kill <PID>` sends SIGKILL — bare `kill` sends SIGTERM (15); `kill -9` sends SIGKILL (9).',
      'Thinking one CPU executes multiple threads physically at the exact same instant — single-core concurrency is rapid timeslicing.'
    ],
    cram: {
      intuition: 'OS creates processes in isolated RAM, shares CPU via rapid timeslicing, and lets you inspect/kill via PID.',
      keyRules: [
        'Program (on disk) → Process (running in RAM with isolated memory + PID).',
        'Parent spawns Child processes (1 Chrome tab = 1 child process for crash isolation).',
        '`ps aux` / `top` / `htop` inspect; `kill` = SIGTERM (15, polite) vs `kill -9` = SIGKILL (9, forced).'
      ],
      limits: 'Timeslicing gives illusion of simultaneity, but CPU-heavy runaway loops still slow the machine until killed.',
      checklist: ['Define Program vs Process', 'Explain Timeslicing', 'Distinguish kill vs kill -9', 'Explain Memory Isolation']
    }
  },
  {
    id: 'L07',
    lectureLabel: 'Lecture 7',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Operating System: Files',
    topics: ['Filesystem Management', 'File Ownership and Permissions', 'PATH, OS Module'],
    pdfLink: './pdfs/L07-Operating-System-Files.pdf',
    sourceDeck: '6th - Operating System - Files.pdf',
    analogy: 'A computer without a filesystem is a warehouse with a million unmarked books dumped on the floor. Unix organizes everything into one clean tree starting at root `/`—and even devices, commands, and folders are treated as files with clear lock-and-key badges (`rwx`).',
    deepDive: [
      {
        heading: 'Filesystem Organization & Unix’s "Everything Is a File"',
        body: 'Without structure, finding one file among millions on disk would be like searching a cluttered room or an unindexed 1-million-book library. The OS organizes storage into a **filesystem** rooted at **`/`** (inspired by **Unix**, shaping **GNU/Linux** and **macOS**):',
        bullets: [
          '**Unified Tree (`/`):** Every folder and file lives somewhere beneath root `/`, and every directory has a defined purpose.',
          '**Everything Is a File:** Unix treats normal files, directories, CLI commands (`/bin/ls`), and even hardware/terminal devices (`/dev/pts`, `/dev/input`) uniformly as files!',
          '**Disk vs Execution:** A program stored on disk = a **file**; that same program running in RAM = a **process**.'
        ],
        takeaway: 'In Unix/Linux/macOS, everything starts at `/` and files, folders, commands, and `/dev` devices share one uniform file model.'
      },
      {
        heading: 'What Actually Makes a File Executable? (The `run_me.banana` Proof)',
        body: 'In the class lab, students create `hello.txt`, put `echo "echo Hello from a script"` inside, and run `./hello.txt`—which fails! Why? Because the OS checks **two** things before executing any file:',
        bullets: [
          '**Check 1 — Permission:** Does the user have **execute (`x`)** permission on that file? Newly created files (`touch hello.txt`) get `-rw-r--r--` (`644`) by default—read/write for owner, **NO execute bit**—to prevent accidental execution.',
          '**Check 2 — Content:** Does the file contain runnable instructions? (`notes.txt` stores plain text, `photo.jpg` stores image bytes, `/bin/ls` stores machine-runnable binary instructions).',
          '**Filename Doesn’t Matter:** Running `chmod +x hello.txt` enables execution. Even after `mv hello.txt run_me.banana`, running `./run_me.banana` STILL executes cleanly! Unix checks permissions + content, never the `.txt` or `.banana` extension.'
        ],
        code: 'touch hello.txt\necho "echo Hello from a script" > hello.txt\n./hello.txt          # Permission denied!\nchmod +x hello.txt\n./hello.txt          # Works!\nmv hello.txt run_me.banana\n./run_me.banana      # Still works!',
        takeaway: 'File extensions do NOT decide executability on Unix—the `x` permission bit + valid instructions do.'
      },
      {
        heading: 'File Permissions (`chmod`, `rwx`, Octal) & Ownership (`chown`)',
        body: 'Running `ls -l` reveals a 10-character permission string like `-rwxr-xr--` broken into file type (`-` file, `d` directory) plus three triplets for **Owner (User)**, **Group**, and **Others**:',
        bullets: [
          '**Three Permissions:** **Read (`r` = 4)** view/open; **Write (`w` = 2)** modify/edit; **Execute (`x` = 1)** run as a program.',
          '**Numeric Calculation:** Add `4+2+1` per triplet: `rwx` = `7`, `r-x` = `5`, `rw-` = `6`, `r--` = `4`, `---` = `0`. Examples: `644` (`-rw-r--r--`), `755` (`-rwxr-xr-x`), `754` (`-rwxr-xr--`), and `chmod 600 secret.txt` (`-rw-------`, owner-only private data).',
          '**Transferring Ownership (`chown`):** When another user must own/manage a file, `chown <new_owner> <filename>` safely transfers ownership.'
        ],
        code: 'echo "private data" > secret.txt\nchmod 600 secret.txt\nls -la secret.txt',
        takeaway: 'Memorize `r=4, w=2, x=1`: `chmod` changes permissions, while `chown` transfers file ownership.'
      },
      {
        heading: '`PATH`, `which`, and Python’s `os` Module',
        body: 'Why does typing `ls` work from *any* folder without typing `/bin/ls`? Because of the **`PATH`** environment variable:',
        bullets: [
          '**`PATH` Search List:** `PATH` holds colon-separated (`:`) directory paths, e.g. `PATH="/usr/local/bin:/usr/bin:/bin"`. When you type a bare command like `ls`, the shell searches these folders **from left to right** until it finds the executable; if absent, it prints `command not found`.',
          '**Empty `PATH` Test:** If `PATH=""`, bare `ls` fails (`command not found`), whereas typing the exact path **`/bin/ls`** works directly because it bypasses `PATH`.',
          '**`which ls`:** Searches `PATH` and prints the exact location of the executable (e.g. `/bin/ls`).',
          '**Python `os` Module:** Lets Python scripts interact with the same OS filesystem & environment (`os.getcwd()`, `os.listdir()`, `os.mkdir()`, `os.environ.get("PATH")`, `os.chmod(path, 0o755)`).'
        ],
        takeaway: 'Filesystem stores programs as files → Permissions decide who executes them → `PATH` helps the shell find them (`which` reveals where).'
      }
    ],
    formulas: [
      {
        name: 'Unix File Permissions & PATH Resolution',
        expr: 'Mode = [type][owner:rwx][group:rwx][others:rwx]   |   r=4, w=2, x=1   |   PATH="dir1:dir2:dir3"',
        symbols: [
          'type: "-" for normal file, "d" for directory',
          'r (4) = read/view, w (2) = write/modify, x (1) = execute as program',
          'chmod: changes permissions (e.g., chmod +x f, chmod 755 f, chmod 600 secret.txt)',
          'chown: transfers ownership to another user (e.g., chown newowner file)',
          'PATH: colon-separated directory list searched left-to-right when running commands'
        ],
        whenToUse: [
          'Computing numeric octal permissions (`rw-r--r--` = `644`, `rwxr-xr-x` = `755`, `rw-------` = `600`).',
          'Debugging `Permission denied` (`chmod +x`) or `command not found` (check `$PATH` / `which`).'
        ],
        whenNotToUse: [
          'Never grant `777` blindly or delete `PATH`—only `/bin/ls` absolute paths work if `PATH` is empty.'
        ],
        whyItWorks: 'Unix treats data, directories, commands (`/bin/ls`), and devices (`/dev/pts`) uniformly as files; permissions guard who can touch them, and `PATH` locates executables.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="150" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="360" y="34" text-anchor="middle" fill="var(--svg-ink)" font-size="13" font-family="monospace" font-weight="700">ls -l  →  - rwx r-x r--   (Numeric: 7 5 4)</text>
      <rect x="30" y="54" width="80" height="62" rx="8" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="70" y="82" text-anchor="middle" fill="var(--svg-muted)" font-size="18" font-family="monospace" font-weight="700">-</text>
      <text x="70" y="104" text-anchor="middle" fill="var(--svg-muted)" font-size="10">File type</text>
      <rect x="125" y="54" width="180" height="62" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="215" y="80" text-anchor="middle" fill="var(--svg-accent)" font-size="16" font-family="monospace" font-weight="700">r w x = 4+2+1 = 7</text>
      <text x="215" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Owner (User)</text>
      <rect x="318" y="54" width="180" height="62" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="408" y="80" text-anchor="middle" fill="var(--svg-blue)" font-size="16" font-family="monospace" font-weight="700">r - x = 4+0+1 = 5</text>
      <text x="408" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Group</text>
      <rect x="511" y="54" width="180" height="62" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="601" y="80" text-anchor="middle" fill="var(--svg-green)" font-size="16" font-family="monospace" font-weight="700">r - - = 4+0+0 = 4</text>
      <text x="601" y="104" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Others</text>
      <text x="360" y="142" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Shell locates commands via PATH="/usr/local/bin:/usr/bin:/bin" (inspect with: which ls)</text>
    </svg>`,
    traceTable: {
      caption: 'Common Permission Modes & What They Mean',
      headers: ['Numeric', 'Symbolic', 'Owner / Group / Others', 'Typical Use'],
      rows: [
        ['644', '-rw-r--r--', 'Owner rw-, Group r--, Others r--', 'Default for `touch hello.txt` (cannot execute!)'],
        ['755', '-rwxr-xr-x', 'Owner rwx, Group r-x, Others r-x', 'Shared scripts & commands in `/bin`'],
        ['600', '-rw-------', 'Owner rw-, Group ---, Others ---', 'Private secrets (`chmod 600 secret.txt`)'],
        ['700', '-rwx------', 'Owner rwx only', 'Private executable scripts']
      ]
    },
    workedExample: {
      title: 'Why `./hello.txt` Fails Even With Valid Code, and `./run_me.banana` Works!',
      prompt: 'You run `echo "echo Hello" > hello.txt`, then `./hello.txt` fails. After `chmod +x hello.txt` and `mv hello.txt run_me.banana`, `./run_me.banana` succeeds. Explain why.',
      hint: 'Check the two OS conditions for execution and whether Unix cares about file extensions.',
      steps: [
        'For a file to run, the OS checks: (1) execute permission bit (`x`) and (2) valid executable instructions inside.',
        '`touch`/`>` creates files with default `-rw-r--r--` (644) — execute bit is OFF for security.',
        '`chmod +x hello.txt` turns ON execute permission (`x`), so `./hello.txt` runs.',
        'Renaming to `run_me.banana` keeps the `x` permission and content intact—Unix relies on permissions & content, not the filename extension!'
      ],
      solution: 'New files lack `x` permission by default; `chmod +x` enables execution regardless of filename extension.',
      sanityCheck: 'Always verify with `ls -l` to see if `x` appears in `-rwxr-xr-x`.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Convert `-rwxr-x---` to numeric `chmod` format and `chmod 644` to symbolic format.',
        hint: 'Add 4 (r) + 2 (w) + 1 (x) per triplet.',
        steps: ['rwx = 4+2+1 = 7; r-x = 4+0+1 = 5; --- = 0 → `750`.', '6 = 4+2 (rw-); 4 = r--; 4 = r-- → `-rw-r--r--`.'],
        solution: '`-rwxr-x---` = `750`; `644` = `-rw-r--r--`.',
        sanityCheck: 'Each digit must be between 0 and 7.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Suppose `PATH=""` (empty) in your shell. What happens if you type `ls` vs `/bin/ls`?',
        hint: 'How does the shell resolve bare command names vs explicit paths?',
        steps: ['Typing `ls` asks the shell to search directories listed in `$PATH` left to right.', 'With `PATH=""`, there are zero directories to search → `ls: command not found`.', 'Typing `/bin/ls` gives the exact filesystem location directly, bypassing `$PATH` → works!'],
        solution: '`ls` fails with `command not found`, while `/bin/ls` executes normally.',
        sanityCheck: '`which ls` shows which `$PATH` directory provides `ls`.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'In Python, how does the `os` module tie into filesystem & environment concepts (`PATH`, directories, permissions)?',
        hint: 'Think `os.getcwd()`, `os.listdir()`, `os.environ["PATH"]`, `os.chmod()`.',
        steps: ['Python’s built-in `os` module wraps OS system calls.', '`os.getcwd()` mirrors `pwd`; `os.listdir()` mirrors `ls`; `os.mkdir()` mirrors `mkdir`.', '`os.environ.get("PATH")` reads the shell’s `PATH` variable, and `os.chmod(path, 0o755)` sets permissions programmatically.'],
        solution: 'Python’s `os` module gives scripts programmatic access to the OS filesystem tree, environment variables (`PATH`), and file permissions.',
        sanityCheck: 'Notice `0o755` in Python uses octal base-8 prefix `0o`, matching Unix 3-bit triplets.'
      }
    ],
    traps: [
      'Thinking file extensions like `.txt` or `.sh` decide whether a Unix file can execute — permissions (`x`) + content decide!',
      'Using decimal instead of summing `r=4, w=2, x=1` (e.g. `r-x` is 5, NOT 6).',
      'Confusing `chmod` (changes permissions) with `chown` (transfers user ownership).'
    ],
    cram: {
      intuition: 'Unix treats everything (files, dirs, commands, `/dev` devices) as files under `/`, guarded by `rwx` bits and found via `PATH`.',
      keyRules: [
        'Permissions: `r=4, w=2, x=1` for Owner, Group, Others (`644` default, `755` script, `600` secret).',
        '`chmod` changes permissions; `chown` changes owner; `ls -l` inspects.',
        '`PATH` is colon-separated search list; `which <cmd>` finds exact executable path.'
      ],
      limits: 'New files never have `x` bit set by default; empty `PATH` breaks bare commands unless full path (`/bin/ls`) is given.',
      checklist: ['Convert rwx ↔ 3-digit octal', 'Know chmod vs chown', 'Trace PATH lookup & which', 'Know Python os module role']
    }
  },
  {
    id: 'L08',
    lectureLabel: 'Lecture 8',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Computer Software: Compilers and Interpreters',
    topics: ['Compiler', 'Interpreter'],
    pdfLink: './pdfs/L08-Computer-Software-Compilers-and-Interpreters.pdf',
    sourceDeck: '7th - Computer Software - Compilers and Interpreters.pdf',
    analogy: 'A Compiler is like translating an entire novel into Japanese once, printing the book, and letting readers read it instantly forever. An Interpreter is like hiring a live translator who translates one sentence at a time every single time you re-read the book.',
    deepDive: [
      {
        heading: 'What the CPU Understands & Grace Hopper’s Translation Insight',
        body: 'No matter whether you code in Python, JavaScript, or C, **the CPU only understands binary machine code** (`add these`, `move this`, `jump to address`). Every program ends up as binary on a CPU—the only question is **when** and **who** translates it.',
        bullets: [
          '**Grace Hopper’s Breakthrough:** People initially told Rear Admiral Grace Hopper that programming closer to English with automatic translation was impossible—she proved them wrong by pioneering compilation.',
          '**Two Programs Running Python:** When you run `python3 hello.py`, two programs are involved: `/usr/bin/python3` (the compiled interpreter sitting on disk) and `hello.py` (your script).'
        ],
        takeaway: 'Translation ALWAYS happens before CPU execution; compilers and interpreters differ only in *when*.'
      },
      {
        heading: 'The Compiled Path (C) vs. The Interpreted Path (Python)',
        body: 'Compare how source code reaches the CPU in both models:',
        bullets: [
          '**Compiled Path (e.g., C):** (1) Write source code → (2) Compiler translates the **entire** source file ahead of time → (3) Outputs a standalone **binary executable** (non-human-readable machine code; inspecting it shows binary symbols) → (4) CPU executes the binary directly. Translated once; runs fast forever.',
          '**Interpreted Path (e.g., Python):** (1) Source file stays human-readable → (2) Interpreter reads line 1 and translates it → (3) CPU executes line 1 immediately → (4) Repeat for line 2, 3... on **every single run**.',
          '**Hopper’s Wires & Speed Gap:** Light/electricity travels ~**30 cm per nanosecond**. In class, C ran a task in **0.001 s** while Python took **0.1 s**—a difference of **100,000,000 nanoseconds** (~30,000 km of wire, ¾ around Earth!).',
          '**Why Both Exist (1972 vs 1989):** In **1972**, computer/machine time was scarce and expensive while programmers were cheap → Dennis Ritchie built **C** (compiled speed). By **1989**, hardware had become cheap while programmer time was expensive → Guido van Rossum built **Python** (human productivity).'
        ],
        takeaway: 'C (1972) optimizes scarce machine time; Python (1989) optimizes scarce human developer time.'
      },
      {
        heading: 'Deep Dive: Bootstrap Problem, JIT (`V8` / `PyPy`), and Linking',
        body: 'The lecture’s Deep Dive explains three foundational systems concepts that bridge theory and real runtimes:',
        bullets: [
          '**The Bootstrap Problem:** Python cannot interpret itself before an interpreter exists on the machine. Something already compiled natively to machine code must run underneath—**C** fills that role, which is why the reference Python interpreter is called **CPython**.',
          '**Language vs. Implementation:** Python is a specification; **CPython** (written in C) and **PyPy** (written in Python itself using JIT) are two separate implementations of the same language.',
          '**Just-In-Time (JIT) Compilation:** Engines like JavaScript’s **V8** (Chrome & Node.js) and **PyPy** start by interpreting for fast launch, then compile frequently executed ("hot") code to native binary on the fly—making interpreted languages fast enough for complex web apps.',
          '**Static vs. Dynamic Linking:** **Static linking** embeds all libraries inside one larger, self-contained binary that never breaks if external files change. **Dynamic linking** creates smaller binaries sharing system libraries—which saves space, though deleting a shared library can break several programs at once.'
        ],
        takeaway: 'CPython solves the bootstrap problem using C; V8 & PyPy use JIT to combine startup speed with compiled hot loops.'
      }
    ],
    formulas: [
      {
        name: 'The Translation Law (Machine Code Constraint)',
        expr: 'High-Level Source → [Compiler (ahead-of-time) OR Interpreter (line-by-line) OR JIT (hybrid)] → CPU Machine Code',
        symbols: [
          'Machine Code: raw binary patterns the CPU chip natively executes',
          'Compiler: translates entire source file into a binary executable once before execution (e.g. C)',
          'Interpreter: translates & runs source code line-by-line during execution (e.g. CPython)',
          'JIT (Just-In-Time): starts interpreting, compiles hot code to native binary on the fly (V8, PyPy)',
          'Bootstrap Problem: CPython is written in compiled C because Python needs an already-running engine'
        ],
        whenToUse: [
          'Compiled (C): when raw CPU speed/machine time matters most (OS kernels, interpreters, games).',
          'Interpreted (Python): when programmer speed, rapid iteration, and readability matter most.'
        ],
        whenNotToUse: [
          'Never claim Python runs without binary translation—every program ends up as CPU binary; only *when* and *who* translates differs.'
        ],
        whyItWorks: 'Grace Hopper pioneered translation so humans write readable code; 1972 C optimized scarce hardware time, while 1989 Python optimized expensive developer time.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="28" y="36" fill="var(--svg-green)" font-size="12" font-weight="700">COMPILED PATH (e.g., C — Translate once ahead of time)</text>
      <rect x="28" y="46" width="130" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="93" y="69" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Source (app.c)</text>
      <path d="M162 64 L196 64" stroke="var(--svg-green)" stroke-width="2"/>
      <rect x="200" y="46" width="145" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="272" y="69" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">Compiler (once)</text>
      <path d="M349 64 L383 64" stroke="var(--svg-green)" stroke-width="2"/>
      <rect x="387" y="46" width="135" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="454" y="69" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Binary Output</text>
      <path d="M526 64 L560 64" stroke="var(--svg-green)" stroke-width="2"/>
      <rect x="564" y="46" width="128" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="628" y="69" text-anchor="middle" fill="var(--svg-ink)" font-size="11">CPU runs directly</text>

      <text x="28" y="106" fill="var(--svg-accent)" font-size="12" font-weight="700">INTERPRETED PATH (e.g., Python — Translate every run, line by line)</text>
      <rect x="28" y="116" width="150" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="103" y="139" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Script (hello.py)</text>
      <path d="M182 134 L220 134" stroke="var(--svg-accent)" stroke-width="2"/>
      <rect x="224" y="116" width="225" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-accent)"/>
      <text x="336" y="139" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">Interpreter (/usr/bin/python3)</text>
      <path d="M453 134 L490 134" stroke="var(--svg-accent)" stroke-width="2"/>
      <rect x="494" y="116" width="198" height="36" rx="7" fill="var(--svg-bg)" stroke="var(--svg-accent)"/>
      <text x="593" y="139" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Translates &amp; runs line 1, 2...</text>
    </svg>`,
    traceTable: {
      caption: 'Compiler vs Interpreter vs JIT (from Lecture 8)',
      headers: ['Dimension', 'Compiler (C)', 'Interpreter (CPython)', 'JIT (V8 / PyPy)'],
      rows: [
        ['When translated', 'Ahead of time, once', 'On the fly, every run, line by line', 'Interprets first, compiles hot code live'],
        ['Runtime speed', 'Fastest (e.g. 0.001 s)', 'Slower (~0.1 s for same task)', 'Near-compiled on hot loops'],
        ['Files involved', 'Produces standalone binary', 'Two programs: `python3` + `hello.py`', 'Runtime engine + source'],
        ['Historical driver', '1972: machine time was scarce', '1989: human developer time is scarce', 'Modern web/runtime balance']
      ]
    },
    workedExample: {
      title: 'The Bootstrap Problem & Why CPython Has "C" in Its Name',
      prompt: 'When you run `python3 hello.py`, how many programs are running, and why couldn’t Python originally be written solely in Python?',
      hint: 'Think: what translates Python before Python exists?',
      steps: [
        'Running `python3 hello.py` involves TWO programs: `/usr/bin/python3` (the compiled interpreter) and `hello.py` (your script).',
        'Python cannot interpret itself before an interpreter exists on the machine.',
        'Something already compiled to native CPU machine code must sit underneath—C fills that role, so the reference implementation is called CPython.',
        'Once an ecosystem exists, alternative implementations like PyPy (written in Python with JIT) can also implement the Python specification.'
      ],
      solution: 'Two programs run (`python3` + `hello.py`); CPython is written in compiled C to solve the bootstrap problem.',
      sanityCheck: 'Language specification (Python) ≠ implementation (CPython, PyPy).'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'True or False: An interpreted Python script never turns into binary machine code on the CPU.',
        hint: 'What is the ONLY thing a CPU chip actually understands?',
        steps: ['CPUs only understand binary machine code instructions.', 'Every program—C, Python, or JavaScript—ends up as binary on the CPU.', 'The only difference is *when* translation happens (before running vs while running).'],
        solution: 'False. All programs execute as binary machine code on the CPU; an interpreter performs that translation dynamically during execution.',
        sanityCheck: 'Grace Hopper’s insight: translation always happens between human code and CPU instructions.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'In the lecture benchmark, C took 0.001 s and Python took 0.1 s. Using Grace Hopper’s 30 cm = 1 nanosecond wire analogy, how much extra time (and equivalent light-distance) did Python spend?',
        hint: '0.1 s − 0.001 s ≈ 0.1 s = 100,000,000 ns.',
        steps: ['Difference ≈ 0.1 s = 100,000,000 nanoseconds.', '100 million × 30 cm = 30,000 km (¾ of the way around Earth).', 'That extra time goes into reading, interpreting, and executing line by line on every run.'],
        solution: '~100,000,000 nanoseconds (~30,000 km of Hopper’s light-nanosecond wire) spent translating dynamically.',
        sanityCheck: 'Remember: 1 nanosecond ≈ 30 cm (about 1 foot) at the speed of light.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Compare Static vs Dynamic Linking and explain how JavaScript’s V8 engine blurs the compiler/interpreter line.',
        hint: 'Self-contained binary vs shared libraries; JIT compilation.',
        steps: ['Static linking bundles libraries inside the binary (larger file, self-contained, won’t break if system libs change).', 'Dynamic linking keeps the binary small by sharing system libraries (deleting a shared lib can break multiple apps).', 'V8 uses JIT (Just-In-Time) compilation: starts interpreting JS immediately, then compiles frequently executed functions to native machine code on the fly.'],
        solution: 'Static linking embeds libraries; dynamic linking shares them. V8 uses JIT to get fast startup plus compiled speed on hot paths.',
        sanityCheck: 'PyPy uses JIT for Python just like V8 does for JavaScript.'
      }
    ],
    traps: [
      'Believing compiled vs interpreted is "good vs bad" — C optimizes machine time (1972) while Python optimizes human time (1989).',
      'Confusing Python (the language specification) with CPython (the C-based interpreter).',
      'Forgetting that V8 (Chrome/Node.js) and PyPy use JIT compilation rather than pure line-by-line interpretation.'
    ],
    cram: {
      intuition: 'CPUs only run binary; compilers translate once ahead-of-time, interpreters translate live per run, and JIT compiles hot paths dynamically.',
      keyRules: [
        'Compiler (C): fast runtime, translates once into binary output.',
        'Interpreter (`python3`): translates line-by-line every run; `python3 hello.py` runs 2 programs.',
        'Bootstrap Problem: CPython is written in C; PyPy & V8 use JIT; Static vs Dynamic linking.'
      ],
      limits: 'Dynamic linking saves disk space but breaks apps if shared libraries go missing.',
      checklist: ['Contrast Compiler vs Interpreter', 'Explain 1972 C vs 1989 Python', 'Explain Bootstrap & CPython/PyPy', 'Define JIT & Static/Dynamic linking']
    }
  }
];
