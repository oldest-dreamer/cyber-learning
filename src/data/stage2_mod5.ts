import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_5_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'pipe_mission.txt': {
            name: 'pipe_mission.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== DATA FILTERING & LOG HUNTING BRIEFING ===\nThe server logs in /var/log/ are noisy! Someone hid the master credential inside one of the log files using the keyword "FLAG_TOKEN".\nInstead of reading every line by hand, run:\n  grep -rn "FLAG_TOKEN" /var/log/ 2>/dev/null\nor search inside /var/log/web_access.log with:\n  grep "FLAG_TOKEN" /var/log/web_access.log'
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
      log: {
        name: 'log',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          'web_access.log': {
            name: 'web_access.log',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'root',
            content: [
              '192.168.1.10 - GET /index.html 200 OK',
              '192.168.1.14 - GET /style.css 200 OK',
              '10.10.14.99 - POST /login.php 401 Unauthorized (user=admin)',
              '10.10.14.99 - POST /login.php 401 Unauthorized (user=admin)',
              '10.10.14.99 - GET /api/debug?FLAG_TOKEN=flag{pipes_and_grep_wizard_05} 200 OK',
              '192.168.1.22 - GET /about.html 200 OK',
              '10.10.14.99 - GET /admin/export 200 OK'
            ].join('\n')
          },
          'nmap_quick.gnmap': {
            name: 'nmap_quick.gnmap',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              'Host: 10.10.10.1 () Status: Up',
              'Host: 10.10.10.5 () Ports: 22/open/tcp//ssh///, 80/open/tcp//http///',
              'Host: 10.10.10.9 () Status: Down'
            ].join('\n')
          }
        }
      }
    }
  }
};

