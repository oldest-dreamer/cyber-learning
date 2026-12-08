import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_4_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'detective_guide.txt': {
            name: 'detective_guide.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== DETECTIVE FILE-HUNTING BRIEFING ===\n1. Relative vs Absolute Paths:\n   - Absolute starts at the top trunk: /var/www/html\n   - Relative starts from where you stand: ./clues or ../\n2. Your Mission:\n   A careless developer left a hidden ".env.bak" backup file somewhere inside /var/www!\n   Use "find / -name *.bak 2>/dev/null" or navigate to /var/www/html with "cd /var/www/html" and run "ls -la"!'
          },
          '.bash_history': {
            name: '.bash_history',
            type: 'file',
            hidden: true,
            permissions: '-rw-------',
            owner: 'cadet',
            content: 'cd /var/www/html\nls -la\ncat /var/www/html/.env.bak'
          }
        }
      }
    }
  },
  var: {
    name: 'var',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      www: {
        name: 'www',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          html: {
            name: 'html',
            type: 'dir',
            permissions: 'drwxr-xr-x',
            owner: 'www-data',
            children: {
              'index.php': {
                name: 'index.php',
                type: 'file',
                permissions: '-rw-r--r--',
                owner: 'www-data',
                content: '<?php // Production Portal - Config moved to hidden .env.bak file ?>'
              },
              '.env.bak': {
                name: '.env.bak',
                type: 'file',
                hidden: true,
                permissions: '-rw-r--r--',
                owner: 'www-data',
                content:
                  '# LEAKED DEVELOPER ENVIRONMENT BACKUP\nDB_HOST=127.0.0.1\nDB_USER=admin\nDB_PASS=flag{file_detective_master_04}\n'
              }
            }
          }
        }
      },
      log: {
        name: 'log',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          'auth.log': {
            name: 'auth.log',
            type: 'file',
            permissions: '-rw-r-----',
            owner: 'root',
            content:
              'Dec 08 08:01:10 sshd[1120]: Accepted publickey for devops from 10.10.14.5 port 51234\nDec 08 08:14:22 sudo: devops : PWD=/var/www/html ; COMMAND=/bin/cp .env .env.bak'
          }
        }
      }
    }
  },
  etc: {
    name: 'etc',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      'passwd': {
        name: 'passwd',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content:
          'root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\ncadet:x:1000:1000:CyberForge Cadet:/home/cadet:/bin/bash'
      }
    }
  }
};

