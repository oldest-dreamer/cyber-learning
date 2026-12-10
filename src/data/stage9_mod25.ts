import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_25_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'env_audit_briefing.txt': {
            name: 'env_audit_briefing.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== MODULE 25 ENVIRONMENT & PATH AUDIT ===\nA developer left sensitive variables and a dangerous PATH entry inside a startup file!\n1. Reveal hidden startup dot-files in /home/cadet using: ls -la\n2. Read the shell startup configuration using: cat .bashrc\n3. Filter for exported secrets or check /etc/environment using: grep "export" .bashrc  or  cat /etc/environment'
          },
          '.bashrc': {
            name: '.bashrc',
            type: 'file',
            hidden: true,
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '# ~/.bashrc: executed by bash(1) for non-login shells.\nexport USER="cadet"\nexport HOME="/home/cadet"\nexport SHELL="/bin/bash"\n\n# [MISCONFIGURATION ALERT] Writable /tmp placed FIRST in $PATH (PATH Hijack Risk!):\nexport PATH="/tmp:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"\n\n# [LEAKED SECRET] Hardcoded staging credential & verification flag:\nexport DB_PASS="dev_backup_2026"\nexport ENV_FLAG="flag{env_variables_and_path_hijack_25}"'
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
      environment: {
        name: 'environment',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content:
          'PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"\nAPP_ENV="staging"\nENV_FLAG="flag{env_variables_and_path_hijack_25}"'
      }
    }
  }
};

