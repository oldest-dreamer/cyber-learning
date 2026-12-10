import { ModuleItem, StageItem, VirtualFileNode } from '../types/academy';

const MODULE_30_FILESYSTEM: Record<string, VirtualFileNode> = {
  home: {
    name: 'home',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      cadet: {
        name: 'cadet',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'cadet',
        children: {
          'intercepted_clues.txt': {
            name: 'intercepted_clues.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== INTERCEPTED CTF ARTIFACT LOG ===\n[Clue #1 - Base64 Cookie]: ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259\n[Clue #2 - Hex Dump]:      666c61677b6865787d\n[Clue #3 - ROT13 Note]:    synt{ebg13}\n\n[Hint] Check the hidden .decoded_vault.txt file in this folder (use ls -la and cat .decoded_vault.txt) to verify your decoded CTF flag!'
          },
          '.decoded_vault.txt': {
            name: '.decoded_vault.txt',
            type: 'file',
            hidden: true,
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== CYBERCHEF & LINUX CLI DECODING RESULTS ===\n1. Base64 (base64 -d): ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259  -->  flag{base64_is_not_encryption}\n2. Hex (xxd -r -p):    666c61677b6865787d                        -->  flag{hex}\n3. ROT13 (tr):         synt{ebg13}                               -->  flag{rot13}\n\nOfficial Module 30 Verification Flag:\nflag{encoding_is_not_encryption_30}'
          }
        }
      }
    }
  }
};

