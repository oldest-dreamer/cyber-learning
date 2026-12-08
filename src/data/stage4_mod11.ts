import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_11_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'foothold_notes.txt': {
            name: 'foothold_notes.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=================================================================',
              'MODULE 11 LAB: CATCHING A REVERSE SHELL & CRACKING A HASH',
              '=================================================================',
              '1. Start your Netcat listener on port 4444 to catch the incoming',
              '   reverse shell from Target 10.10.120.55:',
              '     nc -lvnp 4444',
              '',
              '2. Inspect the captured password hash saved in captured_hash.txt:',
              '     cat captured_hash.txt',
              '',
              '3. Crack the MD5 hash using John the Ripper and rockyou.txt:',
              '     john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt',
              '================================================================='
            ].join('\n')
          },
          'captured_hash.txt': {
            name: 'captured_hash.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: '5f4dcc3b5aa765d61d8327deb882cf99'
          },
          'shadow_sample.txt': {
            name: 'shadow_sample.txt',
            type: 'file',
            permissions: '-rw-------',
            owner: 'cadet',
            content:
              'webadmin:$6$saltsalt$8Z9X2kL1pQ0vR7mN4jH6gF3dS5aW2eR1tY8uI9oP0lK7jH5gF3dS2aQ1wE4rT6yU8iO0pL9kM8nJ7bV6cX5z.:19700:0:99999:7:::'
          },
          'rockyou.txt': {
            name: 'rockyou.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: '123456\npassword\nadmin123\niloveyou\nflag{reverse_shell_and_hash_cracker_11}'
          }
        }
      }
    }
  }
};

