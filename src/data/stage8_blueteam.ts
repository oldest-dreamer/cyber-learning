import { ModuleItem, StageItem, VirtualFileNode } from '../types/academy';

const MODULE_21_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'soc_briefing.txt': {
            name: 'soc_briefing.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=== BLUE TEAM INCIDENT BRIEFING (MODULE 21) ===',
              'Alert: Suspicious activity detected against forge-srv.',
              '1. Inspect /var/log/auth.log for SSH failures & sudo privilege escalation.',
              '2. Inspect /var/log/apache2/access.log for HTTP 200 data exposure.',
              '3. Use the Interactive Simulated Log Viewer above or grep in this terminal!'
            ].join('\n')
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
          'auth.log': {
            name: 'auth.log',
            type: 'file',
            permissions: '-rw-r-----',
            owner: 'root',
            content: [
              'Dec 09 03:14:19 forge-srv sshd[4188]: Failed password for root from 10.10.99.77 port 54318 ssh2',
              'Dec 09 03:14:20 forge-srv sshd[4190]: Failed password for invalid user admin from 10.10.99.77 port 54319 ssh2',
              'Dec 09 03:14:22 forge-srv sshd[4192]: Failed password for invalid user backup from 10.10.99.77 port 54321 ssh2',
              'Dec 09 03:16:02 forge-srv sudo: www-data : TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh ; -quit'
            ].join('\n')
          },
          apache2: {
            name: 'apache2',
            type: 'dir',
            permissions: 'drwxr-xr-x',
            owner: 'root',
            children: {
              'access.log': {
                name: 'access.log',
                type: 'file',
                permissions: '-rw-r-----',
                owner: 'root',
                content: [
                  '10.10.14.5 - - [09/Dec/2026:03:12:01 +0000] "GET /index.html HTTP/1.1" 200 4120 "Mozilla/5.0"',
                  '10.10.99.77 - - [09/Dec/2026:03:14:40 +0000] "GET /admin-backup.zip HTTP/1.1" 404 162 "gobuster/3.6"',
                  '10.10.99.77 - - [09/Dec/2026:03:14:41 +0000] "GET /config.old HTTP/1.1" 404 162 "gobuster/3.6"',
                  '10.10.99.77 - - [09/Dec/2026:03:15:04 +0000] "GET /view.php?file=../../../../etc/passwd HTTP/1.1" 200 1842 "curl/8.5.0" [ALERT_TOKEN: flag{blue_team_log_detective_21}]',
                  '10.10.99.77 - - [09/Dec/2026:03:15:18 +0000] "GET /backups/db_dump_2026.sql.gz HTTP/1.1" 200 9482100 "curl/8.5.0"'
                ].join('\n')
              }
            }
          }
        }
      }
    }
  }
};

const MODULE_22_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'capture_summary.pcap.txt': {
            name: 'capture_summary.pcap.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=== WIRESHARK / TCPDUMP PACKET CAPTURE SUMMARY ===',
              'No.  Time      Source         Destination    Protocol  Length  Info',
              '101  00:01.02  10.10.14.5     10.10.250.12   DNS       74      Standard query A portal.cyberforge.local',
              '102  00:01.05  10.10.14.5     10.10.250.12:443 TLSv1.3 517     Application Data [ENCRYPTED PAYLOAD]',
              '205  00:14.10  10.10.99.77    10.10.250.12:80  HTTP    312     GET /login.php?user=admin&pass=Summer2026! [PLAINTEXT EXPOSED!]',
              '401  00:45.00  10.10.250.12   8.8.8.8:53     DNS       82      Standard query A c2-beacon.bad.local',
              '402  00:45.01  10.10.250.12   10.10.99.77:4444 TCP     66      51892 -> 4444 [SYN] Reverse Shell Beacon (60x/min)',
              '403  00:45.02  10.10.250.12   10.10.99.77:4444 TCP     148     [PSH, ACK] Beacon Flag: flag{packet_traffic_analyst_22}'
            ].join('\n')
          }
        }
      }
    }
  }
};