export const STAGE11_MODULE_30: ModuleItem = {
  id: 'mod-30',
  stageId: 'stage-11',
  number: 30,
  title: 'Module 30: Encoding & Cryptography for CTFs',
  summary:
    'Separate Encoding (Base64, Hex, URL, ROT13, Base32) from Encryption (Symmetric AES vs Asymmetric RSA) and Hashing (SHA-256, MD5), spot CTF formats at a glance, decode from the Linux CLI, and peel multi-layer clues with CyberChef.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-30-1',
      moduleId: 'mod-30',
      number: '30.1',
      title: 'Encoding & Cryptography for CTFs',
      subtitle:
        'Why Base64 is Morse code (not a safe!), how to spot Base64/Hex/ROT13/URL encoding in 2 seconds, and how to decode them in Linux or CyberChef.',
      estimatedMinutes: 22,
      xp: 300,
      analogy: {
        objectTitle: 'Morse Code (Encoding) vs. A Locked Safe with a Key (Encryption) vs. A Paper Shredder (Hashing)',
        simpleStory:
          'The #1 beginner mix-up in cybersecurity is confusing **Encoding**, **Encryption**, and **Hashing**. **Encoding** (`Base64`, `Hex`, `URL encoding`) is like translating English into Morse code—there is **no secret key**, so anyone who recognizes the format can reverse it in one second (Encoding is NOT security!). **Encryption** (`AES`, `RSA`) is locking your diary inside a steel safe with a **secret key**—only someone holding the key can unlock and read it. **Hashing** (`SHA-256`, `MD5`) is feeding a document through a one-way paper shredder that turns it into a unique 64-character fingerprint—you can compare two fingerprints, but you can never un-shred a hash back into the original page!',
        technicalStory:
          '**Encoding** transforms data representations for transport or storage compatibility (`Base64`, `Base16/Hex`, `Percent-Encoding`) using publicly known reversible algorithms with zero cryptographic secrecy. **Encryption** guarantees confidentiality using mathematical ciphers parameterized by a secret key (**Symmetric** `AES` or **Asymmetric** `RSA`/`ECC`). **Cryptographic Hashing** applies a deterministic, collision-resistant one-way compression function (`SHA-256`) to produce a fixed-length digest.',
        mappings: [
          {
            realWorld: 'Writing a Note in Public Morse Code (Zero Key Needed)',
            cyberTerm: 'Encoding (`Base64`, `Hex`, `URL`, `Base32`)',
            plainMeaning:
              'Reformats text so computers and web browsers can carry it cleanly—anyone can decode it instantly without a password.'
          },
          {
            realWorld: 'Shifting Every Letter 13 Spots Down the Alphabet',
            cyberTerm: 'ROT13 / Caesar Cipher (`synt` -> `flag`)',
            plainMeaning:
              'A classic toy substitution cipher used in CTF hints where `A` becomes `N` and `N` becomes `A`.'
          },
          {
            realWorld: 'One Steel Safe Key That Both Locks and Unlocks',
            cyberTerm: 'Symmetric Encryption (`AES`)',
            plainMeaning:
              'Uses the exact same secret key to encrypt and decrypt data—blazingly fast for locking large files or zip archives.'
          },
          {
            realWorld: 'An Open Padlock Anyone Can Snap Shut + One Private Key',
            cyberTerm: 'Asymmetric Encryption (`RSA` / SSH Keys / HTTPS)',
            plainMeaning:
              'Uses a matched pair: a **Public Key** anyone can use to lock a message (or verify you), and a **Private Key** only you can use to open it.'
          },
          {
            realWorld: 'One-Way Paper Shredder Fingerprint',
            cyberTerm: 'Hashing (`SHA-256`, `MD5`)',
            plainMeaning:
              'Turns any file or password into a fixed-length fingerprint string. One-way only—it cannot be reversed with a key!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Why Built-In Linux CLI Decoders (`base64`, `xxd`, `tr`, `sha256sum`) Are Your Fastest CTF Weapons',
        whyItMattersSimple:
          'Whenever you inspect an HTTP cookie in Burp Suite (Module 27), read a developer comment in HTML source code, or open a weird config file in `/etc/`, you will run into strings like `ZmxhZ3t...==` or `666c6167`. Instead of opening ten websites, Linux comes pre-loaded with tiny command-line tools (`base64 -d`, `xxd -r -p`, `tr`, `sha256sum`) that snap together with the pipe `|` operator (Module 5!) to decode mystery clues right inside your terminal in two seconds.',
        whyItMattersTechnical:
          'GNU coreutils (`base64`, `tr`, `sha256sum`) and `vim-common` (`xxd`) allow inline stream decoding over `stdin`/`stdout` pipelines (`|`). Combining `echo -n` or `cat` with CLI decoders eliminates manual copy-paste errors during CTF enumeration and scripting.',
        topTargets: [
          {
            artifact: 'Base64 Web Cookies, API Tokens & Linux Config Strings',
            locationExample: 'echo "ZmxhZ3tkZWNvZGVkX2l0fQ==" | base64 -d',
            hackerUse:
              'Instantly decodes Base64 strings ending in `=` or `==` spotted in `Set-Cookie:` headers, JWT tokens, or `.bash_history`.',
            defenderFix:
              'Never treat Base64 as encryption—store sensitive secrets in encrypted vaults and sign tokens cryptographically.'
          },
          {
            artifact: 'Hexadecimal (Base16) Strings in Pcaps & Memory Dumps',
            locationExample: 'echo "666c61677b6865787d" | xxd -r -p',
            hackerUse:
              'Converts raw pairs of hex bytes (`0-9`, `a-f`) from network captures or binary dumps straight back into readable ASCII text.',
            defenderFix:
              'Sanitize debug logs and crash dumps so sensitive memory bytes are not exposed in hexadecimal traces.'
          },
          {
            artifact: 'Multi-Layer CTF Puzzles ("Hex -> Base64 -> ROT13")',
            locationExample: 'CyberChef "Magic" Wand or Chained Linux Pipes',
            hackerUse:
              'Peels back nested layers of encoding in CyberChef or chains `base64 -d | tr ...` in the Linux shell to uncover hidden credentials.',
            defenderFix:
              'Understand that "security through obscurity" (stacking encodings without a cryptographic key) provides zero real protection.'
          }
        ]
      },
      visualModel: {
        title: 'Spotting CTF Formats at a Glance, Symmetric vs. Asymmetric Keys & CyberChef',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 3 visual cards below to spot Base64, Hex, URL encoding, ROT13, and Base32 in two seconds, compare Symmetric (`AES`) vs. Asymmetric (`RSA`) keys, and see how CyberChef’s Magic wand works.',
        subtitleTechnical:
          'Visual reference covering character-set heuristics for common encodings, symmetric vs. public-key cryptography models, and automated recipe chaining in CyberChef.',
        steps: [
          {
            id: 'step-30-1',
            actor: 'Step 1 · Visual Cheat Table',
            label: 'How to Recognize Common CTF Encodings at a Glance',
            simpleDesc:
              'Before running a single command, look at WHICH characters appear in the mystery string! Every encoding uses a strict alphabet and leaves telltale clues—like `=` padding at the end of Base64, only `0-9` and `a-f` in Hex, or `%20` percent codes in URL encoding.',
            technicalDesc:
              'Character-set frequency and padding heuristics immediately classify encoded payloads: Base64 uses a 64-character radix (`A-Z`, `a-z`, `0-9`, `+`, `/`) with `=` padding; Base32 uses uppercase `A-Z` and `2-7`; Base16 (Hex) restricts nibbles to `[0-9a-fA-F]`.',
            packetOrCommandPreview:
              'FORMAT          TELLTALE CLUES AT A GLANCE                       EXAMPLE STRING -> DECODED\n-------------------------------------------------------------------------------------------------------------\nBase64          A-Z, a-z, 0-9, +, / (often ends with = or ==)    ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259\n                                                                 -> flag{base64_is_not_encryption}\nHex (Base16)    ONLY digits 0-9 and letters a-f in even pairs    666c61677b6865787d\n                                                                 -> flag{hex}\nURL Encoding    % sign followed by 2 hex digits (%20, %2F, %3D)  flag%7Burl%20encoded%7D\n                                                                 -> flag{url encoded}\nROT13 / Caesar  Looks like normal words shifted by 13 letters    synt{ebg13}\n                                                                 -> flag{rot13}\nBase32          ALL UPPERCASE A-Z and digits 2-7 (ends in ====)  MZWGCZ33MJQXGZJTGI======\n                                                                 -> flag{base32}'
          },
          {
            id: 'step-30-2',
            actor: 'Step 2 · Real Encryption (Needs a Key!)',
            label: 'Symmetric (`AES`) vs. Asymmetric (`RSA`, SSH Keys & HTTPS)',
            simpleDesc:
              'Unlike Encoding, real **Encryption** requires a mathematical key. **Symmetric Encryption (`AES`)** works like a regular house door: the exact same key locks (encrypts) and unlocks (decrypts) the file. It is super fast, but how do you safely send that key to a stranger across the internet? That is why **Asymmetric Encryption (`RSA`)** uses TWO linked keys: a **Public Key** (an open padlock you can hand out to the whole world) and a **Private Key** (the secret key that stays locked on your computer). Remember `id_ed25519.pub` and `id_ed25519` from Module 17? Your SSH keys and every `HTTPS` website lock icon use Asymmetric encryption to start the connection safely!',
            technicalDesc:
              'Symmetric ciphers (`AES-256-GCM`) use a shared secret key for high-throughput bulk encryption. Asymmetric cryptosystems (`RSA`, `Ed25519`) rely on trapdoor one-way functions pairing a distributable Public Key with a secret Private Key—powering SSH key authentication and TLS (`HTTPS`) key exchange.',
            packetOrCommandPreview:
              '=== 1. SYMMETRIC ENCRYPTION (AES) — "ONE SHARED KEY" ===\n[Plaintext]  -- Lock with Secret Key K -->  [Ciphertext]  -- Unlock with SAME Key K -->  [Plaintext]\n• Pros: Blazingly fast for huge files, disk encryption, and active VPN traffic.\n\n=== 2. ASYMMETRIC ENCRYPTION (RSA / SSH / HTTPS) — "TWO LINKED KEYS" ===\n• PUBLIC KEY  (Open Padlock) : Share freely with anyone (like ~/.ssh/id_rsa.pub on a server).\n• PRIVATE KEY (Master Key)   : Keep 100% secret on your machine (~/.ssh/id_rsa with chmod 600!).'
          },
          {
            id: 'step-30-3',
            actor: 'Step 3 · Meet CyberChef',
            label: '"The Cyber Swiss Army Knife" & The Magic Wand Recipe',
            simpleDesc:
              'What if a CTF creator encodes a flag inside `ROT13`, then encodes that in `Hex`, and then wraps it in `Base64`? Meet **CyberChef**—the free browser tool nicknamed *"The Cyber Swiss Army Knife"*. You paste your mystery text into the top-left **Input** box, drag operations like `From Base64` -> `From Hex` -> `ROT13` into the middle **Recipe** column, and watch the decoded flag appear in the bottom-right **Output** box! Even better, CyberChef’s **Magic** wand operation automatically tests dozens of encodings and suggests the exact decoding recipe for you.',
            technicalDesc:
              'GCHQ’s CyberChef chains data-transformation primitives in a visual pipeline ("Recipe"). Its **Magic** operation applies entropy analysis, character-set matching, and crib dragging (e.g., searching for `flag{` or `THM{`) to automatically detect multi-layer encoding sequences.',
            packetOrCommandPreview:
              '=== CYBERCHEF MULTI-LAYER DECODING RECIPE ===\n[INPUT BOX]   -->  5a6d78685a33747959574a6961585266614739735a58303d\n     |\n[RECIPE]      1. From Hex\n     |        2. From Base64\n     v\n[OUTPUT BOX]  -->  flag{rabbit_hole}\n\n[Pro Tip: Drag the "Magic" operation into Recipe (or click the Magic Wand icon next to Output) when a string has multiple layers!]'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Encode and Decode Base64 Straight from the Linux Terminal (`base64` & `base64 -d`)',
          fullCommand: 'echo "hello" | base64 && echo "aGVsbG8K" | base64 -d',
          summarySimple:
            'Feeds the word `"hello"` through a pipe (`|`) into `base64` to encode it into `aGVsbG8K`, and then pipes `aGVsbG8K` into `base64 -d` (`-d` = decode) to turn it right back into `"hello"`.',
          summaryTechnical:
            'Demonstrates standard input (`stdin`) piping into GNU `base64` for RFC 4648 encoding and `-d` (`--decode`) reversal.',
          sampleOutput:
            'aGVsbG8K\nhello',
          tokens: [
            {
              part: 'echo "hello"',
              role: 'command',
              simpleMeaning:
                'Outputs the plain text string `"hello"` so we can send it into the encoder.',
              technicalMeaning: 'Writes `"hello\\n"` to `stdout`.'
            },
            {
              part: '|',
              role: 'operator',
              simpleMeaning:
                'The Pipe operator—hands the output of `echo` directly into the `base64` command.',
              technicalMeaning: 'Redirects `stdout` of the left process to `stdin` of the right process.'
            },
            {
              part: 'base64',
              role: 'command',
              simpleMeaning:
                'Without any flags, `base64` ENCODES text into Base64 format (`aGVsbG8K`).',
              technicalMeaning: 'GNU coreutil encoding input bytes into Base64 ASCII.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the decoding command right after the encoding command finishes.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'echo "aGVsbG8K" |',
              role: 'command',
              simpleMeaning:
                'Feeds the Base64 string `aGVsbG8K` into the decoder.',
              technicalMeaning: 'Pipes encoded string to `stdin`.'
            },
            {
              part: 'base64 -d',
              role: 'flag',
              simpleMeaning:
                '`-d` stands for **Decode**—translates the Base64 string back into readable English (`hello`)!',
              technicalMeaning: 'Invokes `base64` in decode mode (`--decode`).'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Decode Hexadecimal (`xxd -r -p`) and ROT13 (`tr`) in One Second',
          fullCommand: 'echo "666c6167" | xxd -r -p && echo "synt" | tr \'A-Za-z\' \'N-ZA-Mn-za-m\'',
          summarySimple:
            'Uses `xxd -r -p` to reverse a raw Hexadecimal string (`666c6167`) back into ASCII letters (`flag`), and uses `tr` (Translate) to shift ROT13 letters by 13 spots (`synt` -> `flag`).',
          summaryTechnical:
            'Converts a plain hexadecimal dump back to binary/ASCII using `xxd -r -p` (`-r` reverse, `-p` plain postscript style) and applies a symmetric 13-character Caesar rotation via `tr`.',
          sampleOutput:
            'flag\nflag',
          tokens: [
            {
              part: 'echo "666c6167" |',
              role: 'command',
              simpleMeaning:
                'Sends the hexadecimal byte pairs (`66`=`f`, `6c`=`l`, `61`=`a`, `67`=`g`) into `xxd`.',
              technicalMeaning: 'Pipes ASCII hex string to `stdin`.'
            },
            {
              part: 'xxd -r -p',
              role: 'flag',
              simpleMeaning:
                '`xxd` is the Linux hex tool; `-r` means **Reverse** (hex back to text) and `-p` means **Plain** hex format!',
              technicalMeaning: 'Reverses (`-r`) a continuous plain (`-p`) hexadecimal dump into raw ASCII bytes.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Chains the ROT13 command next.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'echo "synt" |',
              role: 'command',
              simpleMeaning:
                'Sends the ROT13-shifted word `"synt"` into the `tr` command.',
              technicalMeaning: 'Pipes ROT13 ciphertext to `stdin`.'
            },
            {
              part: 'tr \'A-Za-z\' \'N-ZA-Mn-za-m\'',
              role: 'command',
              simpleMeaning:
                '`tr` stands for "Translate"—swaps every letter from the first half of the alphabet (`A-M`) with the second half (`N-Z`), instantly decoding ROT13!',
              technicalMeaning: 'Character translation utility mapping `[A-Za-z]` to its 13-shifted counterpart `[N-ZA-Mn-za-m]`.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Generate a One-Way Cryptographic SHA-256 Fingerprint (`sha256sum`)',
          fullCommand: 'sha256sum file.txt',
          summarySimple:
            'Runs `file.txt` through the SHA-256 hashing algorithm to print its unique 64-character one-way fingerprint—proving whether a file was tampered with or matching a known hash.',
          summaryTechnical:
            'Computes the 256-bit (64-hex-character) SHA-256 cryptographic digest of `file.txt`.',
          sampleOutput:
            '3a91c8e4d7b20f15a6c9e8d4f2b1a0c7e6d5f4a3b2c1d0e9f8a7b6c5d4e3f2a1  file.txt',
          tokens: [
            {
              part: 'sha256sum',
              role: 'command',
              simpleMeaning:
                'Calculates the one-way SHA-256 hash fingerprint of a file (remember: hashes are one-way and CANNOT be decoded like Base64!).',
              technicalMeaning: 'GNU coreutil computing FIPS 180-4 SHA-256 message digests.'
            },
            {
              part: 'file.txt',
              role: 'argument',
              simpleMeaning:
                'The file whose digital fingerprint you want to calculate.',
              technicalMeaning: 'Input file path.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod30-out-base64',
          title: 'Annotated Linux CLI Base64 Decode (`echo "..." | base64 -d`)',
          command: 'echo "ZmxhZ3tkZWNvZGVkX2l0fQ==" | base64 -d',
          contextSimple:
            'Notice the mixed uppercase/lowercase letters and the `==` padding at the end—that is your instant cue to pipe the string into `base64 -d`!',
          contextTechnical:
            'Decoding a 24-character padded Base64 string via standard input pipe.',
          lines: [
            {
              line: '$ echo "ZmxhZ3tkZWNvZGVkX2l0fQ==" | base64 -d',
              annotationSimple:
                'Look at the first 6 letters: `ZmxhZ3` is always how `flag{` looks when encoded in Base64! And `==` at the end is Base64 padding.',
              annotationTechnical:
                'ASCII prefix `flag{` consistently encodes to `ZmxhZ3` in standard Base64; trailing `==` pads the final 24-bit quantum.'
            },
            {
              line: 'flag{decoded_it}',
              annotationSimple:
                '`base64 -d` immediately prints the plaintext `flag{decoded_it}`—zero password or key required!',
              annotationTechnical:
                'Decoded UTF-8 output emitted to `stdout`.'
            }
          ]
        },
        {
          id: 'mod30-out-hex',
          title: 'Annotated Linux CLI Hex Decode (`echo "..." | xxd -r -p`)',
          command: 'echo "666c61677b6865787d" | xxd -r -p',
          contextSimple:
            'Notice that every single character is between `0-9` and `a-f` (`66`, `6c`, `61`, `67`...)—no letters above `f` ever appear in Hex!',
          contextTechnical:
            'Reversing continuous hexadecimal byte pairs (`0x66`–`0x7d`) into ASCII characters.',
          lines: [
            {
              line: '$ echo "666c61677b6865787d" | xxd -r -p',
              annotationSimple:
                'Pro CTF tip: `66 6c 61 67` in Hex is `f l a g`! Piping it into `xxd -r -p` reverses (`-r`) plain (`-p`) hex back into text.',
              annotationTechnical:
                'Hexadecimal byte sequence `66 6c 61 67 7b` corresponds to ASCII `flag{`.'
            },
            {
              line: 'flag{hex}',
              annotationSimple:
                'Out pops the readable ASCII text `flag{hex}`!',
              annotationTechnical:
                'Reconstructed ASCII string output.'
            }
          ]
        },
        {
          id: 'mod30-out-rot13',
          title: 'Annotated Linux CLI ROT13 Decode (`tr \'A-Za-z\' \'N-ZA-Mn-za-m\'`)',
          command: 'echo "synt{ebg13}" | tr \'A-Za-z\' \'N-ZA-Mn-za-m\'',
          contextSimple:
            'When a clue has curly braces `{...}` and punctuation in the right spots (`synt{ebg13}`), it is almost always a letter-shift cipher like ROT13!',
          contextTechnical:
            'Applying a 13-position alphabetic rotation while preserving non-alphabetic delimiters (`{`, `}`, digits).',
          lines: [
            {
              line: '$ echo "synt{ebg13}" | tr \'A-Za-z\' \'N-ZA-Mn-za-m\'',
              annotationSimple:
                'Notice how `synt` has 4 letters followed by `{`—in ROT13, `s`+13 = `f`, `y`+13 = `l`, `n`+13 = `a`, `t`+13 = `g` (`flag`)!',
              annotationTechnical:
                'Symmetric Caesar shift (`ROT13`) where `f->s`, `l->y`, `a->n`, `g->t`.'
            },
            {
              line: 'flag{rot13}',
              annotationSimple:
                '`tr` shifts every letter by 13 spots and leaves numbers (`13`) and braces (`{}`) untouched, revealing `flag{rot13}`!',
              annotationTechnical:
                'Translated plaintext output.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Spotting Encoded Clues & Peeling Layers Without Guessing',
        platform: 'TryHackMe',
        scenarioSimple:
          'You land on a CTF box and find `intercepted_clues.txt` along with a hidden `.decoded_vault.txt` file in `/home/cadet`. Use `ls -la`, `cat intercepted_clues.txt`, and `cat .decoded_vault.txt` in the terminal below to inspect the Base64, Hex, and ROT13 strings and capture your verification flag before tackling the 5 "Spot & Decode the Format" challenges!',
        scenarioTechnical:
          'Inspect captured encoding artifacts (`cat intercepted_clues.txt`), reveal hidden verification notes (`ls -la`, `cat .decoded_vault.txt`), and classify encoded payloads across 5 interactive format-identification challenges.',
        clueToLookFor:
          'Run `cat intercepted_clues.txt` to compare the Base64 (`ZmxhZ3...`), Hex (`666c6167...`), and ROT13 (`synt{...}`) examples, then run `ls -la` and `cat .decoded_vault.txt` to grab the flag!',
        numberOneMistake:
          'Trying to "crack" a Base64 string with John the Ripper or Hashcat as if it were a password hash—instead of simply decoding it with `base64 -d` in one second!',
        proTip:
          'Memorize the three magic prefixes for `flag{`: in **Base64** it starts with `ZmxhZ3`, in **Hex** it starts with `666c6167`, and in **ROT13** it starts with `synt{`!'
      },
      lab: {
        id: 'lab-30-1',
        title: 'Micro-Lab 30: Inspect the Intercepted Encodings & Unlock the Decoded Vault',
        scenarioSimple:
          'Use the simulated terminal below (with 100% supported commands `ls -la`, `cat`, and `grep`) to: (1) read `intercepted_clues.txt` (`cat intercepted_clues.txt`), (2) list all files including hidden dot-files (`ls -la`), and (3) inspect `.decoded_vault.txt` (`cat .decoded_vault.txt`) to claim your flag before solving the 5 "Spot & Decode the Format" challenges!',
        scenarioTechnical:
          'Read `intercepted_clues.txt` (`cat intercepted_clues.txt`), enumerate hidden files (`ls -la`), and inspect `.decoded_vault.txt` (`cat .decoded_vault.txt`) to retrieve the verification flag.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-cryptolab',
        flagValue: 'flag{encoding_is_not_encryption_30}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-30-1',
            label: 'Inspect the intercepted clues (`cat intercepted_clues.txt`)',
            checkCommandOrOutput: 'cat intercepted_clues.txt|ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259'
          },
          {
            id: 'obj-30-2',
            label: 'List hidden files in `/home/cadet` (`ls -la`)',
            checkCommandOrOutput: 'ls -la|.decoded_vault.txt'
          },
          {
            id: 'obj-30-3',
            label: 'Read `.decoded_vault.txt` (`cat .decoded_vault.txt`) and submit the flag',
            checkCommandOrOutput: 'cat .decoded_vault.txt|flag{encoding_is_not_encryption_30}'
          }
        ],
        hints: [
          'Hint 1: Type `cat intercepted_clues.txt` to inspect the 3 intercepted strings (Base64, Hex, and ROT13).',
          'Hint 2: Type `ls -la` to reveal the hidden `.decoded_vault.txt` file in `/home/cadet`.',
          'Full Working Solution: Run `cat intercepted_clues.txt`, then `ls -la`, and finally `cat .decoded_vault.txt`. Copy `flag{encoding_is_not_encryption_30}` and submit it below!'
        ],
        filesystem: MODULE_30_FILESYSTEM
      },
      quizQuestion: {
        question:
          'Why is **Base64** (`ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259`) considered **Encoding** rather than **Encryption**?',
        options: [
          'Because Base64 uses a 2048-bit private key',
          'Because Base64 uses no secret key—anyone can immediately reverse it back into plaintext with `base64 -d` or CyberChef',
          'Because Base64 is a one-way paper shredder that can never be reversed',
          'Because Base64 only works on Windows Domain Controllers'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Encoding has no secret key—it simply translates bytes into safe printable letters (`A-Z`, `a-z`, `0-9`, `+`, `/`) and can be reversed by anyone in one second.'
      },
      quizQuestions: [
        {
          question:
            '[Spot & Decode the Format 1 of 5] You inspect an HTTP cookie and find: `ZmxhZ3tkZWNvZGVkX2l0fQ==`. It contains uppercase, lowercase, digits, and ends with `==`. What format is this, and what Linux command decodes it?',
          options: [
            '**Base64** — decode it with `echo "ZmxhZ3tkZWNvZGVkX2l0fQ==" | base64 -d` (revealing `flag{decoded_it}`)',
            '**Hexadecimal** — decode it with `sha256sum`',
            '**MD5 Hash** — it cannot be decoded',
            '**URL Encoding** — decode it with `nmap`'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! Mixed case + digits ending in `=` or `==` (and starting with `ZmxhZ3` for `flag{`) is Base64. Piping into `base64 -d` decodes it immediately.'
        },
        {
          question:
            '[Spot & Decode the Format 2 of 5] In a network capture, you spot the string `666c61677b6865787d`. Every character is either a digit `0-9` or a letter `a-f`. What format is this, and how do you reverse it in Linux?',
          options: [
            '**Hexadecimal (Base16)** — reverse it with `echo "666c61677b6865787d" | xxd -r -p` (revealing `flag{hex}`)',
            '**Base32** — reverse it with `chmod +x`',
            '**ROT13** — reverse it with `ls -la`',
            '**RSA Private Key** — unlock it with `ssh`'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! Only `0-9` and `a-f` in even pairs (starting with `666c6167` for `flag`) is Hexadecimal (Base16), and `xxd -r -p` converts it straight back to ASCII text.'
        },
        {
          question:
            '[Spot & Decode the Format 3 of 5] You find a secret note that reads: `MZWGCZ33MJQXGZJTGI======`. Notice it uses ONLY uppercase letters `A-Z`, digits `2-7`, and six `=` padding signs at the end. Which encoding format is this?',
          options: [
            '**Base32** (all uppercase `A-Z` + digits `2-7`, often padded with `===` or `======`)',
            '**Hexadecimal (Base16)**',
            '**URL Encoding**',
            '**SHA-256 Hash**'
          ],
          correctIndex: 0,
          explanation:
            'Great eye! While Base64 mixes uppercase and lowercase (`A-Z`, `a-z`, `0-9`) with at most `==` padding, **Base32** is strictly uppercase `A-Z` and digits `2-7` with up to 6 `=` padding characters.'
        },
        {
          question:
            '[Spot & Decode the Format 4 of 5] In Burp Suite’s HTTP History, you see a parameter sent as `search=flag%7Burl%20encoded%7D`. What format uses `%` followed by two hex characters (like `%20` for a space)?',
          options: [
            '**URL Encoding (Percent-Encoding)** — easily decoded in Burp Decoder or CyberChef (`From URL`)',
            '**AES-256 Encryption**',
            '**Base32 Encoding**',
            '**Bcrypt Password Hash**'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Web browsers replace spaces and special symbols in URLs with `%` + two hex digits (`%20` = space, `%7B` = `{`, `%7D` = `}`).'
        },
        {
          question:
            '[Spot & Decode the Format 5 of 5] Match each scenario to **Encoding**, **Encryption**, or **Hashing**:\n(A) Turning `"hello"` into `aGVsbG8K` with no key.\n(B) Locking a zip file with `AES` and a secret password.\n(C) Running `sha256sum` to get a one-way 64-character file fingerprint.',
          options: [
            '(A) = **Encoding**, (B) = **Encryption**, (C) = **Hashing**',
            '(A) = Hashing, (B) = Encoding, (C) = Encryption',
            '(A) = Encryption, (B) = Hashing, (C) = Encoding',
            'All three are forms of Asymmetric Encryption'
          ],
          correctIndex: 0,
          explanation:
            '100% crystal clear! Encoding = reversible with no key (Morse code); Encryption = reversible ONLY with the right key (locked safe); Hashing = one-way fingerprint (paper shredder).'
        },
        {
          question:
            '[Quick Check 1 — Why Base64 Is Not Security] If a developer hides an admin password by converting it to Base64 inside a web page’s JavaScript file, is that password safely protected?',
          options: [
            'No! Base64 is encoding, not encryption—anyone can highlight the string and decode it in 1 second without a key',
            'Yes, Base64 requires a quantum computer to reverse',
            'Yes, as long as the string ends with `==`',
            'No, because Base64 is a one-way hash'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Base64 provides zero confidentiality—it is solely for formatting data cleanly.'
        },
        {
          question:
            '[Quick Check 2 — Spotting Hexadecimal] What is the quickest way to tell a **Hexadecimal (Base16)** string apart from a **Base64** string?',
          options: [
            'Hexadecimal ONLY contains digits `0-9` and letters `a-f` (never `g-z` or `=` padding), whereas Base64 uses the full alphabet `A-Z`, `a-z`, `0-9` and often ends in `=` or `==`',
            'Hexadecimal always starts with `%20`',
            'Base64 only contains numbers',
            'Hexadecimal is always 3 characters long'
          ],
          correctIndex: 0,
          explanation:
            'Right! The moment you see any letter past `f` (like `g`, `m`, `x`, `Z`) or a trailing `=`, you know it is NOT pure Hex.'
        },
        {
          question:
            '[Quick Check 3 — Spotting Base64 Padding] What do the `=` or `==` characters at the very end of a Base64 string (`ZmxhZ3tkZWNvZGVkX2l0fQ==`) represent?',
          options: [
            'Padding characters added by Base64 so the encoded output length divides evenly into blocks of 4 characters (and a huge clue that the string is Base64!)',
            'A mathematical division operator',
            'An error message from the Linux kernel',
            'The private RSA key'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Base64 processes data in 3-byte chunks (4 Base64 characters); if the last chunk is short, `=` or `==` padding fills out the 4-character block.'
        },
        {
          question:
            '[Quick Check 4 — Symmetric vs. Asymmetric Keys] What is the core difference between **Symmetric Encryption (`AES`)** and **Asymmetric Encryption (`RSA`)**?',
          options: [
            '**Symmetric (`AES`)** uses the SAME secret key to encrypt and decrypt; **Asymmetric (`RSA`)** uses a linked pair of keys—a **Public Key** to lock/verify and a **Private Key** to unlock/sign',
            'Symmetric uses no key, while Asymmetric uses Base64',
            'Symmetric is one-way hashing, while Asymmetric is ROT13',
            'There is no difference between them'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! Symmetric = 1 shared key (`AES`, fast for files/traffic); Asymmetric = Public Key + Private Key (`RSA` / `Ed25519`, used by SSH keys and HTTPS).'
        },
        {
          question:
            '[Quick Check 5 — Why Hashing Is One-Way] Why can’t you run a command like `sha256sum -d` to "decode" a SHA-256 password hash back into the password?',
          options: [
            'Because a cryptographic hash is a **one-way** mathematical function (like a paper shredder)—information is irreversibly compressed into a fixed-length fingerprint, so the only way to recover a weak password is by comparing candidate wordlists (Module 11)',
            'Because you need the `-r -p` flags instead',
            'Because SHA-256 requires a public key to decrypt',
            'You CAN decode SHA-256 with `base64 -d`'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! Hashes cannot be decrypted or decoded—crackers like John the Ripper and Hashcat simply hash words from a wordlist (`rockyou.txt`) and check if the resulting fingerprint matches.'
        },
        {
          question:
            '[Quick Check 6 — CyberChef’s Magic Operation] When you drop a mysterious multi-layered CTF string into **CyberChef**, what does the **Magic** operation (or wand icon) do?',
          options: [
            'It automatically tests common encoding patterns (like Hex, Base64, ROT13, URL encoding) and suggests the exact decoding recipe to reveal readable plaintext',
            'It launches an Nmap port scan against the target IP',
            'It edits `/etc/hosts` on your Linux machine',
            'It resets your SSH password'
          ],
          correctIndex: 0,
          explanation:
            '100% right! CyberChef’s Magic operation is a huge time-saver whenever a CTF challenge wraps a flag inside 2 or 3 nested encoding layers.'
        }
      ]
    }
  ]
};

export const STAGE11_CTF_EXTRA_SKILLS: StageItem = {
  id: 'stage-11',
  number: 11,
  title: 'Stage 11: CTF Extra Skills',
  tagline:
    'Essential CTF puzzle-solving add-ons: spotting and decoding Base64/Hex/ROT13/URL encodings, understanding symmetric vs. asymmetric cryptography, and CyberChef workflows.',
  status: 'active',
  modules: [STAGE11_MODULE_30]
};
