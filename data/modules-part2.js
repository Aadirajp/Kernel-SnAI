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
  }
];