export const STAGE4_MODULE_11: ModuleItem = {
  id: 'mod-11',
  stageId: 'stage-4',
  number: 11,
  title: 'Module 11: Reverse Shells, Listeners & Password Hashes',
  summary:
    'Bind Shell vs. Reverse Shell ("calling them vs. making them call you"), Netcat listeners (nc -lvnp 4444), upgrading dumb shells, and Hashing vs. Encryption with john, hashcat, and rockyou.txt.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-11-1',
      moduleId: 'mod-11',
      number: '11.1',
      title: 'Reverse Shells, Netcat Listeners (`nc -lvnp`) & Cracking Password Hashes',
      subtitle:
        'Why firewalls block you from calling in—how to trick a server into calling YOU back—and how one-way password hashes are cracked with rockyou.txt.',
      estimatedMinutes: 20,
      xp: 350,
      analogy: {
        objectTitle:
          'Two Classic Analogies: The Strict Corporate Receptionist (Reverse Shell) & The Fruit Smoothie Blender (Password Hashing)',
        simpleStory:
          '**Part A — Bind Shell vs. Reverse Shell:** Imagine trying to call an employee inside a high-security bank building. The front-desk firewall receptionist blocks ALL incoming calls from strangers (**Bind Shell fails**). So what do you do? You leave a text note (via Command Injection) telling the employee inside the building: *"Hey, pick up your desk phone and call MY phone number at extension 4444!"* Because corporate firewalls let employees dial OUT freely, the call connects right to your waiting phone (`nc -lvnp 4444`)—that is a **Reverse Shell**!\n\n**Part B — Encryption vs. Hashing:** **Encryption** is like putting a letter inside a locked metal box with a key—anyone with the key can unlock it and read the original letter (Two-Way). **Hashing** is like throwing a strawberry, banana, and ice into a blender to make a smoothie (One-Way). You can NEVER "un-blend" a smoothie back into a whole strawberry! So how do password crackers like `john` and `hashcat` figure out what fruit was inside? They take a recipe book of 14 million famous passwords (`rockyou.txt`), blend each one in their own blender, and check which smoothie looks identical!',
        technicalStory:
          '**Bind vs. Reverse Shell:** Corporate and cloud stateful firewalls drop unsolicited inbound TCP `SYN` packets on arbitrary high ports, rendering Bind Shells unreachable. A Reverse Shell bypasses ingress filtering by initiating an outbound TCP connection from the compromised target (`www-data`) back to a listening socket (`nc -lvnp 4444`) on the attacker’s VPN interface (`tun0`).\n\n**Encryption vs. Hashing:** Symmetric/asymmetric encryption (`AES`, `RSA`) is a reversible bijection given the decryption key. Cryptographic hash functions (`MD5`, `SHA-256`, `bcrypt`, `SHA-512crypt`) are deterministic, one-way mathematical functions that map arbitrary-length input to a fixed-length digest. Offline cracking tools (`john`, `hashcat`) compute candidate digests from wordlists (`rockyou.txt`) and compare outputs against the target hash.',
        mappings: [
          {
            realWorld: 'You Calling Into the Target Building (Blocked by Firewall Guard)',
            cyberTerm: 'Bind Shell',
            plainMeaning:
              'The target server opens a new port door and waits for you to connect in. Almost always fails in real life because firewalls block unknown incoming connections.'
          },
          {
            realWorld: 'Tricking the Target Inside the Building into Calling YOU Back',
            cyberTerm: 'Reverse Shell',
            plainMeaning:
              'You open a waiting phone line on your own AttackBox, then tell the target server to connect OUT to your IP address—sailing right past the firewall!'
          },
          {
            realWorld: 'Waiting by Your Phone on Extension 4444 for the Target’s Call',
            cyberTerm: 'Netcat Listener (nc -lvnp 4444)',
            plainMeaning:
              'The Swiss-Army-knife networking tool (`nc`) set to Listen (`-l`), Verbose (`-v`), Numeric IPs (`-n`), on Port 4444 (`-p 4444`).'
          },
          {
            realWorld: 'Walkie-Talkie That Hangs Up If You Press Ctrl+C vs Full Keyboard Terminal',
            cyberTerm: 'Dumb Shell vs. Upgraded TTY Shell',
            plainMeaning:
              'A raw Netcat reverse shell has no arrow keys and dies if you press Ctrl+C. Running a 1-line Python `pty.spawn` upgrades it into a smart, full-featured terminal.'
          },
          {
            realWorld: 'Two-Way Locked Safe Box vs. One-Way Blender Smoothie',
            cyberTerm: 'Encryption vs. Hashing (MD5, SHA256, bcrypt)',
            plainMeaning:
              'Encrypted data can be unlocked with a key. A Hash is a one-way fingerprint that cannot be reversed—you must test words from a wordlist (`rockyou.txt`) to find a match.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Where Linux Stores Password Hashes (/etc/passwd vs /etc/shadow) & Why AttackBoxes Run Linux',
        whyItMattersSimple:
          'In the 1970s, Linux used to store everyone’s password hashes right inside `/etc/passwd`—which every user is allowed to read! Modern Linux fixed that by splitting user info into two files: `/etc/passwd` (public list of usernames and UIDs, readable by everyone) and `/etc/shadow` (the secret vault holding the actual password hashes, readable ONLY by `root`). If you ever find a readable backup of `/etc/shadow` or extract a database hash on a CTF box, you bring that hash back to your Linux AttackBox and feed it into `john` or `hashcat` with `/usr/share/wordlists/rockyou.txt`!',
        whyItMattersTechnical:
          'Modern Linux authentication delegates password verification to PAM (`pam_unix.so`). While `/etc/passwd` remains world-readable (`-rw-r--r--`) to allow UID-to-username resolution (with an `x` placeholder in field 2), salted password hashes reside in `/etc/shadow` (`-rw-r----- root:shadow`). Format prefixes in `/etc/shadow` specify the hashing algorithm: `$1$` = MD5, `$5$` = SHA-256, `$6$` = SHA-512, and `$y$` = yescrypt.',
        topTargets: [
          {
            artifact: 'Public User Roster: /etc/passwd',
            locationExample: 'root:x:0:0:root:/root:/bin/bash',
            hackerUse:
              'Readable by everyone! The `x` in the second slot means "the real password hash is hidden in `/etc/shadow`." Use `/etc/passwd` to see which human users have `/bin/bash` login shells.',
            defenderFix:
              'Ensure `/etc/passwd` is never writable by non-root users (`-rw-r--r-- root:root`), because if an attacker can edit `/etc/passwd`, they can insert their own root password hash directly in place of `x`!'
          },
          {
            artifact: 'Secret Password Hash Vault: /etc/shadow',
            locationExample: 'webadmin:$6$saltsalt$8Z9X2kL1pQ0v...',
            hackerUse:
              'If a misconfigured backup, LFI, or cron job lets you read `/etc/shadow`, copy the `$6$...` hash line and crack it offline with `john --wordlist=/usr/share/wordlists/rockyou.txt`!',
            defenderFix:
              'Enforce strict `0640` (`-rw-r-----`) permissions owned by `root:shadow` and use strong salted algorithms (`$6$` SHA-512 or `$y$` yescrypt).'
          },
          {
            artifact: 'The Famous 14-Million Password Wordlist',
            locationExample: '/usr/share/wordlists/rockyou.txt',
            hackerUse:
              'Pre-installed on Kali Linux and TryHackMe AttackBoxes. Contains 14.3 million real leaked passwords sorted from most common (`123456`, `password`) to least common.',
            defenderFix:
              'Enforce minimum password length (14+ characters) and screen new passwords against breached password lists.'
          },
          {
            artifact: 'Upgrading a Fragile Netcat Shell to a Full TTY',
            locationExample: "python3 -c 'import pty; pty.spawn(\"/bin/bash\")'",
            hackerUse:
              'As soon as your `nc -lvnp 4444` listener catches a reverse shell, run this Python command on the target Linux machine so `su`, `sudo`, and arrow keys work properly!',
            defenderFix:
              'Block outbound connections from web server processes using egress firewall rules (`ufw`/`iptables`) and restrict compiler/interpreter access where possible.'
          }
        ]
      },
      visualModel: {
        title: 'Interactive Flow: Bind Shell vs. Reverse Shell, TTY Upgrade & Hash Fingerprinting',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 4 stages below to see why Bind Shells hit a brick wall, how Reverse Shells call you back on Port 4444, why dumb shells need a TTY upgrade, and how to identify MD5, SHA256, and bcrypt hashes.',
        subtitleTechnical:
          'Compare inbound vs. outbound TCP socket initiation across a stateful firewall, inspect pseudo-terminal (`pty`) allocation, and classify cryptographic hash formats.',
        steps: [
          {
            id: 'mod11-step-1',
            label: '1. Bind Shell vs. Reverse Shell ("Calling Them vs. Making Them Call You")',
            actor: 'Firewall Directionality',
            simpleDesc:
              'In a **Bind Shell**, you try to call INTO the target server on a random port—and the target’s firewall slams the door in your face. In a **Reverse Shell**, you open a listener on your own AttackBox (`nc -lvnp 4444`) and command the target server to call OUT to you. Firewalls almost always allow outgoing calls!',
            technicalDesc:
              'Ingress firewall rules strictly whitelist public service ports (e.g., TCP/80, 443) and drop inbound `SYN` packets to high ports. Egress rules frequently permit outbound TCP traffic, allowing a reverse shell payload executed by `www-data` to connect back to `ATTACKBOX_IP:4444`.',
            packetOrCommandPreview:
              'BIND SHELL (Blocked by Firewall!):\n  You (AttackBox) ---- [Connect IN to Port 4444] ---X [FIREWALL BLOCKS] Target Server\n\nREVERSE SHELL (Sails Right Through!):\n  1. You (AttackBox): Start waiting phone line -> $ nc -lvnp 4444\n  2. Target Server:   Calls OUT to your IP     <- [FIREWALL ALLOWS OUTBOUND] Target Server\n  3. Result:          You now control the Target Server’s Linux terminal!'
          },
          {
            id: 'mod11-step-2',
            label: '2. Why "Dumb Shells" Break & How TTY Upgrades Work',
            actor: 'Linux Pseudo-Terminal (PTY)',
            simpleDesc:
              'When `nc -lvnp 4444` catches a reverse shell, you get a "Dumb Shell". It has no prompt, up/down arrow keys print weird symbols (`^[[A`), commands like `su` or `sudo` refuse to run, and worst of all: if you press `Ctrl + C` to stop a command, it kills your entire Netcat listener! Running `python3 -c \'import pty; pty.spawn("/bin/bash")\'` tricks Linux into wrapping your connection inside a real interactive keyboard screen (a TTY).',
            technicalDesc:
              'A raw Netcat socket attaches `stdin`/`stdout`/`stderr` directly to `/bin/sh` without allocating a Linux pseudo-terminal (`pts`) device. Consequently, SIGINT (`Ctrl+C`) terminates the local `nc` process, and binaries requiring a controlling terminal (`sudo`, `su`, `vim`) fail until `pty.spawn("/bin/bash")` allocates a pseudo-terminal.',
            packetOrCommandPreview:
              '# Inside a Raw "Dumb" Reverse Shell:\n$ su root\nsu: must be run from a terminal   <-- FAILS!\n\n# Upgrade to an Interactive TTY Shell using Python:\n$ python3 -c \'import pty; pty.spawn("/bin/bash")\' \nwww-data@target-server:/var/www/html$   <-- Clean prompt + sudo/su now work!'
          },
          {
            id: 'mod11-step-3',
            label: '3. Spotting Hash Formats at a Glance (MD5 vs SHA256 vs bcrypt vs /etc/shadow)',
            actor: 'Hash Identifier',
            simpleDesc:
              'When you find a scrambled password string on a CTF box, how do you know what kind of smoothie it is? You look at its length and starting characters! **MD5** is always 32 hex letters/numbers. **SHA-256** is twice as long (64 hex characters). **bcrypt** always starts with `$2a$`, `$2b$`, or `$2y$`. **Linux `/etc/shadow`** starts with `$6$` (SHA-512).',
            technicalDesc:
              'Cryptographic digests have deterministic bit lengths and Modular Crypt Format (MCF) prefixes: Raw MD5 = 128 bits (32 hex chars); Raw SHA-256 = 256 bits (64 hex chars); bcrypt = `$2a$/$2b$/$2y$` + cost factor + 22-char base64 salt + 31-char hash; Linux SHA-512crypt = `$6$<salt>$<86-char hash>`.',
            packetOrCommandPreview:
              'HASH SPOTTER CHEAT CARD:\n• 5f4dcc3b5aa765d61d8327deb882cf99\n    --> 32 hex chars (0-9, a-f) = MD5 Hash (Fast to crack!)\n• 5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8\n    --> 64 hex chars (0-9, a-f) = SHA-256 Hash\n• $2y$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa\n    --> Starts with $2a$, $2b$, or $2y$ = bcrypt (Slow & armored!)\n• $6$saltsalt$8Z9X2kL1pQ0vR7mN4jH6gF3dS5aW2eR1...\n    --> Starts with $6$ = Linux /etc/shadow SHA-512 Hash'
          },
          {
            id: 'mod11-step-4',
            label: '4. Cracking Hashes with John the Ripper, Hashcat & rockyou.txt',
            actor: 'Wordlist Cracking Engine',
            simpleDesc:
              'Because hashes are one-way smoothies, `john` (John the Ripper) and `hashcat` open `/usr/share/wordlists/rockyou.txt`, grab the first word (`123456`), blend it with MD5, and check if it matches your hash. If not, they try the next word—testing millions of passwords per second until they shout "Match found: `password`!"',
            technicalDesc:
              'Dictionary attacks iterate through plaintext candidates in `rockyou.txt`, apply the target hashing algorithm (and salt, if present), and compare the resulting digest against the captured hash using CPU (`john`) or GPU (`hashcat`) acceleration.',
            packetOrCommandPreview:
              '$ john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt\nUsing default input encoding: UTF-8\nLoaded 1 password hash (Raw-MD5 [MD5 256/256 AVX2 8x3])\npassword         (?)\n1g 0:00:00:00 DONE (2026-12-08 09:50) 100.0g/s 500.0p/s'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Open a Netcat Listener to Catch an Incoming Reverse Shell',
          fullCommand: 'nc -lvnp 4444',
          summarySimple:
            'Turns your Linux AttackBox into a waiting phone receiver on Port 4444 so when the target server calls out with a reverse shell, you catch it immediately.',
          summaryTechnical:
            'Binds a TCP listening socket on all local interfaces (`0.0.0.0:4444`) with verbose output and DNS resolution disabled.',
          sampleOutput:
            'Listening on 0.0.0.0 4444\nConnection received on 10.10.120.55 51892\n$ whoami\nwww-data',
          tokens: [
            {
              part: 'nc',
              role: 'command',
              simpleMeaning:
                'Short for "Netcat"—the legendary networking tool that reads and writes data across TCP or UDP network connections.',
              technicalMeaning: 'Invokes the Netcat network utility.'
            },
            {
              part: '-lvnp',
              role: 'flag',
              simpleMeaning:
                'Four easy letters every hacker memorizes: -l (Listen for incoming calls), -v (Verbose: tell me the moment someone connects!), -n (Numeric IPs only—don’t waste time looking up domain names), -p (specify the Port number next).',
              technicalMeaning:
                'Combined flags: `-l` (listen mode), `-v` (verbose), `-n` (skip DNS lookup), `-p` (local port).'
            },
            {
              part: '4444',
              role: 'argument',
              simpleMeaning:
                'The port door number on YOUR AttackBox where you are waiting for the target server to call you back (you can pick 4444, 9001, or 80).',
              technicalMeaning: 'Local TCP listening port number.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Upgrade a Fragile "Dumb" Reverse Shell into a Full Interactive TTY',
          fullCommand: 'python3 -c \'import pty; pty.spawn("/bin/bash")\'',
          summarySimple:
            'Runs a tiny 1-line Python helper inside your reverse shell to give you a clean `user@host:$` prompt and allow commands like `su` and `sudo` to work.',
          summaryTechnical:
            'Uses Python’s standard `pty` module to allocate a pseudo-terminal device and spawn an interactive `/bin/bash` session attached to the socket.',
          sampleOutput:
            'www-data@cyberforge-target:/var/www/html$ ',
          tokens: [
            {
              part: 'python3 -c',
              role: 'command',
              simpleMeaning:
                'Tells Python 3 to immediately run the short command string (`-c`) inside the single quotes without needing to create a `.py` file.',
              technicalMeaning: 'Executes inline Python code passed via the `-c` flag.'
            },
            {
              part: '\'import pty; pty.spawn("/bin/bash")\'',
              role: 'argument',
              simpleMeaning:
                'Loads Python’s Pseudo-Terminal (`pty`) tool and spawns a real `/bin/bash` shell so Linux treats your reverse shell like a real keyboard-and-monitor login!',
              technicalMeaning:
                'Imports the POSIX `pty` module and calls `pty.spawn()` to attach `/bin/bash` to a newly allocated pseudo-terminal.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Crack a Captured Password Hash Offline with John the Ripper & rockyou.txt',
          fullCommand: 'john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt',
          summarySimple:
            'Feeds your captured 32-character MD5 password hash into John the Ripper and tests every famous password in `rockyou.txt` until it reveals the real plaintext password!',
          summaryTechnical:
            'Executes John the Ripper in dictionary mode (`--wordlist=rockyou.txt`) using the `raw-md5` hash format against `captured_hash.txt`.',
          sampleOutput:
            'Using default input encoding: UTF-8\nLoaded 1 password hash (Raw-MD5 [MD5 256/256 AVX2 8x3])\nPress \'q\' or Ctrl-C to abort, almost any other key for status\nflag{reverse_shell_and_hash_cracker_11} (?) \n1g 0:00:00:00 DONE 100.0g/s',
          tokens: [
            {
              part: 'john',
              role: 'command',
              simpleMeaning:
                'Launches John the Ripper—one of the two most popular password-hash cracking tools in cybersecurity (alongside `hashcat`).',
              technicalMeaning: 'Invokes the John the Ripper offline password cracker.'
            },
            {
              part: '--format=raw-md5',
              role: 'flag',
              simpleMeaning:
                'Tells John that the hash inside our file is a standard 32-character MD5 smoothie (`raw-md5`). For SHA-256, you would use `--format=raw-sha256`.',
              technicalMeaning: 'Explicitly specifies the `raw-md5` cryptographic algorithm.'
            },
            {
              part: '--wordlist=rockyou.txt',
              role: 'flag',
              simpleMeaning:
                'Tells John which recipe book of candidate passwords to blend and compare against our hash (`rockyou.txt`).',
              technicalMeaning: 'Path to the dictionary wordlist file used for candidate generation.'
            },
            {
              part: 'captured_hash.txt',
              role: 'argument',
              simpleMeaning:
                'The text file containing the scrambled hash string we rescued from the target server.',
              technicalMeaning: 'Target file containing one or more hash digests.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod11-out-1',
          title: 'Example 1: Reading /etc/passwd vs /etc/shadow Lines Side-by-Side',
          command: 'grep "webadmin" /etc/passwd /etc/shadow',
          contextSimple:
            'See the exact difference between the public `/etc/passwd` account line (with the `x` placeholder) and the secret `/etc/shadow` line holding the salted `$6$` SHA-512 hash.',
          contextTechnical:
            'Comparing colon-delimited fields in `/etc/passwd` and `/etc/shadow` for user `webadmin`.',
          lines: [
            {
              line: '/etc/passwd: webadmin:x:1001:1001:Web Admin:/home/webadmin:/bin/bash',
              annotationSimple:
                'PUBLIC FILE (`-rw-r--r--`): Notice the single letter `x` right after `webadmin:`. That `x` means "The password hash is NOT here—it is locked inside `/etc/shadow`!"',
              annotationTechnical:
                'World-readable `/etc/passwd` entry: field 2 (`x`) indicates shadow password storage; UID=1001, home=`/home/webadmin`, shell=`/bin/bash`.'
            },
            {
              line: '/etc/shadow: webadmin:$6$saltsalt$8Z9X2kL1pQ0vR7mN4jH6gF3dS5aW2eR1...:19700:0:99999:7:::',
              annotationSimple:
                'ROOT-ONLY VAULT (`-rw-r-----`): Here is the real password hash! `$6$` means SHA-512 algorithm, `saltsalt$` is random seasoning added to stop pre-computed tables, and `8Z9X2...` is the final hash.',
              annotationTechnical:
                'Restricted `/etc/shadow` entry: MCF identifier `$6$` (SHA-512crypt), salt `saltsalt`, followed by the 86-character base64 digest.'
            }
          ]
        },
        {
          id: 'mod11-out-2',
          title: 'Example 2: Catching a Reverse Shell with `nc -lvnp 4444`',
          command: 'nc -lvnp 4444',
          contextSimple:
            'Here is what your terminal looks like the exact second a target machine calls your Netcat listener back.',
          contextTechnical:
            'Standard Netcat listener output upon accepting an inbound TCP reverse shell connection.',
          lines: [
            {
              line: 'Listening on 0.0.0.0 4444',
              annotationSimple:
                'Your AttackBox is now waiting quietly by the phone on Port 4444 for any incoming connection.',
              annotationTechnical:
                'Socket bound to `INADDR_ANY:4444` awaiting inbound TCP three-way handshake.'
            },
            {
              line: 'Connection received on 10.10.120.55 51892',
              annotationSimple:
                'BOOM! Target `10.10.120.55` just called you back! You are now typing commands directly inside the target Linux server!',
              annotationTechnical:
                'Accepted TCP connection from remote peer `10.10.120.55` (ephemeral source port `51892`).'
            },
            {
              line: '$ python3 -c \'import pty; pty.spawn("/bin/bash")\'',
              annotationSimple:
                'Your very first move inside a fresh reverse shell: upgrade the fragile "dumb" shell into an interactive `/bin/bash` TTY terminal!',
              annotationTechnical:
                'Allocates a pseudo-terminal on the target host to stabilize the interactive session.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: What the Shell? / Crack the Hash & HTB: Starting Point',
        platform: 'TryHackMe',
        scenarioSimple:
          'In rooms like *What the Shell?* and *Crack the Hash*, you combine two core skills: First, you start `nc -lvnp 4444` on your AttackBox BEFORE triggering a reverse shell on the website (if you trigger the website first without a listener waiting, the phone rings in an empty room!). Second, once inside, you grab a leaked hash from a database or backup file and crack it with `john --wordlist=rockyou.txt` to unlock a real user account!',
        scenarioTechnical:
          'Gaining an initial foothold as `www-data` via a reverse shell to `nc -lvnp 4444`, stabilizing the TTY with `pty.spawn`, and cracking application or `/etc/shadow` hashes offline with `john`/`hashcat` to laterally move to a standard user account (`uid=1000`).',
        clueToLookFor:
          'Count the characters in any mystery string: 32 hex digits (`0-9`, `a-f`) is almost always MD5 (`--format=raw-md5`); 64 hex digits is SHA-256 (`--format=raw-sha256`); `$2a$`/`$2y$` is bcrypt; and `$6$` is a Linux `/etc/shadow` SHA-512 hash.',
        numberOneMistake:
          'Pressing `Ctrl + C` inside a raw Netcat reverse shell and accidentally closing your own listener! Or forgetting to add `--format=raw-md5` when running `john` on a plain 32-character MD5 hash.',
        proTip:
          'If you already cracked a hash with `john` earlier, running `john hash.txt` a second time will say "No password hashes left to crack". Just run `john --show hash.txt` to display the cracked password again!'
      },
      lab: {
        id: 'lab-11-1',
        title: 'Micro-Lab 11: Catch a Reverse Shell (`nc -lvnp 4444`) & Crack the Hash with John',
        scenarioSimple:
          'Practice both core Stage 4 skills! Step 1: Start a Netcat listener on Port 4444 using `nc -lvnp 4444` to catch the incoming reverse shell from `10.10.120.55`. Step 2: Inspect the hash we captured in `captured_hash.txt` using `cat captured_hash.txt` (notice it is 32 hex characters = MD5!). Step 3: Crack that MD5 hash using John the Ripper and `rockyou.txt`: `john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt` to reveal the flag!',
        scenarioTechnical:
          'Bind a local Netcat listener on TCP/4444 (`nc -lvnp 4444`) to receive the simulated reverse shell callback, inspect the 128-bit hex digest in `captured_hash.txt`, and execute a dictionary crack with `john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt`.',
        targetIp: '10.10.120.55',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-attackbox',
        flagValue: 'flag{reverse_shell_and_hash_cracker_11}',
        xpReward: 350,
        objectives: [
          {
            id: 'obj-11-1',
            label: 'Start a Netcat listener on Port 4444 (`nc -lvnp 4444`)',
            checkCommandOrOutput: 'nc -lvnp|listening on 0.0.0.0'
          },
          {
            id: 'obj-11-2',
            label: 'Inspect the 32-character MD5 hash (`cat captured_hash.txt`)',
            checkCommandOrOutput: '5f4dcc3b5aa765d61d8327deb882cf99'
          },
          {
            id: 'obj-11-3',
            label: 'Crack `captured_hash.txt` with `john` and `rockyou.txt` and submit the flag',
            checkCommandOrOutput: 'flag{reverse_shell_and_hash_cracker_11}'
          }
        ],
        hints: [
          'Hint 1: First open your Netcat listener on Port 4444 to catch the incoming reverse shell: `nc -lvnp 4444`',
          'Hint 2: Next check the captured 32-character MD5 hash sitting in your folder: `cat captured_hash.txt`',
          'Reveal Step: Run John the Ripper with `rockyou.txt` to crack the hash: `john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt` and submit `flag{reverse_shell_and_hash_cracker_11}`!'
        ],
        filesystem: MODULE_11_FILESYSTEM
      },
      quizQuestion: {
        question:
          'Why does a Reverse Shell succeed in almost every CTF and real-world test when a Bind Shell gets blocked?',
        options: [
          'Because Reverse Shells use faster Wi-Fi cables',
          'Because firewalls block strangers from calling IN to unknown ports (Bind Shell), but allow the target server inside the network to call OUT to your waiting Netcat listener (Reverse Shell)',
          'Because Bind Shells only work on Macintosh computers',
          'Because Reverse Shells do not use IP addresses'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Firewalls strictly block incoming calls to random ports, so in a Reverse Shell you set up a listener (`nc -lvnp 4444`) on your own AttackBox and make the target server call OUT to you!'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 4: In our "Calling Them vs. Making Them Call You" analogy, why do ethical hackers almost always use a Reverse Shell instead of a Bind Shell?',
          options: [
            'Because firewalls block incoming connections to random ports on the target server (Bind Shell), whereas firewalls usually allow the target server to connect OUT to your waiting AttackBox listener (Reverse Shell)',
            'Because a Bind Shell deletes `/etc/passwd`',
            'Because Netcat can only send UDP postcards',
            'Because Reverse Shells do not require a port number'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! By running `nc -lvnp 4444` on your AttackBox and telling the target server to connect OUT to you, your connection sails right past incoming firewall blocks.'
        },
        {
          question:
            'Question 2 of 4: You catch a reverse shell with `nc -lvnp 4444`, but when you try to run `su` or press the Up Arrow key, it breaks! What does running `python3 -c \'import pty; pty.spawn("/bin/bash")\'` do?',
          options: [
            'It formats the target hard drive',
            'It upgrades your fragile "dumb shell" into an interactive Pseudo-Terminal (TTY) `/bin/bash` session so commands like `su` and `sudo` work properly',
            'It cracks all MD5 hashes on the computer',
            'It installs a Graphical User Interface (GUI)'
          ],
          correctIndex: 1,
          explanation:
            'Correct! Raw Netcat reverse shells are "dumb shells" with no Linux TTY attached. Spawning `/bin/bash` via Python’s `pty` module allocates a pseudo-terminal so interactive commands work cleanly.'
        },
        {
          question:
            'Question 3 of 4: What is the fundamental difference between Encryption and Hashing?',
          options: [
            'Encryption is only for text files, while Hashing is only for photos',
            'Encryption is a two-way lockbox that can be unlocked with a key; Hashing is a one-way blender smoothie that cannot be reversed—you crack a hash by hashing words from a wordlist (`rockyou.txt`) until the outputs match',
            'Hashing is two-way and Encryption is one-way',
            'There is no difference; they are two words for the same thing'
          ],
          correctIndex: 1,
          explanation:
            'Nailed it! Hashes (`MD5`, `SHA-256`, `bcrypt`) are strictly one-way fingerprints. Tools like `john` and `hashcat` test millions of candidate words from `rockyou.txt` until they find a word that produces the exact same hash.'
        },
        {
          question:
            'Question 4 of 4 (Cyber–Linux Bridge): On a modern Linux server, what is the difference between `/etc/passwd` and `/etc/shadow`?',
          options: [
            '`/etc/passwd` is the public list of user accounts (readable by everyone, with an `x` placeholder), while `/etc/shadow` is the root-only vault that stores the actual salted password hashes (`$6$...`)',
            '`/etc/passwd` stores root passwords and `/etc/shadow` stores screen brightness settings',
            'Both files are readable by anonymous guests on Port 80',
            '`/etc/shadow` is only used on Windows servers'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Everyone on Linux can read `/etc/passwd` to see usernames and UIDs, while only `root` can read the password hashes inside `/etc/shadow`.'
        }
      ]
    }
  ]
};