export const STAGE2_MODULE_5: ModuleItem = {
  id: 'mod-5',
  stageId: 'stage-2',
  number: 5,
  title: 'Module 5: Filtering Data, Pipes & Redirects',
  summary:
    'Factory assembly-line pipes (|), text search with grep, slicing columns with cut, sorting & deduplicating (sort/uniq/wc), and redirecting output (>, >>, 2>/dev/null).',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-5-1',
      moduleId: 'mod-5',
      number: '5.1',
      title: 'Filtering Data, Pipes (|) & Redirects (>, >>, 2>/dev/null)',
      subtitle:
        'Snap Linux commands together like a factory assembly line to filter 10,000-line logs, extract attacker IPs, and mute error noise in a single second.',
      estimatedMinutes: 15,
      xp: 300,
      analogy: {
        objectTitle:
          'The Factory Assembly Line (Pipes |) & Plumbing Valves (Redirects >, >>, 2>/dev/null)',
        simpleStory:
          'Imagine a water-bottling factory. One machine washes bottles, the next fills them, and the third caps them. In Linux, each small command does ONE simple job: `grep` finds lines containing a secret word, `cut` slices out a single column (like an IP address), `sort` puts lines in alphabetical order, `uniq` removes duplicates, and `wc -l` counts how many lines are left. The **Pipe symbol (`|`)** is the conveyor belt between machines! It takes the output of Command #1 and feeds it straight into Command #2. Finally, **Redirects (`>` and `>>`)** act like plumbing valves that pour your finished results into a saved file instead of printing them on the screen—while `2>/dev/null` routes ugly error sludge into a black-hole drain!',
        technicalStory:
          'Every POSIX process opens three standard file descriptors at startup: `stdin` (`fd 0`, standard input), `stdout` (`fd 1`, standard output), and `stderr` (`fd 2`, standard error). The pipe operator (`|`) invokes the `pipe()` system call, creating an in-kernel ring buffer that connects the `stdout` of the left-hand process directly to the `stdin` of the right-hand process without writing temporary files to disk. Redirection operators manipulate file descriptors prior to `execve()`: `>` opens a target file with `O_WRONLY | O_CREAT | O_TRUNC` bound to `fd 1`; `>>` uses `O_APPEND`; and `2>/dev/null` binds `fd 2` (`stderr`) to the kernel discard device.',
        mappings: [
          {
            realWorld: 'Conveyor Belt Connecting Two Factory Machines',
            cyberTerm: 'The Pipe Symbol ( | )',
            plainMeaning:
              'Takes the text output printed by the command on the left and feeds it directly as input into the command on the right.'
          },
          {
            realWorld: 'Ctrl+F Highlighting Search Engine on Steroids',
            cyberTerm: 'grep (Global Regular Expression Print)',
            plainMeaning:
              'Filters a file or stream and only prints the exact lines that contain your search word (like "password" or "Failed").'
          },
          {
            realWorld: 'Paper Guillotine Slicing One Column Out of a Spreadsheet',
            cyberTerm: 'cut (e.g., cut -d " " -f 1)',
            plainMeaning:
              'Splits each line by a separator character (-d, like a space or colon) and grabs only the column number (-f) you want.'
          },
          {
            realWorld: 'Alphabetizing Cards, Removing Duplicates & Counting the Stack',
            cyberTerm: 'sort, uniq, & wc -l',
            plainMeaning:
              'sort orders lines neatly; uniq removes back-to-back duplicate lines (uniq -c counts how many times each appeared); wc -l counts total lines.'
          },
          {
            realWorld: 'Replacing a Notebook Page vs Adding a New Line at the Bottom',
            cyberTerm: 'Overwrite Redirect ( > ) vs Append Redirect ( >> )',
            plainMeaning:
              'Single arrow ">" ERASES the old file and writes fresh output; double arrow ">>" safely ADDS new output to the bottom of the file.'
          },
          {
            realWorld: 'Soundproof Muffler Routing Error Noise into a Black Hole',
            cyberTerm: 'Error Redirect ( 2>/dev/null )',
            plainMeaning:
              'Channel 2 is Linux’s error channel. Sending it to /dev/null hides all "Permission denied" spam so only clean results appear.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Pipes & Redirects Are Every Hacker & Defender’s Daily Superpower',
        whyItMattersSimple:
          'In real life and on TryHackMe/HTB boxes, nobody hands you a clean 3-line file. You face 50,000-line web server logs, massive Nmap scans, and noisy permission errors. Without pipes (`|`) and `grep`, finding a single leaked password or spotting which IP address is brute-forcing a server is like searching a haystack blindfolded. With a 1-line pipeline, you crunch 50,000 lines down to the exact answer in 0.05 seconds!',
        whyItMattersTechnical:
          'Both offensive enumeration and defensive log triage (SIEM-less incident response) depend on composable text streams. Piping allows operators to chain pattern extraction (`grep`), field tokenization (`cut`), frequency analysis (`sort | uniq -c | sort -nr`), and stderr suppression (`2>/dev/null`) on live systems without installing external dependencies.',
        topTargets: [
          {
            artifact: '10,000-Line Web & Auth Logs (/var/log/auth.log, access.log)',
            locationExample: 'grep "Failed" auth.log | cut -d " " -f 11 | sort | uniq -c',
            hackerUse: 'Finds accidentally logged tokens, debug URLs (`?FLAG_TOKEN=`), or admin usernames inside server logs.',
            defenderFix: 'Instantly extracts and counts the top attacker IP addresses trying to brute-force SSH or `/login.php`.'
          },
          {
            artifact: 'Noisy Nmap Scans & Open Port Lists',
            locationExample: 'grep "open" scan.nmap | cut -d "/" -f 1 > open_ports.txt',
            hackerUse: 'Filters out hundreds of closed ports and saves a clean list of open port numbers into a file for follow-up attacks.',
            defenderFix: 'Audits exposed host services across subnets and diffs open port baselines over time.'
          },
          {
            artifact: 'Hardcoded Passwords Across Web Application Code',
            locationExample: 'grep -rnI "DB_PASS" /var/www/ 2>/dev/null',
            hackerUse: 'Scans hundreds of PHP/Python/Node files at once for cleartext database credentials while muting unreadable folders.',
            defenderFix: 'Sweeps code repositories and production web roots for accidental secret leaks before attackers find them.'
          },
          {
            artifact: 'Privilege Escalation SUID & Capability Sweeps',
            locationExample: 'find / -perm -4000 2>/dev/null | wc -l',
            hackerUse: 'Uses `2>/dev/null` to mute thousands of "Permission denied" errors from `/proc` and `/root` so vulnerable SUID binaries pop right out.',
            defenderFix: 'Monitors unexpected additions to privileged binaries by comparing piped output against a known-good list.'
          }
        ]
      },
      visualModel: {
        title: 'Interactive Factory Assembly Line: Watch Raw Logs Transform Through a 4-Stage Pipe',
        type: 'os-layers',
        subtitleSimple:
          'Click each station along the conveyor belt below to watch raw, messy server logs get filtered by `grep`, sliced by `cut`, deduplicated by `sort | uniq -c`, and saved with `>`.',
        subtitleTechnical:
          'Trace standard stream transformations (`stdout -> stdin`) across a four-stage POSIX pipeline and file descriptor redirection.',
        steps: [
          {
            id: 'mod5-step-1',
            label: 'Station 1: Filter Relevant Lines with grep',
            actor: 'grep "401" web_access.log',
            simpleDesc:
              'We start with a messy web log full of normal visitors (`200 OK`) and failed login attacks (`401 Unauthorized`). Passing the file through `grep "401"` throws away every normal line and keeps ONLY the lines containing `401`!',
            technicalDesc:
              '`grep` reads `web_access.log` line-by-line, evaluates the substring pattern `"401"`, and writes matching lines to `stdout` (`fd 1`).',
            packetOrCommandPreview:
              'RAW INPUT (7 lines)  ---[ grep "401" ]--->  FILTERED OUTPUT (Only matching lines):\n10.10.14.99 - POST /login.php 401 Unauthorized (user=admin)\n10.10.14.99 - POST /login.php 401 Unauthorized (user=admin)'
          },
          {
            id: 'mod5-step-2',
            label: 'Station 2: Slice Out Just the IP Column with | cut',
            actor: '... | cut -d " " -f 1',
            simpleDesc:
              'Next, we snap a Pipe (`|`) onto the end of `grep` and feed those lines into `cut -d " " -f 1`. This tells Linux: "Use a space (`" "`) as the column divider (`-d`), and slice out only Field #1 (`-f 1`)—the IP address!"',
            technicalDesc:
              'The pipe (`|`) routes `grep`’s `stdout` into `cut`’s `stdin`. `cut` tokenizes each line on the space delimiter (`0x20`) and emits field index 1.',
            packetOrCommandPreview:
              'FROM GREP  ---[ | cut -d " " -f 1 ]--->  SLICED COLUMN #1 (Just the IPs):\n10.10.14.99\n10.10.14.99\n192.168.1.10'
          },
          {
            id: 'mod5-step-3',
            label: 'Station 3: Deduplicate & Count with | sort | uniq -c',
            actor: '... | sort | uniq -c',
            simpleDesc:
              'Why read the same IP 500 times? First we pipe into `sort` so identical IPs stand right next to each other (because `uniq` only spots neighbors!). Then we pipe into `uniq -c` to merge duplicates and print an exact count (`-c`)!',
            technicalDesc:
              '`uniq` requires sorted input to collapse adjacent identical records. Adding `-c` prefixes each unique record with its occurrence frequency; `wc -l` can follow to count total unique actors.',
            packetOrCommandPreview:
              'FROM CUT  ---[ | sort | uniq -c ]--->  COUNTED SUMMARY:\n      2 10.10.14.99\n      1 192.168.1.10'
          },
          {
            id: 'mod5-step-4',
            label: 'Station 4: Save to Disk ( > / >> ) & Mute Errors ( 2>/dev/null )',
            actor: 'Output & Error Redirection',
            simpleDesc:
              'Finally, where does the output go? By default it prints on your screen (Channel 1). Adding `> report.txt` saves it into a new file (erasing any old `report.txt`). Adding `>> report.txt` tacks it onto the bottom without erasing! And `2>/dev/null` silences Channel 2 (error messages).',
            technicalDesc:
              'Redirection rebinds file descriptors: `1>` (or `>`) truncates and writes `stdout` to disk; `1>>` (or `>>`) appends `stdout`; `2>/dev/null` discards `stderr` messages.',
            packetOrCommandPreview:
              '• command > notes.txt        (OVERWRITES notes.txt with new output)\n• command >> notes.txt       (APPENDS to bottom of notes.txt safely)\n• command 2>/dev/null        (MUTES Channel 2 "Permission denied" errors)'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Search Inside a Folder for a Secret Keyword & Mute Error Noise',
          fullCommand: 'grep -rn "FLAG_TOKEN" /var/log/ 2>/dev/null',
          summarySimple:
            'Searches inside every file in `/var/log/` (`-r`), prints the exact filename and line number (`-n`) where `FLAG_TOKEN` appears, and throws away any "Permission denied" errors (`2>/dev/null`).',
          summaryTechnical:
            'Recursively (`-r`) searches `/var/log/` for pattern `"FLAG_TOKEN"`, prefixing 1-based line numbers (`-n`) while redirecting `stderr` (`fd 2`) to `/dev/null`.',
          sampleOutput:
            '/var/log/web_access.log:5:10.10.14.99 - GET /api/debug?FLAG_TOKEN=flag{pipes_and_grep_wizard_05} 200 OK',
          tokens: [
            {
              part: 'grep',
              role: 'command',
              simpleMeaning: 'Searches inside files and prints only the lines that match your search word.',
              technicalMeaning: 'Pattern-matching utility scanning input streams for regular expressions.'
            },
            {
              part: '-rn',
              role: 'flag',
              simpleMeaning: 'Combines two switches: "-r" (Recursive — check inside all subfolders too) and "-n" (Line Number — show which line the hit is on).',
              technicalMeaning: 'Enables recursive directory descent (`-r`) and line-number output prefixing (`-n`).'
            },
            {
              part: '"FLAG_TOKEN"',
              role: 'argument',
              simpleMeaning: 'The exact clue word or password pattern you are hunting for inside the files.',
              technicalMeaning: 'Target search string / regular expression pattern.'
            },
            {
              part: '/var/log/',
              role: 'argument',
              simpleMeaning: 'The folder path where grep should look (here, Linux’s system log directory).',
              technicalMeaning: 'Target directory path for recursive search.'
            },
            {
              part: '2>/dev/null',
              role: 'operator',
              simpleMeaning: 'Routes Channel 2 (error messages from root-only log files) into the `/dev/null` black hole so your screen stays clean.',
              technicalMeaning: 'Redirects `stderr` (`fd 2`) to the null character device.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Build a 4-Stage Pipe Assembly Line to Extract & Count Unique IP Addresses',
          fullCommand: 'cat /var/log/web_access.log | cut -d " " -f 1 | sort | uniq -c',
          summarySimple:
            'Reads the web log, slices out Column #1 (the IP address before the first space), sorts the IPs so twins stand together, and merges duplicates while counting how many requests each IP made!',
          summaryTechnical:
            'Streams `web_access.log` through a 4-stage pipeline: field tokenization on space delimiter (`cut`), lexicographical ordering (`sort`), and run-length frequency aggregation (`uniq -c`).',
          sampleOutput:
            '      4 10.10.14.99\n      1 192.168.1.10\n      1 192.168.1.14\n      1 192.168.1.22',
          tokens: [
            {
              part: 'cat /var/log/web_access.log',
              role: 'command',
              simpleMeaning: 'Reads all lines from the web log file and sends them onto the conveyor belt.',
              technicalMeaning: 'Writes the file contents to standard output (`fd 1`).'
            },
            {
              part: '|',
              role: 'operator',
              simpleMeaning: 'The Pipe! Connects the output of `cat` directly into the input of `cut`.',
              technicalMeaning: 'Anonymous kernel pipe coupling left `stdout` to right `stdin`.'
            },
            {
              part: 'cut -d " " -f 1',
              role: 'command',
              simpleMeaning: 'Splits each line at every space (`-d " "`) and keeps ONLY the 1st piece (`-f 1`), which is the visitor IP address.',
              technicalMeaning: 'Extracts field 1 using ASCII space (`0x20`) as field delimiter.'
            },
            {
              part: '| sort',
              role: 'command',
              simpleMeaning: 'Pipes the list of IPs into `sort` so identical IPs are grouped side-by-side (required before running `uniq`!).',
              technicalMeaning: 'Orders input lines so identical strings become adjacent.'
            },
            {
              part: '| uniq -c',
              role: 'command',
              simpleMeaning: 'Removes duplicate neighboring lines and prints a count (`-c`) of how many times each IP appeared.',
              technicalMeaning: 'Collapses adjacent duplicate lines and prepends occurrence counts.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Clean an Nmap Scan, Count Open Hosts, & Append Results to Your Loot File',
          fullCommand: 'grep "open" /var/log/nmap_quick.gnmap | cut -d " " -f 2 >> loot_ips.txt',
          summarySimple:
            'Finds only the lines in an Nmap scan that have `"open"` ports, slices out Column #2 (the IP address), and safely appends (`>>`) the live target IP to the bottom of `loot_ips.txt` without erasing your previous notes!',
          summaryTechnical:
            'Filters greppable Nmap output (`.gnmap`) for open port records, extracts the host IPv4 field (`-f 2`), and appends (`O_APPEND` via `>>`) to `loot_ips.txt`.',
          sampleOutput:
            '(Saved to loot_ips.txt):\n10.10.10.5',
          tokens: [
            {
              part: 'grep "open" /var/log/nmap_quick.gnmap',
              role: 'command',
              simpleMeaning: 'Filters the Nmap scan file so only machines with at least one "open" port door are kept.',
              technicalMeaning: 'Matches lines containing `"open"` in greppable Nmap output.'
            },
            {
              part: '|',
              role: 'operator',
              simpleMeaning: 'Feeds the matching Nmap lines down the assembly line into `cut`.',
              technicalMeaning: 'IPC pipe operator.'
            },
            {
              part: 'cut -d " " -f 2',
              role: 'command',
              simpleMeaning: 'Uses spaces as dividers (`-d " "`) and grabs Word #2 (`-f 2`), which in Nmap `.gnmap` format is the IP address right after "Host:".',
              technicalMeaning: 'Extracts the second space-delimited token (`10.10.10.5`).'
            },
            {
              part: '>>',
              role: 'operator',
              simpleMeaning: 'The Safe Append Redirect! Adds the output to the bottom of a file WITHOUT erasing what was already inside (unlike single `>` which overwrites!).',
              technicalMeaning: 'Redirects `stdout` in append mode (`O_WRONLY | O_CREAT | O_APPEND`).'
            },
            {
              part: 'loot_ips.txt',
              role: 'argument',
              simpleMeaning: 'The filename where your cleaned target IP list gets saved.',
              technicalMeaning: 'Destination file path for redirected standard output.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod5-annot-1',
          title: 'Walkthrough 1: How `cut -d ":" -f 1,7` Slices Usernames & Shells Out of `/etc/passwd`',
          command: 'head -n 3 /etc/passwd | cut -d ":" -f 1,7',
          contextSimple:
            'In Linux, `/etc/passwd` separates columns with colons (`:`). Look how piping into `cut -d ":" -f 1,7` strips away the clutter and shows ONLY Column 1 (Username) and Column 7 (Login Shell)!',
          contextTechnical:
            'Tokenizes colon-delimited passwd records (`-d ":"`) and projects fields 1 (account name) and 7 (login shell binary) to identify interactive shell users.',
          lines: [
            {
              line: 'root:/bin/bash',
              annotationSimple: 'Column 1 is "root" (Super-Admin) and Column 7 is "/bin/bash" (a real interactive terminal shell!).',
              annotationTechnical: 'UID 0 account configured with an interactive `/bin/bash` login shell.'
            },
            {
              line: 'www-data:/usr/sbin/nologin',
              annotationSimple: 'Column 7 says "/usr/sbin/nologin"—meaning this web service account is blocked from normal SSH password login.',
              annotationTechnical: 'Service account restricted via `/usr/sbin/nologin` pseudo-shell.'
            },
            {
              line: 'cadet:/bin/bash',
              annotationSimple: 'Column 1 is "cadet" and Column 7 is "/bin/bash"—another real human user who can log in with a terminal!',
              annotationTechnical: 'Standard user account with interactive Bash shell access.'
            }
          ]
        },
        {
          id: 'mod5-annot-2',
          title: 'Walkthrough 2: Why `uniq` Needs `sort` First + Counting Lines with `wc -l`',
          command: 'cut -d " " -f 1 /var/log/web_access.log | sort | uniq -c | sort -nr',
          contextSimple:
            'Watch how defenders and CTF players rank the noisiest IP addresses in a web log from highest to lowest (`sort -nr`), then count total lines with `wc -l`.',
          contextTechnical:
            'Extracts client IPs, sorts lexicographically for `uniq -c` grouping, and re-sorts numerically in reverse (`sort -nr`) to surface top talkers.',
          lines: [
            {
              line: '      4 10.10.14.99',
              annotationSimple: 'Top suspect! IP `10.10.14.99` made 4 requests (including failed logins and the secret debug URL).',
              annotationTechnical: 'Highest-frequency source IP (`count = 4`) surfaced at line 1 via `-nr`.'
            },
            {
              line: '      1 192.168.1.22',
              annotationSimple: 'Normal visitor IP that only loaded 1 page.',
              annotationTechnical: 'Single-request client record.'
            },
            {
              line: '$ wc -l /var/log/web_access.log  -->  7 /var/log/web_access.log',
              annotationSimple: '`wc -l` (Word Count: Lines) tells you the log file has 7 lines total in a split second.',
              annotationTechnical: '`wc -l` counts newline bytes (`0x0A`) without rendering the file body.'
            }
          ]
        },
        {
          id: 'mod5-annot-3',
          title: 'Walkthrough 3: The Big Redirect Trap (`>` Overwrite vs `>>` Append vs `2>/dev/null`)',
          command: 'echo "port 22 open" > notes.txt && echo "port 80 open" >> notes.txt',
          contextSimple:
            'Look closely at the difference between one arrow (`>`) and two arrows (`>>`). Using one arrow by mistake on an existing file erases everything inside it!',
          contextTechnical:
            'Demonstrates `O_TRUNC` (`>`) versus `O_APPEND` (`>>`) on standard output (`fd 1`), alongside `stderr` (`fd 2`) suppression.',
          lines: [
            {
              line: '$ echo "port 22 open" > notes.txt',
              annotationSimple: 'Single `>` creates `notes.txt` (or WIPES it clean if it already existed) and writes "port 22 open".',
              annotationTechnical: 'Opens `notes.txt` with `O_TRUNC`, replacing all prior bytes.'
            },
            {
              line: '$ echo "port 80 open" >> notes.txt',
              annotationSimple: 'Double `>>` safely ADDS "port 80 open" as a second line at the bottom without losing "port 22 open"!',
              annotationTechnical: 'Opens `notes.txt` with `O_APPEND`, preserving existing content.'
            },
            {
              line: '$ grep -rn "root" /etc/ 2>/dev/null > clean_hits.txt',
              annotationSimple: 'Combines both! `2>/dev/null` throws away Channel 2 errors, while `> clean_hits.txt` saves Channel 1 hits into a file!',
              annotationTechnical: 'Splits `stderr` (`fd 2 -> /dev/null`) from `stdout` (`fd 1 -> clean_hits.txt`).'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Linux Strength Training / Log Universe & HTB: BigBang',
        platform: 'TryHackMe',
        scenarioSimple:
          'You land on a CTF server where a folder holds 400 text files and a 20,000-line log file. Opening every file with `cat` would take 3 hours! Instead, you run `grep -rn "flag{" /var/log/ 2>/dev/null` (or search for `"password"` or `"FLAG_TOKEN"`) and Linux prints the exact file, line number, and flag in half a second!',
        scenarioTechnical:
          'During CTF log analysis and post-exploitation credential hunting, recursive `grep -rnI` paired with stderr redirection (`2>/dev/null`) and pipeline field extraction (`| cut | sort | uniq`) isolates needles in massive directory trees.',
        clueToLookFor:
          'Whenever a CTF prompt mentions "analyze the logs", "find which IP attacked the server", or "a password is hidden somewhere inside `/var/`", immediately reach for `grep -rn` and pipes (`|`).',
        numberOneMistake:
          'Running `uniq` without running `sort` right before it (`sort | uniq`)! Remember: `uniq` ONLY removes duplicates if they are sitting right next to each other on back-to-back lines.',
        proTip:
          'Memorize this difference forever: `>` (one arrow) ERASES and overwrites a file; `>>` (two arrows) safely ADDS to the bottom of a file.'
      },
      lab: {
        id: 'lab-5-1',
        title: 'Log Detective Lab: Use grep & Pipes (|) on a Noisy Server Log to Pull Out the Hidden Flag',
        scenarioSimple:
          'Welcome to the Log Detective Lab! The server log `/var/log/web_access.log` is full of noisy traffic, and one line hides a leaked `FLAG_TOKEN`. Step 1: Pipe the noisy log into `grep` by running `cat /var/log/web_access.log | grep "FLAG_TOKEN"`. Step 2: Try piping the log to count unique attacker IPs (`cat /var/log/web_access.log | cut -d " " -f 1 | sort | uniq -c`) or save the hit with `> loot.txt`. Step 3: Submit the captured `flag{...}` below!',
        scenarioTechnical:
          'Log Detective Lab: Construct a POSIX pipeline (`cat /var/log/web_access.log | grep "FLAG_TOKEN"`) and optional field-extraction/redirection stages (`| cut`, `> loot.txt`) to isolate the flag from `/var/log/web_access.log`.',
        targetIp: '10.10.10.55 (Log Analysis Box)',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-pipes05',
        flagValue: 'flag{pipes_and_grep_wizard_05}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-5-1',
            label: 'Use a pipe (`|`) or `grep` on `/var/log/web_access.log`',
            checkCommandOrOutput: 'grep||'
          },
          {
            id: 'obj-5-2',
            label: 'Extract the `FLAG_TOKEN` line (or redirect `> loot.txt`)',
            checkCommandOrOutput: 'FLAG_TOKEN|loot.txt'
          },
          {
            id: 'obj-5-3',
            label: 'Submit `flag{pipes_and_grep_wizard_05}` below',
            checkCommandOrOutput: 'flag{pipes_and_grep_wizard_05}'
          }
        ],
        hints: [
          'Use a Pipe (`|`) to feed the noisy server log straight into `grep`: type `cat /var/log/web_access.log | grep "FLAG_TOKEN"` and press Enter.',
          'You can also save your filtered hit into a new file using the `>` redirect: `grep "FLAG_TOKEN" /var/log/web_access.log > loot.txt && cat loot.txt`',
          'Exact Solution: Run `cat /var/log/web_access.log | grep "FLAG_TOKEN"`. Copy `flag{pipes_and_grep_wizard_05}` and submit it in the flag box!'
        ],
        filesystem: MODULE_5_FILESYSTEM
      },
      quizQuestion: {
        question:
          '1. In a Linux command like `cat access.log | grep "admin" | wc -l`, what does the Pipe symbol (`|`) actually do?',
        options: [
          'It deletes the file on the left',
          'It acts like a factory conveyor belt, taking the output of the command on the left and feeding it directly as input into the command on the right',
          'It shuts down the network connection',
          'It comments out the rest of the line'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Each Pipe (`|`) connects the output of the left-hand command straight into the input of the right-hand command so you can snap simple tools together like LEGO bricks.'
      },
      quizQuestions: [
        {
          question:
            '1. In a Linux command like `cat access.log | grep "admin" | wc -l`, what does the Pipe symbol (`|`) actually do?',
          options: [
            'It deletes the file on the left',
            'It acts like a factory conveyor belt, taking the output of the command on the left and feeding it directly as input into the command on the right',
            'It shuts down the network connection',
            'It comments out the rest of the line'
          ],
          correctIndex: 1,
          explanation:
            'Spot on! Each Pipe (`|`) connects the output of the left-hand command straight into the input of the right-hand command so you can snap simple tools together like LEGO bricks.'
        },
        {
          question:
            '2. Why must you almost always pipe your data through `sort` BEFORE piping it into `uniq` (`sort | uniq`)?',
          options: [
            'Because `uniq` only spots and merges duplicate lines when they are sitting right next to each other on adjacent lines',
            'Because Linux crashes if you run `uniq` by itself',
            'Because `sort` encrypts the file first',
            'Because `uniq` only works on Windows'
          ],
          correctIndex: 0,
          explanation:
            'Exactly right! `uniq` compares each line only to the line immediately above it. Running `sort` first groups identical lines together so `uniq` can merge all of them.'
        },
        {
          question:
            '3. What is the critical difference between a single redirect arrow (`> notes.txt`) and a double redirect arrow (`>> notes.txt`)?',
          options: [
            'There is no difference; both do the exact same thing',
            'Single `>` ERASES and overwrites `notes.txt` with the new output, while double `>>` safely ADDS the new output to the bottom of `notes.txt`',
            'Double `>>` runs twice as fast',
            'Single `>` sends files over the internet'
          ],
          correctIndex: 1,
          explanation:
            'Never forget this one! Single `>` overwrites the entire file from scratch, whereas double `>>` appends new lines to the end of the file safely.'
        },
        {
          question:
            '4. If a line in `/etc/passwd` looks like `cadet:x:1000:1000:Cadet:/home/cadet:/bin/bash`, which command slices out ONLY the username (`cadet`, Column 1)?',
          options: [
            'cut -d ":" -f 1 /etc/passwd',
            'wc -l /etc/passwd',
            'ping -c 1 /etc/passwd',
            'chmod +x /etc/passwd'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! `-d ":"` tells `cut` that columns are separated by colons (`:`), and `-f 1` grabs Field #1 (the username).'
        }
      ]
    }
  ]
};