export const STAGE2_MODULE_4: ModuleItem = {
  id: 'mod-4',
  stageId: 'stage-2',
  number: 4,
  title: 'Module 4: Navigating & Hunting Files Like a Detective',
  summary:
    'Linux tree vs Windows drives, relative (./, ..) vs absolute paths, hidden dot-files, cat/head/tail, file/strings magic bytes, and hunting secrets with find & locate.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-4-1',
      moduleId: 'mod-4',
      number: '4.1',
      title: 'Navigating & Hunting Files Like a Detective',
      subtitle:
        'Master absolute vs relative paths (./ and ..), inspect mystery binaries with file & strings, and hunt down leaked .env files across thousands of folders in seconds.',
      estimatedMinutes: 14,
      xp: 300,
      analogy: {
        objectTitle:
          'GPS Full Street Address (Absolute Path) vs Walking Directions From Your Chair (Relative Path) + X-Ray Vision',
        simpleStory:
          'In Windows, hard drives are split into separate islands like `C:\\` and `D:\\`. In Linux, everything is one giant hotel building starting at the lobby `/` (Root). To tell someone where a room is, you have two choices: an **Absolute Path** gives the full address starting from the front lobby (`/var/www/html/.env`), so it works no matter where you are standing. A **Relative Path** gives directions starting from your current shoes: `./` means "right here in this room", and `..` means "step back out into the hallway one floor up." Once you find a suspicious file, `head` and `tail` let you peek at the top or bottom pages without printing a 10,000-page book, and `file` + `strings` act like an X-ray scanner that reveals what is inside disguised files!',
        technicalStory:
          'Linux implements a unified Virtual File System (VFS) rooted at `/`, mounting block devices onto directory nodes rather than drive letters. Path resolution operates in two modes: Absolute paths begin with `/` and traverse from the root inode; Relative paths resolve against the process current working directory (`$PWD`) using directory hardlinks `.` (self inode) and `..` (parent inode). For inspection, `head`/`tail` read bounded line slices, `file` reads magic header bytes (e.g., ELF `0x7F 45 4C 46`) regardless of filename extension, `strings` extracts null-terminated printable ASCII sequences from binaries, and `find` (live VFS walk) / `locate` (`mlocate.db` B-tree lookup) locate target artifacts.',
        mappings: [
          {
            realWorld: 'One Giant Hotel Building vs Separate C:\\ and D:\\ Islands',
            cyberTerm: 'Linux Single-Root Tree (/) vs Windows Drives',
            plainMeaning:
              'Linux has no C:\\ drive. Every folder, USB stick, and website lives inside one single master tree starting at "/" (forward slash).'
          },
          {
            realWorld: 'Full GPS Mailing Address from the Lobby',
            cyberTerm: 'Absolute Path (e.g., /home/cadet/notes.txt)',
            plainMeaning:
              'Always starts with "/" and works from anywhere on the computer because it lists every step from the very top trunk.'
          },
          {
            realWorld: '"Right Here (./)" & "One Step Back Out (..)"',
            cyberTerm: 'Relative Path (./script.sh or cd ../)',
            plainMeaning:
              'Starts from your current folder. One dot "." means this current folder; two dots ".." mean the parent folder one level above you.'
          },
          {
            realWorld: 'Reading Just Chapter 1 or the Last Page of a Giant Diary',
            cyberTerm: 'head & tail (vs cat)',
            plainMeaning:
              'cat dumps the entire file at once; head shows only the first 10 lines; tail shows only the last 10 lines (perfect for huge log files!).'
          },
          {
            realWorld: 'Testing the Liquid Inside a Bottle + X-Raying a Locked Box',
            cyberTerm: 'file & strings Commands',
            plainMeaning:
              '"file" ignores fake filename extensions and checks what a file REALLY is; "strings" pulls readable English passwords out of compiled programs.'
          },
          {
            realWorld: 'Live Bloodhound Search vs Pre-Printed Library Catalog',
            cyberTerm: 'find vs locate',
            plainMeaning:
              '"find" checks every real folder live right now (slower, 100% up-to-date); "locate" checks a pre-saved list of filenames in 0.1 seconds.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Hackers & Defenders Hunt Linux Folders',
        whyItMattersSimple:
          'When you win your first foothold on a TryHackMe or Hack The Box server (or investigate a breach as a defender), the secret to getting deeper is almost ALWAYS sitting inside a forgotten file on the hard drive. Developers accidentally leave database passwords inside hidden `.env` files, save backup copies like `config.php.bak`, or leave SSH private keys (`id_rsa`) lying around in home folders.',
        whyItMattersTechnical:
          'Post-exploitation pillaging and defensive forensic triage both rely on rapid filesystem enumeration. Attackers hunt for cleartext credentials in environment files (`.env`), web roots (`/var/www/html`), command history (`~/.bash_history`), and readable SSH keys (`~/.ssh/id_rsa`), while Blue Team defenders audit the exact same locations to remediate secret sprawl and detect persistence.',
        topTargets: [
          {
            artifact: 'Leaked Environment Files (.env / .env.bak)',
            locationExample: '/var/www/html/.env',
            hackerUse: 'Contains cleartext database passwords (DB_PASS), API keys, and cloud secrets that often work for SSH or sudo!',
            defenderFix: 'Move secrets into secure vaults, restrict permissions to chmod 600, and delete .bak files from web directories.'
          },
          {
            artifact: 'Command History (.bash_history)',
            locationExample: '/home/user/.bash_history',
            hackerUse: 'Shows every command the human admin typed in the past—including passwords typed by mistake on the command line!',
            defenderFix: 'Never pass cleartext passwords as CLI flags; configure HISTIGNORE or clear sensitive history entries.'
          },
          {
            artifact: 'Private SSH Keys (id_rsa)',
            locationExample: '/home/user/.ssh/id_rsa',
            hackerUse: 'Acts as a digital passport allowing instant passwordless login to another user account or server.',
            defenderFix: 'Enforce chmod 600 on private keys and protect keys with strong passphrases.'
          },
          {
            artifact: 'Disguised Binaries & CTF Flags (user.txt / root.txt)',
            locationExample: '/home/user/user.txt & custom binaries',
            hackerUse: 'Running `file` and `strings` on a custom binary often reveals a hardcoded password or flag right inside the program!',
            defenderFix: 'Never hardcode credentials inside compiled binaries; store secrets externally.'
          }
        ]
      },
      visualModel: {
        title: 'The Detective File-Hunting Pipeline: Navigate → Reveal → Inspect → Search',
        type: 'folder-tree',
        subtitleSimple:
          'Click each step below to see how a cybersecurity detective moves through the Linux tree, uncovers hidden dot-files, X-rays mystery binaries, and searches the entire hard drive.',
        subtitleTechnical:
          'Step through path resolution (`/` vs `./` and `..`), inode metadata listing (`ls -la`), header magic-byte inspection (`file`/`strings`), and VFS tree search (`find`/`locate`).',
        steps: [
          {
            id: 'mod4-step-1',
            label: '1. Absolute Path (/var/www) vs Relative Path (./ & ..)',
            actor: 'Path GPS System',
            simpleDesc:
              'Suppose you are standing inside `/home/cadet`. If you type `cd ..`, you step UP one level into `/home`. If you type `cd ./mission`, the single dot `./` means "start right here in my current folder." If you type `cd /var/www/html`, the leading slash `/` teleports you straight from the top trunk of the computer!',
            technicalDesc:
              'A leading `/` instructs the kernel path-lookup routine (`path_init`) to start at the root dentry. Omitting `/` starts lookup at the process `fs->pwd` dentry, where `.` references self and `..` traverses to `d_parent`.',
            packetOrCommandPreview:
              'Standing in: /home/cadet\n\n• Absolute Path (Starts with /):   cd /var/www/html   --> Goes straight to /var/www/html\n• Relative Parent (Two dots ..):   cd ..              --> Steps up to /home\n• Relative Current (One dot ./):   ./my_script.sh     --> Runs script in THIS exact folder'
          },
          {
            id: 'mod4-step-2',
            label: '2. Reading Smart: cat vs head vs tail',
            actor: 'File Readers (cat / head / tail)',
            simpleDesc:
              'Use `cat` for short notes. But what if a server log file has 50,000 lines? Running `cat` floods your screen! Instead, use `head -n 5` to peek at just the top 5 lines, or `tail -n 5` to see the newest 5 lines at the very bottom.',
            technicalDesc:
              '`cat` streams the entire file buffer to `stdout`. `head -n N` halts after `N` newline characters (`0x0A`), while `tail -n N` seeks near EOF to output only the most recent lines (or follows live appends with `tail -f`).',
            packetOrCommandPreview:
              '$ head -n 2 /etc/passwd    (First 2 lines only)\nroot:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\n\n$ tail -n 1 /var/log/auth.log   (Newest line at bottom)\nDec 08 08:14:22 sudo: devops : COMMAND=/bin/cp .env .env.bak'
          },
          {
            id: 'mod4-step-3',
            label: '3. Unmasking Disguised Files: file & strings',
            actor: 'Binary Forensics (file / strings)',
            simpleDesc:
              'In CTFs, someone might rename a secret program or ZIP archive to `innocent_photo.jpg` to trick you. Running `file innocent_photo.jpg` checks the secret signature bytes at the start of the file and tells you: "Wait! This is actually a Linux program!" Then running `strings` pulls out every readable English sentence or password inside it!',
            technicalDesc:
              '`file` inspects the leading magic bytes against `/usr/share/misc/magic` (e.g., `ELF 64-bit LSB executable`). `strings` scans the raw byte stream and prints contiguous printable ASCII sequences of 4+ characters.',
            packetOrCommandPreview:
              '$ file mystery_photo.jpg\nmystery_photo.jpg: ELF 64-bit LSB executable, x86-64 (NOT a real JPEG!)\n\n$ strings mystery_photo.jpg\n/lib64/ld-linux-x86-64.so.2\nEnter master password:\nSuperSecretAdminPass2026!'
          },
          {
            id: 'mod4-step-4',
            label: '4. Whole-Computer Search: find vs locate',
            actor: 'Filesystem Hunters (find / locate)',
            simpleDesc:
              'Why click through 500 folders by hand? `locate .env` checks Linux’s pre-built index catalog and answers in 0.1 seconds. `find / -name "*.bak" 2>/dev/null` sends a live search dog through every single folder right now—and `2>/dev/null` silences all the noisy "Permission denied" barks!',
            technicalDesc:
              '`locate` queries the pre-indexed `/var/lib/mlocate/mlocate.db` database (fast, but misses files created after the last `updatedb` cron run). `find` performs a real-time recursive `getdents` traversal supporting size, owner, permission, and timestamp filters.',
            packetOrCommandPreview:
              '$ locate .env\n/var/www/html/.env.bak\n\n$ find / -name "*.bak" -type f 2>/dev/null\n/var/www/html/.env.bak'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Peek at the Top or Bottom of a Big File Without Flooding Your Screen',
          fullCommand: 'head -n 5 /etc/passwd && tail -n 5 /var/log/auth.log',
          summarySimple:
            'Prints only the first 5 lines of the user accounts file (`/etc/passwd`) and then prints only the last 5 lines of the security login log (`/var/log/auth.log`).',
          summaryTechnical:
            'Reads the initial 5 newline-delimited records of `/etc/passwd` via `head`, then seeks to the final 5 records of `/var/log/auth.log` via `tail`.',
          sampleOutput:
            'root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\ncadet:x:1000:1000:CyberForge Cadet:/home/cadet:/bin/bash\nDec 08 08:14:22 sudo: devops : PWD=/var/www/html ; COMMAND=/bin/cp .env .env.bak',
          tokens: [
            {
              part: 'head',
              role: 'command',
              simpleMeaning: 'Shows only the top ("head") lines of a text file.',
              technicalMeaning: 'Outputs the first part of files to standard output (10 lines by default).'
            },
            {
              part: '-n 5',
              role: 'flag',
              simpleMeaning: 'Stands for "Number of lines: 5"—tells head to stop after printing 5 lines.',
              technicalMeaning: 'Specifies the exact line count threshold `N=5`.'
            },
            {
              part: '/etc/passwd',
              role: 'argument',
              simpleMeaning: 'An Absolute Path (starts with /) pointing to Linux’s public list of user accounts on the machine.',
              technicalMeaning: 'Standard world-readable POSIX user account database file.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the second command immediately after the first one succeeds.',
              technicalMeaning: 'Logical AND command chaining operator.'
            },
            {
              part: 'tail -n 5',
              role: 'command',
              simpleMeaning: 'Shows only the bottom ("tail") 5 lines of a file—where the newest log events are written!',
              technicalMeaning: 'Outputs the final 5 newline-terminated records before EOF.'
            },
            {
              part: '/var/log/auth.log',
              role: 'argument',
              simpleMeaning: 'The system security log file that records recent logins and sudo commands.',
              technicalMeaning: 'Debian/Ubuntu authentication and privilege elevation syslog file.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'X-Ray a Mystery File & Pull Out Hidden English Text',
          fullCommand: 'file ./mystery_bin && strings ./mystery_bin',
          summarySimple:
            'First checks what kind of file `mystery_bin` in your current folder (`./`) REALLY is, and then extracts every readable English sentence or password hidden inside it.',
          summaryTechnical:
            'Evaluates magic header bytes of `./mystery_bin` using `file`, then scans the binary payload for printable ASCII strings using `strings`.',
          sampleOutput:
            './mystery_bin: ELF 64-bit LSB executable, x86-64, dynamically linked\nWelcome to VaultCheck v1.0\n Hardcoded_Backup_Key: flag{example_strings_extract}',
          tokens: [
            {
              part: 'file',
              role: 'command',
              simpleMeaning: 'Inspects a file’s hidden signature header to tell you if it is a text file, a ZIP archive, an image, or a runnable program.',
              technicalMeaning: 'Determines file type via magic number signature tests.'
            },
            {
              part: './mystery_bin',
              role: 'argument',
              simpleMeaning: 'A Relative Path! The "./" means "look right here in my current folder for mystery_bin".',
              technicalMeaning: 'Relative path referencing `mystery_bin` inside current working directory `.`.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Chains the next command right after `file` finishes.',
              technicalMeaning: 'Short-circuit AND operator.'
            },
            {
              part: 'strings',
              role: 'command',
              simpleMeaning: 'Pulls all human-readable letters and words out of a compiled binary program so you can spot hidden passwords.',
              technicalMeaning: 'Prints sequences of printable characters (length >= 4) in binary object files.'
            },
            {
              part: './mystery_bin',
              role: 'argument',
              simpleMeaning: 'The target binary file we are scanning for readable text.',
              technicalMeaning: 'Target file path passed to `strings`.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Hunt the Entire Hard Drive for Leaked Backup & Config Files',
          fullCommand: 'find / -name "*.bak" -type f 2>/dev/null',
          summarySimple:
            'Searches every single folder starting from the top trunk (`/`) for any real file (`-type f`) ending in `.bak`, while throwing away all "Permission denied" error messages.',
          summaryTechnical:
            'Executes a recursive VFS traversal from `/` filtering for regular files (`-type f`) matching case-sensitive glob `*.bak`, redirecting `stderr` (`fd 2`) to `/dev/null`.',
          sampleOutput: '/var/www/html/.env.bak',
          tokens: [
            {
              part: 'find',
              role: 'command',
              simpleMeaning: 'Launches a live search across folders to track down files by name, size, or owner.',
              technicalMeaning: 'Real-time directory hierarchy search utility.'
            },
            {
              part: '/',
              role: 'argument',
              simpleMeaning: 'Tells find to start at the very top master trunk ("/") so not a single folder on the computer is skipped.',
              technicalMeaning: 'Root directory starting path.'
            },
            {
              part: '-name "*.bak"',
              role: 'flag',
              simpleMeaning: 'Matches any filename ending with ".bak" (backup files developers often forget to delete!).',
              technicalMeaning: 'Filename glob pattern predicate.'
            },
            {
              part: '-type f',
              role: 'flag',
              simpleMeaning: 'Stands for "Type: File"—tells find to only show actual files (skipping folders).',
              technicalMeaning: 'Filters results strictly to regular file inodes (`S_IFREG`).'
            },
            {
              part: '2>/dev/null',
              role: 'operator',
              simpleMeaning: 'Sends all "Permission denied" errors (channel 2) into the `/dev/null` trash black hole so your results stay crystal clear.',
              technicalMeaning: 'Redirects `stderr` file descriptor 2 to the null device.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'annot-1',
          title: 'Example 1: Decoding `ls -la` Inside a Web Folder (`/var/www/html`)',
          command: 'ls -la /var/www/html',
          contextSimple:
            'Look at every line of `ls -la` output below. Click or read the annotations on the right to see why `.` and `..` appear and how `.env.bak` is exposed.',
          contextTechnical:
            'Long-format directory listing (`-l`) including dot entries (`-a`), displaying mode bits, hardlink counts, owner/group, byte size, mtime, and filename.',
          lines: [
            {
              line: 'drwxr-xr-x  2 www-data www-data 4096 Dec 08 09:00 .',
              annotationSimple: 'Single dot (.) = This current folder (/var/www/html) itself. Starts with "d" for Directory.',
              annotationTechnical: 'Self directory hardlink (`.`) owned by `www-data` with octal mode `0755`.'
            },
            {
              line: 'drwxr-xr-x  4 root     root     4096 Dec 08 08:30 ..',
              annotationSimple: 'Double dot (..) = The parent folder one step above (/var/www). That is why "cd .." steps backward!',
              annotationTechnical: 'Parent directory hardlink (`..`) owned by `root`.'
            },
            {
              line: '-rw-r--r--  1 www-data www-data   72 Dec 08 08:15 index.php',
              annotationSimple: 'A normal visible website file. Starts with "-" which means a regular file (not a folder).',
              annotationTechnical: 'Regular file (`-`) readable by all users (`r--` in world bit).'
            },
            {
              line: '-rw-r--r--  1 www-data www-data  114 Dec 08 08:14 .env.bak',
              annotationSimple: 'JACKPOT! Because it starts with a dot (.), plain "ls" hid it—but "ls -la" exposed this secret backup file!',
              annotationTechnical: 'World-readable dot-file containing leaked environment variables.'
            }
          ]
        },
        {
          id: 'annot-2',
          title: 'Example 2: Unmasking a Fake Image File with `file` & `strings`',
          command: 'file avatar.png && strings avatar.png | tail -n 3',
          contextSimple:
            'A CTF challenge hands you `avatar.png`, which fails to open in an image viewer. Watch how `file` and `strings` expose the truth in 2 seconds.',
          contextTechnical:
            'Magic-byte inspection reveals an ELF binary masquerading with a `.png` extension, followed by ASCII extraction of embedded static data.',
          lines: [
            {
              line: 'avatar.png: ELF 64-bit LSB executable, x86-64, version 1 (SYSV)',
              annotationSimple: '`file` proves this is NOT a PNG image at all—"ELF executable" is the Linux name for a compiled runnable program!',
              annotationTechnical: 'File begins with `0x7F 45 4C 46` magic header rather than PNG `0x89 50 4E 47`.'
            },
            {
              line: 'Checking access token...',
              annotationSimple: '`strings` extracts readable English messages compiled inside the program.',
              annotationTechnical: 'Read-only data section (`.rodata`) string literal.'
            },
            {
              line: 'ADMIN_TOKEN=flag{never_trust_file_extensions}',
              annotationSimple: 'Hardcoded secret found right inside the binary without even running it!',
              annotationTechnical: 'Cleartext credential embedded in binary static memory.'
            }
          ]
        },
        {
          id: 'annot-3',
          title: 'Example 3: Comparing Live `find` vs Instant `locate`',
          command: 'find / -name "*env*" 2>/dev/null',
          contextSimple:
            'Here is what happens when you sweep the entire `/` tree for any file containing `env` while silencing permission errors.',
          contextTechnical:
            'Recursive VFS scan filtering by glob `*env*` with file descriptor 2 (`stderr`) discarded.',
          lines: [
            {
              line: '/usr/bin/env',
              annotationSimple: 'A standard Linux system helper tool inside /usr/bin (safe to ignore).',
              annotationTechnical: 'Standard POSIX utility binary.'
            },
            {
              line: '/var/www/html/.env.bak',
              annotationSimple: 'CRITICAL HIT! Anything inside `/var/www` or `/home` matching `.env` or `.bak` should be checked immediately with `cat`.',
              annotationTechnical: 'Sensitive web application environment backup located in document root.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Linux File System Analysis & HTB:Lame / Bashed',
        platform: 'TryHackMe',
        scenarioSimple:
          'You just gained a low-level foothold on a target machine. Your goal is to find a password to log in as the admin. Instead of wandering blindly through folders, you check `~/.bash_history`, run `find / -name "*.bak" 2>/dev/null`, and inspect `/var/www/html` with `ls -la`—uncovering a hidden `.env.bak` file with the exact password!',
        scenarioTechnical:
          'Credential hunting during local enumeration prioritizes web roots (`/var/www`, `/opt`), user home directories (`~/.ssh`, `~/.bash_history`), and backup extensions (`*.bak`, `*.old`, `*.swp`, `.env`) via `find` and `locate`.',
        clueToLookFor:
          'Always check for dot-files (`.env`, `.bash_history`, `.git`) in `/home/*` and `/var/www/html` using `ls -la`, and run `file` on any unfamiliar file before trusting its name.',
        numberOneMistake:
          'Confusing `/var/www` (Absolute path with a leading slash `/`) with `var/www` (Relative path without a leading slash, which fails unless you are currently standing in `/`)!',
        proTip:
          'If `find / ...` prints hundreds of annoying `Permission denied` lines that bury your real answer, always tack `2>/dev/null` onto the very end of the command.'
      },
      lab: {
        id: 'lab-4-1',
        title: 'Terminal Treasure Hunt Lab: Navigate Nested Folders, Reveal the Hidden Dotfile & Capture the Flag',
        scenarioSimple:
          'Welcome to the Terminal Treasure Hunt Lab! You start inside `/home/cadet`. A developer hid a secret `.env.bak` dotfile deep inside the nested `/var/www/html` folder. Step 1: Navigate into `/var/www/html` using `cd /var/www/html` (or locate it with `find / -name "*.bak" 2>/dev/null`). Step 2: Reveal the hidden dotfile using `ls -la`. Step 3: Read `.env.bak` with `cat` to capture `flag{...}`!',
        scenarioTechnical:
          'Terminal Treasure Hunt Lab: Traverse nested directories (`cd /var/www/html`) or execute `find / -name "*.bak" 2>/dev/null`, enumerate hidden dot-entries (`ls -la`), and read `.env.bak` via `cat` to retrieve the flag.',
        targetIp: '10.10.10.44 (Local Detective Box)',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-detective04',
        flagValue: 'flag{file_detective_master_04}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-4-1',
            label: 'Navigate nested folders (`cd /var/www/html`) or search with `find`',
            checkCommandOrOutput: 'cd /var/www/html|find'
          },
          {
            id: 'obj-4-2',
            label: 'Reveal the hidden `.env.bak` dotfile using `ls -la`',
            checkCommandOrOutput: 'ls -la|.env.bak'
          },
          {
            id: 'obj-4-3',
            label: 'Read `.env.bak` with `cat` and submit `flag{file_detective_master_04}`',
            checkCommandOrOutput: 'flag{file_detective_master_04}'
          }
        ],
        hints: [
          'Navigate into the nested web folder by typing `cd /var/www/html` (or search for it from anywhere with `find / -name "*.bak" 2>/dev/null`).',
          'Once inside `/var/www/html`, reveal hidden dotfiles starting with a period (`.`) by typing `ls -la`.',
          'Exact Solution: Type `cat /var/www/html/.env.bak` and press Enter. Copy `flag{file_detective_master_04}` into the flag box below!'
        ],
        filesystem: MODULE_4_FILESYSTEM
      },
      quizQuestion: {
        question:
          '1. What is the difference between an Absolute Path like `/var/www/html` and a Relative Path like `./html` or `../`?',
        options: [
          'An Absolute Path always starts from the top trunk `/` and works from anywhere; a Relative Path starts from the folder you are currently standing in',
          'Relative paths only work on Windows C:\\ drives',
          'Absolute paths delete files automatically',
          'There is no difference between them'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! Because an Absolute Path starts with `/` (the root trunk), Linux knows the exact route from the very top of the tree no matter which folder you are currently standing in.'
      },
      quizQuestions: [
        {
          question:
            '1. What is the difference between an Absolute Path like `/var/www/html` and a Relative Path like `./html` or `../`?',
          options: [
            'An Absolute Path always starts from the top trunk `/` and works from anywhere; a Relative Path starts from the folder you are currently standing in',
            'Relative paths only work on Windows C:\\ drives',
            'Absolute paths delete files automatically',
            'There is no difference between them'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Because an Absolute Path starts with `/` (the root trunk), Linux knows the exact route from the very top of the tree no matter which folder you are currently standing in.'
        },
        {
          question:
            '2. If a log file is 100,000 lines long and you only want to peek at the newest 10 lines at the very bottom, which command should you use instead of `cat`?',
          options: [
            'pwd -10',
            'tail -n 10',
            'mkdir -10',
            'whoami'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! `tail -n 10` prints only the last 10 lines at the bottom ("tail") of a file, while `head -n 10` prints only the first 10 lines at the top.'
        },
        {
          question:
            '3. You find a mysterious file named `photo.jpg` on a CTF server, but you suspect it is actually a disguised Linux program with a password inside. Which two commands unmask it?',
          options: [
            'ping and gobuster',
            'file photo.jpg (to check its real file type) and strings photo.jpg (to pull out readable text)',
            'cd and pwd',
            'clear and exit'
          ],
          correctIndex: 1,
          explanation:
            'Bravo! `file` checks the hidden magic header bytes to tell you what the file REALLY is, and `strings` pulls every readable English string out of binary files.'
        },
        {
          question:
            '4. Why do hackers and CTF players add `2>/dev/null` to the end of `find / -name "*.bak" 2>/dev/null`?',
          options: [
            'To make the computer reboot faster',
            'To throw away annoying "Permission denied" error messages into a black hole so only real matches show up cleanly',
            'To delete all files on the hard drive',
            'To connect to Wi-Fi'
          ],
          correctIndex: 1,
          explanation:
            'Nailed it! Channel `2` is standard error (`stderr`), and `/dev/null` is Linux’s black hole trash can—so `2>/dev/null` silences all error noise!'
        }
      ]
    }
  ]
};