export const STAGE8_MODULE_21: ModuleItem = {
  id: 'mod-21',
  stageId: 'stage-8',
  number: 21,
  title: 'Module 21: Reading Linux & Web Logs Like a Detective',
  summary:
    'Dissect /var/log/auth.log and web access logs field-by-field and spot Unauthorized Access, Unusual Service Activity, and Data Exposure in the Simulated Log Viewer.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-21-1',
      moduleId: 'mod-21',
      number: '21.1',
      title: 'Reading Linux & Web Logs Like a Detective (/var/log/auth.log & access.log)',
      subtitle:
        'Every Nmap scan, Gobuster sweep, LFI attempt, and sudo privilege escalation you learned in Stages 2–5 leaves a permanent footprint in Linux log files. Learn to read those footprints field-by-field.',
      estimatedMinutes: 25,
      xp: 450,
      analogy: {
        objectTitle: 'The Building Security Camera & Lobby Sign-In Ledger',
        simpleStory:
          'Imagine an office building with two automatic ledgers at the front desk. Ledger #1 (`/var/log/auth.log`) records every time someone tries a keycard at the employee door (SSH Port 22) or opens the master key safe (`sudo`). Ledger #2 (`/var/log/apache2/access.log`) records every visitor who walks into the public store (Port 80/443), which aisle they asked for (`GET /index.html`), and whether the clerk handed them a box (`200 OK` + box weight in bytes) or told them the aisle doesn\'t exist (`404 Not Found`).',
        technicalStory:
          'Linux centralizes security telemetry under `/var/log/`. Authentication events generated by PAM, `sshd`, and `sudo` are written via `rsyslog`/`journald` to `/var/log/auth.log` (Debian/Ubuntu) or `/var/log/secure` (RHEL). Web servers write HTTP request telemetry in Combined Log Format to `/var/log/apache2/access.log` or `/var/log/nginx/access.log`, capturing source IP, timestamp, request URI, HTTP status code, byte count, and `User-Agent`.',
        mappings: [
          {
            realWorld: 'Time stamp on the security camera tape',
            cyberTerm: 'Timestamp (Dec 09 03:14:22)',
            plainMeaning:
              'Shows the exact second an event happened. Seeing 50 events inside 2 seconds immediately tells you an automated script (not a human) is running.'
          },
          {
            realWorld: 'Caller ID / License plate in the parking lot',
            cyberTerm: 'Source IP (10.10.99.77)',
            plainMeaning:
              'The network address of the computer that sent the request. If one IP triggers 200 errors in a row, that IP is scanning your server.'
          },
          {
            realWorld: 'Employee Door & Master Safe Ledger',
            cyberTerm: '/var/log/auth.log',
            plainMeaning:
              'Records every SSH login success/failure (`sshd`) and every `sudo` command executed on the Linux server.'
          },
          {
            realWorld: 'Storefront Visitor & Receipt Ledger',
            cyberTerm: 'Web Access Log + Status Code + Bytes',
            plainMeaning:
              'Records every web URL requested (`GET /...`), the HTTP status code (`200` = delivered, `404` = missing, `403` = blocked), and how many bytes of data were sent back.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Every Red Team Command Creates a Blue Team Log Line',
        whyItMattersSimple:
          'Now that you know how attackers use `gobuster`, LFI (`../../../../etc/passwd`), and `sudo find`, look at the flip side! When an attacker runs `gobuster`, the server\'s `/var/log/apache2/access.log` fills up with hundreds of `404` lines per second. When an attacker finds a real file or exploits LFI, that log line switches from `404` to `200 OK`! That is why defenders filter logs by `200` after a `404` storm to see what the attacker actually stole.',
        whyItMattersTechnical:
          'Correlating `/var/log/apache2/access.log` with `/var/log/auth.log` reconstructs the full kill chain: (1) Reconnaissance/Enumeration (`404` burst with scanner User-Agent), (2) Exploitation/Data Exposure (`200 OK` on traversal or backup URIs with non-trivial response byte sizes), and (3) Post-Exploitation/Privilege Escalation (`sudo:` entries for service accounts like `www-data` in `/var/log/auth.log`).',
        topTargets: [
          {
            artifact: 'Pattern 1: Unauthorized Access Attempts',
            locationExample: '/var/log/auth.log & access.log',
            hackerUse:
              'Running password sprays over SSH or brute-forcing hidden directories with `gobuster` and `ffuf`.',
            defenderFix:
              'Spot rapid bursts of `"Failed password"` or `401/403/404` status codes from a single source IP and automatically block that IP with `fail2ban` or `ufw deny`.'
          },
          {
            artifact: 'Pattern 2 & 3: Unusual Service Activity & Data Exposure',
            locationExample: 'Status 200 + Large Bytes / sudo www-data',
            hackerUse:
              'Reading `/etc/passwd` via LFI (`200 OK`), downloading `.sql.gz` backups, or running `sudo /usr/bin/find` as `www-data`.',
            defenderFix:
              'Alert immediately whenever a web request contains `../` with Status `200`, or whenever a non-human service account (`www-data`, `mysql`) executes `sudo` or `/bin/sh`.'
          }
        ]
      },
      visualModel: {
        title: 'How a Blue Team Detective Reconstructs an Attack From Raw Logs',
        type: 'http-inspector',
        subtitleSimple:
          'Click through the 4 investigation steps below, then use the interactive Simulated Log Viewer right underneath to filter the live incident logs yourself!',
        subtitleTechnical:
          'SOC incident triage workflow: field normalization, brute-force/enumeration detection, HTTP 200 exfiltration verification, and PAM/sudo privilege escalation correlation.',
        steps: [
          {
            id: 'mod21-step-1',
            label: '1. Dissect the Log Fields (Who, When, What, Result)',
            actor: 'Field-by-Field Parsing',
            simpleDesc:
              'Never try to read a 10,000-line log file from top to bottom. Break a single line into 4 pieces: Timestamp (When), Source IP (Who), Action/URL (What they asked for), and Status Code/Bytes (Did it work?).',
            technicalDesc:
              'Parse syslog headers (`Timestamp`, `Hostname`, `Daemon[PID]`) and HTTP Combined Log fields (`$remote_addr`, `$request`, `$status`, `$body_bytes_sent`, `$http_user_agent`).',
            packetOrCommandPreview:
              '[Web Access Log Anatomy]\n10.10.99.77 | [09/Dec/2026:03:15:04] | "GET /view.php?file=../../../../etc/passwd" | 200 | 1842 bytes'
          },
          {
            id: 'mod21-step-2',
            label: '2. Spot Pattern #1: Unauthorized Access Attempts',
            actor: 'Brute-Force & 404 Bursts',
            simpleDesc:
              'Look for noisy knocking: 5+ `"Failed password"` lines in `/var/log/auth.log` or dozens of `404 Not Found` lines in `access.log` within a few seconds from one IP address (`10.10.99.77`).',
            technicalDesc:
              'Identify high-velocity authentication failures in `auth.log` and forced-browsing `404` clusters in `access.log` (often tagged with `gobuster` or `ffuf` User-Agents).',
            packetOrCommandPreview:
              'Dec 09 03:14:19 forge-srv sshd[4188]: Failed password for root from 10.10.99.77\n10.10.99.77 - - [03:14:40] "GET /admin-backup.zip HTTP/1.1" 404 162 "gobuster/3.6"'
          },
          {
            id: 'mod21-step-3',
            label: '3. Spot Pattern #2: Data Exposure (The 200 OK Pivot)',
            actor: 'Exfiltration Confirmation',
            simpleDesc:
              'Once you know the attacker\'s IP (`10.10.99.77`), filter `access.log` for that IP + Status `200`. That shows you which requests actually SUCCEEDED and how many bytes of data leaked!',
            technicalDesc:
              'Pivot on the suspect IP and filter for `HTTP 200` responses with suspicious URI parameters (`../`) or large `$body_bytes_sent` values (`.sql.gz`, `.bak`).',
            packetOrCommandPreview:
              '10.10.99.77 - - [03:15:04] "GET /view.php?file=../../../../etc/passwd HTTP/1.1" 200 1842\n10.10.99.77 - - [03:15:18] "GET /backups/db_dump_2026.sql.gz HTTP/1.1" 200 9482100'
          },
          {
            id: 'mod21-step-4',
            label: '4. Spot Pattern #3: Unusual Service Activity',
            actor: 'Service Account PrivEsc',
            simpleDesc:
              'Check `/var/log/auth.log` for service accounts like `www-data` running `sudo` or spawning `/bin/sh` as `USER=root`. Web servers should never run interactive root shells!',
            technicalDesc:
              'Audit `sudo:` log records in `/var/log/auth.log` for non-interactive service UIDs (`www-data`) invoking GTFOBins binaries (`find`, `vim`, `python3`) under `USER=root`.',
            packetOrCommandPreview:
              'Dec 09 03:16:02 forge-srv sudo: www-data : PWD=/var/www/html ; USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh ; -quit'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Filter /var/log/auth.log for Failed SSH Logins',
          fullCommand: 'grep "Failed password" /var/log/auth.log',
          summarySimple:
            'Searches the Linux authentication log and prints only the lines where someone typed a wrong SSH password.',
          summaryTechnical:
            'Filters `/var/log/auth.log` for PAM/sshd authentication failure strings.',
          sampleOutput: [
            'Dec 09 03:14:19 forge-srv sshd[4188]: Failed password for root from 10.10.99.77 port 54318 ssh2',
            'Dec 09 03:14:20 forge-srv sshd[4190]: Failed password for invalid user admin from 10.10.99.77 port 54319 ssh2'
          ].join('\n'),
          tokens: [
            {
              part: 'grep',
              role: 'command',
              simpleMeaning: 'Searches a file and prints only matching lines.',
              technicalMeaning: 'Pattern search utility.'
            },
            {
              part: '"Failed password"',
              role: 'argument',
              simpleMeaning: 'The exact phrase written by sshd whenever an SSH password attempt fails.',
              technicalMeaning: 'Target search string in syslog auth records.'
            },
            {
              part: '/var/log/auth.log',
              role: 'argument',
              simpleMeaning: 'The Linux log file where all SSH and sudo events are recorded.',
              technicalMeaning: 'Path to the Debian/Ubuntu authentication log.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Spot Unusual Service Activity (sudo Commands in auth.log)',
          fullCommand: 'grep "sudo:" /var/log/auth.log',
          summarySimple:
            'Pulls out every line where an account used `sudo` to run a command as `root`—instantly catching `www-data` escalating privileges!',
          summaryTechnical:
            'Extracts `sudo` facility entries from `/var/log/auth.log`, revealing caller UID, working directory (`PWD`), target user (`USER=root`), and `COMMAND`.',
          sampleOutput:
            'Dec 09 03:16:02 forge-srv sudo: www-data : TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh ; -quit',
          tokens: [
            {
              part: 'grep',
              role: 'command',
              simpleMeaning: 'Searches for matching lines.',
              technicalMeaning: 'Regular expression search tool.'
            },
            {
              part: '"sudo:"',
              role: 'argument',
              simpleMeaning: 'Matches log lines recorded by the sudo program.',
              technicalMeaning: 'Syslog program tag for sudo.'
            },
            {
              part: '/var/log/auth.log',
              role: 'argument',
              simpleMeaning: 'The Linux authentication log file.',
              technicalMeaning: 'Target log file.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Find Successful Data Exposure (HTTP 200) from the Attacker IP',
          fullCommand: 'grep "10.10.99.77" /var/log/apache2/access.log | grep " 200 "',
          summarySimple:
            'Finds all web requests from attacker IP `10.10.99.77` and pipes (`|`) them into a second `grep` that shows only requests that succeeded (`200 OK`).',
          summaryTechnical:
            'Chains two `grep` filters over `/var/log/apache2/access.log` to isolate HTTP 200 responses returned to suspect IP `10.10.99.77`.',
          sampleOutput: [
            '10.10.99.77 - - [09/Dec/2026:03:15:04 +0000] "GET /view.php?file=../../../../etc/passwd HTTP/1.1" 200 1842 "curl/8.5.0" [ALERT_TOKEN: flag{blue_team_log_detective_21}]',
            '10.10.99.77 - - [09/Dec/2026:03:15:18 +0000] "GET /backups/db_dump_2026.sql.gz HTTP/1.1" 200 9482100 "curl/8.5.0"'
          ].join('\n'),
          tokens: [
            {
              part: 'grep "10.10.99.77" /var/log/apache2/access.log',
              role: 'command',
              simpleMeaning: 'Pulls every web log line caused by the suspect IP address 10.10.99.77.',
              technicalMeaning: 'Filters web access log by client IP.'
            },
            {
              part: '|',
              role: 'operator',
              simpleMeaning: 'Sends those matching lines straight into the next grep command.',
              technicalMeaning: 'Standard output pipe operator.'
            },
            {
              part: 'grep " 200 "',
              role: 'command',
              simpleMeaning: 'Keeps ONLY the lines where the server returned HTTP Status 200 OK (hiding all the noisy 404 misses!).',
              technicalMeaning: 'Filters for space-delimited HTTP 200 status code.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Intro to Logs / Log Analysis',
        platform: 'TryHackMe',
        scenarioSimple:
          'In Blue Team and SOC CTF rooms, you are given a compromised Linux server\'s `/var/log/` folder and asked to find the attacker\'s IP address, the exact file they stole, and how they escalated to root.',
        scenarioTechnical:
          'Pivoting from high-noise `404` enumeration or SSH failures to isolate the attacker IP, then filtering for HTTP `200` and `sudo:` events solves 90% of introductory Blue Team log investigations.',
        clueToLookFor:
          'Always check the HTTP status code AND the response byte size right after it! An LFI attack that returns `404` or `0` bytes failed; an LFI attack that returns `200` and `1842` bytes succeeded!',
        numberOneMistake:
          'Panicking over thousands of `404 Not Found` lines from `gobuster` and missing the single `200 OK` line hidden right in the middle of them!',
        proTip:
          'Pipe `grep` into `grep " 200 "` (with spaces around `200`) so you match the HTTP status code `200` instead of accidentally matching a date like `2006` or a byte size!'
      },
      lab: {
        id: 'lab-21-1',
        title: 'Blue Team Log Investigation Drill: Auth & Web Access Forensics',
        scenarioSimple:
          'Explore the interactive Simulated Log Viewer above, then use the terminal below to inspect `/var/log/auth.log` and `/var/log/apache2/access.log` on `forge-srv`. Find the successful HTTP `200` Local File Inclusion line from `10.10.99.77` to capture `flag{blue_team_log_detective_21}`!',
        scenarioTechnical:
          'Triage `/var/log/auth.log` and `/var/log/apache2/access.log` using `grep` pipelines to identify SSH brute-forcing, `www-data` sudo abuse, and the HTTP 200 LFI exfiltration carrying the verification flag.',
        targetIp: '10.10.250.12',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'forge-srv',
        flagValue: 'flag{blue_team_log_detective_21}',
        xpReward: 450,
        objectives: [
          {
            id: 'obj-21-1',
            label: '1. Check /var/log/auth.log for failed SSH logins: grep "Failed password" /var/log/auth.log',
            checkCommandOrOutput: '10.10.99.77'
          },
          {
            id: 'obj-21-2',
            label: '2. Check /var/log/auth.log for unusual sudo activity: grep "sudo:" /var/log/auth.log',
            checkCommandOrOutput: '/usr/bin/find'
          },
          {
            id: 'obj-21-3',
            label: '3. Filter /var/log/apache2/access.log for HTTP 200 leaks from 10.10.99.77 to reveal the flag',
            checkCommandOrOutput: 'flag{blue_team_log_detective_21}'
          }
        ],
        hints: [
          'Hint 1: Run `grep "Failed password" /var/log/auth.log` to identify the attacker\'s IP address (`10.10.99.77`).',
          'Hint 2: Run `grep "sudo:" /var/log/auth.log` to see `www-data` escalating to `root` via `/usr/bin/find`.',
          'Full Solution: Run `grep "10.10.99.77" /var/log/apache2/access.log | grep " 200 "` (or check the Simulated Log Viewer above) to reveal `flag{blue_team_log_detective_21}`.'
        ],
        filesystem: MODULE_21_FILESYSTEM
      },
      quizQuestion: {
        question:
          'When reviewing a web server\'s `access.log` after a `gobuster` scan, why is filtering for HTTP Status Code `200` from the attacker\'s IP so critical?',
        options: [
          'Because `404` lines only show failed guesses, whereas Status `200` (plus a non-zero byte count) proves which hidden pages or sensitive files the server actually delivered to the attacker!',
          'Because Status `200` means the attacker was blocked by the firewall.',
          'Because Status `200` means 200 failed passwords were typed.',
          'Because Status `200` deletes the log file.'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! Scanners generate hundreds of `404` misses, so filtering by Status `200` immediately pinpoints the exact files or LFI paths that succeeded and leaked data.'
      },
      quizQuestions: [
        {
          question:
            '1. Which Linux log file records SSH login attempts (`sshd`) and `sudo` privilege escalation commands on Ubuntu/Debian servers?',
          options: [
            '/var/log/auth.log',
            '/etc/hosts',
            '/var/www/html/index.html',
            '/bin/bash'
          ],
          correctIndex: 0,
          explanation:
            '`/var/log/auth.log` is the central authentication ledger for SSH logins, failed passwords, and `sudo` command executions.'
        },
        {
          question:
            '2. You see this line in `/var/log/apache2/access.log`: `10.10.99.77 - - [09/Dec/2026:03:15:04] "GET /view.php?file=../../../../etc/passwd HTTP/1.1" 200 1842`. Which of the 3 suspicious pattern categories does this represent?',
          options: [
            'Data Exposure Pattern (a successful Local File Inclusion attack that returned 1,842 bytes of `/etc/passwd`).',
            'A normal visitor loading a CSS file.',
            'A hard drive disk space check.',
            'An encrypted SSH key exchange.'
          ],
          correctIndex: 0,
          explanation:
            'The `../../../../etc/passwd` traversal combined with HTTP status `200` and `1842` bytes returned confirms a Data Exposure event via Local File Inclusion.'
        },
        {
          question:
            '3. Why is `sudo: www-data : USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh` in `/var/log/auth.log` classified as Unusual Service Activity?',
          options: [
            'Because `www-data` is the background web server account and should never interactively run `sudo` to spawn a root shell (`/bin/sh`).',
            'Because `find` is not a real Linux command.',
            'Because `root` is not allowed to use Linux.',
            'Because `/var/www/html` is a Windows folder.'
          ],
          correctIndex: 0,
          explanation:
            'Service accounts like `www-data` only run web daemon processes. Seeing `www-data` invoke `sudo` to spawn `/bin/sh` proves an attacker gained a web foothold and escalated to `root`.'
        },
        {
          question:
            '4. How can a defender tell the difference between a human mistyping their SSH password once vs. an automated brute-force tool?',
          options: [
            'By checking the timestamps and volume: an automated tool generates dozens of `"Failed password"` lines across multiple usernames within a few seconds from the same Source IP.',
            'Automated tools only run on Sundays.',
            'Humans never use Port 22.',
            'There is no way to tell from logs.'
          ],
          correctIndex: 0,
          explanation:
            'Timestamps tell the story: sub-second bursts of failed logins across usernames like `root`, `admin`, and `backup` from a single IP are the unmistakable fingerprint of an automated brute-force tool.'
        }
      ]
    }
  ]
};

export const STAGE8_MODULE_22: ModuleItem = {
  id: 'mod-22',
  stageId: 'stage-8',
  number: 22,
  title: 'Module 22: Network Traffic Basics (Wireshark Mental Model)',
  summary:
    'Understand network packets layer-by-layer, HTTP vs. HTTPS visibility in Wireshark, DNS lookups, and how to spot port-scan bursts and reverse-shell connection spikes.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-22-1',
      moduleId: 'mod-22',
      number: '22.1',
      title: 'Network Traffic Basics: The Wireshark Mental Model, HTTP vs. HTTPS & Connection Spikes',
      subtitle:
        'What if an attacker deletes the server log files? Network packets crossing the wire cannot lie. Learn how Wireshark and tcpdump inspect packets, what HTTPS hides (and what it still reveals!), and how to spot reverse-shell spikes.',
      estimatedMinutes: 25,
      xp: 450,
      analogy: {
        objectTitle: 'The Transparent Postcard (HTTP) vs. The Locked Steel Briefcase (HTTPS) on a Highway',
        simpleStory:
          'Think of network traffic as delivery trucks driving down a highway, and **Wireshark** as an X-ray camera mounted over the road. Every truck has a visible license plate on the outside (**IP Header**: Source IP and Destination IP) and a loading dock number (**TCP/UDP Port Header**: Port 80, 443, 53, or 4444). If the truck carries **HTTP (Port 80)**, the cargo is a transparent glass postcard—anyone running Wireshark can read the exact URL, form inputs, and passwords inside! If the truck carries **HTTPS (Port 443)**, the cargo is locked inside an encrypted steel briefcase: Wireshark CANNOT read the password inside, accomplished via TLS encryption, but Wireshark CAN still see the truck\'s license plates (IPs), the DNS phonebook lookup that happened right before (`portal.cyberforge.local`), and how many trucks per minute are driving to a suspicious port!',
        technicalStory:
          'Packet analyzers (`tcpdump`, `Wireshark`) capture raw frames off a network interface (`eth0`, `tun0`) in `.pcap` format. Each packet encapsulates layers: Layer 3 IPv4/IPv6 headers (`src_ip`, `dst_ip`), Layer 4 transport headers (`TCP`/`UDP` source/destination ports and flags like `SYN`, `ACK`, `PSH`), and Layer 7 application payloads. While TLS 1.3 (`HTTPS`) encrypts the Layer 7 HTTP payload, metadata remains visible on the wire: preceding UDP/53 DNS queries, TLS SNI (Server Name Indication), 5-tuple connection flows, packet sizes, and periodic C2 beaconing intervals.',
        mappings: [
          {
            realWorld: 'Shipping envelope with From/To addresses & Dock #',
            cyberTerm: 'Packet Header (IP + TCP/UDP Port)',
            plainMeaning:
              'The outside label of every network packet showing Source IP, Destination IP, Source Port, Destination Port, and TCP flags (`[SYN]`, `[ACK]`). Always visible, even with HTTPS!'
          },
          {
            realWorld: 'Transparent glass postcard inside the envelope',
            cyberTerm: 'HTTP Payload (Port 80 Plaintext)',
            plainMeaning:
              'Unencrypted web traffic. In Wireshark, you can right-click an HTTP packet, choose "Follow TCP Stream", and read every password, cookie, and HTML line in plain English.'
          },
          {
            realWorld: 'Locked steel briefcase inside the envelope',
            cyberTerm: 'HTTPS / TLS Payload (Port 443 Encrypted)',
            plainMeaning:
              'Encrypted web traffic. The payload inside shows up as scrambled unreadable bytes (`Application Data`), protecting passwords on the wire—though the IP addresses and packet timing are still visible.'
          },
          {
            realWorld: 'Asking Directory Assistance before dialing a number',
            cyberTerm: 'DNS Lookup Packet (UDP Port 53)',
            plainMeaning:
              'Before connecting to a domain name (like `c2-beacon.bad.local`), a computer almost always sends an unencrypted DNS query on Port 53 asking "What IP address owns this name?"'
          },
          {
            realWorld: 'A metronome ticking 60 times every minute to Port 4444',
            cyberTerm: 'Connection Spike / Reverse Shell Beacon',
            plainMeaning:
              'When an infected server calls back to an attacker\'s Netcat listener (`10.10.99.77:4444`) or C2 server at fixed intervals, it creates an unmistakable outbound connection spike in packet captures.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Network Captures (.pcap) Are the Ultimate Truth',
        whyItMattersSimple:
          'If an attacker gains `root` on a Linux server, they might try to edit or delete `/var/log/auth.log` to cover their tracks. That is why defenders also capture network traffic outside the server using `tcpdump` and inspect `.pcap` files in Wireshark! Even if an attacker erases a log file on disk, they cannot erase the packets that already traveled across the network wire.',
        whyItMattersTechnical:
          'On Linux, `tcpdump -i eth0 -w capture.pcap` records raw network frames directly from the kernel packet filter (`libpcap`). In CTF forensics challenges, analyzing `.pcap` files reveals plaintext credentials transmitted over Port 21 (FTP) or Port 80 (HTTP), DNS exfiltration queries on UDP/53, Nmap `SYN` scan sweeps, and outbound reverse-shell sessions.',
        topTargets: [
          {
            artifact: 'HTTP vs. HTTPS Visibility on the Wire',
            locationExample: 'Port 80 (Cleartext) vs. Port 443 (TLS)',
            hackerUse:
              'In CTF packet analysis rooms, attackers/players filter Wireshark for `http.request` or `ftp` to pluck plaintext usernames and passwords right out of unencrypted packets.',
            defenderFix:
              'Enforce HTTPS (TLS 1.3) everywhere so Layer 7 payloads are encrypted, and monitor DNS queries (`udp.port == 53`) and outbound IP/port flows even when traffic is encrypted.'
          },
          {
            artifact: 'Repeated Connection Spikes (Scans & Beacons)',
            locationExample: 'TCP [SYN] Floods & Outbound Port 4444',
            hackerUse:
              'Running `nmap -p-` sends 65,535 TCP `[SYN]` packets in seconds; running a reverse shell keeps a persistent outbound TCP socket open to an unusual high port (`4444`, `9001`).',
            defenderFix:
              'Block unauthorized outbound (egress) ports with `ufw` so a compromised web server cannot initiate outbound connections to `4444` or external C2 servers.'
          }
        ]
      },
      visualModel: {
        title: 'Inside a Network Packet: 4 Layers & What Wireshark Sees (HTTP vs. HTTPS)',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 4 layers of a packet to see what stays visible on the wire, how DNS lookups precede connections, and how connection spikes expose attacks.',
        subtitleTechnical:
          'OSI/TCP-IP packet encapsulation in Wireshark: Layer 3 IP headers, Layer 4 TCP flags/ports, UDP/53 DNS resolution, and Layer 7 Cleartext HTTP vs. Encrypted TLS payloads.',
        steps: [
          {
            id: 'mod22-step-1',
            label: '1. The Outer Envelope: IP & TCP Port Headers (Always Visible)',
            actor: 'Layer 3 (IP) & Layer 4 (TCP/UDP)',
            simpleDesc:
              'Every packet has an outer envelope that routers need to read in order to deliver it: Source IP (`10.10.250.12`), Destination IP (`10.10.99.77`), Source Port (`51892`), Destination Port (`4444`), and TCP Flags (`[SYN]`, `[ACK]`). Encryption NEVER hides this outer envelope!',
            technicalDesc:
              'The 5-tuple (`src_ip`, `dst_ip`, `src_port`, `dst_port`, `protocol`), TCP sequence/flag bits, and packet byte length are cleartext in both HTTP and HTTPS.',
            packetOrCommandPreview:
              '[Packet Outer Envelope — Always Visible in Wireshark]\nSource IP: 10.10.250.12:51892  --->  Destination IP: 10.10.99.77:4444\nProtocol: TCP  |  Flags: [SYN]  |  Length: 66 bytes'
          },
          {
            id: 'mod22-step-2',
            label: '2. HTTP (Port 80) vs. HTTPS (Port 443) Payload Visibility',
            actor: 'Layer 7 Application Payload',
            simpleDesc:
              'With HTTP (Port 80), the inner letter is completely readable (`GET /login.php?user=admin&pass=Summer2026!`). With HTTPS (Port 443), TLS encrypts the inner letter into `Application Data [Encrypted]` so eavesdroppers cannot read the URL path or password.',
            technicalDesc:
              'Port 80 transmits raw ASCII HTTP headers and body in cleartext. Port 443 negotiates a TLS session and encrypts the HTTP stream inside TLS records.',
            packetOrCommandPreview:
              '# HTTP (Port 80) in Wireshark:\nGET /login.php?user=admin&pass=Summer2026! HTTP/1.1  <-- EXPOSED IN PLAINTEXT!\n\n# HTTPS (Port 443) in Wireshark:\nTLSv1.3 Record Layer: Application Data [8f a2 91 c4 ...] <-- PAYLOAD ENCRYPTED!'
          },
          {
            id: 'mod22-step-3',
            label: '3. The DNS Lookup Trail (UDP Port 53)',
            actor: 'Domain Name Resolution',
            simpleDesc:
              'Even when malware uses HTTPS, it usually asks DNS (`Port 53`) for the IP address of its domain first (`Standard query A c2-beacon.bad.local`). Watching DNS packets tells defenders which domains a server is talking to!',
            technicalDesc:
              'Standard UDP/53 DNS `A` and `AAAA` queries transmit the requested hostname in cleartext prior to the TCP handshake.',
            packetOrCommandPreview:
              'Packet #401 [DNS UDP/53] 10.10.250.12 -> 8.8.8.8\nInfo: Standard query 0x4a1b A c2-beacon.bad.local'
          },
          {
            id: 'mod22-step-4',
            label: '4. Spotting Repeated Connection Spikes (Nmap & Reverse Shells)',
            actor: 'Traffic Pattern Anomaly Detection',
            simpleDesc:
              'Two traffic spikes jump off the screen in Wireshark: (1) Thousands of incoming `[SYN]` packets to different ports from one IP = **Nmap Port Scan**. (2) Repeated outbound traffic from your server to an external IP on Port `4444` = **Reverse Shell / C2 Beacon**!',
            technicalDesc:
              'Inbound horizontal/vertical `[SYN]` fan-out indicates port scanning; persistent or periodic egress TCP sessions to non-standard ports (`4444`) indicate reverse shell or C2 activity.',
            packetOrCommandPreview:
              'Packet #402 [TCP SYN] 10.10.250.12:51892 -> 10.10.99.77:4444 [Repeated 60x/min]\nPacket #403 [TCP PSH, ACK] 10.10.250.12 -> 10.10.99.77:4444 [Reverse Shell Stream]'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Inspect the Captured Network Packet Summary File',
          fullCommand: 'cat capture_summary.pcap.txt',
          summarySimple:
            'Displays the Wireshark / tcpdump packet capture table so you can compare DNS, HTTPS (`TLSv1.3`), plaintext HTTP (`Port 80`), and the outbound `Port 4444` spike.',
          summaryTechnical:
            'Outputs the decoded packet capture summary table from `/home/cadet/capture_summary.pcap.txt`.',
          sampleOutput: [
            '101  00:01.02  10.10.14.5     10.10.250.12   DNS       74      Standard query A portal.cyberforge.local',
            '102  00:01.05  10.10.14.5     10.10.250.12:443 TLSv1.3 517     Application Data [ENCRYPTED PAYLOAD]',
            '205  00:14.10  10.10.99.77    10.10.250.12:80  HTTP    312     GET /login.php?user=admin&pass=Summer2026! [PLAINTEXT EXPOSED!]'
          ].join('\n'),
          tokens: [
            {
              part: 'cat',
              role: 'command',
              simpleMeaning: 'Prints the packet summary file to the terminal.',
              technicalMeaning: 'Reads file to stdout.'
            },
            {
              part: 'capture_summary.pcap.txt',
              role: 'argument',
              simpleMeaning: 'The packet capture log showing DNS, HTTP, HTTPS, and TCP 4444 packets.',
              technicalMeaning: 'Exported packet summary log.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Filter the Packet Summary for Suspicious DNS Lookups',
          fullCommand: 'grep "DNS" capture_summary.pcap.txt',
          summarySimple:
            'Shows only the `DNS` packets (Port 53), immediately revealing the suspicious domain name `c2-beacon.bad.local` that our server looked up!',
          summaryTechnical:
            'Filters packet summaries for DNS protocol records to identify anomalous domain resolutions.',
          sampleOutput: [
            '101  00:01.02  10.10.14.5     10.10.250.12   DNS       74      Standard query A portal.cyberforge.local',
            '401  00:45.00  10.10.250.12   8.8.8.8:53     DNS       82      Standard query A c2-beacon.bad.local'
          ].join('\n'),
          tokens: [
            {
              part: 'grep "DNS"',
              role: 'command',
              simpleMeaning: 'Filters for lines containing DNS lookups.',
              technicalMeaning: 'Matches DNS protocol rows.'
            },
            {
              part: 'capture_summary.pcap.txt',
              role: 'argument',
              simpleMeaning: 'The packet capture summary file.',
              technicalMeaning: 'Target file.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Isolate the Outbound Port 4444 Reverse Shell Spike',
          fullCommand: 'grep "4444" capture_summary.pcap.txt',
          summarySimple:
            'Filters the packet capture for Port `4444`, pinpointing the outbound reverse shell connection spike to `10.10.99.77:4444` and revealing the lab flag!',
          summaryTechnical:
            'Isolates TCP flows targeting destination port `4444` to extract the C2 beacon stream.',
          sampleOutput: [
            '402  00:45.01  10.10.250.12   10.10.99.77:4444 TCP     66      51892 -> 4444 [SYN] Reverse Shell Beacon (60x/min)',
            '403  00:45.02  10.10.250.12   10.10.99.77:4444 TCP     148     [PSH, ACK] Beacon Flag: flag{packet_traffic_analyst_22}'
          ].join('\n'),
          tokens: [
            {
              part: 'grep "4444"',
              role: 'command',
              simpleMeaning: 'Finds every packet sent to or from Port 4444.',
              technicalMeaning: 'Filters packet summaries for port 4444.'
            },
            {
              part: 'capture_summary.pcap.txt',
              role: 'argument',
              simpleMeaning: 'The packet capture summary file.',
              technicalMeaning: 'Target packet capture summary.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Wireshark The Basics / Overpass 2 - Hacked',
        platform: 'TryHackMe',
        scenarioSimple:
          'In classic CTF rooms like "Overpass 2 - Hacked", you are handed a `.pcap` network capture of an attack that already happened. By checking HTTP requests, DNS lookups, and outbound TCP ports like `4444`, you reconstruct every command the attacker ran!',
        scenarioTechnical:
          'Using Wireshark display filters (`http`, `dns`, `tcp.port == 4444`) and "Follow TCP Stream" allows rapid extraction of cleartext credentials and reverse-shell transcripts.',
        clueToLookFor:
          'In any `.pcap` challenge, check 3 things first: (1) Unencrypted `HTTP` or `FTP` logins, (2) `DNS` domain queries, and (3) unusual high TCP ports (`4444`, `1337`, `9001`) carrying a reverse shell!',
        numberOneMistake:
          'Assuming that if traffic uses `HTTPS (Port 443)`, nothing can be learned from the packet capture—you can still see the Source/Destination IPs, packet sizes, timing spikes, and the `DNS` lookup right before it!',
        proTip:
          'In Wireshark, right-clicking a suspicious TCP packet (like on Port 80 or Port 4444) and clicking **"Follow -> TCP Stream"** reassembles the entire conversation into a single readable window!'
      },
      lab: {
        id: 'lab-22-1',
        title: 'Packet & Traffic Analyst Drill: HTTP vs. HTTPS, DNS & Port 4444 Spikes',
        scenarioSimple:
          'Use the interactive Simulated Log Viewer above and the terminal below to inspect `capture_summary.pcap.txt`. Compare the encrypted `TLSv1.3` packet against the plaintext `HTTP` packet, check the `DNS` lookups, and filter for `4444` to catch the reverse shell beacon and claim `flag{packet_traffic_analyst_22}`!',
        scenarioTechnical:
          'Analyze `capture_summary.pcap.txt` to contrast TLSv1.3 vs. cleartext HTTP payloads, identify the `c2-beacon.bad.local` DNS query, and isolate the TCP/4444 egress stream containing the flag.',
        targetIp: '10.10.250.12',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'forge-srv',
        flagValue: 'flag{packet_traffic_analyst_22}',
        xpReward: 450,
        objectives: [
          {
            id: 'obj-22-1',
            label: '1. Inspect the full packet capture summary: cat capture_summary.pcap.txt',
            checkCommandOrOutput: 'TLSv1.3'
          },
          {
            id: 'obj-22-2',
            label: '2. Filter for DNS lookups to spot the suspicious domain: grep "DNS" capture_summary.pcap.txt',
            checkCommandOrOutput: 'c2-beacon.bad.local'
          },
          {
            id: 'obj-22-3',
            label: '3. Filter for Port 4444 to catch the reverse shell spike: grep "4444" capture_summary.pcap.txt',
            checkCommandOrOutput: 'flag{packet_traffic_analyst_22}'
          }
        ],
        hints: [
          'Hint 1: Run `cat capture_summary.pcap.txt` to see all captured packets.',
          'Hint 2: Run `grep "DNS" capture_summary.pcap.txt` to see which domain names were queried on Port 53.',
          'Full Solution: Run `grep "4444" capture_summary.pcap.txt` to isolate the outbound reverse shell packets and reveal `flag{packet_traffic_analyst_22}`.'
        ],
        filesystem: MODULE_22_FILESYSTEM
      },
      quizQuestion: {
        question:
          'When analyzing network packets in Wireshark, what is the exact difference between an HTTP (Port 80) connection and an HTTPS (Port 443) connection?',
        options: [
          'HTTP sends the URL path, headers, and passwords in readable plaintext, whereas HTTPS encrypts the inner payload with TLS (though Source/Destination IPs, ports, and preceding DNS lookups remain visible).',
          'HTTPS hides the Source IP and Destination IP so routers cannot deliver the packet.',
          'HTTP is encrypted and HTTPS is plaintext.',
          'Wireshark cannot capture packets on Port 443.'
        ],
        correctIndex: 0,
        explanation:
          'Exactly! HTTPS (TLS) encrypts the inner application payload (URLs, forms, passwords), while the outer IP/Port headers and earlier UDP/53 DNS queries still travel across the network.'
      },
      quizQuestions: [
        {
          question:
            '1. Which parts of a network packet remain visible to Wireshark even when a website uses encrypted HTTPS (TLS on Port 443)?',
          options: [
            'The Source IP, Destination IP, Source/Destination TCP Ports, packet byte size, and timing intervals.',
            'The user\'s plaintext password inside the login form.',
            'Nothing; the packet becomes completely invisible to Wireshark.',
            'The contents of `/etc/shadow`.'
          ],
          correctIndex: 0,
          explanation:
            'Routers and switches must read the Layer 3 (IP) and Layer 4 (TCP Port) headers to deliver packets, so those outer headers—plus packet sizes and timing—are always visible in packet captures.'
        },
        {
          question:
            '2. Why do Blue Team analysts always check DNS packets (UDP Port 53) in a packet capture?',
          options: [
            'Because before connecting to an external server or C2 domain (like `c2-beacon.bad.local`), a machine usually sends a plaintext DNS query asking for that domain\'s IP address.',
            'Because DNS packets contain `/etc/passwd`.',
            'Because DNS encrypts hard drives.',
            'Because Port 53 is only used by SSH.'
          ],
          correctIndex: 0,
          explanation:
            'Standard DNS lookups on UDP Port 53 show the exact domain names a host resolved right before initiating an outbound TCP connection.'
        },
        {
          question:
            '3. In a packet capture, what does a sudden burst of thousands of TCP `[SYN]` packets from a single external IP to Ports 1 through 65535 on your server indicate?',
          options: [
            'An Nmap port scan (`nmap -p-`) knocking on every door to see which ports answer `[SYN, ACK]`.',
            'A normal user loading a single image.',
            'A Linux `tar` backup finishing.',
            'An SSH key being generated.'
          ],
          correctIndex: 0,
          explanation:
            'A rapid fan-out of TCP `[SYN]` packets across thousands of destination ports from one IP is the classic network signature of an Nmap port scan.'
        },
        {
          question:
            '4. Why does an outbound connection spike from your web server (`10.10.250.12`) to an external IP on TCP Port `4444` immediately raise a Reverse Shell / C2 alarm?',
          options: [
            'Because web servers are supposed to receive inbound connections on Port 80/443, not initiate persistent outbound connections to high listener ports like 4444!',
            'Because Port 4444 is the official Linux update port.',
            'Because Port 4444 is used by `chmod`.',
            'Because outbound traffic is impossible on Linux.'
          ],
          correctIndex: 0,
          explanation:
            'Remember Module 11: a Reverse Shell tricks the target server into calling OUT to the attacker\'s Netcat listener (`nc -lvnp 4444`), which shows up in packet captures as an anomalous outbound connection!'
        }
      ]
    }
  ]
};

export const STAGE8_BLUETEAM: StageItem = {
  id: 'stage-8',
  number: 8,
  title: 'Stage 8: Log Analysis & Defensive Thinking (Blue Team & Traffic Forensics)',
  tagline:
    'Read Linux and web logs field-by-field, filter live incident streams for anomalies, and master the Wireshark packet mental model.',
  status: 'active',
  modules: [STAGE8_MODULE_21, STAGE8_MODULE_22]
};
