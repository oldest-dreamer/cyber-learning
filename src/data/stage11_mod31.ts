import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_31_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'mystery_photo.jpg': {
            name: 'mystery_photo.jpg',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              'JFIF_HEADER_BINARY_STREAM_89504E47\nCameraModel: CyberForge_DSLR_v2\nArtist: admin_detective\nEXIF_Comment: steghide_passphrase=sunset2026\nPK_EMBEDDED_ARCHIVE_STREAM\nHidden_ASCII_String: flag{magic_bytes_and_stego_detective_31}\nEND_OF_IMAGE_EOF'
          },
          'forensics_checklist.txt': {
            name: 'forensics_checklist.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== 5-STEP CTF FILE FORENSICS CHECKLIST ===\n1. Check real file signature (Magic Bytes): file mystery_photo.jpg\n2. Check EXIF metadata comments:            exiftool mystery_photo.jpg\n3. Extract readable ASCII strings:          strings mystery_photo.jpg | grep flag\n4. Carve glued/embedded archives:           binwalk -e mystery_photo.jpg\n5. Extract stego payload:                   steghide extract -sf mystery_photo.jpg'
          }
        }
      }
    }
  }
};

export const STAGE11_MODULE_31: ModuleItem = {
  id: 'mod-31',
  stageId: 'stage-11',
  number: 31,
  title: 'Module 31: Steganography & File Forensics',
  summary:
    'Inspect suspicious files like a crime-scene detective: understand Steganography vs Encryption, decode Magic Bytes (PNG, JPEG, PDF, ZIP), master the 5-step CTF forensics checklist (file, exiftool, strings, binwalk -e, steghide/zsteg), and strip metadata for privacy.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-31-1',
      moduleId: 'mod-31',
      number: '31.1',
      title: 'Steganography & File Forensics',
      subtitle:
        'Why file extensions lie, how Magic Bytes expose fake images, and the exact 5-step checklist to pull hidden flags out of photos and binaries.',
      estimatedMinutes: 22,
      xp: 300,
      analogy: {
        objectTitle: 'The Locked Safe (Encryption) vs. Invisible Ink on a Vacation Postcard (Steganography)',
        simpleStory:
          '**Encryption** locks a secret inside a heavy steel safe—nobody can read it without the key, but everyone looking at the safe immediately knows you are hiding a secret! **Steganography** hides the secret in plain sight—like writing with invisible ink on the back of a normal vacation photo, or hollowing out a hardcover book to hide a tiny USB drive inside. **File Forensics** is inspecting every layer of a digital file like a crime-scene detective: checking its true DNA header ("Magic Bytes"), scanning its camera tag ("EXIF metadata"), X-raying it for hidden text (`strings`), and shaking out secretly glued files (`binwalk` and `steghide`).',
        technicalStory:
          'While cryptography conceals message meaning (`ciphertext`), **steganography** conceals the very existence of the payload inside an innocuous carrier medium (JPEG/PNG images, WAV audio) via Least Significant Bit (LSB) encoding, metadata fields, or appended archive streams. **File forensics** inspects file magic numbers, EXIF/IPTC tags, printable ASCII/UTF-8 strings, and multi-file byte offsets.',
        mappings: [
          {
            realWorld: 'Invisible Ink Written Inside a Normal Vacation Photo',
            cyberTerm: 'Steganography (`steghide` / `zsteg`)',
            plainMeaning:
              'Hides a secret text file or flag inside the pixel data of an image or audio file so it still opens like a normal picture.'
          },
          {
            realWorld: 'DNA Fingerprint at the Very Top of a File',
            cyberTerm: 'Magic Bytes / File Signature (`file` command)',
            plainMeaning:
              'The first 3 to 4 bytes of every file (`89 50 4E 47` for PNG, `50 4B 03 04` for ZIP) that reveal what the file truly is—even if someone renamed it!'
          },
          {
            realWorld: 'Invisible Sticker on the Back of a Photograph',
            cyberTerm: 'EXIF Metadata (`exiftool`)',
            plainMeaning:
              'Hidden tags inside photos and PDFs storing the author’s username, camera model, GPS coordinates, and secret comments.'
          },
          {
            realWorld: 'Scanning a Trash Pile with a Magnet for Readable Words',
            cyberTerm: '`strings` + `grep` Pipeline',
            plainMeaning:
              'Pulls every sequence of 4+ human-readable letters out of a binary or image file so you can spot hidden passwords or flags.'
          },
          {
            realWorld: 'Taping a Secret Envelope to the Back of a Painting',
            cyberTerm: 'Embedded / Polyglot Files (`binwalk -e`)',
            plainMeaning:
              'Gluing a hidden `.zip` archive onto the end of a `.jpg` image—the image still displays normally, and `binwalk -e` carves the `.zip` right out!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Why the Unix Pipe Philosophy Makes Linux the Ultimate Forensics Lab (Offense & Defense)',
        whyItMattersSimple:
          'On Windows or Mac, double-clicking `cat.jpg` trusts the `.jpg` filename extension blindly. On Linux, the `file` command (from Module 4!) ignores the filename and reads the **Magic Bytes** directly, catching fake extensions in 0.1 seconds. Even better, you can pipe `strings mystery.jpg | grep -iE "flag|pass|user"` to search megabytes of raw binary noise in an instant! On the **defensive side**, malware authors hide malicious scripts inside innocent-looking images, and security-conscious users strip EXIF metadata (`exiftool -all= photo.jpg`) before posting photos online so they never leak their home GPS coordinates.',
        whyItMattersTechnical:
          'Linux forensic utilities compose cleanly over POSIX pipes (`strings <file> | grep -iE "..."`) and batch loops (`for f in *; do file "$f"; done`). Defensively, inspecting magic bytes prevents extension-spoofing attacks (e.g., disguising an ELF/ZIP payload as `.jpg`), while stripping EXIF metadata prevents OSINT leakage of internal usernames, software versions, and geolocation.',
        topTargets: [
          {
            artifact: 'Spoofed File Extensions (`wallpaper.jpg` that is actually a `.zip` or ELF)',
            locationExample: 'file wallpaper.jpg',
            hackerUse:
              'Run `file` first on every downloaded CTF artifact to catch ZIP archives, text files, or Linux binaries disguised with a `.jpg` or `.png` extension.',
            defenderFix:
              'Validate uploaded files on web servers by inspecting server-side Magic Bytes (`89 50 4E 47` for PNG) rather than trusting the filename or `Content-Type` header.'
          },
          {
            artifact: 'Leaked EXIF Metadata Tags (`Artist`, `Author`, `Comment`, `GPS Position`)',
            locationExample: 'exiftool staff_badge.jpg',
            hackerUse:
              'Extract valid employee usernames (`Creator: j.miller`), leaked `steghide` passphrases in the `Comment` tag, or physical GPS coordinates.',
            defenderFix:
              'Strip all EXIF/XMP metadata from company website images and PDFs (`exiftool -all= image.jpg`) before publishing.'
          },
          {
            artifact: 'Appended Archives & LSB Steganography (`binwalk -e`, `steghide`, `zsteg`)',
            locationExample: 'binwalk -e photo.jpg  &&  steghide extract -sf photo.jpg',
            hackerUse:
              'Carve out hidden `.zip` files glued after the JPEG end-of-image marker (`binwalk -e`) or extract passphrase-protected stego payloads (`steghide`).',
            defenderFix:
              'Re-encode user-uploaded images on the server (using libraries like ImageMagick/Sharp) to destroy appended files and LSB steganography.'
          }
        ]
      },
      visualModel: {
        title: 'Magic Bytes (Why Extensions Lie) & The 5-Step CTF File Forensics Checklist',
        type: 'folder-tree',
        subtitleSimple:
          'Click through the 3 cards below to master the 4 signature Magic Bytes table, the exact 5-step CTF File Forensics Checklist you should run on every mystery file, and how `steghide` vs `zsteg` work.',
        subtitleTechnical:
          'Reference architecture covering hexadecimal file signatures (Magic Numbers), sequential forensic triage (`file` -> `exiftool` -> `strings` -> `binwalk` -> `steghide`/`zsteg`), and archive carving offsets.',
        steps: [
          {
            id: 'step-31-1',
            actor: 'Step 1 · Magic Bytes (Why File Extensions Lie)',
            label: 'PNG (`89 50 4E 47`), JPEG (`FF D8 FF`), PDF (`25 50 44 46`), and ZIP (`50 4B 03 04`)',
            simpleDesc:
              'Renaming `secret.zip` to `cat.jpg` does not change a single byte inside the file—it only changes the name tag on the outside! Every real file format starts with a unique 3-to-4-byte header called **Magic Bytes** (or a **File Signature**). When you run `file cat.jpg` on Linux, `file` peeks at those first few bytes in hexadecimal and tells you the truth: *"Hey, this starts with `50 4B 03 04` (`PK..`)—it is a ZIP archive, not a JPEG!"*',
            technicalDesc:
              'The `libmagic` database used by `file` inspects leading byte offsets against known magic numbers. A mismatch between the file extension and its magic bytes is one of the most common beginner CTF challenges—and a classic malware evasion technique.',
            packetOrCommandPreview:
              '=== THE 4 MAGIC BYTE SIGNATURES EVERY CTF PLAYER RECOGNIZES ===\nFILE TYPE    FIRST HEX BYTES (MAGIC BYTES)   ASCII PREVIEW   WHAT IT MEANS\n--------------------------------------------------------------------------------------------------\nPNG Image    89 50 4E 47                     .PNG            Real PNG image header\nJPEG Image   FF D8 FF                        ...             Real JPEG/JFIF photo header\nPDF Doc      25 50 44 46                     %PDF            Real Adobe PDF document\nZIP Archive  50 4B 03 04                     PK..            ZIP file (also DOCX/XLSX/JAR!)\n\n[CTF Trick: Sometimes a creator corrupts the first 4 bytes of a PNG so it won\'t open—fixing the first 4 hex bytes back to 89 50 4E 47 repairs the image!]'
          },
          {
            id: 'step-31-2',
            actor: 'Step 2 · The 5-Step CTF File Forensics Checklist',
            label: 'Run These 5 Commands in This Exact Order on Every Mystery File!',
            simpleDesc:
              'Whenever a CTF room gives you a downloadable image, audio file, or mystery binary, don’t guess randomly—run this **5-Step Checklist in exact order**! Steps 1 to 3 take less than 10 seconds and solve 75% of beginner challenges; Steps 4 and 5 catch hidden files glued inside or encoded with steganography.',
            technicalDesc:
              'Standardized forensic triage workflow progressing from zero-cost header/metadata inspection (`file`, `exiftool`, `strings`) to offset signature carving (`binwalk -e`) and format-specific steganographic extraction (`steghide`, `zsteg`).',
            packetOrCommandPreview:
              '=== THE 5-STEP CTF FILE FORENSICS CHECKLIST (IN EXACT ORDER!) ===\n1. file mystery.jpg\n   -> What is this file ACTUALLY? (Catches a .zip or text file renamed to .jpg!)\n\n2. exiftool mystery.jpg\n   -> Check hidden metadata tags (Artist, Author, GPS coordinates, or a password in Comment!).\n\n3. strings mystery.jpg | grep -i flag\n   -> Pull all readable ASCII words out of the binary (also try: strings mystery.jpg | tail -n 20).\n\n4. binwalk -e mystery.jpg\n   -> Scan inside the file for ANOTHER file glued to the end (like a hidden .zip) and extract (-e) it!\n\n5. steghide extract -sf mystery.jpg   (or "zsteg image.png" for PNG files!)\n   -> Extract hidden stego files from JPEG/BMP/WAV (try pressing Enter for an empty passphrase first, or use the password you found in Step 2 exiftool!).'
          },
          {
            id: 'step-31-3',
            actor: 'Step 3 · Steghide (JPEGs) vs. Zsteg (PNGs)',
            label: 'Knowing Which Stego Tool Matches Which Image Format',
            simpleDesc:
              'Beginner trap: trying to run `steghide` on a `.png` file and getting an error! Remember this simple rule: **`steghide` works on JPEG (`.jpg`), BMP, and WAV audio files**—and usually asks for a passphrase (always try pressing `Enter` for a blank password first, or check `exiftool` comments for the password!). For **PNG (`.png`) files**, use **`zsteg image.png`**, which automatically checks for text hidden in the Least Significant Bits (LSB) of the red, green, and blue pixels with zero password needed.',
            technicalDesc:
              '`steghide` embeds encrypted/compressed payloads into DCT coefficients of JPEG files or sample bits of WAV/BMP files (`steghide extract -sf <file>`). Because PNG uses lossless DEFLATE compression, LSB steganography on PNG/BMP images is analyzed with `zsteg` (`zsteg <file.png>`).',
            packetOrCommandPreview:
              '=== PICKING THE RIGHT STEGO TOOL BY IMAGE TYPE ===\n• Got a JPEG (.jpg), BMP, or WAV file?\n  Run: $ steghide extract -sf mystery.jpg\n       Enter passphrase: [Try blank Enter first, or paste clue from exiftool!]\n       wrote extracted data to "secret_flag.txt".\n\n• Got a PNG (.png) file?\n  Run: $ zsteg image.png\n       b1,rgb,lsb,xy       .. text: "flag{png_lsb_stego_found}"'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Check True Magic Bytes (`file`) & Inspect the Bottom Strings (`strings | tail`)',
          fullCommand: 'file image.png && strings image.png | tail -n 20',
          summarySimple:
            'Checks the true file signature of `image.png` using its Magic Bytes (`file`), and then pulls out all readable text (`strings`) and shows the last 20 lines (`tail -n 20`) where CTF creators love to hide notes!',
          summaryTechnical:
            'Queries `libmagic` header signatures (`file image.png`) and pipes printable ASCII sequences (`strings`) into `tail -n 20` to inspect trailing EOF strings.',
          sampleOutput:
            'image.png: PNG image data, 800 x 600, 8-bit/color RGBA, non-interlaced\nIEND\n# Developer Note: Check EXIF metadata or steghide passphrase!\nflag{strings_found_at_the_bottom}',
          tokens: [
            {
              part: 'file',
              role: 'command',
              simpleMeaning:
                'Reads the file’s Magic Bytes (the first few hex bytes) to tell you what kind of file it truly is—ignoring the `.png` or `.jpg` name.',
              technicalMeaning: 'Determines file type via magic number signature tests.'
            },
            {
              part: 'image.png',
              role: 'argument',
              simpleMeaning:
                'The suspicious image file we are inspecting.',
              technicalMeaning: 'Target file path.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the `strings` command right after `file` finishes.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'strings image.png',
              role: 'command',
              simpleMeaning:
                'Extracts every string of 4 or more human-readable ASCII characters buried inside the binary image data.',
              technicalMeaning: 'Scans binary sections for printable character sequences.'
            },
            {
              part: '|',
              role: 'operator',
              simpleMeaning:
                'Pipes the thousands of lines of `strings` output into `tail`.',
              technicalMeaning: 'Standard output pipe.'
            },
            {
              part: 'tail -n 20',
              role: 'flag',
              simpleMeaning:
                'Shows only the very last 20 lines of text (right at the bottom of the image file, where appended notes always sit!).',
              technicalMeaning: 'Outputs the final 20 lines of `stdin`.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Read Hidden Camera/Author Metadata (`exiftool`) & Carve Embedded Files (`binwalk -e`)',
          fullCommand: 'exiftool photo.jpg && binwalk -e photo.jpg',
          summarySimple:
            'Prints every hidden metadata tag inside `photo.jpg` (`exiftool`), and then scans the entire file for secret archives glued inside and automatically extracts (`-e`) them into a folder (`binwalk -e`).',
          summaryTechnical:
            'Parses EXIF/IPTC/XMP metadata tags (`exiftool`) and performs file-signature scanning and automated carving (`binwalk --extract`) across all byte offsets of `photo.jpg`.',
          sampleOutput:
            'File Name                       : photo.jpg\nArtist                          : admin\nComment                         : pass=sunset2026\n\nDECIMAL       HEXADECIMAL     DESCRIPTION\n--------------------------------------------------------------------------------\n0             0x0             JPEG image data, JFIF standard 1.01\n48210         0xBC52          Zip archive data, at least v2.0 to extract, name: secret.txt',
          tokens: [
            {
              part: 'exiftool',
              role: 'command',
              simpleMeaning:
                'The #1 metadata reader—shows the camera model, author name, creation date, GPS location, and hidden comment tags inside any image or PDF.',
              technicalMeaning: 'Perl-based utility for reading and writing meta information across media files.'
            },
            {
              part: 'photo.jpg',
              role: 'argument',
              simpleMeaning:
                'The target photograph whose metadata tags we are checking.',
              technicalMeaning: 'Target file path.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs `binwalk -e` next.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'binwalk',
              role: 'command',
              simpleMeaning:
                'X-rays a file from byte 0 to the end, looking for Magic Bytes of OTHER files hidden inside (like a `.zip` glued onto the back of a `.jpg`).',
              technicalMeaning: 'Firmware and binary image analysis tool scanning for embedded file signatures.'
            },
            {
              part: '-e',
              role: 'flag',
              simpleMeaning:
                'Stands for **Extract**—tells `binwalk` not just to list hidden files, but to carve them out into a `_photo.jpg.extracted/` folder automatically!',
              technicalMeaning: '`--extract` flag triggering automated carving of discovered file signatures.'
            },
            {
              part: 'photo.jpg',
              role: 'argument',
              simpleMeaning:
                'The file being scanned and extracted by `binwalk`.',
              technicalMeaning: 'Input file path.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Extract a Hidden Steganography File from a JPEG (`steghide extract -sf`)',
          fullCommand: 'steghide extract -sf photo.jpg',
          summarySimple:
            'Extracts a secret file hidden inside the pixels of `photo.jpg` using `steghide`. When it asks for a passphrase, press Enter (for no password) or type the password clue you discovered in `exiftool`!',
          summaryTechnical:
            'Invokes `steghide` in `extract` mode targeting stego file (`-sf`) `photo.jpg` to reconstruct embedded payload data.',
          sampleOutput:
            'Enter passphrase: \nwrote extracted data to "flag.txt".',
          tokens: [
            {
              part: 'steghide',
              role: 'command',
              simpleMeaning:
                'The classic steganography tool used to hide or extract secret files inside JPEG, BMP, and WAV files.',
              technicalMeaning: 'Steganography program hiding data in image/audio frequencies.'
            },
            {
              part: 'extract',
              role: 'argument',
              simpleMeaning:
                'Tells `steghide` we want to pull OUT the hidden file from the image.',
              technicalMeaning: 'Subcommand specifying payload extraction mode.'
            },
            {
              part: '-sf photo.jpg',
              role: 'flag',
              simpleMeaning:
                '`-sf` stands for **Stego File**—specifies which image (`photo.jpg`) holds the hidden data (you can also add `-p <password>` to pass the password inline!).',
              technicalMeaning: '`--stegofile` flag identifying the carrier file.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod31-out-file-fake',
          title: 'Annotated `file wallpaper.jpg` Output (Catching a Fake File Extension!)',
          command: 'file wallpaper.jpg',
          contextSimple:
            'You downloaded `wallpaper.jpg` from a CTF web server, but when you double-click it, the image viewer says "Corrupted image". One second with `file` reveals why!',
          contextTechnical:
            'Detecting a ZIP archive (`50 4B 03 04`) masquerading under a `.jpg` filename extension.',
          lines: [
            {
              line: '$ file wallpaper.jpg',
              annotationSimple:
                'Always run `file` as Step #1 of your forensics checklist before wasting time in image editors.',
              annotationTechnical:
                'Invokes magic-byte inspection on `wallpaper.jpg`.'
            },
            {
              line: 'wallpaper.jpg: Zip archive data, at least v2.0 to extract, compression method=store',
              annotationSimple:
                'Busted! Even though the filename ends in `.jpg`, its Magic Bytes start with `50 4B 03 04` (`PK..`). Just run `unzip wallpaper.jpg` to open it!',
              annotationTechnical:
                '`libmagic` identifies a PKZIP header (`0x504B0304`), proving the `.jpg` extension is a decoy.'
            }
          ]
        },
        {
          id: 'mod31-out-exiftool',
          title: 'Annotated `exiftool photo.jpg` Output (Spotting a Username, Password & GPS)',
          command: 'exiftool photo.jpg',
          contextSimple:
            'Look at the tags `exiftool` pulls out of a seemingly normal JPEG photo—three separate CTF clues are sitting right in the metadata!',
          contextTechnical:
            'Extracting EXIF/IPTC metadata tags (`Artist`, `Comment`, `GPS Position`) from a JPEG container.',
          lines: [
            {
              line: 'File Name                       : photo.jpg\nFile Type                       : JPEG\nMIME Type                       : image/jpeg',
              annotationSimple:
                'Confirms that `photo.jpg` really is a genuine JPEG image (`FF D8 FF`).',
              annotationTechnical:
                'Container verification confirming valid JPEG header and MIME type.'
            },
            {
              line: 'Artist                          : admin\nComment                         : pass=sunset2026',
              annotationSimple:
                'JACKPOT! The `Artist` tag gives us a username (`admin`), and the `Comment` tag leaks the exact `steghide` passphrase (`sunset2026`)!',
              annotationTechnical:
                'EXIF `Artist` and `Comment` fields containing embedded credential hints.'
            },
            {
              line: 'GPS Position                    : 51 deg 30\' 26.40" N, 0 deg 7\' 39.90" W',
              annotationSimple:
                'Shows the exact real-world latitude and longitude where the photo was taken (which is why defenders strip EXIF metadata before posting photos!).',
              annotationTechnical:
                'Geolocation EXIF tags (`GPSLatitude`, `GPSLongitude`) used in OSINT challenges.'
            }
          ]
        },
        {
          id: 'mod31-out-binwalk',
          title: 'Annotated `binwalk photo.jpg` Output (Spotting a Glued ZIP Archive at Byte 48210)',
          command: 'binwalk photo.jpg',
          contextSimple:
            'Look at the `DECIMAL` byte offset column: a normal file only has ONE header at byte `0`. Seeing a SECOND header at byte `48210` proves another file was glued inside!',
          contextTechnical:
            'Analyzing multi-signature byte offsets in `binwalk` output to identify polyglot/appended archives.',
          lines: [
            {
              line: 'DECIMAL       HEXADECIMAL     DESCRIPTION\n--------------------------------------------------------------------------------\n0             0x0             JPEG image data, JFIF standard 1.01',
              annotationSimple:
                'At byte `0` (the very start of the file), the normal JPEG photo begins—so image viewers display the photo normally.',
              annotationTechnical:
                'Primary JFIF header (`FF D8 FF E0`) located at offset `0x0`.'
            },
            {
              line: '48210         0xBC52          Zip archive data, at least v2.0 to extract, name: secret.txt',
              annotationSimple:
                'Look at byte `48210` (`0xBC52`)! Right where the JPEG ends, someone glued a ZIP archive containing `secret.txt`! Running `binwalk -e photo.jpg` carves it right out.',
              annotationTechnical:
                'Secondary PKZIP signature (`50 4B 03 04`) detected at offset `48210` (`0xBC52`) embedding `secret.txt`.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Running Your Forensics Checklist on mystery_photo.jpg',
        platform: 'TryHackMe',
        scenarioSimple:
          'You find `mystery_photo.jpg` and `forensics_checklist.txt` inside `/home/cadet`. Use the simulated terminal below (with 100% supported commands `ls`, `file`, `strings`, `grep`, and `cat`) to: (1) check `mystery_photo.jpg` with `file mystery_photo.jpg`, (2) extract readable strings from `mystery_photo.jpg` using `strings mystery_photo.jpg` (or pipe it: `strings mystery_photo.jpg | grep flag`), and (3) submit the hidden flag before tackling the 4 "Choose the Right Forensics Tool" scenarios!',
        scenarioTechnical:
          'Execute `file mystery_photo.jpg`, `strings mystery_photo.jpg | grep flag`, and `cat forensics_checklist.txt` in the terminal sandbox to extract the embedded ASCII flag.',
        clueToLookFor:
          'Run `file mystery_photo.jpg`, then run `strings mystery_photo.jpg | grep flag` (or `strings mystery_photo.jpg`) to reveal `flag{magic_bytes_and_stego_detective_31}`!',
        numberOneMistake:
          'Opening a huge binary image file with `cat mystery_photo.jpg` (which floods your screen with unreadable binary garbage) instead of using `strings mystery_photo.jpg | grep -i flag`!',
        proTip:
          'Always run `strings <file> | grep -iE "flag|thm|htb|pass|key"` first—it takes 1 second and instantly catches plaintext clues buried anywhere inside a binary or image.'
      },
      lab: {
        id: 'lab-31-1',
        title: 'Micro-Lab 31: Inspect mystery_photo.jpg with file, strings & grep to Carve Out the Flag',
        scenarioSimple:
          'Put your file forensics skills to work in the terminal below: (1) inspect the files in your folder (`ls -la` or `cat forensics_checklist.txt`), (2) run `file mystery_photo.jpg` to check its file signature, and (3) run `strings mystery_photo.jpg | grep flag` (or `strings mystery_photo.jpg`) to pull the hidden ASCII flag out of the binary data!',
        scenarioTechnical:
          'Perform file triage on `mystery_photo.jpg` using `file mystery_photo.jpg` and `strings mystery_photo.jpg | grep flag` to extract the verification flag.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-forensics',
        flagValue: 'flag{magic_bytes_and_stego_detective_31}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-31-1',
            label: 'Check the workspace or run `file` on the suspicious image (`file mystery_photo.jpg`)',
            checkCommandOrOutput: 'file mystery_photo.jpg|cat forensics_checklist.txt'
          },
          {
            id: 'obj-31-2',
            label: 'Pull human-readable ASCII strings from `mystery_photo.jpg` (`strings mystery_photo.jpg`)',
            checkCommandOrOutput: 'strings mystery_photo.jpg|sunset2026'
          },
          {
            id: 'obj-31-3',
            label: 'Filter for the hidden flag (`strings mystery_photo.jpg | grep flag`) and submit it below',
            checkCommandOrOutput: 'grep flag|flag{magic_bytes_and_stego_detective_31}'
          }
        ],
        hints: [
          'Hint 1: Start by checking the file signature with `file mystery_photo.jpg` (and view your checklist with `cat forensics_checklist.txt`).',
          'Hint 2: Next, extract only the human-readable ASCII text inside the file by running `strings mystery_photo.jpg`.',
          'Full Working Solution: Run `file mystery_photo.jpg`, then `strings mystery_photo.jpg | grep flag`. Copy `flag{magic_bytes_and_stego_detective_31}` and submit it below!'
        ],
        filesystem: MODULE_31_FILESYSTEM
      },
      quizQuestion: {
        question:
          'You download a file named `vacation.jpg` in a CTF room, but your image viewer refuses to open it. Why is running `file vacation.jpg` your very first step?',
        options: [
          'Because `file` checks the file’s **Magic Bytes** (signature header bytes) and reveals what the file actually is—even if someone renamed a `.zip` or `.txt` file to `.jpg`!',
          'Because `file` automatically cracks AES-256 encryption',
          'Because `file` converts JPEGs into MP3 audio files',
          'Because `file` deletes corrupted images'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! File extensions are just labels in the filename. `file` reads the actual Magic Bytes at the top of the file (`50 4B 03 04` for ZIP, `89 50 4E 47` for PNG, `FF D8 FF` for JPEG) so fake extensions never fool you.'
      },
      quizQuestions: [
        {
          question:
            '[Choose the Right Forensics Tool 1 of 4] You download `avatar.png`, and the CTF hint says: *"Is this really an image, or is its filename lying to you?"* Which command checks the file’s **Magic Bytes** in 0.1 seconds?',
          options: [
            '`file avatar.png`',
            '`chmod 777 avatar.png`',
            '`ping avatar.png`',
            '`tmux new -s avatar`'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! `file avatar.png` reads the file’s leading Magic Bytes and tells you immediately whether it is truly a PNG image or a ZIP/ELF/text file in disguise.'
        },
        {
          question:
            '[Choose the Right Forensics Tool 2 of 4] A CTF challenge says: *"Who took this photograph, what camera did they use, and did they leave a secret note in the photo’s properties?"* Which tool inspects all hidden **metadata tags**?',
          options: [
            '`exiftool photo.jpg`',
            '`ss -tuln photo.jpg`',
            '`nslookup photo.jpg`',
            '`xxd -r -p photo.jpg`'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! `exiftool` displays every EXIF/IPTC metadata tag inside an image or PDF—including `Artist`, `Author`, `Camera Model Name`, `GPS Position`, and `Comment`.'
        },
        {
          question:
            '[Choose the Right Forensics Tool 3 of 4] You suspect a CTF creator glued a secret `.zip` archive onto the very end of `banner.jpg`. Which command scans every byte offset inside `banner.jpg` for embedded file signatures and automatically **carves/extracts** them?',
          options: [
            '`binwalk -e banner.jpg`',
            '`whoami /groups`',
            '`curl -I banner.jpg`',
            '`pwd`'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! `binwalk` scans the entire file for internal Magic Bytes (like a `PK..` ZIP header at byte 48,210), and `-e` (`--extract`) carves the embedded archive out into a folder automatically.'
        },
        {
          question:
            '[Choose the Right Forensics Tool 4 of 4] You found a passphrase `sunset2026` inside the EXIF comments of `beach.jpg` and need to extract the secret file hidden inside the JPEG’s pixel data. Which command do you run?',
          options: [
            '`steghide extract -sf beach.jpg` (and enter the passphrase `sunset2026`)',
            '`nmap -sV beach.jpg`',
            '`base64 -d beach.jpg`',
            '`gobuster dir -u beach.jpg`'
          ],
          correctIndex: 0,
          explanation:
            'Textbook CTF move! Finding a passphrase in `exiftool` and feeding it into `steghide extract -sf <file.jpg>` is one of the most popular beginner steganography combos on TryHackMe.'
        },
        {
          question:
            '[Quick Check 1 — Encryption vs. Steganography] What is the main difference between **Encryption** and **Steganography**?',
          options: [
            '**Encryption** scrambles a message with a key so it cannot be read (though everyone sees it is encrypted); **Steganography** hides the secret message inside an ordinary-looking file (like a photo) so nobody even realizes a secret is there',
            'Steganography is a one-way paper shredder, while Encryption uses no key',
            'Encryption only works on JPEG images, while Steganography only works on routers',
            'They are two words for the exact same thing'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Encryption hides the *meaning* of a message (locked safe); Steganography hides the *existence* of the message (invisible ink on a normal postcard).'
        },
        {
          question:
            '[Quick Check 2 — What Are Magic Bytes?] What are **Magic Bytes** (file signatures), and which format starts with `50 4B 03 04` (`PK..`)?',
          options: [
            'They are the signature header bytes at the very beginning of a file that identify its true format—and `50 4B 03 04` (`PK..`) is the signature for a **ZIP archive** (while `89 50 4E 47` is PNG, `FF D8 FF` is JPEG, and `25 50 44 46` is PDF)',
            'They are random bytes added at the end of a file by Windows',
            'They are TCP port numbers used by Active Directory',
            'They are password hashes stored in `/etc/shadow`'
          ],
          correctIndex: 0,
          explanation:
            'Memorize those four classics: `89 50 4E 47` = PNG (`‰PNG`), `FF D8 FF` = JPEG, `25 50 44 46` = PDF (`%PDF`), and `50 4B 03 04` = ZIP (`PK..`, named after Phil Katz, creator of PKZIP!).'
        },
        {
          question:
            '[Quick Check 3 — Why `file` Beats File Extensions] If an attacker renames a malicious `.zip` archive to `holiday_photo.jpg`, why does `file holiday_photo.jpg` immediately catch it?',
          options: [
            'Because `file` ignores the `.jpg` filename extension and inspects the actual Magic Bytes inside the file header',
            'Because Linux does not allow files to be named `.jpg`',
            'Because `file` queries Google DNS to check the filename',
            'Because `file` decrypts the archive with RSA'
          ],
          correctIndex: 0,
          explanation:
            'Right! Changing the filename does not change the Magic Bytes at byte offset `0`, so `file` never gets tricked by a fake extension.'
        },
        {
          question:
            '[Quick Check 4 — What `exiftool` Reveals (& Privacy Defense)] Why do both CTF players and privacy-conscious defenders care about **EXIF metadata** (`exiftool`)?',
          options: [
            'Because photos and documents often store hidden metadata tags—like the author’s username, software version, secret comments, or exact **GPS latitude/longitude coordinates** where a photo was taken',
            'Because EXIF metadata increases Wi-Fi speed',
            'Because EXIF metadata replaces `/etc/passwd`',
            'Because EXIF metadata only exists inside Linux swap files'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! In CTFs, `exiftool` reveals usernames and password clues; in real life, stripping EXIF metadata before uploading photos prevents leaking your physical location or internal company usernames.'
        },
        {
          question:
            '[Quick Check 5 — What `binwalk -e` Detects] When you run `binwalk -e mystery.jpg`, what is `binwalk` looking for?',
          options: [
            'It scans every byte inside `mystery.jpg` for the Magic Bytes of **other files glued or embedded inside it** (like a hidden `.zip` archive starting at byte 48,210) and automatically extracts (`-e`) them',
            'It checks which TCP ports are open on a remote web server',
            'It translates ROT13 into Base64',
            'It splits your terminal window into 3 panes'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! Whenever one file is hidden inside or appended onto the end of another file, `binwalk -e` spots the internal Magic Bytes and carves the hidden file right out.'
        },
        {
          question:
            '[Quick Check 6 — Why `strings` + `grep` Is So Fast] Why is running `strings mystery.bin | grep -i flag` so much better than running `cat mystery.bin` on an unknown binary or image file?',
          options: [
            'Because `cat` dumps raw unprintable binary bytes that scramble your terminal, whereas `strings` filters out the binary noise and pipes ONLY human-readable words into `grep` to find `"flag"` in one second',
            'Because `cat` only works on folders',
            'Because `strings` automatically cracks `steghide` passwords',
            'Because `grep` deletes the binary file after reading it'
          ],
          correctIndex: 0,
          explanation:
            '100% right! `strings <file> | grep -i flag` (or `strings <file> | tail -n 20`) cleanly extracts readable text from any binary or image without flooding your screen with garbage bytes.'
        }
      ]
    }
  ]
};