export const STAGE9_MODULE_25: ModuleItem = {
  id: 'mod-25',
  stageId: 'stage-9',
  number: 25,
  title: 'Module 25: Environment Variables & PATH',
  summary:
    'Understand how Linux stores session sticky notes ($USER, $HOME, $PWD, $SHELL, $?) and uses the $PATH speed-dial list to find commands—plus how attackers hunt leaked secrets in env and hijack misconfigured PATHs.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-25-1',
      moduleId: 'mod-25',
      number: '25.1',
      title: 'Environment Variables & PATH',
      subtitle:
        'See how Linux finds commands left-to-right across $PATH, distinguish temporary export variables from permanent ~/.bashrc entries, and connect $PATH directly to Module 13 Privilege Escalation.',
      estimatedMinutes: 20,
      xp: 300,
      analogy: {
        objectTitle: 'Sticky Notes on Your Desk (Environment Variables) & Your Phone’s Speed-Dial List ($PATH)',
        simpleStory:
          'Imagine your Linux terminal is a physical workbench. **Environment variables** are sticky notes pinned to the top of your desk (`USER=cadet`, `HOME=/home/cadet`, `PWD=/home/cadet`). Every program you launch can glance up and read those sticky notes to know who you are and which folder you live in. Meanwhile, **`$PATH`** is your phone’s speed-dial list of folders, separated by colons (`:`). Whenever you type a short command like `ls` instead of its full address `/usr/bin/ls`, Linux walks down your `$PATH` list from left to right until it finds a program named `ls` and runs the very first match!',
        technicalStory:
          'Every Linux process inherits an environment block (`char **environ`) of `KEY=VALUE` strings from its parent shell. When a user invokes an unqualified command name (containing no `/`), the shell tokenizes the `$PATH` variable on colon (`:`) delimiters and performs a sequential left-to-right `stat`/`execve` lookup, executing the first matching executable binary.',
        mappings: [
          {
            realWorld: 'Sticky Notes Pinned on Your Terminal Desk',
            cyberTerm: 'Environment Variables (`USER`, `HOME`, `PWD`, `SHELL`)',
            plainMeaning:
              'Named `KEY=VALUE` settings stored in memory that tell every program who is logged in and where your files live.'
          },
          {
            realWorld: 'Put a Dollar Sign ($) in Front to Read a Sticky Note',
            cyberTerm: 'Variable Expansion (`$USER`, `$PATH`)',
            plainMeaning:
              'Typing `USER` means the literal word "USER", while adding `$` (`$USER`) tells the shell to swap in the value written on that sticky note.'
          },
          {
            realWorld: 'Ordered Speed-Dial List of Folders Separated by Colons (:)',
            cyberTerm: '`$PATH` (`/usr/local/bin:/usr/bin:/bin`)',
            plainMeaning:
              'The exact list of directories Linux searches from left to right whenever you type a command name like `ls` or `nmap`.'
          },
          {
            realWorld: 'Green Checkmark Receipt (0 = Success) vs Error Buzzer (Non-Zero)',
            cyberTerm: '`$?` (Last Command Exit Code)',
            plainMeaning:
              'Holds the exit number of the command that just finished: `0` always means 100% success, while `1`, `2`, or `127` means an error happened.'
          },
          {
            realWorld: 'Dry-Erase Whiteboard Note vs Permanent Engraved Sign',
            cyberTerm: '`export VAR=val` vs. `~/.bashrc`',
            plainMeaning:
              '`export` creates a temporary variable that vanishes when you close the terminal; putting it inside `~/.bashrc` reloads it every time.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Direct Connection to Module 13 (Linux Privilege Escalation): Secrets in `env` & Why PATH Hijacking Works',
        whyItMattersSimple:
          'Environment variables connect directly to **Module 13 (Linux Privilege Escalation)** in two huge ways. First, developers often store database passwords or API tokens inside environment variables—so running `env` (or checking `.bashrc` and `/etc/environment`) is one of the fastest ways to find leaked credentials on a new foothold. Second, if a root script runs a short command like `tar` instead of `/usr/bin/tar`, and an attacker puts a writable folder like `/tmp` *first* in `$PATH` (`export PATH=/tmp:$PATH`), Linux hits `/tmp/tar` first and runs the attacker’s script as root!',
        whyItMattersTechnical:
          'Twelve-factor web applications frequently inject secrets (`DB_PASS`, `AWS_SECRET_ACCESS_KEY`) into the process environment or shell startup profiles (`~/.bashrc`, `/etc/environment`). Furthermore, SUID binaries or root cron jobs invoking relative binary names (`system("tar ...")`) are vulnerable to `$PATH` prepending (`PATH=/tmp:$PATH`), allowing arbitrary code execution as `euid=0`.',
        topTargets: [
          {
            artifact: 'Active Process Environment Dump',
            locationExample: 'env  or  printenv',
            hackerUse:
              'Dumps all current `KEY=VALUE` variables in memory to spot leaked database passwords (`DB_PASS=...`), cloud keys, or custom `$PATH` entries.',
            defenderFix:
              'Load secrets from permission-restricted vault files (`chmod 600`) rather than exporting global environment variables.'
          },
          {
            artifact: 'Shell Startup Profile (`~/.bashrc` & `/etc/environment`)',
            locationExample: 'cat ~/.bashrc  and  cat /etc/environment',
            hackerUse:
              'Reveals persistent `export` lines where administrators hardcode credentials or append custom script directories to `$PATH`.',
            defenderFix:
              'Audit `.bashrc`, `.profile`, and `/etc/environment` to remove plaintext credentials and world-writable `$PATH` directories.'
          },
          {
            artifact: 'Relative Command Calls in Privileged Scripts (PATH Hijacking)',
            locationExample: 'export PATH=/tmp:$PATH',
            hackerUse:
              'Prepends `/tmp` to `$PATH` so a SUID binary calling `tar` (without `/usr/bin/tar`) executes `/tmp/tar` with root privileges.',
            defenderFix:
              'Always hardcode full absolute binary paths (`/usr/bin/tar`) inside privileged scripts, cron jobs, and C binaries.'
          }
        ]
      },
      visualModel: {
        title: 'Core Variables, How Linux Searches $PATH Left-to-Right, and Temporary vs. Permanent Exports',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 4 steps below to see the 6 core variables (`$USER`, `$HOME`, `$PWD`, `$SHELL`, `$PATH`, `$?`), watch Linux hunt for `whoami` across `$PATH`, and compare `export` vs. `~/.bashrc`.',
        subtitleTechnical:
          'Step-by-step breakdown of POSIX shell parameters, colon-delimited `$PATH` resolution order, and session-scoped vs. profile-persisted environment exports.',
        steps: [
          {
            id: 'step-25-1',
            actor: 'Step 1 · The 6 Core Sticky Notes',
            label: '$USER, $HOME, $PWD, $SHELL, $PATH, and $?',
            simpleDesc:
              'Every Linux terminal keeps 6 built-in variables ready at all times. `$USER` is your current username (`kali` or `cadet`). `$HOME` is your personal home folder (`/home/kali`). `$PWD` is the folder you are standing in right now. `$SHELL` is the command interpreter program you are using (`/bin/bash` or `/usr/bin/zsh`). `$PATH` is the colon-separated list of folders where Linux looks for commands. And `$?` holds the exit code of the last command (`0` = success, any non-zero number = error!).',
            technicalDesc:
              'Standard POSIX and Bash shell variables maintained automatically by the login process and updated on directory changes (`$PWD`) or child process termination (`$?`).',
            packetOrCommandPreview:
              'VARIABLE   EXAMPLE VALUE                                    PLAIN-ENGLISH MEANING\n$USER      kali                                             Who is currently logged in (matches whoami)\n$HOME      /home/kali                                       Your personal home directory (~ shortcut)\n$PWD       /home/kali/scans                                 Print Working Directory (folder you are in now)\n$SHELL     /bin/bash                                        Your active shell interpreter program\n$PATH      /usr/local/bin:/usr/bin:/bin                     Ordered list of folders searched for commands\n$?         0  (or 1, 2, 127 on error)                       Exit code of last command: 0 = Success!'
          },
          {
            id: 'step-25-2',
            actor: 'Step 2 · How Linux Finds a Command',
            label: 'You Type `whoami` -> Linux Walks `$PATH` Left-to-Right',
            simpleDesc:
              'What actually happens when you type `whoami` and press Enter? Because you did not type a slash (`/`), Linux checks your `$PATH`: `/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin`. It splits that text at every colon (`:`) and checks each folder in order from LEFT to RIGHT. First it checks `/usr/local/sbin/whoami` (not there). Next `/usr/local/bin/whoami` (not there). Next `/usr/sbin/whoami` (not there). Next `/usr/bin/whoami`—FOUND! Linux runs `/usr/bin/whoami` and immediately stops searching.',
            technicalDesc:
              'Sequential `$PATH` resolution: the shell splits `$PATH` on `:` and checks each candidate path for execute permissions (`X_OK`). Execution halts at the first match; if all directories fail, the shell returns exit code `127` (`command not found`).',
            packetOrCommandPreview:
              '=== HOW LINUX FINDS "whoami" ACROSS $PATH (LEFT TO RIGHT) ===\nYou type: $ whoami\nLinux splits $PATH at every ":" colon:\n  1. Check /usr/local/sbin/whoami  --> [Miss]\n  2. Check /usr/local/bin/whoami   --> [Miss]\n  3. Check /usr/sbin/whoami        --> [Miss]\n  4. Check /usr/bin/whoami         --> [FOUND!] -> Executes /usr/bin/whoami and STOPS searching!\n  (Folders after /usr/bin like /sbin and /bin are never even checked once a match is found!)'
          },
          {
            id: 'step-25-3',
            actor: 'Step 3 · Temporary vs. Permanent Variables',
            label: '`export TARGET=10.10.10.15` vs. `~/.bashrc`',
            simpleDesc:
              'During a CTF box, typing `10.10.10.15` twenty times gets tiring. If you run `export TARGET=10.10.10.15`, you create a temporary variable for your current terminal window—now you can simply type `nmap $TARGET` or `ping -c 4 $TARGET`! However, if you close that terminal window, `TARGET` disappears. To make a variable permanent so it loads every single time you open a terminal, append that `export` line to the hidden `.bashrc` file inside your home folder (`~/.bashrc`).',
            technicalDesc:
              '`export VAR=value` marks a shell variable for inheritance by child processes within the current shell session. Persisting variables across logins requires placing the `export` statement inside interactive shell initialization files (`~/.bashrc` or `~/.zshrc`).',
            packetOrCommandPreview:
              '=== 1. TEMPORARY (Current Terminal Window Only) ===\n$ export TARGET=10.10.10.15\n$ nmap -sV $TARGET          <-- Expands automatically to: nmap -sV 10.10.10.15\n\n=== 2. PERMANENT (Loads Every Time You Open a Terminal) ===\n$ echo \'export TARGET=10.10.10.15\' >> ~/.bashrc\n$ source ~/.bashrc          <-- Reloads ~/.bashrc immediately without closing the window'
          },
          {
            id: 'step-25-4',
            actor: 'Step 4 · Why Order in `$PATH` Matters',
            label: 'Prepending `/tmp:$PATH` & The PATH Hijack Mechanism',
            simpleDesc:
              'Because Linux searches `$PATH` strictly from left to right and stops at the VERY FIRST match, the folder at the front of `$PATH` always wins! If you run `export PATH=/tmp:$PATH`, you glue `/tmp` onto the front of the existing `$PATH` list. Now, whenever any program runs a short command like `tar` (without typing `/usr/bin/tar`), Linux looks inside `/tmp/tar` BEFORE `/usr/bin/tar`. That is the exact engine behind Module 13 PATH Hijacking!',
            technicalDesc:
              'Prepending a directory (`export PATH=/tmp:$PATH`) overrides command resolution priority. Keep `$PATH` at the end of the assignment—if you accidentally run `export PATH=/tmp` without `:$PATH`, you overwrite your entire path and basic commands like `ls` and `cat` stop working until you reset it!',
            packetOrCommandPreview:
              '=== SAFE PREPEND vs ACCIDENTAL OVERWRITE ===\nGOOD: $ export PATH=/tmp:$PATH\nResult: /tmp:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\n(/tmp is searched FIRST, and all standard Linux folders stay intact!)\n\nDANGER: $ export PATH=/tmp   (Forgot :$PATH!)\nResult: /tmp\n(Now ls and cat say "command not found" until you run: export PATH=/usr/bin:/bin)'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Print Your Username (`echo $USER`), Search Path (`echo $PATH`), and Locate a Binary (`which nmap`)',
          fullCommand: 'echo $USER && echo $PATH && which nmap',
          summarySimple:
            'Reads your `$USER` sticky note, prints the full colon-separated `$PATH` folder list, and asks `which nmap` to show the exact folder in `$PATH` where the `nmap` program lives.',
          summaryTechnical:
            'Expands shell environment parameters `$USER` and `$PATH` to `stdout` and invokes `which` to resolve the absolute binary path of `nmap` across `$PATH`.',
          sampleOutput:
            'kali\n/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\n/usr/bin/nmap',
          tokens: [
            {
              part: 'echo',
              role: 'command',
              simpleMeaning:
                'Prints whatever words or variable values follow it right onto your terminal screen.',
              technicalMeaning: 'Shell builtin that writes its arguments to standard output.'
            },
            {
              part: '$USER',
              role: 'argument',
              simpleMeaning:
                'Reads the `USER` sticky note (`$` means "give me the value inside this variable"), printing your username (`kali`).',
              technicalMeaning: 'Shell variable expansion returning the current effective username string.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the next command immediately after the first one succeeds.',
              technicalMeaning: 'Logical AND operator chaining commands on exit status `0`.'
            },
            {
              part: 'echo $PATH',
              role: 'command',
              simpleMeaning:
                'Prints your colon-separated speed-dial list of folders (`/usr/local/sbin:/usr/local/bin:...`).',
              technicalMeaning: 'Outputs the colon-delimited command search path.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Chains the `which` command after printing `$PATH`.',
              technicalMeaning: 'Logical AND shell operator.'
            },
            {
              part: 'which',
              role: 'command',
              simpleMeaning:
                'Searches your `$PATH` from left to right and tells you the exact full folder path of a command.',
              technicalMeaning: 'Locates the executable file associated with a given command name in `$PATH`.'
            },
            {
              part: 'nmap',
              role: 'argument',
              simpleMeaning:
                'The command name we want `which` to locate (it prints `/usr/bin/nmap`).',
              technicalMeaning: 'Target binary name queried against `$PATH`.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Dump All Environment Variables (`env`) & Save a Target IP Shortcut (`export IP=...`)',
          fullCommand: 'env && export IP=10.10.10.15 && nmap $IP',
          summarySimple:
            'Prints every environment sticky note currently in memory (`env`), creates a temporary variable `$IP` holding `10.10.10.15` (`export IP=10.10.10.15`), and runs `nmap $IP` without retyping the IP number!',
          summaryTechnical:
            'Lists all exported environment variables via `env`, exports `IP=10.10.10.15` into the session environment, and invokes `nmap` with shell parameter expansion `$IP`.',
          sampleOutput:
            'USER=kali\nHOME=/home/kali\nPWD=/home/kali\nSHELL=/bin/bash\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\n\nStarting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 09:30 UTC\nNmap scan report for 10.10.10.15\nHost is up (0.042s latency).',
          tokens: [
            {
              part: 'env',
              role: 'command',
              simpleMeaning:
                'Prints the full list of every environment variable (`KEY=VALUE`) active in your current terminal session.',
              technicalMeaning: 'Displays the current process environment table.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the `export` command right after `env` finishes.',
              technicalMeaning: 'Logical AND shell operator.'
            },
            {
              part: 'export',
              role: 'command',
              simpleMeaning:
                'Creates or updates an environment variable for your current terminal window and any programs you run inside it.',
              technicalMeaning: 'Marks a shell variable for export to the environment of subsequent child processes.'
            },
            {
              part: 'IP=10.10.10.15',
              role: 'argument',
              simpleMeaning:
                'Sets the variable named `IP` to `10.10.10.15` (Notice: NEVER put spaces around the `=` sign in Bash!).',
              technicalMeaning: 'Variable assignment binding `IP` to `10.10.10.15`.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs `nmap` right after setting `$IP`.',
              technicalMeaning: 'Logical AND shell operator.'
            },
            {
              part: 'nmap $IP',
              role: 'command',
              simpleMeaning:
                'Linux automatically swaps `$IP` with `10.10.10.15`, running `nmap 10.10.10.15`!',
              technicalMeaning: 'Expands `$IP` prior to invoking `/usr/bin/nmap`.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Prepend `/tmp` to the Front of `$PATH` (`export PATH=/tmp:$PATH`)',
          fullCommand: 'export PATH=/tmp:$PATH',
          summarySimple:
            'Glues `/tmp:` onto the very front of your existing `$PATH` list so Linux searches `/tmp` BEFORE `/usr/bin`—used both to run custom tools in `/tmp` and to perform Module 13 PATH Hijacking!',
          summaryTechnical:
            'Prepends `/tmp` to the colon-delimited `$PATH` environment variable while preserving existing search directories via `:$PATH` expansion.',
          sampleOutput:
            '$ export PATH=/tmp:$PATH\n$ echo $PATH\n/tmp:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
          tokens: [
            {
              part: 'export',
              role: 'command',
              simpleMeaning:
                'Updates the environment variable for your current shell session and all child programs.',
              technicalMeaning: 'Exports the modified `PATH` variable to child processes.'
            },
            {
              part: 'PATH=',
              role: 'argument',
              simpleMeaning:
                'Targets the `PATH` variable (note: no `$` on the left side when setting a variable, and no spaces around `=`).',
              technicalMeaning: 'Assignment target identifier `PATH`.'
            },
            {
              part: '/tmp',
              role: 'argument',
              simpleMeaning:
                'Places `/tmp` at the very front (leftmost position) so Linux checks `/tmp` first when looking for commands.',
              technicalMeaning: 'Prepended directory path taking highest lookup precedence.'
            },
            {
              part: ':',
              role: 'operator',
              simpleMeaning:
                'The colon separator that divides folders inside `$PATH` (never use spaces or semicolons in Linux `$PATH`!).',
              technicalMeaning: 'POSIX `$PATH` directory delimiter character.'
            },
            {
              part: '$PATH',
              role: 'argument',
              simpleMeaning:
                'Pastes your original `$PATH` folders right after `/tmp:` so you do not lose `/usr/bin` and `/bin`!',
              technicalMeaning: 'Expands the previous `$PATH` string and appends it after `/tmp:`.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod25-out-path',
          title: 'Reading `echo $PATH` (The Colon-Separated Command Speed-Dial List)',
          command: 'echo $PATH',
          contextSimple:
            'When you run `echo $PATH`, Linux prints one line of folder paths separated by colons (`:`). Linux always searches these folders from LEFT to RIGHT.',
          contextTechnical:
            'Inspecting standard Debian/Kali `$PATH` hierarchy and colon-delimited lookup precedence.',
          lines: [
            {
              line: '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
              annotationSimple:
                'Each `:` colon separates one folder from the next: (1) `/usr/local/sbin`, (2) `/usr/local/bin`, (3) `/usr/sbin`, (4) `/usr/bin`, (5) `/sbin`, (6) `/bin`. Leftmost folder wins!',
              annotationTechnical:
                'Six colon-delimited directories ordered from local custom binaries (`/usr/local/*`) to system binaries (`/usr/bin`, `/bin`).'
            }
          ]
        },
        {
          id: 'mod25-out-which',
          title: 'Reading `which ls` (Pinpointing Which Folder Won the `$PATH` Search)',
          command: 'which ls',
          contextSimple:
            '`which` walks your `$PATH` from left to right and prints the exact full path of the binary that will run when you type `ls`.',
          contextTechnical:
            'Resolving the first executable match for `ls` along `$PATH`.',
          lines: [
            {
              line: '/usr/bin/ls',
              annotationSimple:
                'Shows that typing `ls` actually runs the program file stored at `/usr/bin/ls`!',
              annotationTechnical:
                'Absolute path to the GNU coreutils `ls` ELF binary inside `/usr/bin`.'
            }
          ]
        },
        {
          id: 'mod25-out-env',
          title: 'Reading `env` Output (Spotting Standard Variables & Leaked Secrets)',
          command: 'env',
          contextSimple:
            'Running `env` on a target Linux machine prints every `KEY=VALUE` sticky note in memory—always scan this list for custom passwords or weird `$PATH` folders!',
          contextTechnical:
            'Auditing process environment variables for credential exposure and unsafe `$PATH` ordering.',
          lines: [
            {
              line: 'USER=kali\nHOME=/home/kali\nPWD=/home/kali\nSHELL=/bin/bash',
              annotationSimple:
                'Standard identity and location sticky notes: current user is `kali`, home folder is `/home/kali`, and shell is `/bin/bash`.',
              annotationTechnical:
                'Default POSIX session variables populated at login.'
            },
            {
              line: 'PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin',
              annotationSimple:
                'Always check the front of `PATH=`! If you see `/tmp:` or `.` (current folder) at the beginning, a privileged script may be vulnerable to PATH Hijacking.',
              annotationTechnical:
                'Standard `$PATH` assignment; verify no world-writable directories precede `/usr/bin`.'
            },
            {
              line: 'DB_PASS=dev_backup_2026',
              annotationSimple:
                'JACKPOT! A developer left a database password (`dev_backup_2026`) sitting in an environment variable where any logged-in user running `env` can read it!',
              annotationTechnical:
                'Exposed plaintext credential stored in the environment block (a common CTF foothold escalation clue).'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Auditing .bashrc & Environment Variables on a Fresh Linux Foothold',
        platform: 'TryHackMe',
        scenarioSimple:
          'You just logged into a Linux server as `cadet`. Before running heavy scanners, you check hidden startup dot-files in `/home/cadet` (`ls -la`), read `.bashrc` (`cat .bashrc`), and check `/etc/environment` (`cat /etc/environment`) to spot both a dangerous `/tmp` `$PATH` misconfiguration and a leaked environment flag!',
        scenarioTechnical:
          'Enumerate shell initialization files (`~/.bashrc`) and system-wide environment configs (`/etc/environment`) using `ls -la`, `cat`, and `grep` to uncover insecure `$PATH` prepending and hardcoded environment secrets.',
        clueToLookFor:
          'Look inside `/home/cadet/.bashrc` (and `/etc/environment`) for `export PATH="/tmp:..."` and `export ENV_FLAG="flag{...}"`.',
        numberOneMistake:
          'Putting spaces around the `=` sign when exporting a variable (`export IP = 10.10.10.15` fails with an error in Bash—it must be `export IP=10.10.10.15` with zero spaces!), or running `export PATH=/tmp` without `:$PATH` and wiping out your command list.',
        proTip:
          'Whenever you gain a shell on a CTF box, check both `env` AND `cat ~/.bashrc` / `cat /etc/environment`—developers love hiding API keys, database passwords, and custom `$PATH` clues there.'
      },
      lab: {
        id: 'lab-25-1',
        title: 'Micro-Lab 25: Audit .bashrc & /etc/environment for a PATH Misconfiguration and Leaked Flag',
        scenarioSimple:
          'A careless developer configured this Linux machine! Use the simulated terminal below (with 100% supported commands `ls -la`, `cat`, and `grep`) to: (1) list all files including hidden dot-files in `/home/cadet` using `ls -la`, (2) inspect the hidden `.bashrc` startup file with `cat .bashrc`, and (3) filter for exported variables with `grep "export" .bashrc` (or inspect `cat /etc/environment`) to capture the leaked `flag{...}`!',
        scenarioTechnical:
          'Inspect user shell initialization files (`ls -la`, `cat .bashrc`) and system environment definitions (`cat /etc/environment` or `grep "export" .bashrc`) to identify the `/tmp` `$PATH` hijacking vector and extract `ENV_FLAG`.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-envlab',
        flagValue: 'flag{env_variables_and_path_hijack_25}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-25-1',
            label: 'Reveal hidden startup dot-files in `/home/cadet` (`ls -la`)',
            checkCommandOrOutput: 'ls -la|.bashrc'
          },
          {
            id: 'obj-25-2',
            label: 'Inspect `.bashrc` (`cat .bashrc`) to spot the `/tmp` `$PATH` misconfiguration',
            checkCommandOrOutput: 'cat .bashrc|export path'
          },
          {
            id: 'obj-25-3',
            label: 'Filter exported variables (`grep "export" .bashrc` or `cat /etc/environment`) and submit the flag',
            checkCommandOrOutput: 'grep|cat /etc/environment|flag{env_variables_and_path_hijack_25}'
          }
        ],
        hints: [
          'Hint 1: Start by listing all files (including hidden dot-files) in your home folder: type `ls -la` and press Enter.',
          'Hint 2: Read your shell startup file by typing `cat .bashrc`. Notice how `/tmp` was placed at the very front of `PATH`, and check the `export ENV_FLAG` line!',
          'Full Working Solution: Run `ls -la`, then `cat .bashrc`, and `grep "export" .bashrc` (or `cat /etc/environment`). Copy `flag{env_variables_and_path_hijack_25}` and submit it below!'
        ],
        filesystem: MODULE_25_FILESYSTEM
      },
      quizQuestion: {
        question:
          'When you type a short command like `whoami` in the terminal, how does Linux use the `$PATH` environment variable to run it?',
        options: [
          'Linux searches every single folder on the entire hard drive in alphabetical order',
          'Linux splits `$PATH` at every colon (`:`), checks each folder in order from left to right, runs the first matching `whoami` binary it finds, and stops searching',
          'Linux asks the DNS server where `whoami` is stored',
          'Linux searches `$PATH` backward from right to left'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Linux splits `$PATH` on every colon (`:`) and walks the folders strictly from left to right, executing the very first matching executable binary and stopping immediately.'
      },
      quizQuestions: [
        {
          question:
            '[Predict the Output 1 of 3 — `echo $PATH`] You run `export PATH=/tmp:$PATH` and then run `echo $PATH`. What will the output look like, and which folder will Linux check FIRST when you type a command?',
          options: [
            '`/tmp` only, because `$PATH` was deleted',
            '`/tmp:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin` — and Linux will check `/tmp` FIRST because it is furthest to the left',
            '`/usr/bin:/tmp` — and Linux will check `/usr/bin` first',
            'An error message, because `/tmp` cannot be added to `$PATH`'
          ],
          correctIndex: 1,
          explanation:
            'Exactly right! `export PATH=/tmp:$PATH` glues `/tmp:` onto the left side of your existing `$PATH`, so Linux checks `/tmp` before any other directory.'
        },
        {
          question:
            '[Predict the Output 2 of 3 — `which`] Your `$PATH` is `/usr/local/bin:/usr/bin:/bin`, and the `nmap` binary lives inside `/usr/bin`. What exact output does `which nmap` print?',
          options: [
            '`/usr/bin/nmap`',
            '`nmap is an IP address`',
            '`/usr/local/bin:/usr/bin:/bin`',
            '`0`'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! `which nmap` walks `$PATH` from left to right and prints the exact full path (`/usr/bin/nmap`) of the executable that will run.'
        },
        {
          question:
            '[Predict the Output 3 of 3 — `$?` Exit Code] You run `ls /home/cadet` and it succeeds with zero errors. Immediately afterward, you run `echo $?`. What number is printed on the screen?',
          options: [
            '`127`',
            '`0` (because in Linux, exit code `0` always means the previous command succeeded with zero errors!)',
            '`200`',
            '`1`'
          ],
          correctIndex: 1,
          explanation:
            'Bingo! In Linux, `$?` holds the last command’s exit code: `0` means 100% success, while any non-zero number (`1`, `2`, `127`) indicates an error.'
        },
        {
          question:
            '[Quick Check 1 — What `$PATH` Does] What is the job of the `$PATH` environment variable in Linux?',
          options: [
            'It stores the history of every website you visited in Firefox',
            'It holds the ordered speed-dial list of folders Linux searches when you type a command name without a full path (like `ls` instead of `/usr/bin/ls`)',
            'It encrypts your SSH private keys',
            'It shows which TCP ports are open on the network'
          ],
          correctIndex: 1,
          explanation:
            'Correct! `$PATH` tells the shell which directories to search so you can type short command names like `ls`, `whoami`, or `nmap` from anywhere.'
        },
        {
          question:
            '[Quick Check 2 — `$PATH` Separator Character] Which character does Linux use to separate folder paths inside the `$PATH` variable?',
          options: [
            'A colon (`:`), as in `/usr/local/bin:/usr/bin:/bin`',
            'A space (` `)',
            'A semicolon (`;`)',
            'A hashtag (`#`)'
          ],
          correctIndex: 0,
          explanation:
            'Right! Linux and macOS always separate `$PATH` directories with a colon (`:`).'
        },
        {
          question:
            '[Quick Check 3 — Why Order in `$PATH` Matters] Why does the left-to-right order of folders inside `$PATH` matter so much for both Linux operation and Module 13 Privilege Escalation?',
          options: [
            'Because Linux runs every matching program in every folder at the same time',
            'Because Linux runs the FIRST matching binary it finds from left to right and stops—so if a writable folder like `/tmp` is placed first, a privileged script calling a relative command (`tar`) will execute `/tmp/tar`!',
            'Because folders on the left use less RAM than folders on the right',
            'Order does not matter; Linux picks a folder at random'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! Because the first match from left to right wins, prepending `/tmp` (`export PATH=/tmp:$PATH`) lets an attacker hijack any privileged program that calls a command by its short name (`tar`) instead of its full path (`/usr/bin/tar`).'
        },
        {
          question:
            '[Quick Check 4 — `export` vs. `~/.bashrc`] What is the difference between running `export TARGET=10.10.10.15` in your terminal versus adding that line to `~/.bashrc`?',
          options: [
            'Running `export` in the terminal is temporary (it disappears when you close that terminal session), whereas adding it to `~/.bashrc` makes it load automatically every time you open a new terminal',
            'Running `export` deletes the variable, whereas `~/.bashrc` prints it',
            '`~/.bashrc` only works on Windows computers',
            'There is no difference; both disappear after 60 seconds'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! `export` in a live shell only lasts for that terminal session, while `~/.bashrc` runs automatically whenever you start a new interactive Bash terminal.'
        },
        {
          question:
            '[Quick Check 5 — What `$?` Returning `0` Means] When you check `echo $?` after running a command or script, what does an output of `0` mean?',
          options: [
            'The command failed and found 0 files',
            'The previous command finished cleanly with SUCCESS (no errors)',
            'You are logged in as root (UID 0)',
            'The computer has 0 bytes of disk space left'
          ],
          correctIndex: 1,
          explanation:
            'Correct! In Linux exit codes (`$?`), `0` means "zero errors / complete success", while any non-zero value means an error occurred.'
        },
        {
          question:
            '[Quick Check 6 — Why Checking `env` Matters on a CTF Foothold] Why should you always run `env` (and inspect `~/.bashrc` or `/etc/environment`) right after landing a foothold shell on a target machine?',
          options: [
            'Because `env` automatically cracks `/etc/shadow` hashes',
            'Because developers frequently store database passwords, API keys, or custom `$PATH` folders in environment variables that can give you an instant privilege escalation clue',
            'Because `env` disables the Linux firewall',
            'Because `env` restarts the SSH server'
          ],
          correctIndex: 1,
          explanation:
            '100% right! Checking `env` and `.bashrc` takes 2 seconds and often reveals hardcoded credentials (`DB_PASS=...`) or non-standard `$PATH` directories.'
        }
      ]
    }
  ]
};
