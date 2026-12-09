// data/modules-part2.js
// Syllabus Lectures 9–15 (Number Systems, Git, GitHub, Networks, AI Intro, How AI Works, Coding 1.0 vs 2.0)
window.SAI_MODULES_PART2 = [
  {
    id: 'L09',
    lectureLabel: 'Lecture 9',
    part: 'Part I',
    partTitle: 'Computer Systems & OS Foundations',
    title: 'Number Representation & Data Encoding',
    topics: ['Number Systems', 'Decimal Number System', 'Binary Number System', 'Hexadecimal Number System', 'Number System Conversion'],
    pdfLink: './pdfs/L09-Number-Representation-and-Data-Encoding.pdf',
    sourceDeck: '8th - Number Representation & Data Encoding.pdf',
    analogy: 'Computers are built from billions of tiny light switches (transistors) that only know ON (1) and OFF (0). Binary is the native language of those switches; Hexadecimal is just a compact shorthand where 4 switches collapse into 1 readable symbol (0–9, A–F).',
    deepDive: [
      {
        heading: 'From LEDs & 7-Segment Displays to Positional Number Systems',
        body: 'Digital electronics start with two states: **ON (1)** and **OFF (0)**. On a **7-segment LED display**, turning specific LEDs on/off (`0 1 1 1 1 0 1`) draws the digit `2`! Inside a CPU, billions of microscopic transistors flip ON and OFF representing 0s and 1s.',
        bullets: [
          '**Unary, Tally, Roman → Positional:** Unary counting (`IIII` for 4) needs 20 symbols for 20. Grouping into symbols (`V=5, X=10, L=50`) helped, yet arithmetic stayed clunky.',
          '**Positional Number Systems:** The value of a digit depends on its position and the **base** (number of unique symbols). In **Decimal (Base-10)**, symbols `0–9` multiply by powers of 10: `3423 = 3×10³ + 4×10² + 2×10¹ + 3×10⁰`.',
          '**Other Bases (Exercises):** **Base-3** uses `{0,1,2}` (`0, 1, 2, 10, 11, 12, 20...`); **Base-5** uses `{0,1,2,3,4}` (`0..4, 10..14, 20..24`). Cross-check: `11₁₀ = 102₃ = 21₅ = B₁₆`; `32₁₀ = 1012₃ = 112₅ = 20₁₆`; `104₁₀ = 10212₃ = 404₅ = 68₁₆`.'
        ],
        takeaway: 'Base `b` has `b` unique symbols (`0` to `b−1`), and moving one place left multiplies place value by `b`.'
      },
      {
        heading: 'Binary (Base-2), Bits, Bytes & Binary Overflow',
        body: 'Because transistors have two stable electrical states, computers compute in **Binary (Base-2)** using `0` and `1`:',
        bullets: [
          '**Binary → Decimal:** Multiply each bit by `2ⁱ` from right to left. E.g., `1001₂ = 1×8 + 0×4 + 0×2 + 1×1 = 9₁₀`; `1011₂ = 8 + 0 + 2 + 1 = 11₁₀`.',
          '**Decimal → Binary:** Repeatedly divide by 2 and record remainders, reading **bottom-to-top** (e.g., `25 ÷ 2 = 12 r1 → 6 r0 → 3 r0 → 1 r1 → 0 r1` = `11001₂`).',
          '**Bit & Byte Capacities:** A **bit** is the smallest unit (`0` or `1`). With **`n` bits**, you can represent **`2ⁿ` distinct values** (unsigned range **`0` to `2ⁿ − 1`**): 1 bit = 2 (`0–1`), 4 bits (1 **nibble**) = 16 (`0–15`), **8 bits (1 byte = 2 nibbles)** = 256 (`0–255`).',
          '**Binary Overflow:** Adding `1` to `255` (`11111111₂`) produces `256` (`100000000₂`), which needs a 9th bit—so an 8-bit register drops the carry and **wraps around from `255` to `0`**!'
        ],
        takeaway: '`n` bits store `2ⁿ` values (`0` to `2ⁿ−1`); exceeding `255` in 8 bits wraps back to `0` (Overflow).'
      },
      {
        heading: 'Text & Images as Numbers: ASCII, Unicode/UTF-8, RGB & RGBA',
        body: 'Text, photos, audio, and programs are all stored inside computers as **sequences of bytes**—only the agreed interpretation rule differs:',
        bullets: [
          '**ASCII:** Assigns a unique number to 128 English letters/symbols using **7 bits** (e.g., `"A" = 65`), commonly padded to 1 byte (8 bits). Words like `"HELLO"` are stored as sequential ASCII byte values.',
          '**Unicode & UTF-8:** ASCII couldn’t represent global scripts (Hindi, Arabic, Chinese, emoji). **Unicode** assigns a unique code point to every character worldwide; **UTF-8** converts those Unicode code points into storage/network bytes.',
          '**Images & RGB/RGBA:** Photos are grids of **pixels**. Each 8-bit RGB pixel stores 3 bytes (`0–255` for **Red, Green, Blue**, e.g. `RGB(255,0,0) = Red`). **RGBA** adds a 4th **Alpha** channel for transparency. Uncompressed RGB image size = **`width × height × 3` bytes**.'
        ],
        takeaway: 'Same underlying bytes, different agreed mappings: ASCII/UTF-8 for text, RGB/RGBA grids for images.'
      },
      {
        heading: 'Hexadecimal (Base-16), Hex Editors, File Signatures & Encoding vs. Encryption',
        body: 'Inspecting files in a hex editor (like Hex Fiend) shows offsets, **hexadecimal** bytes, and ASCII columns—never long strings of raw 0s and 1s:',
        bullets: [
          '**Why Hexadecimal?** Base-16 (`0–9` and `A=10, B=11, C=12, D=13, E=14, F=15`) shrinks binary 4×: **every 4 bits = 1 hex digit**, so **1 byte (8 bits) = 2 hex digits** (split from the right into 4-bit nibbles).',
          '**File Signatures (Magic Numbers) & PNG Chunks:** Many formats start at offset 0 with recognizable header bytes (magic numbers) so software knows the true file type even if renamed. PNG files organize data into chunks with 4-letter ASCII names (like `IHDR`).',
          '**Encoding vs. Encryption:** **Encoding** represents data (`Character → bytes`) using a **known public rule**—anyone with the rule can read it. **Encryption** protects data (`Plaintext → ciphertext`) using a **secret key**—only key holders can read it.'
        ],
        takeaway: 'Hex makes raw bytes human-readable (2 hex digits = 1 byte); Encoding is for public representation, Encryption is for secret protection.'
      }
    ],
    formulas: [
      {
        name: 'Positional Base Value, Bit Capacity, RGB Size & Binary↔Hex Grouping',
        expr: 'Value = Σ dᵢ · bⁱ   |   n bits → 2ⁿ values (0 to 2ⁿ−1)   |   1 byte = 8 bits = 2 nibbles = 2 hex digits   |   RGB bytes = W × H × 3',
        symbols: [
          'b: base (10=Decimal, 2=Binary, 16=Hexadecimal where A=10..F=15)',
          'n bits: unsigned range 0 to 2ⁿ − 1 (8 bits = 0 to 255; 256 overflows back to 0)',
          'ASCII: 7 bits (128 chars, e.g. A=65), padded into 1 byte',
          'Unicode + UTF-8: Unicode assigns code points worldwide; UTF-8 encodes them into bytes',
          'Encoding vs Encryption: Encoding uses a public rule (anyone can read); Encryption uses a secret key'
        ],
        whenToUse: [
          'Converting Decimal ↔ Binary (divide by 2, read remainders bottom-up) and Binary ↔ Hex (group 4 bits from right).',
          'Computing uncompressed 8-bit RGB image size (W × H × 3 bytes; RGBA uses × 4).'
        ],
        whenNotToUse: [
          'Do not group binary into 3 bits for Hex (that’s octal!) — Hex ALWAYS groups 4 bits per digit.'
        ],
        whyItWorks: 'Since 16 = 2⁴, every 4-bit nibble maps 1-to-1 onto one hex character (0000→0 through 1111→F), letting hex editors display raw bytes cleanly.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="150" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="360" y="34" text-anchor="middle" fill="var(--svg-ink)" font-size="13" font-family="monospace" font-weight="700">1 BYTE (8 bits) → 2 NIBBLES → 2 HEX DIGITS   |   Example: 25₁₀</text>
      <rect x="60" y="52" width="240" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="180" y="76" text-anchor="middle" fill="var(--svg-blue)" font-size="15" font-family="monospace" font-weight="700">0 0 0 1   (High Nibble)</text>
      <text x="180" y="96" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-family="monospace">= 1 → Hex '1'</text>
      <rect x="330" y="52" width="240" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="450" y="76" text-anchor="middle" fill="var(--svg-accent)" font-size="15" font-family="monospace" font-weight="700">1 0 0 1   (Low Nibble)</text>
      <text x="450" y="96" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-family="monospace">= 8+1 = 9 → Hex '9'</text>
      <rect x="590" y="52" width="95" height="58" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="637" y="86" text-anchor="middle" fill="var(--svg-green)" font-size="18" font-family="monospace" font-weight="800">0x19</text>
      <text x="360" y="138" text-anchor="middle" fill="var(--svg-muted)" font-size="11">All files (text, PNG pixels, audio, code) are stored as bytes; file signatures (magic numbers) identify true format.</text>
    </svg>`,
    traceTable: {
      caption: 'Decimal → Binary Conversion Trace for 25₁₀ (from Lecture 9)',
      headers: ['Division Step', 'Quotient', 'Remainder (Bit)', 'Bit Position'],
      rows: [
        ['25 ÷ 2', '12', '1', 'LSB (2⁰ = 1)'],
        ['12 ÷ 2', '6', '0', '2¹ = 2'],
        ['6 ÷ 2', '3', '0', '2² = 4'],
        ['3 ÷ 2', '1', '1', '2³ = 8'],
        ['1 ÷ 2', '0', '1', 'MSB (2⁴ = 16) → Read bottom-up: 11001₂']
      ]
    },
    workedExample: {
      title: 'Converting 10110101₂ to Decimal & Hexadecimal + Image Bytes Check',
      prompt: '(a) Convert `10110101₂` to Hexadecimal and Decimal. (b) How many bytes does an uncompressed 1000 × 1000 8-bit RGB photo require?',
      hint: 'Split 8 bits into two 4-bit nibbles from the right; for RGB multiply W × H × 3.',
      steps: [
        'Split `1011 0101`: Left nibble `1011` = 8 + 2 + 1 = 11 = `B`. Right nibble `0101` = 4 + 1 = `5`. So Hex = `0xB5`.',
        'Decimal: `11 × 16 + 5 = 176 + 5 = 181` (or `128 + 32 + 16 + 4 + 1 = 181`).',
        'RGB image: `1000 × 1000` pixels × 3 channels (R, G, B at 1 byte each) = `3,000,000` bytes (3 MB).'
      ],
      solution: '`10110101₂` = `0xB5` = `181₁₀`. Uncompressed 1000×1000 RGB image = 3,000,000 bytes (3 MB).',
      sanityCheck: 'Verify `181 < 255` (fits in 8 bits); `B5` has 2 hex digits = 1 byte.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What is the difference between Encoding (ASCII / UTF-8) and Encryption?',
        hint: 'Does ASCII use a secret key?',
        steps: ['Encoding maps characters to bytes using a public, agreed rule so any computer can decode it.', 'Encryption scrambles plaintext into ciphertext using a secret key so only authorized holders can read it.'],
        solution: 'Encoding represents data with a known public rule; Encryption protects data with a secret key.',
        sanityCheck: 'Hex editors show encoded bytes, not encrypted secrets.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'An unsigned 8-bit counter holds `255` (`11111111₂`) and you add `1`. What happens?',
        hint: 'Check how many bits `256` needs vs an 8-bit container.',
        steps: ['255 + 1 = 256 = `100000000₂` (9 bits).', 'An 8-bit register drops the 9th carry bit and keeps only the lower 8 bits: `00000000₂` = `0`.', 'This wrap-around is called Binary Overflow.'],
        solution: 'Binary overflow occurs: the 8-bit value wraps from `255` back to `0`.',
        sanityCheck: 'Max unsigned value for n bits is always 2ⁿ − 1.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Convert `0x2F` to Binary and Decimal, and explain what happens if a PNG file is renamed `.txt` when inspected via File Signatures in a hex editor.',
        hint: 'Each hex digit → 4 bits; magic numbers sit at byte offset 0.',
        steps: ['`2` → `0010`, `F` (15) → `1111` → `00101111₂`.', 'Decimal = `2×16 + 15 = 47₁₀`.', 'Even if renamed `.txt`, the file header still begins with PNG’s magic signature bytes and chunks (`IHDR`, etc.), so software inspecting file signatures knows it is still a PNG.'],
        solution: '`0x2F` = `00101111₂` = `47₁₀`. Magic number bytes at offset 0 identify true format regardless of extension.',
        sanityCheck: '32 + 8 + 4 + 2 + 1 = 47.'
      }
    ],
    traps: [
      'Writing `A=11` in Hex — `A=10, B=11, C=12, D=13, E=14, F=15`.',
      'Reading remainders top-to-bottom instead of bottom-to-top during Decimal → Binary division.',
      'Confusing Unicode (assigns code points) with UTF-8 (encodes code points into bytes) or confusing Encoding with Encryption.'
    ],
    cram: {
      intuition: 'Digital circuits use 0/1 bits; 8 bits = 1 byte = 2 hex digits (4 bits each).',
      keyRules: [
        'n bits store 2ⁿ values (`0` to `2ⁿ−1`); adding 1 to 255 in 8-bit causes overflow to 0.',
        'ASCII (7-bit, 128 chars) → Unicode (all languages) → UTF-8 (byte encoding).',
        'RGB = 3 bytes/pixel (0–255 per R,G,B); RGBA adds Alpha; magic numbers identify file types.'
      ],
      limits: 'Encoding gives zero secrecy; use Encryption with a secret key for confidentiality.',
      checklist: ['Convert Dec ↔ Bin ↔ Hex', 'Explain 8-bit overflow', 'Compute W×H×3 RGB size', 'Contrast Encoding vs Encryption']
    }
  },
  {
    id: 'L10',
    lectureLabel: 'Lecture 10',
    part: 'Part II',
    partTitle: 'Version Control & Computer Networks',
    title: 'Version Control: Git',
    topics: ['Repository', 'Git', 'Git Commands'],
    pdfLink: './pdfs/L10-Version-Control-Git.pdf',
    sourceDeck: '9th - Version Control - Git.pdf',
    analogy: 'Saving `notes-final.txt`, `notes-final2.txt`, `notes-old.txt` is chaos, and Editor Undo forgets everything once closed. Git is a time machine for your folder: you pick which edits go into the box (`git add`), take a labeled snapshot (`git commit`), and browse the timeline anytime (`git log`).',
    deepDive: [
      {
        heading: 'Why Saving Copies & Relying on Undo Fails',
        body: 'In the lecture’s opening scenario, you update `notes.txt`, save it, and later realize the earlier draft had the right answer. Relying on regular file saving or Undo breaks down immediately:',
        bullets: [
          '**Overwrite Loss:** Saving replaces the previous content—the old version isn’t automatically kept.',
          '**Undo Limitations:** Editor Undo only remembers recent edits in your current open session, records no explanation, and creates no named checkpoints.',
          '**Copy Chaos:** Saving `notes-final.txt`, `notes-final2.txt`, `notes-old.txt` leaves you guessing which file is latest and loses *what changed, who changed it, and why*.'
        ],
        takeaway: 'Good project history preserves **snapshots** answering: what did it look like before, what changed, who changed it, and why?'
      },
      {
        heading: 'Installing Git, Identity Config & The Hidden `.git` Folder',
        body: '**Git** was created in **2005 by Linus Torvalds** (creator of the Linux kernel) in roughly two weeks to coordinate Linux development, and runs locally on your computer:',
        bullets: [
          '**Install & Verify:** `brew install git` on macOS, then `git --version`.',
          '**Set Identity:** Configure your name and email (`git config --global user.name "..."`, `git config --global user.email "..."`) so every snapshot records who made each change.',
          '**`git init` & `.git`:** Running `git init` inside `my-project` creates a hidden **`.git`** folder ("Git’s memory") and turns an ordinary folder into a **Git repository**. **Warning: Never edit or delete `.git` manually!**'
        ],
        code: 'git init\ngit config --global user.name "Your Name"\ngit config --global user.email "you@example.com"',
        takeaway: 'A folder becomes a Git repository only when `git init` creates its hidden `.git` history folder.'
      },
      {
        heading: 'The Three-Area Workflow: `status` → `add` → `commit` → `log`',
        body: 'Tracing `notes.txt` across two edits reveals every file state inside Git:',
        bullets: [
          '**Untracked vs. Modified:** A brand-new file (`notes.txt`) inside a newly initialized repo is **untracked**—Git sees it, yet has not saved it in history. After its first commit, editing it again marks it **modified**.',
          '**Staging (`git add notes.txt`):** Selects the current changes from the **Working Directory** into the **Staging Area** (*Changes to be committed*, shown in green).',
          '**Commit (`git commit -m "Add first note"`):** Permanently saves all staged changes as a named snapshot in the **`.git` Repository**, leaving a **working tree clean** state.',
          '**History (`git log`) & Clear Messages:** `git log` lists every commit’s **commit ID, author, date, and message**. Always start commit messages with an **action verb naming the specific change** (useful vs. vague).'
        ],
        code: 'git status\ngit add notes.txt\ngit commit -m "Add first note"\n# edit notes.txt again\ngit status          # shows: modified\ngit add notes.txt\ngit commit -m "Add second note line"\ngit log',
        takeaway: 'Repeat the 4-step Git cycle: Change → `git status` (Check) → `git add` (Select) → `git commit -m` (Record) → `git log` (Read History).'
      }
    ],
    formulas: [
      {
        name: 'The Core Git Snapshot Loop',
        expr: 'Working Directory  --[git add]-->  Staging Area  --[git commit -m "msg"]-->  .git Repository (History)',
        symbols: [
          'git init: creates hidden .git folder turning a plain directory into a Git repository',
          '.git: Git’s memory storing all commits & metadata (never edit or delete manually!)',
          'git status: shows untracked, modified, staged files, or "working tree clean"',
          'git add <file>: selects/stages current changes for the next snapshot',
          'git commit -m "<msg>": permanently records staged changes as a named snapshot',
          'git log: displays commit history (commit ID, author, date, message)'
        ],
        whenToUse: [
          'Tracking local project history with clear action-oriented commit messages (e.g. "Add login validation").',
          'Inspecting whether edits are untracked, modified, staged, or clean (`git status`).'
        ],
        whenNotToUse: [
          'Do not expect `git commit` to save edits you haven’t staged with `git add` first.'
        ],
        whyItWorks: 'The Staging Area gives you surgical control over exactly which changes belong together in each meaningful snapshot.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="145" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="28" y="36" width="185" height="82" rx="10" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="120" y="62" text-anchor="middle" fill="var(--svg-amber)" font-size="12" font-weight="700">Working Directory</text>
      <text x="120" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Untracked / Modified files</text>
      <text x="120" y="102" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Check: git status</text>
      <path d="M218 77 L262 77" stroke="var(--svg-ink)" stroke-width="2"/>
      <text x="240" y="66" text-anchor="middle" fill="var(--svg-blue)" font-size="10" font-family="monospace">git add</text>
      <rect x="266" y="36" width="185" height="82" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="358" y="62" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Staging Area</text>
      <text x="358" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Changes to be committed</text>
      <text x="358" y="102" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Ready for snapshot</text>
      <path d="M456 77 L504 77" stroke="var(--svg-ink)" stroke-width="2"/>
      <text x="480" y="66" text-anchor="middle" fill="var(--svg-green)" font-size="10" font-family="monospace">commit</text>
      <rect x="508" y="36" width="185" height="82" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="600" y="62" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">.git Repository</text>
      <text x="600" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Saved Snapshots (Commits)</text>
      <text x="600" y="102" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Read: git log</text>
      <text x="360" y="140" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Created by Linus Torvalds in 2005 (~2 weeks) to manage Linux kernel development.</text>
    </svg>`,
    traceTable: {
      caption: 'Git File States & Essential Commands Trace',
      headers: ['Action / Command', 'Resulting State in `git status`', 'What Git Records'],
      rows: [
        ['git init', 'Creates hidden `.git/` folder', 'Initializes local repository'],
        ['Create `notes.txt`', 'Untracked file (red)', 'Git sees file, NOT yet in history'],
        ['git add notes.txt', 'Changes to be committed (green / Staged)', 'Selected for next snapshot'],
        ['git commit -m "Add first note"', 'nothing to commit, working tree clean', 'Snapshot 1 saved with author, date, ID'],
        ['Edit `notes.txt` again', 'Modified (not staged)', 'Differs from latest commit until staged']
      ]
    },
    workedExample: {
      title: 'Tracing a Two-Commit Workflow on `notes.txt`',
      prompt: 'You initialize a repo, create `notes.txt`, run `git add` & `git commit -m "Add first note"`, then edit `notes.txt` and run `git commit -m "Second line"` WITHOUT running `git add` again. What happens?',
      hint: 'Check what sits in the Staging Area before the second commit.',
      steps: [
        'After Commit 1, the working tree is clean and the staging area matches Commit 1.',
        'Editing `notes.txt` marks it `modified` in the Working Directory ONLY.',
        'Running `git commit -m "Second line"` without `git add` finds nothing staged — Git refuses to create a new snapshot (`no changes added to commit`).',
        'You must run `git add notes.txt` first, then `git commit -m "Add second line"`.'
      ],
      solution: 'Commit 2 fails unless you run `git add notes.txt` again to stage the new modification.',
      sanityCheck: 'Always run `git status` to verify green "Changes to be committed" before committing.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What does `git init` create, and why should you never delete or hand-edit that folder?',
        hint: 'Where does Git keep your project’s entire local history?',
        steps: ['`git init` creates a hidden `.git` directory.', '`.git` is Git’s memory containing every commit, snapshot, config, and branch.', 'Deleting `.git` erases all project history and turns the repo back into an ordinary folder.'],
        solution: 'It creates the hidden `.git` folder; deleting or editing it corrupts or destroys your entire version history.',
        sanityCheck: 'Verify Git identity is set too: `git config user.name` & `user.email`.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Give an example of a vague commit message vs a useful commit message, and state which command prints commit IDs, authors, and dates.',
        hint: 'Start with an action verb naming the specific change.',
        steps: ['Vague: `"updated file"` or `"changes"`.', 'Useful: `"Add student registration form validation"` (starts with an action, names exact change).', 'Command to view commit ID, author, date, message: `git log`.'],
        solution: 'Useful messages use action verbs describing the exact change; `git log` displays commit IDs, authors, dates, and messages.',
        sanityCheck: '4-step daily cycle: Change → `git status` → `git add` → `git commit -m` → `git log`.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Why did Linus Torvalds build Git in 2005, and why is Git superior to saving `notes-final.txt`, `notes-final2.txt`, and relying on Editor Undo?',
        hint: 'Think scale, collaboration, and answering *what changed, who changed it, and why*.',
        steps: ['Editor Undo is tied to one open session and records no author/reason.', 'Duplicate file copies (`-final2`) cause confusion over which file is latest and waste space.', 'Torvalds created Git in ~2 weeks in 2005 for Linux kernel development so snapshots track exact diffs, authors, timestamps, and messages cleanly.'],
        solution: 'Git preserves named, attributed snapshots (`what/who/why`) inside `.git` without messy file duplicates or fragile Undo buffers.',
        sanityCheck: 'Git runs locally on your computer even with zero internet connection.'
      }
    ],
    traps: [
      'Thinking `git commit` automatically includes newly modified files without running `git add` again.',
      'Confusing "Untracked" (new file Git never committed yet) with "Modified" (tracked file edited since last commit).',
      'Deleting `.git` thinking it’s "junk cache" — that wipes the entire repository history.'
    ],
    cram: {
      intuition: 'Git is a local snapshot time machine inside `.git` using a 3-stage pipeline: Working Dir → Staging → Repository.',
      keyRules: [
        '`git init` → `git status` → `git add <file>` → `git commit -m "<msg>"` → `git log`.',
        'Untracked = new file; Modified = edited tracked file; Staged = queued for next commit; Clean = matches HEAD.',
        'Created by Linus Torvalds (2005) for Linux; configure `user.name` & `user.email` first.'
      ],
      limits: 'Git history lives ONLY on your laptop until pushed to a remote like GitHub.',
      checklist: ['Trace Working→Staging→Repo', 'Know git init/status/add/commit/log', 'Distinguish Untracked vs Modified', 'Never touch .git manually']
    }
  },
  {
    id: 'L11',
    lectureLabel: 'Lecture 11',
    part: 'Part II',
    partTitle: 'Version Control & Computer Networks',
    title: 'Version Control: GitHub',
    topics: ['GitHub', 'Remote Repository Management', 'GitHub Collaboration', 'GitHub Pull Requests'],
    pdfLink: './pdfs/L11-Version-Control-GitHub.pdf',
    sourceDeck: '10th - Version Control - GitHub.pdf',
    analogy: 'Local Git is a personal diary locked inside your laptop drawer—if the laptop breaks, it’s gone, and teammates can’t read it. GitHub is the shared cloud headquarters where everyone pushes updates, opens Pull Requests for code review, and stays synced.',
    deepDive: [
      {
        heading: 'Why Local Git Alone Isn’t Enough (The Collaboration & Backup Problem)',
        body: 'After Lecture 10, your entire Git history sits inside `.git` on **one physical machine—your laptop**. Two real disasters happen without a remote:',
        bullets: [
          '**Single Point of Failure:** If your laptop is lost or damaged, all commits, snapshots, and history are gone with zero recovery.',
          '**Team Sync Chaos:** When Akash edits `payment.js` and Priya edits `login.js`—or both edit `login.js` simultaneously—emailing zips over WhatsApp, Email, USB, or Google Drive collapses into conflicting overwrites. At scale (Amazon with 1,000+ engineers), teams need a **central remote repository**.'
        ],
        takeaway: 'Local Git gives you history; a remote server gives you off-machine backup and team synchronization.'
      },
      {
        heading: 'Git ≠ GitHub & Linking Your Local Repo (`remote`, `push`, `pull`, `clone`)',
        body: '**Git** is the local version control tool; **GitHub** (founded **2008**, acquired by Microsoft **2018**, hosting **100M+ repositories** including Linux, Python, React, and VS Code) is the cloud platform for hosting Git repositories:',
        bullets: [
          '**Create & Link:** Create a Public or Private repo on GitHub to get its URL, then register it locally: `git remote add origin <url>` (`origin` is your local alias/nickname for the remote). Inspect remotes with `git remote -v` (shows `fetch` and `push` URLs).',
          '**`git push -u origin main`:** Uploads local `main` commits to `origin` and uses **`-u`** (upstream) to remember the tracking link—so all future pushes simply run `git push`. (First push triggers browser/VS Code authentication.)',
          '**`git pull` vs. `git clone`:** **`git pull`** downloads and updates an *existing* local repo with teammates’ latest remote commits. **`git clone <url>`** downloads a brand-new project **plus its complete `.git` commit history** onto your machine.'
        ],
        code: 'git remote add origin https://github.com/user/repo.git\ngit remote -v\ngit push -u origin main\n# later:\ngit push\ngit pull',
        takeaway: 'Remember `Git ≠ GitHub`; `-u` saves upstream tracking; `clone` fetches a fresh repo+history while `pull` updates an existing one.'
      },
      {
        heading: 'Team Collaboration with Feature Branches & Pull Requests (PRs)',
        body: 'In real software teams—from 2 students up to `github.com/torvalds/linux`—developers **never edit `main` directly**:',
        bullets: [
          '**1. Branch Out:** Akash works on `feature-login` while Priya works on `feature-payment`.',
          '**2. Push Branch:** Finish & test locally, then push your feature branch to GitHub.',
          '**3. Open a Pull Request (PR):** Request to merge `feature-login` into `main` on GitHub.',
          '**4. Code Review & Merge:** Teammates review your diff, leave feedback, approve it, and merge into `main`. Everyone then runs `git pull` to sync with the **Single Source of Truth**.'
        ],
        takeaway: 'Feature Branch → Push → Pull Request → Code Review → Merge → `git pull` keeps `main` clean and conflict-free.'
      }
    ],
    formulas: [
      {
        name: 'Remote Sync & Pull Request Collaboration Flow',
        expr: 'git remote add origin <URL>  →  git push -u origin main  |  Feature Branch → Push → Pull Request → Review → Merge → git pull',
        symbols: [
          'Git vs GitHub: Git = local version control tool; GitHub = cloud platform hosting Git repos',
          'origin: default local alias (nickname) pointing to the remote GitHub repo URL',
          '-u (upstream): links local main to origin/main so future pushes only need `git push`',
          'git clone <URL>: downloads a remote project + its complete Git commit history',
          'git pull: fetches and merges teammates’ latest remote commits into your local repo',
          'Pull Request (PR): formal request to review and merge a feature branch into main'
        ],
        whenToUse: [
          'Backing up local repos to GitHub, onboarding via `git clone`, and collaborating safely on feature branches.',
          'Reviewing teammate diffs before merging into `main`.'
        ],
        whenNotToUse: [
          'Never push unreviewed experimental code straight to `main` on a team project—use a feature branch + PR.'
        ],
        whyItWorks: 'Isolating work on branches (`feature-login`, `feature-payment`) plus PR code reviews keeps `main` always stable as the single source of truth.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="150" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="28" y="42" width="160" height="84" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="108" y="72" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Akash Laptop</text>
      <text x="108" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10" font-family="monospace">feature-login</text>
      <text x="108" y="110" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Local .git</text>
      <path d="M192 70 L256 70" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="224" y="62" text-anchor="middle" fill="var(--svg-accent)" font-size="10" font-family="monospace">push</text>
      <path d="M256 98 L192 98" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="224" y="114" text-anchor="middle" fill="var(--svg-green)" font-size="10" font-family="monospace">pull</text>
      <rect x="260" y="28" width="200" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="360" y="54" text-anchor="middle" fill="var(--svg-accent)" font-size="13" font-weight="700">GitHub (origin)</text>
      <text x="360" y="76" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Single Source of Truth</text>
      <text x="360" y="96" text-anchor="middle" fill="var(--svg-muted)" font-size="10">PR Review → Merge to main</text>
      <text x="360" y="122" text-anchor="middle" fill="var(--svg-blue)" font-size="10">Founded 2008 · MSFT 2018</text>
      <path d="M464 70 L528 70" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="496" y="62" text-anchor="middle" fill="var(--svg-green)" font-size="10" font-family="monospace">pull</text>
      <path d="M528 98 L464 98" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="496" y="114" text-anchor="middle" fill="var(--svg-accent)" font-size="10" font-family="monospace">push</text>
      <rect x="532" y="42" width="160" height="84" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="612" y="72" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">Priya Laptop</text>
      <text x="612" y="92" text-anchor="middle" fill="var(--svg-ink)" font-size="10" font-family="monospace">feature-payment</text>
      <text x="612" y="110" text-anchor="middle" fill="var(--svg-muted)" font-size="10">git clone / pull</text>
    </svg>`,
    traceTable: {
      caption: 'Key GitHub Remote & Collaboration Commands',
      headers: ['Command', 'Direction / Action', 'Key Detail'],
      rows: [
        ['git remote add origin <url>', 'Local → Links remote URL', '`origin` is the alias for the GitHub repo URL'],
        ['git remote -v', 'Inspects remotes', 'Shows fetch and push URLs configured locally'],
        ['git push -u origin main', 'Local → GitHub', '`-u` saves upstream tracking; future pushes use `git push`'],
        ['git pull', 'GitHub → Local', 'Downloads teammates’ latest commits to your branch'],
        ['git clone <url>', 'GitHub → New Local Folder', 'Downloads project + complete `.git` commit history']
      ]
    },
    workedExample: {
      title: 'Teammates Editing `login.js` & `payment.js` via Pull Requests',
      prompt: 'Akash and Priya work on the same project. Akash builds `feature-login` while Priya builds `feature-payment`. How do they avoid overwriting each other via WhatsApp/USB?',
      hint: 'Each works on their own branch, pushes to GitHub, and uses a Pull Request before merging into `main`.',
      steps: [
        'Both clone the central GitHub repo (`git clone <url>`) so they share the same history.',
        'Akash develops and commits on branch `feature-login`; Priya works on `feature-payment` (neither edits `main` directly).',
        'Akash runs `git push -u origin feature-login` and opens a Pull Request (PR) on GitHub.',
        'Priya reviews Akash’s PR, approves it, and merges it into `main`. Then Priya runs `git pull` on `main` to get the latest code.'
      ],
      solution: 'Use separate feature branches on GitHub, review changes via Pull Requests, merge into `main`, and sync locally with `git pull`.',
      sanityCheck: 'Even if Akash’s laptop dies tomorrow, his pushed commits live safely on GitHub.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What is the difference between `Git` and `GitHub`?',
        hint: 'One is a CLI tool on your laptop; the other is a hosted cloud service.',
        steps: ['Git is the distributed version control tool running locally on your computer.', 'GitHub is a cloud platform (founded 2008, acquired by Microsoft 2018) that hosts remote Git repositories and adds PRs, code reviews, and issue tracking.'],
        solution: 'Git = version control tool; GitHub = hosting & collaboration platform for Git repositories.',
        sanityCheck: 'You can use Git without GitHub, but GitHub relies on Git.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'What does the `-u` flag do in `git push -u origin main`, and what command do you run on future pushes?',
        hint: 'Think "upstream tracking relationship".',
        steps: ['`-u` sets upstream tracking linking local `main` to remote `origin/main`.', 'Git remembers both the remote (`origin`) and branch (`main`).', 'On future pushes from `main`, you only need to type `git push`.'],
        solution: '`-u` saves the upstream link (`main` → `origin/main`) so later pushes simply use `git push`.',
        sanityCheck: 'Verify configured remote URLs with `git remote -v`.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Compare `git clone` vs `git pull` when joining a project vs updating an already-cloned project.',
        hint: 'First-time full repo+history copy vs incremental updates.',
        steps: ['`git clone <url>` is run once when you do NOT have the repository yet—it downloads the files AND the entire `.git` history.', '`git pull` is run inside an existing local repository to fetch and merge new remote commits pushed by teammates since your last sync.'],
        solution: 'Use `git clone` once to download a repo + full history; use `git pull` repeatedly to pull teammates’ updates.',
        sanityCheck: 'Always `git pull` before starting new work so your local copy isn’t stale.'
      }
    ],
    traps: [
      'Saying "Git and GitHub are the same thing" — Git is the local VCS tool; GitHub is the remote hosting platform.',
      'Confusing `git clone` (downloads a new repo + full history) with `git pull` (updates an existing local repo).',
      'Thinking `origin` is a GitHub server brand — `origin` is simply the local nickname/alias you assign to a remote URL.'
    ],
    cram: {
      intuition: 'GitHub is the shared cloud home (`origin`) that backs up `.git` and lets teams collaborate cleanly via branches and Pull Requests.',
      keyRules: [
        'Git ≠ GitHub (tool vs hosting platform; founded 2008, Microsoft 2018, 100M+ repos).',
        '`git remote add origin <url>` → `git push -u origin main` → future `git push`.',
        '`git clone` (first download + history) vs `git pull` (sync latest remote changes); PR = review before merge to `main`.'
      ],
      limits: 'Editing the same file on two branches can cause merge conflicts that require careful review.',
      checklist: ['Explain Git vs GitHub', 'Know origin & -u flag', 'Distinguish clone vs pull vs push', 'Describe PR workflow']
    }
  },
  {
    id: 'L12',
    lectureLabel: 'Lecture 12',
    part: 'Part II',
    partTitle: 'Version Control & Computer Networks',
    title: 'Computer Networks',
    topics: ['LAN, MAN, WAN', 'DNS', 'Packet Switching', 'Network Protocols', 'Router', 'Network Tools'],
    pdfLink: './pdfs/L12-Computer-Networks.pdf',
    sourceDeck: '11th - Computer Networks.pdf',
    analogy: 'Sending a large file across the internet is like mailing an encyclopedia via postcards: you chop it into numbered Packets, put the recipient’s street address (IPv4) + room door (Port 443) using the phonebook (DNS), and Routers pass each postcard hop-by-hop.',
    deepDive: [
      {
        heading: 'From Mesh Wiring Explosion to Switches, Routers & LAN / MAN / WAN',
        body: 'When you run `git push`, your code leaves your laptop and travels to GitHub servers across real physical hardware (including undersea fiber cables—see `cable-atlas.nstsdc.org`), NOT magic clouds:',
        bullets: [
          '**Why Direct Wiring Fails:** Connecting `N` devices pairwise requires **`N(N − 1) / 2` cables**: 3 devices = 3 cables, 10 devices = **45 cables**, 100 devices = **4,950 cables**! Solution: connect everyone to a central **Hub, Switch, Router, or Wireless Access Point**.',
          '**Three Network Scales:** **LAN** (Local Area Network: home, school, office sharing files/printers), **MAN** (Metropolitan Area Network: city or large campus connecting multiple LANs), **WAN** (Wide Area Network: Pune–Delhi–New York spanning cities/countries).',
          '**The Internet:** A vast global "network of networks" interconnecting thousands of LANs, MANs, and WANs.'
        ],
        takeaway: 'Central networking devices solve the `N(N−1)/2` cable explosion; LAN → MAN → WAN scales combine into the Internet.'
      },
      {
        heading: 'IPv4 Addressing, DNS, Ports & `ping`',
        body: 'To deliver data to the exact app on the exact computer worldwide, networks rely on three addressing layers:',
        bullets: [
          '**IPv4 Address:** A **32-bit** identifier written as **four 8-bit decimal octets (`0–255`)** separated by dots (e.g., `192.168.1.1`)—like `[Country].[State].[City].[Street]`.',
          '**DNS (Domain Name System):** Acts like an Internet contact list translating human names (`www.google.com`, `github.com`) into numeric IP addresses (`8.8.8.8`, `192.0.2.1`).',
          '**Ports:** Act like doors on a house so multiple apps share one IP safely: e.g., `Your Laptop IP : Random Port ↔ Google IP : 443` (`443` = HTTPS web traffic).',
          '**`ping` Tool:** Sends echo checks to test basic IP reachability—remember **no reply does NOT always mean a site is down**, because many servers block `ping` requests.'
        ],
        takeaway: 'DNS finds the IP (house), Port picks the app (door, e.g. `:443`), and `ping` checks reachability.'
      },
      {
        heading: 'Packet Switching, Network Protocols, URLs & Internet vs. WWW History',
        body: 'Data is chopped into small **packets** rather than sent in one huge continuous stream, allowing routers to forward packets step-by-step across multiple hops:',
        bullets: [
          '**Protocols:** Standardized rules governing formatting, error handling, and delivery—**IP** (addressing/routing), **TCP** (reliable 3-way handshake delivery), **UDP** (low-latency), **HTTP / HTTPS** (web pages; **HTTPS encrypts data and verifies server identity**), **SMTP** (email), **FTP** (files).',
          '**URL Anatomy:** In `https://www.newton.com/dogs/cat.jpg?size=64#new` or `https://github.com/newton-school/project`, parts identify **Protocol** (`https`), **Domain** (`github.com`), **Path** (`/newton-school/project`), plus optional `?query` and `#fragment`. A browser fetches the HTML first, then makes follow-up requests for CSS, JS, images, fonts, and API data.',
          '**ARPANET vs. World Wide Web:** **ARPANET** (late **1960s**, U.S. DARPA) pioneered long-distance packet communication—the precursor to the **Internet** (infrastructure). **Tim Berners-Lee** invented the **World Wide Web (WWW)** in **1989 at CERN**—a hypertext service running *on top of* the Internet.'
        ],
        takeaway: 'Packets hop router-to-router using IP + TCP + HTTPS; ARPANET (1960s) started the Internet while Tim Berners-Lee (1989) created the WWW.'
      }
    ],
    formulas: [
      {
        name: 'Mesh Cabling Formula, IPv4 Structure & URL/Port Addressing',
        expr: 'Mesh links = N(N−1)/2   |   IPv4 = 4 × 8-bit octets (0–255, 32 bits total)   |   URL = Protocol://Domain:Port/Path',
        symbols: [
          'LAN / MAN / WAN: Local (home/office) → Metropolitan (city/campus) → Wide (cities/global)',
          'IPv4: 32-bit address written as 4 decimal octets 0–255 (e.g. 192.168.1.1)',
          'DNS: translates human domain names (github.com) → IP addresses (like a contact list)',
          'Ports: specific doors on a device/server (e.g. HTTPS uses port 443)',
          'Protocols: TCP (reliable), UDP (fast), HTTP / HTTPS (encrypted web), IP (routing), SMTP, FTP'
        ],
        whenToUse: [
          'Explaining why switches/routers beat direct full-mesh wiring (10 devices = 45 cables!).',
          'Tracing every step when running `git push` or opening `https://github.com/newton-school/project`.'
        ],
        whenNotToUse: [
          'Do not confuse the Internet (global network of networks, from 1960s ARPANET) with the World Wide Web (service running on it, Tim Berners-Lee 1989).'
        ],
        whyItWorks: 'Packet switching shares links efficiently across many users, while layered protocols (DNS + IP + TCP + HTTPS) guarantee packets reach the right app safely.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="24" y="42" width="120" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="84" y="72" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Your Laptop</text>
      <text x="84" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Random Port</text>
      <path d="M148 78 L190 78" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="194" y="28" width="140" height="44" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="264" y="48" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">1. DNS Lookup</text>
      <text x="264" y="64" text-anchor="middle" fill="var(--svg-ink)" font-size="10">github.com → IP</text>
      <rect x="194" y="84" width="140" height="44" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="264" y="104" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">2. Packet Split</text>
      <text x="264" y="120" text-anchor="middle" fill="var(--svg-ink)" font-size="10">TCP + HTTPS (:443)</text>
      <path d="M338 78 L374 78" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="378" y="42" width="145" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="450" y="70" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">Router Hops</text>
      <text x="450" y="90" text-anchor="middle" fill="var(--svg-ink)" font-size="10">LAN → MAN → WAN</text>
      <text x="450" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="9">Next-hop forwarding</text>
      <path d="M527 78 L560 78" stroke="var(--svg-ink)" stroke-width="2"/>
      <rect x="564" y="42" width="130" height="72" rx="10" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>
      <text x="629" y="72" text-anchor="middle" fill="var(--svg-green)" font-size="12" font-weight="700">GitHub Server</text>
      <text x="629" y="92" text-anchor="middle" fill="var(--svg-muted)" font-size="10">IP : Port 443</text>
      <text x="360" y="150" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Network tool: ping tests basic reachability (no reply ≠ always down; some servers block ICMP ping).</text>
    </svg>`,
    traceTable: {
      caption: 'Network Scales & Key Protocols (Lecture 12)',
      headers: ['Term / Protocol', 'Full Name / Scope', 'Role in Modern Networking'],
      rows: [
        ['LAN / MAN / WAN', 'Local / Metropolitan / Wide Area', 'Room/building → City/campus → Cross-country/global; Internet connects them all'],
        ['DNS', 'Domain Name System', 'Converts domain names (`www.google.com`) into IP addresses'],
        ['IPv4', '32-bit Internet Protocol v4', '4 octets `0–255` (e.g. `192.168.1.1`) identifying host location'],
        ['Port', 'Endpoint Door Number', 'Routes packet to exact service (e.g. HTTPS = `:443`)'],
        ['HTTP vs HTTPS', 'HyperText Transfer Protocol (Secure)', 'HTTPS encrypts data & verifies server identity'],
        ['TCP / UDP / SMTP / FTP', 'Transport & App Protocols', 'TCP reliable, UDP fast, SMTP email, FTP file transfer']
      ]
    },
    workedExample: {
      title: 'Mesh Cabling Scaling & Diagnosing `ping` Silence',
      prompt: '(a) How many direct cables are needed to connect 10 computers pairwise without a switch? (b) You `ping` a live website and get 100% timeout—is the server guaranteed down?',
      hint: 'Use `N(N−1)/2` for pairwise mesh links; remember firewall rules on ICMP ping.',
      steps: [
        'Pairwise mesh cables: `10 × (10 − 1) / 2 = 90 / 2 = 45` cables (for 100 devices, 4,950 cables!). Connecting everyone to a central Switch/Router fixes this.',
        '`ping` checks basic IP reachability using echo requests.',
        'Many production servers intentionally block `ping` requests for security—so no reply does NOT always mean the website is down.'
      ],
      solution: '(a) 45 cables; (b) Not necessarily—servers often block ping requests even while serving HTTPS traffic normally.',
      sanityCheck: 'Check `N=3`: `3×2/2 = 3` cables (matches Lecture 12 slide 7!).'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Distinguish between the Internet and the World Wide Web (WWW), and name who created each precursor.',
        hint: 'Infrastructure network vs hypertext service.',
        steps: ['The Internet is the global physical network of interconnected LANs/MANs/WANs (evolved from ARPANET in the late 1960s by DARPA).', 'The World Wide Web (created in 1989 by Tim Berners-Lee at CERN) is a service running *on* the Internet for linking and viewing web pages over HTTP/HTTPS.'],
        solution: 'Internet = global network of networks (ARPANET, 1960s); WWW = web-page/hypertext system running on top of it (Tim Berners-Lee, 1989).',
        sanityCheck: 'Email (SMTP) and `git push` use the Internet without being web pages.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Label every component of the URL `https://github.com:443/newton-school/project` and explain whether `300.10.1.5` is a valid IPv4 address.',
        hint: 'Protocol, Domain, Port, Path; IPv4 octets are 8-bit (`0–255`).',
        steps: ['`https` = Protocol (encrypted web); `github.com` = Domain; `443` = Port; `/newton-school/project` = Path.', 'IPv4 has four 8-bit octets, each strictly `0–255`. `300 > 255`, so `300.10.1.5` is INVALID.'],
        solution: 'Protocol=`https`, Domain=`github.com`, Port=`443`, Path=`/newton-school/project`. `300.10.1.5` is invalid because 300 exceeds 255.',
        sanityCheck: 'Max 8-bit unsigned integer is 2⁸−1 = 255 (connects back to Lecture 9!).'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Trace how a webpage with HTML, CSS, JS, and an image reaches your browser after you press Enter.',
        hint: 'DNS → Packets → Routers → Server Port → Multiple HTTP requests.',
        steps: ['DNS resolves the domain name to the server’s IPv4 address.', 'Browser sends HTTP/HTTPS request packets through local LAN → Router → WAN hops to ServerIP:443.', 'After receiving the HTML, the browser discovers CSS, JS, images, fonts, and API URLs inside it and fires additional requests to fetch each piece.'],
        solution: 'DNS resolves IP → packets hop via routers to port 443 → HTML returns → browser requests linked CSS/JS/images/APIs.',
        sanityCheck: 'Even "the cloud" relies on real undersea/terrestrial fiber cables and physical routers.'
      }
    ],
    traps: [
      'Equating the Internet (1960s ARPANET network) with the World Wide Web (1989 Tim Berners-Lee service).',
      'Assuming `ping` timeout always means a server is offline — servers frequently drop ICMP echo requests.',
      'Forgetting that IPv4 octets cap at `255` (8 bits each, 32 bits total).'
    ],
    cram: {
      intuition: 'Networks connect LAN→MAN→WAN via switches/routers; DNS finds the IP, ports pick the app, and packet switching carries chunks over protocols.',
      keyRules: [
        'Mesh cables = `N(N−1)/2` → Switches/Routers eliminate wire explosion.',
        'IPv4 = 4 octets (`0–255`, 32 bits); DNS maps `domain → IP`; Ports target apps (`:443` HTTPS).',
        'Packets travel router-by-router; Protocols: TCP, UDP, IP, HTTP/HTTPS, SMTP, FTP; `ping` checks reachability.'
      ],
      limits: 'No `ping` reply doesn’t guarantee downtime; unencrypted HTTP leaks payload in transit (use HTTPS).',
      checklist: ['Compute N(N-1)/2 cables', 'Validate IPv4 octets (0-255)', 'Explain DNS + Ports + Routers', 'Contrast Internet vs WWW']
    }
  },
  {
    id: 'L13',
    lectureLabel: 'Lecture 13',
    part: 'Part III',
    partTitle: 'Foundations & Research Road to AI',
    title: 'Artificial Intelligence: Introduction',
    topics: ['Humans & Rationality', 'Acting & Thinking'],
    pdfLink: './pdfs/L13-Artificial-Intelligence-Introduction.pdf',
    sourceDeck: '12th - Artificial Intelligence - Introduction.pdf',
    analogy: 'You know instantly when a photo shows a cat—yet if forced to write exact Python `if-else` rules checking pixels, every rule has 1,000 exceptions. Alan Turing bypassed the philosophical trap of "Can machines think?" by checking observable behaviour instead.',
    deepDive: [
      {
        heading: 'Calculating vs. Predicting & Why Cat Detection Breaks Traditional Code',
        body: 'Day-to-day tasks split into two worlds: **calculating** exact totals (shopping bill, monthly expenses, exam marks) vs. **predicting** uncertain outcomes (tomorrow’s weather, college traffic, next song). Traditional programming writes explicit step-by-step instructions—which works for adding numbers, yet completely collapses on **"Is it a cat?"**:',
        bullets: [
          '**Rule Explosion:** Which pixels should a Python program check, in what order, under different lighting, breeds, and angles? Every rule you write has a thousand exceptions.',
          '**The Paradox:** Yet a three-year-old child recognizes any cat effortlessly. We know things we cannot write down as fixed rules—motivating **Artificial Intelligence**: making computers solve tasks that normally require human intelligence.'
        ],
        takeaway: 'AI begins where hand-written `if-else` rules drown in real-world exceptions.'
      },
      {
        heading: '1950 Turing Test, 1956 Dartmouth & 2014 Eugene Goostman',
        body: 'Before the field even had a name, Alan Turing asked the defining question:',
        bullets: [
          '**1950 — Alan Turing’s Imitation Game:** Turing opens his famous paper with *"Can machines think?"* and immediately admits *"think"* is too vague. Instead, he judges **observable behaviour**: a human chats via text with a hidden human and a hidden machine; if the judge can’t reliably tell them apart, the machine passes.',
          '**1956 — John McCarthy Coins "AI":** At the Dartmouth summer workshop, John McCarthy names the field **Artificial Intelligence** (Turing had died in 1954 and never heard the name).',
          '**2014 — Eugene Goostman:** A chatbot posing as a 13-year-old boy was announced as passing the Turing Test in a 5-minute chat, sparking global debate over whether short conversational tricks equal intelligence.'
        ],
        takeaway: 'The question came first (1950), the name second (1956), and a settled definition never.'
      },
      {
        heading: 'Russell & Norvig’s 2×2 Matrix ("Four Faces of AI") & Rational Agents',
        body: 'Because scientists meant different things by AI, textbook authors **Russell & Norvig** organized all AI goals along two questions—**Thinking vs. Acting** and **Measured Against Humans vs. Rationality**:',
        bullets: [
          '**Thinking Humanly:** Mimic human cognitive brain processes.',
          '**Acting Humanly:** Pass the Turing Test by imitating human behaviour.',
          '**Thinking Rationally:** Apply pure, mathematically perfect formal logic—too slow and brittle for messy real-world uncertainty.',
          '**Acting Rationally (Where Modern AI Landed):** Build a **Rational Agent** that takes the best possible action to achieve its goal. Why? Humans are often irrational and make mistakes, while pure formal logic is too slow—a Rational Agent absorbs useful perception and reasoning to act effectively.'
        ],
        takeaway: 'Modern AI focuses on **Rational Agents** (Acting Rationally) rather than copying human flaws or stalling on pure logic.'
      },
      {
        heading: 'Eight Historical Disciplines & The GPU Parallelism Revolution',
        body: 'AI was not invented in one room—it united eight fields (philosophy, math, economics, neuroscience, psychology, computer engineering, control theory, linguistics). Crucially, mimicking biological neural networks hit a **hardware bottleneck**:',
        bullets: [
          '**Brain Secret = Massive Parallelism:** Individual neurons are slow, yet billions fire in parallel. Standard CPUs run fast sequential instructions.',
          '**The GPU Revolution:** Video-game **Graphics Processing Units (GPUs)** were built to compute millions of screen pixel colors at the exact same time—supplying the massive parallel matrix compute Deep Learning needed to explode.'
        ],
        takeaway: 'GPUs turned brain-inspired parallel math from slow theory into modern Deep Learning.'
      }
    ],
    formulas: [
      {
        name: 'Russell & Norvig’s 2×2 AI Matrix (4 Faces of AI)',
        expr: 'AI Approaches = {Thinking vs Acting} × {Measured Against Humans vs Measured Against Rationality}',
        symbols: [
          'Thinking Humanly: cognitive modeling (mimic human thought process)',
          'Acting Humanly: Turing Test (1950 Imitation Game — indistinguishable text chat)',
          'Thinking Rationally: laws of pure mathematical logic (often too slow in messy real world)',
          'Acting Rationally (Modern AI Focus): Rational Agent taking best action to achieve goal',
          'GPU Revolution: brain relies on massive parallelism; GPUs unlocked millions of parallel ops'
        ],
        whenToUse: [
          'Classifying any AI definition into one of Russell & Norvig’s 4 quadrants.',
          'Explaining why modern AI targets Rational Agents over imitating flawed humans or slow pure logic.'
        ],
        whenNotToUse: [
          'Do not equate passing a 5-minute chat (like Eugene Goostman 2014) with true consciousness or understanding.'
        ],
        whyItWorks: 'Humans make irrational errors and pure formal logic chokes on real-world uncertainty; Rational Agents absorb the best of perception, reasoning, and action.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="165" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="255" y="30" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Measured Against HUMANS</text>
      <text x="545" y="30" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">Measured Against RATIONALITY</text>
      <text x="58" y="76" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">THINKING</text>
      <text x="58" y="136" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">ACTING</text>
      <rect x="115" y="42" width="280" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="255" y="65" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Thinking Humanly</text>
      <text x="255" y="83" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Mimic human brain / cognitive steps</text>
      <rect x="410" y="42" width="280" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="550" y="65" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">Thinking Rationally</text>
      <text x="550" y="83" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Pure logic (too slow for messy reality)</text>
      <rect x="115" y="106" width="280" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="255" y="129" text-anchor="middle" fill="var(--svg-blue)" font-size="12" font-weight="700">Acting Humanly</text>
      <text x="255" y="147" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Turing Test (1950 Imitation Game)</text>
      <rect x="410" y="106" width="280" height="54" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2.2"/>
      <text x="550" y="129" text-anchor="middle" fill="var(--svg-accent)" font-size="12" font-weight="700">Acting Rationally ★ Modern Focus</text>
      <text x="550" y="147" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Rational Agent: best action for goal</text>
    </svg>`,
    traceTable: {
      caption: 'AI Milestones & Hardware Shift (Lecture 13)',
      headers: ['Milestone / Concept', 'Year / Person', 'Core Significance'],
      rows: [
        ['Imitation Game (Turing Test)', '1950 · Alan Turing', 'Replaced "Can machines think?" with observable text conversation test'],
        ['"Artificial Intelligence" coined', '1956 · John McCarthy', 'Coined at Dartmouth summer workshop (2 years after Turing died)'],
        ['Eugene Goostman', '2014', '5-minute chatbot sparked global debate over Turing Test limits'],
        ['GPU Parallelism', 'Modern Deep Learning', 'Gaming GPUs process millions of parallel matrix ops like biological neural nets']
      ]
    },
    workedExample: {
      title: 'Why Modern AI Focuses on Rational Agents Instead of Mimicking Humans',
      prompt: 'A student asks: "If AI aims for intelligence, why doesn’t modern AI just copy how humans think or use pure mathematical logic?"',
      hint: 'Check Slide 27: flaws of human imitation + bottleneck of pure logic.',
      steps: [
        'Imitating humans (Thinking/Acting Humanly) copies human biases, irrationality, and mistakes.',
        'Thinking Rationally (pure formal logic) is computationally intractable when faced with incomplete, noisy real-world data.',
        'Acting Rationally (Rational Agent) maximizes expected success toward a goal even under uncertainty—making it practical and reliable.'
      ],
      solution: 'Humans are imperfect and pure logic is too slow; Rational Agents combine useful perception/reasoning to act optimally.',
      sanityCheck: 'Notice a chess engine doesn’t need to imitate human pauses or emotions—it acts rationally to win.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Why is writing a Python `if-else` program to detect cats in photographs nearly impossible?',
        hint: 'Think lighting, angles, breeds, and pixel exceptions.',
        steps: ['Cats vary wildly by pose, lighting, occlusion, and breed.', 'Explicit pixel rules have thousands of exceptions ("what we know that we cannot write down").', 'This motivates learning from examples instead of manual rules.'],
        solution: 'Hard-coding pixel rules fails due to infinite visual variations and exceptions.',
        sanityCheck: 'A 3-year-old recognizes a cat instantly without being able to list pixel rules.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Describe Alan Turing’s 1950 Imitation Game setup and explain why he changed the question from "Can machines think?"',
        hint: 'Judge + hidden human + hidden machine over text.',
        steps: ['"Think" is too vague and nobody agrees on a definition.', 'Turing proposed a text-only chat where a human judge tries to tell a hidden human apart from a hidden machine.', 'If the judge cannot reliably distinguish them, the machine passes—turning philosophy into an observable behavioural test.'],
        solution: 'Text-only Imitation Game measures observable conversational behaviour instead of undefinable internal "thinking".',
        sanityCheck: 'Turing died in 1954—two years before McCarthy coined "Artificial Intelligence" in 1956.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'How did video-game GPUs solve the "hardware bottleneck" for brain-inspired neural networks?',
        hint: 'Speed of 1 processor vs massive parallelism.',
        steps: ['Biological neurons are slow individually, but the brain uses massive parallelism across billions of connections.', 'Traditional CPUs run fast sequential instructions.', 'GPUs were built to compute millions of screen pixels simultaneously—matching the parallel matrix math neural networks require.'],
        solution: 'GPUs supplied massive parallel computation ("millions of slow processors") needed to scale deep neural networks.',
        sanityCheck: 'Connects directly to Lecture 3 (CPU vs GPU) and Lecture 17 (AlexNet 2012).'
      }
    ],
    traps: [
      'Thinking Turing coined the phrase "Artificial Intelligence" — John McCarthy coined it in 1956 at Dartmouth.',
      'Assuming "Acting Humanly" is modern AI’s primary engineering goal — Russell & Norvig emphasize "Acting Rationally" (Rational Agents).',
      'Treating a short Turing Test chat pass (like Eugene Goostman) as proof of general understanding.'
    ],
    cram: {
      intuition: 'AI tackles problems we can’t hand-code (cat photos); Russell & Norvig map it into Thinking/Acting × Human/Rational, landing on Rational Agents.',
      keyRules: [
        '1950 Turing Test (judge text behaviour, not "thinking"); 1956 McCarthy coins AI at Dartmouth.',
        '2×2 Matrix: Thinking Humanly, Acting Humanly, Thinking Rationally, Acting Rationally (Rational Agent).',
        'GPUs unlocked brain-like massive parallelism for deep learning.'
      ],
      limits: 'Imitating human quirks is unreliable; pure logic is too slow under uncertainty.',
      checklist: ['Draw the 2×2 AI Matrix', 'Explain why Rational Agent wins', 'Know 1950 Turing vs 1956 McCarthy', 'Explain GPU parallelism']
    }
  },
  {
    id: 'L14',
    lectureLabel: 'Lecture 14',
    part: 'Part III',
    partTitle: 'Foundations & Research Road to AI',
    title: 'How AI Actually Works',
    topics: ['Ten Papers', 'Modern LLM'],
    pdfLink: './pdfs/L14-How-AI-Actually-Works.pdf',
    sourceDeck: 'How AI Actually Works/ (Ten Papers + Modern LLM overview)',
    analogy: 'Modern AI is not one magic invention—it is a 10-person relay race run from 1936 to 2020. Each runner handed the next runner one missing piece: a general machine, digital bits, weight learning, deep blame-sharing, web text, fast GPUs, attention, and massive scale.',
    deepDive: [
      {
        heading: 'Why AI Took Ten Connected Papers (1936 → 2020)',
        body: 'Modern AI systems like ChatGPT and Claude did not emerge from a single formula—they emerged from a **ten-paper relay** where each breakthrough solved a concrete bottleneck left by the previous one (deeply explored in Lectures 16 & 17):',
        bullets: [
          '**Act I — Foundations (Papers 1–5, 1936–1978):** (1) **Turing (1936)** defined general-purpose step-by-step computation; (2) **Shannon (1948)** turned messages into digital bits (`0`/`1`); (3) **Rosenblatt (1958)** built the Perceptron that adjusts weights from mistakes; (4) **Minsky & Papert (1969)** proved one perceptron fails XOR (leading to the 1st AI Winter and motivating multi-layer nets); (5) **Lamport (1978)** gave distributed computers logical clocks so clusters coordinate without trusting physical watches.',
          '**Act II — Training to Scale (Papers 6–10, 1986–2020):** (6) **Rumelhart, Hinton & Williams (1986)** solved multi-layer training via Backpropagation; (7) **Page & Brin (1998)** organized the growing World Wide Web with PageRank (creating massive clean text); (8) **Krizhevsky, Sutskever & Hinton (2012)** united deep nets + ImageNet + GPUs in AlexNet (`26% → 15%` error); (9) **Vaswani et al. (2017)** introduced parallel Self-Attention & Transformers; (10) **Brown et al. (2020)** scaled GPT-3 to 175B parameters, unlocking few-shot learning from prompts.'
        ],
        takeaway: 'Every paper added one indispensable pillar: Compute → Bits → Learning → Limits → Sync → Backprop → Web Data → GPUs → Attention → Scale.'
      },
      {
        heading: 'Inside a Modern LLM: One Core Task at Massive Scale',
        body: 'Combine all ten papers and you arrive at today’s **Large Language Model (LLM)**: a deep Transformer neural network trained across distributed GPU clusters on huge web text to perform **one core task**:',
        bullets: [
          '**Next-Token Prediction:** Given a sequence of tokens, predict the probability distribution for the very next token—repeated trillions of times during pre-training.',
          '**Why "Large" Has No Fixed Cutoff:** "Large" means huge training corpora + billions of adjustable parameters (weights); what looked huge in 2020 looks small today.',
          '**Emergent Versatility:** By mastering next-token prediction across code, books, articles, and conversations, a single model learns grammar, facts, translation, coding, and reasoning patterns.'
        ],
        takeaway: 'A Modern LLM is the synthesis of all 10 papers performing probabilistic next-token prediction at web scale.'
      }
    ],
    formulas: [
      {
        name: 'The Modern LLM Recipe (10-Paper Synthesis)',
        expr: 'Modern LLM = Computation (1936) + Bits (1948) + Learning Weights (1958/1986) + Web Data (1998) + GPUs (2012) + Transformer (2017) + Scale (2020)',
        symbols: [
          'Papers 1–5 (1936–1978): Turing, Shannon, Rosenblatt, Minsky & Papert, Lamport',
          'Papers 6–10 (1986–2020): Backprop, PageRank/Web, AlexNet/GPUs, Attention, GPT-3',
          'Core LLM Task: Predict the next token (repeated at web scale across billions of parameters)',
          'Ingredients of Modern AI: Architecture + Training Method + Massive Data + Parallel Compute'
        ],
        whenToUse: [
          'Connecting how foundational CS ideas (Turing machines, bits, distributed clocks) combine with ML breakthroughs to form ChatGPT/Claude.',
          'Answering why deep learning exploded in the 2010s–2020s rather than 1986.'
        ],
        whenNotToUse: [
          'Never claim GPT-3 or modern LLMs emerged from one single paper or algorithm.'
        ],
        whyItWorks: 'Every bottleneck exposed by one paper (e.g. XOR limit in 1969, sequential RNN forgetting before 2017) directly motivated the next breakthrough.'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="155" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <text x="360" y="32" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">THE 10-PAPER RELAY → MODERN LLM (1936 – 2020)</text>
      <rect x="24" y="46" width="155" height="50" rx="8" fill="var(--svg-bg)" stroke="var(--svg-blue)"/>
      <text x="101" y="67" text-anchor="middle" fill="var(--svg-blue)" font-size="11" font-weight="700">1–2. Foundations</text>
      <text x="101" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Turing 36 · Shannon 48</text>
      <rect x="191" y="46" width="165" height="50" rx="8" fill="var(--svg-bg)" stroke="var(--svg-amber)"/>
      <text x="273" y="67" text-anchor="middle" fill="var(--svg-amber)" font-size="11" font-weight="700">3–5. Early ML &amp; Sync</text>
      <text x="273" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Perceptron · XOR · Lamport</text>
      <rect x="368" y="46" width="160" height="50" rx="8" fill="var(--svg-bg)" stroke="var(--svg-green)"/>
      <text x="448" y="67" text-anchor="middle" fill="var(--svg-green)" font-size="11" font-weight="700">6–8. Deep Learning</text>
      <text x="448" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Backprop · Web · AlexNet</text>
      <rect x="540" y="46" width="155" height="50" rx="8" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="617" y="67" text-anchor="middle" fill="var(--svg-accent)" font-size="11" font-weight="700">9–10. Modern LLM</text>
      <text x="617" y="84" text-anchor="middle" fill="var(--svg-ink)" font-size="10">Transformer 17 · GPT-3 20</text>
      <rect x="24" y="110" width="671" height="42" rx="8" fill="var(--svg-bg)" stroke="var(--svg-grid)"/>
      <text x="360" y="135" text-anchor="middle" fill="var(--svg-ink)" font-size="11">Each paper solves the blocker left by the previous one → Culminates in Next-Token Prediction at Scale.</text>
    </svg>`,
    traceTable: {
      caption: 'The Complete Ten-Paper Chain in One Glance',
      headers: ['Papers 1–5 (1936–1978)', 'Core Contribution', 'Papers 6–10 (1986–2020)', 'Core Contribution'],
      rows: [
        ['1. Turing (1936)', 'General-purpose rule machine', '6. Rumelhart/Hinton (1986)', 'Backpropagation trains multi-layer nets'],
        ['2. Shannon (1948)', 'Digital representation via bits (0/1)', '7. Page & Brin (1998)', 'PageRank + web-scale text growth'],
        ['3. Rosenblatt (1958)', 'Perceptron learns weights from mistakes', '8. Krizhevsky/Hinton (2012)', 'AlexNet: deep net + ImageNet + GPUs'],
        ['4. Minsky & Papert (1969)', 'XOR limit of 1 layer → AI Winter', '9. Vaswani et al. (2017)', 'Attention & parallel Transformer'],
        ['5. Lamport (1978)', 'Logical clocks coordinate clusters', '10. Brown et al. (2020)', 'GPT-3 (175B): scale & few-shot prompting']
      ]
    },
    workedExample: {
      title: 'Tracing Every Ingredient Inside a Single ChatGPT Reply',
      prompt: 'When you ask an LLM a question and it replies, point to which of the 10 papers enabled the hardware, data, training algorithm, architecture, and prompting.',
      hint: 'Match each layer: computer/bits → cluster sync → backprop → web text → GPUs → Transformer → few-shot.',
      steps: [
        'Digital compute & text encoding: Turing (1936) + Shannon (1948).',
        'Multi-machine training coordination: Lamport (1978).',
        'Adjusting billions of weights across layers: Rosenblatt (1958) + Backprop (1986).',
        'Web text corpus + GPU acceleration: Page & Brin (1998) + AlexNet/GPUs (2012).',
        'Architecture & instruction-following via prompts: Vaswani Attention (2017) + Brown GPT-3 (2020).'
      ],
      solution: 'A Modern LLM unifies all 10 papers across compute, bits, distributed sync, backprop, web data, GPUs, Transformers, and scale.',
      sanityCheck: 'Remove any single pillar (e.g. no GPUs or no backprop) and modern LLMs cannot train.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'What is the one core training objective inside a Modern LLM?',
        hint: 'Think Shannon’s next-letter game scaled up to tokens.',
        steps: ['Read a sequence of tokens.', 'Predict the probability distribution of the very next token.', 'Compare with the true next token and adjust weights backward.'],
        solution: 'Predict the next token—repeated across trillions of web tokens and billions of parameters.',
        sanityCheck: 'Fluent translation, coding, and Q&A all emerge from scaling this single objective.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'Why did it take 26 years after Backpropagation (1986) for Deep Learning to "take off" in 2012?',
        hint: 'What other two ingredients did AlexNet combine with deep networks?',
        steps: ['Backprop already existed in 1986, but datasets were tiny and CPUs were too slow.', 'The web (1998+) enabled huge labeled datasets like ImageNet (1.2M+ photos).', 'Gaming GPUs supplied parallel compute, cutting ImageNet error from ~26% to ~15% in 2012.'],
        solution: 'Algorithms alone weren’t enough—deep learning needed massive labeled data (ImageNet) + parallel GPU hardware (2012).',
        sanityCheck: 'Three pillars: Deep architecture + Big data + GPU compute.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'Explain how Lamport (1978) and Page & Brin (1998)—neither of which are neural network algorithms—are still essential to the "How AI Actually Works" story.',
        hint: 'Think infrastructure & training data.',
        steps: ['Lamport (1978) solved event ordering across distributed machines without a shared physical clock—critical when thousands of GPUs coordinate during AI training.', 'Page & Brin (1998) organized the explosive growth of the World Wide Web, creating the massive digital text corpus LLMs train on.'],
        solution: 'Lamport underpins distributed cluster coordination; Page & Brin represent the web-scale text infrastructure powering LLM pre-training.',
        sanityCheck: 'Important distinction: PageRank itself ranks pages, it doesn’t train neural nets.'
      }
    ],
    traps: [
      'Thinking PageRank is an LLM training algorithm — it ranks web pages, while the web’s growth created LLM training text.',
      'Thinking Lamport built a neural net — he solved distributed event ordering used by large compute clusters.',
      'Assuming "large" in LLM has a fixed parameter threshold — it’s a moving label over time.'
    ],
    cram: {
      intuition: 'Modern LLMs are built on a 10-paper chain (1936–2020) uniting computation, bits, learning, web data, GPUs, attention, and scale.',
      keyRules: [
        'Relay: Rules (36) → Bits (48) → Learn (58) → XOR Limit (69) → Sync (78) → Backprop (86) → Web (98) → GPUs (12) → Attention (17) → Scale (20).',
        'LLM core skill: predict the next token across billions of parameters.',
        'Success = Architecture + Training + Data + Compute.'
      ],
      limits: 'Fluency from next-token prediction does not guarantee factual truth.',
      checklist: ['Recite the 10-paper timeline', 'Explain why 2012 needed data+GPUs', 'State LLM core task', 'Note Lamport & PageRank roles']
    }
  },
  {
    id: 'L15',
    lectureLabel: 'Lecture 15',
    part: 'Part III',
    partTitle: 'Foundations & Research Road to AI',
    title: 'Artificial Intelligence: Coding 1.0 and 2.0',
    topics: ['Coding 1.0', 'Coding 2.0'],
    pdfLink: './pdfs/L15-Coding-1-and-2.pdf',
    sourceDeck: 'Syllabus L15 (grounded in Lecture 15/16/21 course materials)',
    analogy: 'Coding 1.0 is teaching a friend to cook by writing a rigid checklist ("add 2.5g salt, stir 12 times"). Coding 2.0 is letting them taste 1,000 dishes labeled "great" or "too salty" until they develop their own intuition for seasoning.',
    deepDive: [
      {
        heading: 'Rule-Follower (Coding 1.0) vs. Pattern-Predictor (Coding 2.0)',
        body: 'Software engineering divides into two fundamentally different ways of creating computer behavior:',
        bullets: [
          '**Coding 1.0 (Rule-Follower):** A human programmer writes the exact step-by-step `"how"` (`if total > 100: tax = total * 0.1 else: tax = 0`), and the computer executes those fixed rules deterministically.',
          '**Coding 2.0 (Pattern-Predictor / ML):** Instead of writing thousands of brittle rules for recognizing cats or spam, a human supplies **input examples + desired labels**, and a learning algorithm discovers the `"how"` (fits model weights) automatically.',
          '**Mystery Machine Example:** Given `(3,5)→8`, `(10,2)→12`, `(7,7)→14`, you infer `add` (`(1,6)→7`) from examples alone—while `(3,5)→15, (10,2)→20, (7,7)→49` teaches `multiply` on the exact same inputs!'
        ],
        code: '# Coding 1.0 (Explicit Rule)\nif total > 100:\n    tax = total * 0.1\nelse:\n    tax = 0',
        takeaway: 'Coding 1.0: Humans supply rules. Coding 2.0: Humans supply examples, and the machine learns the rules.'
      },
      {
        heading: 'ELIZA (1966) & The ELIZA Effect: Mimicking Without Learning',
        body: 'Before assuming any fluent chatbot "uses AI learning" or "understands", remember **Joseph Weizenbaum’s ELIZA (1966)** at MIT:',
        bullets: [
          '**How ELIZA Worked:** Its `DOCTOR` script imitated a therapist purely with **Coding 1.0** hand-written rules—matching keywords, rearranging words, and turning user statements back into questions without neural networks or learning.',
          '**The ELIZA Effect:** Users still felt ELIZA genuinely understood them! The **ELIZA effect** is the human tendency to attribute deep understanding or consciousness to a machine solely because of how convincingly it replies.'
        ],
        takeaway: 'Convincing conversation does NOT prove understanding—or even that Machine Learning was used!'
      },
      {
        heading: 'Defining Machine Learning Rigorously: Tom Mitchell’s (T, P, E) Framework',
        body: 'In 1997, **Tom Mitchell** gave the standard definition: *"A computer program learns from Experience (E) with respect to Task (T) and Performance measure (P), if its performance at T, as measured by P, improves with E."*',
        bullets: [
          '**Spam Filter:** `T` = classify emails as spam/not-spam; `P` = fraction sorted correctly; `E` = historical emails labeled by users. (Warning: if `P` only measures "emails/second", the model never learns to catch spam!)',
          '**Swiggy Delivery ETA:** `T` = predict delivery time; `P` = average error in minutes (lower = better); `E` = past orders with actual arrival times.',
          '**Why `P` Changes Behavior:** If Swiggy changes `P` from "average error" to "fraction arriving *before* promised time", the model learns to pad/overestimate ETAs—proving `P` defines what "good" means!'
        ],
        takeaway: 'Always specify `T`, `P`, and `E`, and verify `P` aligns with the true real-world goal.'
      }
    ],
    formulas: [
      {
        name: 'Coding 1.0 vs Coding 2.0 (Tom Mitchell’s Learning Criterion, 1997)',
        expr: 'Coding 1.0: Data + Human Rules → Answers   |   Coding 2.0: Data + Answers → Learned Rules (Model)  [P at T improves with E]',
        symbols: [
          'Coding 1.0 (Rule-Follower): human writes explicit if-else logic; machine executes it',
          'Coding 2.0 (Pattern-Predictor / ML): human supplies examples; algorithm fits weights/rules',
          'T (Task): exact job the system performs (e.g., sort spam vs real email)',
          'P (Performance): quantitative score measuring success (e.g., accuracy or error rate)',
          'E (Experience): dataset of past examples the system learns from',
          'ELIZA Effect: humans perceiving deep understanding in simple pattern-matching scripts'
        ],
        whenToUse: [
          'Use Coding 1.0 for exact, stable rules (calculating GST tax, sorting numbers, binary arithmetic).',
          'Use Coding 2.0 for fuzzy perception/language problems where rules have infinite exceptions (cats, spam, speech).'
        ],
        whenNotToUse: [
          'Never use Coding 2.0 (ML) if a 3-line deterministic `if-else` formula already gives 100% exact answers cleanly!'
        ],
        whyItWorks: 'Instead of humans enumerating brittle pixel or keyword exceptions, Coding 2.0 optimizes parameters directly against labeled Experience (E) using Performance (P).'
      }
    ],
    visualSvg: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="700" height="150" rx="12" fill="var(--svg-panel)" stroke="var(--svg-grid)"/>
      <rect x="26" y="28" width="320" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="2"/>
      <text x="186" y="54" text-anchor="middle" fill="var(--svg-blue)" font-size="13" font-weight="700">CODING 1.0 (Rule-Follower)</text>
      <text x="186" y="78" text-anchor="middle" fill="var(--svg-ink)" font-size="11" font-family="monospace">Inputs + Human Rules → Output</text>
      <text x="186" y="100" text-anchor="middle" fill="var(--svg-muted)" font-size="10">if total &gt; 100: tax = total * 0.1</text>
      <text x="186" y="122" text-anchor="middle" fill="var(--svg-green)" font-size="10">Exact, transparent, deterministic</text>
      <rect x="374" y="28" width="320" height="114" rx="10" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
      <text x="534" y="54" text-anchor="middle" fill="var(--svg-accent)" font-size="13" font-weight="700">CODING 2.0 (Pattern-Predictor)</text>
      <text x="534" y="78" text-anchor="middle" fill="var(--svg-ink)" font-size="11" font-family="monospace">Inputs + Labels → Learned Weights</text>
      <text x="534" y="100" text-anchor="middle" fill="var(--svg-muted)" font-size="10">5,572 labeled SMS → Spam boundary</text>
      <text x="534" y="122" text-anchor="middle" fill="var(--svg-accent)" font-size="10">Handles messy photos &amp; natural language</text>
    </svg>`,
    traceTable: {
      caption: 'Coding 1.0 vs Coding 2.0 & Performance Metric Alignment',
      headers: ['Dimension', 'Coding 1.0', 'Coding 2.0'],
      rows: [
        ['Who writes the rule?', 'Human programmer', 'Learning algorithm from Experience (E)'],
        ['Example', 'GST/tax calculation, Turing adder', 'Spam filter, cat recognizer, Swiggy ETA'],
        ['Failure mode', 'Brittle on real-world exceptions', 'Needs good data; optimizes wrong goal if P is poorly chosen'],
        ['Early Illusion', 'ELIZA (1966) felt smart via fixed script rules', 'Modern LLMs sound fluent even when hallucinating']
      ]
    },
    workedExample: {
      title: 'Choosing Performance (P) in Swiggy Delivery ETA & Spam Detection',
      prompt: 'For Swiggy delivery time prediction: (a) Name T, P, and E. (b) If P changes from "average error in minutes" to "fraction of orders arriving before promised time", does the learned model behave differently?',
      hint: 'Check what behaviour gets rewarded by each Performance metric P!',
      steps: [
        'T = predict delivery time for a food order; P = average error in minutes (lower is better); E = past orders with features & actual delivery times.',
        'If P changes to "fraction arriving before promised time", the model learns to pad/overestimate ETAs deliberately so orders appear early—even with the exact same T and E!',
        'Similarly, measuring a spam filter by "emails scanned per second" instead of spam accuracy produces a uselessly fast broken filter.'
      ],
      solution: 'Yes! Changing P redefines what "good" means, causing Coding 2.0 to learn a completely different policy from the same data.',
      sanityCheck: 'Always verify that P actually measures the real objective you care about.'
    },
    practiceProblems: [
      {
        tier: 'Basic Concept',
        prompt: 'Was Joseph Weizenbaum’s 1966 chatbot ELIZA an example of Coding 1.0 or Coding 2.0? Explain the "ELIZA effect".',
        hint: 'Did ELIZA learn weights from millions of chats, or rearrange words using fixed rules?',
        steps: ['ELIZA used manually written pattern-matching rules (DOCTOR script) — purely Coding 1.0.', 'Yet users felt ELIZA genuinely understood them because it reflected statements back as questions.', 'The ELIZA effect is humans attributing real understanding to a system based solely on convincing surface responses.'],
        solution: 'Coding 1.0 (hand-written rules); the ELIZA effect is mistaking fluent/empathetic phrasing for true understanding.',
        sanityCheck: 'Relevant today too: fluent LLM phrasing ≠ real comprehension.'
      },
      {
        tier: 'Standard Exam Problem',
        prompt: 'In an input-output mystery box: `(3,5)→8`, `(10,2)→12`, `(7,7)→14`, `(1,6)→?`. Contrast how Coding 1.0 vs Coding 2.0 solves this.',
        hint: 'Notice `(3,5)→15, (10,2)→20, (7,7)→49` fits a different rule from the same inputs.',
        steps: ['In Coding 1.0, a programmer explicitly writes `def f(a,b): return a + b`.', 'In Coding 2.0, the machine only sees `(inputs, output)` pairs and infers `add` (or `multiply` on the second dataset) automatically.', 'For `(1,6)`, the inferred addition rule predicts `7`.'],
        solution: 'Coding 1.0 hard-codes `a + b`; Coding 2.0 discovers the pattern from input-output examples.',
        sanityCheck: 'Check all 3 examples: `3+5=8`, `10+2=12`, `7+7=14`.'
      },
      {
        tier: 'Multi-Concept / Tricky',
        prompt: 'A team proposes replacing their bank’s compound-interest calculator with a Neural Network trained on past interest outputs. Should they use Coding 1.0 or Coding 2.0?',
        hint: 'Do we already know the exact mathematical formula with zero exceptions?',
        steps: ['Compound interest has an exact, 100%-known formula: `A = P(1 + r/n)^(nt)`.', 'Coding 2.0 only approximates patterns from examples and can introduce tiny errors or edge-case failures.', 'Use Coding 1.0 whenever exact deterministic rules exist; reserve Coding 2.0 for fuzzy tasks like fraud detection or image/text understanding.'],
        solution: 'Use Coding 1.0 for exact interest calculation (zero ambiguity), and Coding 2.0 for messy pattern tasks like fraud detection.',
        sanityCheck: 'Simpler exact rules always beat approximate ML models when the rule is known.'
      }
    ],
    traps: [
      'Thinking Coding 2.0 is always better than Coding 1.0 — exact math, compilers, and business invariants belong in Coding 1.0.',
      'Forgetting Tom Mitchell’s 3 required parts (T, P, E) or picking a Performance metric P that doesn’t match the goal.',
      'Assuming ELIZA (1966) used machine learning — it was pure Coding 1.0 pattern rules.'
    ],
    cram: {
      intuition: 'Coding 1.0 = humans write rules (rule-follower); Coding 2.0 = machines infer rules from examples (pattern-predictor).',
      keyRules: [
        'Mitchell (1997): A system learns if Performance (P) on Task (T) improves with Experience (E).',
        'Wrong P optimizes the wrong behaviour (e.g. speed instead of spam accuracy).',
        'ELIZA effect (1966): Coding 1.0 rules still fooled humans into perceiving understanding.'
      ],
      limits: 'Coding 2.0 is probabilistic and data-hungry—don’t replace exact formulas with ML.',
      checklist: ['Compare Coding 1.0 vs 2.0', 'Define T, P, E for any problem', 'Explain ELIZA effect', 'Pick when NOT to use ML']
    }
  }
];
