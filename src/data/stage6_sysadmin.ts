import { StageItem, ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_16_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'process_guide.txt': {
            name: 'process_guide.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=================================================================',
              'MODULE 16 LAB: INSPECTING PROCESSES, SYSTEMD & ROGUE DAEMONS',
              '=================================================================',
              '1. Check the status of the web server daemon:',
              '     systemctl status apache2',
              '2. View live resource usage & spot the rogue miner process (PID 4812):',
              '     top',
              '3. Terminate the rogue process PID 4812 to reveal the sysadmin flag:',
              '     kill -9 4812',
              '================================================================='
            ].join('\n')
          }
        }
      }
    }
  }
};

const MODULE_17_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          '.ssh': {
            name: '.ssh',
            type: 'dir',
            hidden: true,
            permissions: 'drwx------',
            owner: 'cadet',
            children: {
              'id_rsa': {
                name: 'id_rsa',
                type: 'file',
                permissions: '-rw-------',
                owner: 'cadet',
                content: '-----BEGIN OPENSSH PRIVATE KEY-----\n(Your secret private key — NEVER share this file! Keep chmod 600)\n-----END OPENSSH PRIVATE KEY-----'
              },
              'id_rsa.pub': {
                name: 'id_rsa.pub',
                type: 'file',
                permissions: '-rw-r--r--',
                owner: 'cadet',
                content: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICyberForgeKey cadet@cyberforge'
              },
              'authorized_keys': {
                name: 'authorized_keys',
                type: 'file',
                permissions: '-rw-------',
                owner: 'cadet',
                content: [
                  'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICyberForgeKey cadet@cyberforge',
                  '# Hardened SSH Key Login Verified! Flag: flag{linux_network_ufw_ssh_hardened_17}'
                ].join('\n')
              }
            }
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
      hosts: {
        name: 'hosts',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content: [
          '127.0.0.1       localhost',
          '10.10.250.99    rootforge.thm portal.rootforge.thm'
        ].join('\n')
      },
      'resolv.conf': {
        name: 'resolv.conf',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content: 'nameserver 1.1.1.1\nnameserver 8.8.8.8'
      }
    }
  }
};

const MODULE_18_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'sysadmin_drill.txt': {
            name: 'sysadmin_drill.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=================================================================',
              'MODULE 18: 3-STEP SIMULATED SYSADMIN & CTF ARCHIVE DRILL',
              '=================================================================',
              'Complete all 3 sysadmin tasks below:',
              '  Step 1 (Inspect Service):  systemctl status ssh',
              '  Step 2 (Unpack Archive):   tar -xzvf backup_archive.tar.gz',
              '  Step 3 (Check Firewall):   ufw status',
              'Then read the unpacked file (cat extracted_loot.txt) for your flag!',
              '================================================================='
            ].join('\n')
          },
          'backup_archive.tar.gz': {
            name: 'backup_archive.tar.gz',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: '[Compressed Gzip Tar Archive — Run "tar -xzvf backup_archive.tar.gz" to unpack!]'
          }
        }
      }
    }
  }
};

export const STAGE6_MODULE_16: ModuleItem = {
  id: 'mod-16',
  stageId: 'stage-6',
  number: 16,
  title: 'Module 16: Processes, Services & Background Tasks',
  summary:
    'Understand PIDs, background daemons, systemd & systemctl, live monitoring with top/htop, stopping runaway tasks with kill, and cron scheduling.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-16-1',
      moduleId: 'mod-16',
      number: '16.1',
      title: 'Processes, Services (`systemd` / `systemctl`) & Background Tasks',
      subtitle:
        'How Linux runs hundreds of programs at once using numbered employee badges (PIDs) and a master building manager (`systemd`).',
      estimatedMinutes: 18,
      xp: 350,
      analogy: {
        objectTitle:
          'The 24/7 Corporate Office Building: Employee Badges (PIDs), Night-Shift Workers (Daemons), & The General Manager (systemd)',
        simpleStory:
          'Think of a running Linux server as a busy 24/7 office building:\n• Every running program is an active worker called a **Process**, and the moment they clock in, Linux pins a unique numbered badge to their shirt called a **PID (Process ID)**.\n• Who is Badge **PID #1**? The General Manager of the entire building, a program called **`systemd`**. It wakes up first when the computer turns on and hires all the other workers!\n• Some workers sit quietly in the back rooms 24 hours a day with no screen or keyboard, waiting for visitors to knock on Port 22 or Port 80. In Linux, these invisible background workers are called **Daemons** (or **Services**), and their names usually end in the letter **`d`** (like `sshd` for SSH or `httpd` for Web).\n• To check on a background worker, restart them, or tell them to start automatically at boot, you talk to the General Manager using **`systemctl`** (System Control). And if a worker goes rogue and freezes the building, you look up their badge number with **`top`** and fire them with **`kill -9 <PID>`**!',
        technicalStory:
          'In the Linux kernel, every executing task is tracked in the process table by a unique integer **PID (Process ID)**. At boot, the kernel mounts the root filesystem and spawns **`systemd` as PID 1**, the init system responsible for managing service unit files (`/lib/systemd/system/*.service`). Long-running background processes detached from any controlling terminal (`tty = ?`) are called **daemons**. Administrators query and control service states via `systemctl`, monitor real-time CPU/memory scheduling via `top`/`htop` (reading `/proc/<pid>/stat`), and send POSIX signals (`SIGTERM` 15 or `SIGKILL` 9) via `kill`.',
        mappings: [
          {
            realWorld: 'Numbered Employee Name Badge (e.g., Badge #412)',
            cyberTerm: 'PID (Process ID)',
            plainMeaning:
              'A unique number Linux gives to every running program so you can inspect or stop that exact program.'
          },
          {
            realWorld: 'Quiet 24/7 Back-Room Worker With No Monitor',
            cyberTerm: 'Daemon / Service (sshd, apache2, smbd)',
            plainMeaning:
              'A background program that runs continuously waiting for network requests or scheduled jobs.'
          },
          {
            realWorld: 'The Master Building Manager (Always Badge PID #1)',
            cyberTerm: 'systemd & systemctl',
            plainMeaning:
              '`systemd` is the master boss program (PID 1); `systemctl` is the command you type to start, stop, or check the health of any background service.'
          },
          {
            realWorld: 'Live Security Camera Wall Showing Who Is Working Hardest',
            cyberTerm: 'top / htop',
            plainMeaning:
              'A live, auto-updating dashboard in your terminal showing which PIDs are using the most CPU and RAM right now.'
          },
          {
            realWorld: 'Polite "Please Clock Out" vs. Emergency Eject Button',
            cyberTerm: 'kill <PID> vs. kill -9 <PID>',
            plainMeaning:
              'Plain `kill` asks a program to save its work and close politely (Signal 15); `kill -9` forces the Linux kernel to pull the plug immediately (Signal 9).'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: How Sysadmins Harden Services vs. How Attackers Hunt Running Processes',
        whyItMattersSimple:
          'On the **Defender / Sysadmin side**, `systemctl` and `top` are how you keep a server fast and safe—turning off unnecessary services so fewer port doors are open, and spotting suspicious programs eating 100% CPU (like a hacker’s crypto-miner or reverse shell!). On the **Attacker / CTF side**, as soon as you land on a Linux box, inspecting running services (`ps aux` and `systemctl list-units`) reveals secret internal databases (like MySQL or Redis running only on `127.0.0.1`) or custom root scripts that you can hijack for Privilege Escalation!',
        whyItMattersTechnical:
          'Defenders minimize attack surface by disabling unused `systemd` units (`systemctl disable --now`) and hardening unit files (`User=www-data`, `PrivateTmp=true`). Conversely, red-team operators and CTF players enumerate active processes and `systemd` service definitions (`/etc/systemd/system/*.service`) to discover localhost-bound services, cleartext command-line flags, or writable service executables (`ExecStart=`) that execute as `root`.',
        topTargets: [
          {
            artifact: 'Service Health & Command Path: systemctl status',
            locationExample: 'systemctl status apache2',
            hackerUse:
              'Shows the exact script or binary path a service runs (`Loaded:` and `ExecStart:`) plus the last 10 log lines—often leaking file paths or error clues in CTFs!',
            defenderFix:
              'Run network daemons under dedicated low-privilege accounts (`www-data`) instead of `root`, and monitor failed service states.'
          },
          {
            artifact: 'Writable Systemd Service Files',
            locationExample: '/etc/systemd/system/custom-backup.service',
            hackerUse:
              'If an admin leaves a `.service` file (or the script listed in `ExecStart=`) writable by normal users, you can change `ExecStart=` to run your command as `root` the next time the service restarts!',
            defenderFix:
              'Enforce `0644` (`-rw-r--r-- root:root`) permissions on all unit files in `/etc/systemd/system/`.'
          },
          {
            artifact: 'Spotting Rogue Processes with top & ps aux',
            locationExample: 'top  /  ps aux | grep root',
            hackerUse:
              'Attackers check `ps aux` to see if an admin typed a password right inside a command line (e.g., `mysql -u root -pSecret123`) or if a monitoring script is running in the background.',
            defenderFix:
              'Use `top`/`htop` to spot unauthorized processes (like `nc -e /bin/sh` or hidden miners) and terminate them immediately with `kill -9 <PID>`.'
          },
          {
            artifact: 'Scheduled Background Tasks: cron',
            locationExample: 'crontab -l  &  /etc/crontab',
            hackerUse:
              'Check both user crontabs (`crontab -l`) and system crontabs (`cat /etc/crontab`) for recurring root tasks pointing to writable folders.',
            defenderFix:
              'Audit cron directories (`/etc/cron.d/`, `/var/spool/cron/crontabs/`) and restrict cron access via `/etc/cron.allow`.'
          }
        ]
      },
      visualModel: {
        title: 'How systemd (PID 1), systemctl, top, and kill Control a Linux Server',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 4 stages below to see how `systemd` manages background daemons, how to read `systemctl status`, and how `top` + `kill -9` stop a frozen or rogue process.',
        subtitleTechnical:
          'Trace process lifecycle management from PID 1 (`systemd`) unit orchestration to `/proc` monitoring (`top`) and POSIX signal delivery (`kill -9`).',
        steps: [
          {
            id: 'mod16-step-1',
            label: '1. PID 1 (`systemd`): The Master Tree of All Running Processes',
            actor: 'Init System (PID 1)',
            simpleDesc:
              'Just like every folder branches from `/`, every running process branches from **PID 1 (`systemd`)**! When Linux boots up, `systemd` starts the SSH daemon (`sshd`), the Web daemon (`apache2`), and the Cron scheduler (`cron`).',
            technicalDesc:
              'The kernel spawns `/sbin/init` (symlinked to `/lib/systemd/systemd`) as PID 1, which parses unit dependency graphs and forks all system daemons.',
            packetOrCommandPreview:
              'PID 1: systemd (Master Building Manager)\n ├── PID 412:  /usr/sbin/sshd      (Listening on Door 22)\n ├── PID 890:  /usr/sbin/apache2   (Listening on Door 80)\n ├── PID 1024: /usr/sbin/cron      (Running 1-minute scheduled jobs)\n └── PID 4812: /tmp/.rogue_miner   (Suspicious process eating 99% CPU!)'
          },
          {
            id: 'mod16-step-2',
            label: '2. Talking to the Manager with `systemctl`',
            actor: 'systemctl Utility',
            simpleDesc:
              'You use `systemctl` followed by an action word (`status`, `start`, `stop`, `restart`, `enable`) and the service name. For example, `systemctl status apache2` tells you if the web server is `active (running)`, its PID, and which `.service` file configured it.',
            technicalDesc:
              '`systemctl` communicates with PID 1 over D-Bus to query or transition unit states (`active`, `inactive`, `failed`) and configure boot symlinks (`enable`/`disable`).',
            packetOrCommandPreview:
              '$ systemctl status apache2\n● apache2.service - The Apache HTTP Server\n     Loaded: loaded (/lib/systemd/system/apache2.service; enabled)\n     Active: active (running) since Tue 2026-12-08 08:00:00 UTC\n   Main PID: 890 (apache2)'
          },
          {
            id: 'mod16-step-3',
            label: '3. Watching Live CPU & Memory with `top` / `htop`',
            actor: 'Live Process Monitor',
            simpleDesc:
              'While `ps aux` takes a frozen snapshot photo, `top` (and its colorful cousin `htop`) shows a live movie of the hardest-working processes sorted by `%CPU`. If your server feels slow or hacked, `top` puts the culprit right at Row #1!',
            technicalDesc:
              '`top` polls `/proc/<pid>/stat` periodically to sort active tasks by CPU utilization (`%CPU`), resident memory (`%MEM`), effective user (`USER`), and `PID`.',
            packetOrCommandPreview:
              '$ top\n  PID USER      PR  NI    VIRT    RES  %CPU  %MEM     TIME+ COMMAND\n 4812 cadet     20   0   84200  12400  98.5   2.1  14:22.10 .rogue_miner  <-- CULPRIT!\n  890 www-data  20   0   42100  16200   0.3   0.4   0:03.12 apache2\n  412 root      20   0   15420   8400   0.0   0.2   0:00.45 sshd'
          },
          {
            id: 'mod16-step-4',
            label: '4. Stopping a Runaway Process with `kill` and `kill -9`',
            actor: 'POSIX Signal Dispatcher',
            simpleDesc:
              'Once you spot a frozen or malicious process’s badge number (like `PID 4812` in `top`), you stop it with `kill 4812` (polite shutdown request) or `kill -9 4812` (instant forced termination that the process cannot ignore!).',
            technicalDesc:
              '`kill <pid>` sends `SIGTERM` (15), allowing the process to catch the signal and clean up. `kill -9 <pid>` sends `SIGKILL` (9), which is handled directly by the kernel scheduler to immediately destroy the task.',
            packetOrCommandPreview:
              '$ kill -9 4812\n[1]+  Killed                  /tmp/.rogue_miner (PID 4812 terminated!)'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Check If a Background Service (Daemon) Is Running Cleanly',
          fullCommand: 'systemctl status apache2',
          summarySimple:
            'Asks the master manager (`systemd`) whether the `apache2` web server is currently running, what its PID is, and whether any recent errors occurred.',
          summaryTechnical:
            'Queries the runtime status, unit file path, cgroup process tree, and recent journald log entries for `apache2.service`.',
          sampleOutput:
            '● apache2.service - The Apache HTTP Server\n     Loaded: loaded (/lib/systemd/system/apache2.service; enabled)\n     Active: active (running) since Dec 08 08:00:00\n   Main PID: 890 (apache2)',
          tokens: [
            {
              part: 'systemctl',
              role: 'command',
              simpleMeaning:
                'Short for "System Control"—the remote control for starting, stopping, and checking background services on modern Linux.',
              technicalMeaning: 'CLI controller for the `systemd` init and service manager.'
            },
            {
              part: 'status',
              role: 'flag',
              simpleMeaning:
                'Asks for a health report without changing anything (you can also use `start`, `stop`, or `restart` with `sudo`).',
              technicalMeaning: 'Subcommand displaying unit state and recent journal output.'
            },
            {
              part: 'apache2',
              role: 'argument',
              simpleMeaning:
                'The name of the background service you want to inspect (such as `apache2`, `ssh`, `nginx`, or `mysql`).',
              technicalMeaning: 'Target systemd service unit name.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Inspect Live CPU & RAM Usage to Spot Runaway or Rogue PIDs',
          fullCommand: 'top',
          summarySimple:
            'Opens the live task manager table showing which Process IDs (PIDs) are burning the most CPU and memory right now.',
          summaryTechnical:
            'Displays real-time kernel task scheduling metrics sorted by descending `%CPU` consumption.',
          sampleOutput:
            '  PID USER      %CPU  %MEM     TIME+ COMMAND\n 4812 cadet     98.5   2.1  14:22.10 .rogue_miner\n  890 www-data   0.3   0.4   0:03.12 apache2',
          tokens: [
            {
              part: 'top',
              role: 'command',
              simpleMeaning:
                'Puts the "Top" resource-hungry programs right at the top of your screen so you can immediately read their PID badge number.',
              technicalMeaning: 'Interactive `/proc` process monitor (press `q` in real Linux to exit).'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Force-Kill a Frozen or Malicious Process by Its PID',
          fullCommand: 'kill -9 4812',
          summarySimple:
            'Sends Emergency Signal #9 (`SIGKILL`) to Process ID `4812`, forcing the Linux kernel to shut that exact process down immediately.',
          summaryTechnical:
            'Dispatches non-catchable POSIX signal `SIGKILL` (`9`) to target PID `4812`.',
          sampleOutput:
            '[Process 4812 (.rogue_miner) terminated with SIGKILL (-9)]\n[Sysadmin Defense Trophy]: flag{systemd_process_hunter_16}',
          tokens: [
            {
              part: 'kill',
              role: 'command',
              simpleMeaning:
                'Sends a stop signal to a running program using its numbered PID badge.',
              technicalMeaning: 'System call wrapper (`kill(2)`) that sends signals to processes.'
            },
            {
              part: '-9',
              role: 'flag',
              simpleMeaning:
                'Signal #9 (`SIGKILL`)—the unblockable emergency eject switch! Use `-9` when a stubborn or malicious program ignores a regular `kill`.',
              technicalMeaning: 'Specifies `SIGKILL` (9), which cannot be caught or ignored by the process.'
            },
            {
              part: '4812',
              role: 'argument',
              simpleMeaning:
                'The exact PID (Process ID) number you found using `top` or `ps aux`.',
              technicalMeaning: 'Target process identifier.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod16-out-1',
          title: 'Example 1: Decoding `systemctl status apache2` Line by Line',
          command: 'systemctl status apache2',
          contextSimple:
            'Here are the 3 lines every sysadmin and CTF hacker reads inside `systemctl status`:',
          contextTechnical:
            'Interpreting systemd unit metadata (`Loaded`, `Active`, `Main PID`).',
          lines: [
            {
              line: 'Loaded: loaded (/lib/systemd/system/apache2.service; enabled)',
              annotationSimple:
                'Shows the exact settings file (`/lib/systemd/system/apache2.service`) and tells you `enabled` (meaning it starts automatically whenever the computer reboots!).',
              annotationTechnical:
                'Unit file path and boot-time symlink status (`enabled`).'
            },
            {
              line: 'Active: active (running) since Tue 2026-12-08 08:00:00 UTC',
              annotationSimple:
                'Confirms the service is currently alive and running without crashing.',
              annotationTechnical:
                'Current unit state (`active (running)`) and uptime timestamp.'
            },
            {
              line: 'Main PID: 890 (apache2)',
              annotationSimple:
                'Tells you the worker’s badge number (`PID 890`) in case you need to inspect its files or stop it.',
              annotationTechnical:
                'Primary process ID tracking the daemon instance.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Linux Fundamentals Part 3 & Linux Server Forensics',
        platform: 'TryHackMe',
        scenarioSimple:
          'In defensive and sysadmin rooms, an attacker leaves behind a hidden background process or backdoor service eating CPU. You run `systemctl status` to check core services, run `top` or `ps aux` to find the rogue process’s PID number, and terminate it with `kill -9 <PID>`!',
        scenarioTechnical:
          'Incident response and post-exploitation enumeration rely on `systemctl`, `top`, and `ps aux` to identify anomalous daemons or vulnerable unit configurations.',
        clueToLookFor:
          'In `top` or `ps aux`, look at the `PID`, `USER`, `%CPU`, and `COMMAND` columns. A strange process name starting with a dot (like `.rogue_miner`) running at 98% CPU is an instant red flag!',
        numberOneMistake:
          'Trying to type `kill .rogue_miner` by name instead of using its numeric badge (`kill -9 4812`). Always pass the **PID number** to `kill`!',
        proTip:
          'Want to check if any custom service file is writable on a CTF box? Run `find /etc/systemd/system -writable 2>/dev/null`!'
      },
      lab: {
        id: 'lab-16-1',
        title: 'Micro-Lab 16: Inspect Services with `systemctl`, Spot the Rogue PID in `top`, & `kill -9` It',
        scenarioSimple:
          'Your Linux server is running at 99% CPU! Step 1: Check that the web server is healthy using `systemctl status apache2`. Step 2: Run `top` to see which process is hogging the CPU (look for the PID number of `.rogue_miner`). Step 3: Terminate that rogue process with `kill -9 4812` to rescue the server and claim your flag!',
        scenarioTechnical:
          'Verify `apache2.service` health via `systemctl status apache2`, identify the high-CPU anomalous task in `top` (`PID 4812`), and terminate it with `SIGKILL` (`kill -9 4812`).',
        targetIp: '10.10.160.16 (Sysadmin Server)',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-sysadmin01',
        flagValue: 'flag{systemd_process_hunter_16}',
        xpReward: 350,
        objectives: [
          {
            id: 'obj-16-1',
            label: 'Step 1: Check web daemon status (`systemctl status apache2`)',
            checkCommandOrOutput: 'systemctl'
          },
          {
            id: 'obj-16-2',
            label: 'Step 2: Run `top` to find the PID of `.rogue_miner` (PID 4812)',
            checkCommandOrOutput: 'top|4812'
          },
          {
            id: 'obj-16-3',
            label: 'Step 3: Terminate PID 4812 (`kill -9 4812`) and submit the flag',
            checkCommandOrOutput: 'flag{systemd_process_hunter_16}'
          }
        ],
        hints: [
          'Hint 1: First inspect the Apache service health by running: `systemctl status apache2`',
          'Hint 2: Next check live CPU usage by typing: `top` — notice `.rogue_miner` is using 98.5% CPU with badge number `PID 4812`!',
          'Reveal Step: Force-stop PID 4812 by typing `kill -9 4812` and submit `flag{systemd_process_hunter_16}`!'
        ],
        filesystem: MODULE_16_FILESYSTEM
      },
      quizQuestion: {
        question:
          'Why do you pass `-9` in `kill -9 4812` when a rogue or frozen Linux process refuses to close?',
        options: [
          'Because `-9` waits 9 minutes before closing the program',
          'Because Signal #9 (`SIGKILL`) forces the Linux kernel to immediately terminate Process ID 4812 without letting the program ignore the request',
          'Because `-9` restarts the computer 9 times',
          'Because only PID 9 can use the kill command'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Regular `kill <PID>` sends a polite shutdown request (Signal 15 `SIGTERM`), whereas `kill -9 <PID>` sends `SIGKILL`, which forces the kernel to stop the process immediately.'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 3: On a modern Linux server, which master manager program always wears badge **PID 1** and starts/monitors all background services?',
          options: [
            '`systemd` (controlled with the `systemctl` command)',
            '`gobuster`',
            '`rockyou.txt`',
            '`firefox`'
          ],
          correctIndex: 0,
          explanation:
            'Correct! `systemd` is PID 1 on modern Linux distributions, and you interact with it using `systemctl` (e.g., `systemctl status apache2`).'
        },
        {
          question:
            'Question 2 of 3: What is a **Daemon** in Linux?',
          options: [
            'A broken hard drive cable',
            'A background service program (usually ending in "d" like `sshd` or `httpd`) that runs quietly 24/7 waiting for network requests or tasks',
            'A type of web browser cookie',
            'A deleted text file'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! Daemons are background workers that run continuously without needing a user keyboard or screen.'
        },
        {
          question:
            'Question 3 of 3: You run `top` and see a suspicious program using 99% CPU with `PID 4812`. Which command immediately terminates that process?',
          options: [
            '`kill -9 4812`',
            '`cd 4812`',
            '`ls -la 4812`',
            '`chmod 777 4812`'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! You pass the process’s numeric PID (`4812`) to `kill -9` to terminate it immediately.'
        }
      ]
    }
  ]
};

export const STAGE6_MODULE_17: ModuleItem = {
  id: 'mod-17',
  stageId: 'stage-6',
  number: 17,
  title: 'Module 17: Linux Networking & SSH Hardening',
  summary:
    'Inspect network cards with ip a (lo, eth0, tun0), map local domains in /etc/hosts, configure DNS in /etc/resolv.conf, lock down ports with ufw firewall rules, and set up SSH key authentication (ssh-keygen & authorized_keys).',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-17-1',
      moduleId: 'mod-17',
      number: '17.1',
      title: 'Linux Networking (`ip a`, `/etc/hosts`, `ufw`) & SSH Key Hardening',
      subtitle:
        'How Linux knows its own IP addresses, how `/etc/hosts` unlocks CTF virtual websites, how `ufw` builds a firewall shield, and how SSH keys replace passwords.',
      estimatedMinutes: 20,
      xp: 350,
      analogy: {
        objectTitle:
          'Your Server’s 3 Walkie-Talkies (`ip a`), Speed-Dial VIP Card (`/etc/hosts`), Bouncer Shield (`ufw`), & Unpickable Metal Padlock (SSH Keys)',
        simpleStory:
          'Every Linux computer has 4 core networking & security controls:\n1. **Your Walkie-Talkie Channels (`ip a`):** Running `ip a` shows your network cards: **`lo`** (`127.0.0.1`) is your private mirror for talking to yourself; **`eth0`** is your normal office/home network cable; and **`tun0`** is your encrypted OpenVPN tunnel to TryHackMe or Hack The Box!\n2. **Your Personal VIP Phonebook (`/etc/hosts`):** Before Linux asks the internet’s DNS phonebook what IP belongs to `rootforge.thm`, it checks `/etc/hosts` first! In CTFs, adding `10.10.250.99 rootforge.thm` to `/etc/hosts` lets your browser open hidden domain-based websites.\n3. **The Door Bouncer (`ufw`):** `ufw` (Uncomplicated Firewall) lets a sysadmin say: *"Block all 65,535 doors by default, and ONLY allow Door 22 (SSH) and Door 80 (HTTP)!"*\n4. **SSH Key Pair (`id_rsa` vs `id_rsa.pub`):** Instead of using a guessable password on Door 22, `ssh-keygen` creates TWO matched pieces: a **Public Padlock (`id_rsa.pub`)** that you bolt onto the server’s door (`~/.ssh/authorized_keys`), and a **Private Metal Key (`id_rsa`)** that never leaves your pocket!',
        technicalStory:
          'Linux network configuration is managed via `iproute2` (`ip a`), which lists kernel network interfaces (`lo` loopback `127.0.0.1/8`, Ethernet `eth0`, and OpenVPN tunnel `tun0`). Name resolution follows `/etc/nsswitch.conf`, consulting static mappings in `/etc/hosts` prior to querying recursive DNS resolvers defined in `/etc/resolv.conf`. Host-based ingress filtering is enforced via `ufw` (a frontend to `netfilter`/`iptables`). For SSH hardening, asymmetric cryptography (`Ed25519` or `RSA-4096` via `ssh-keygen`) places the public key in `~/.ssh/authorized_keys` on the server while keeping the private key (`~/.ssh/id_rsa`, mode `0600`) on the client.',
        mappings: [
          {
            realWorld: 'Checking Which Walkie-Talkie Channels Your Computer Has',
            cyberTerm: 'ip a (lo, eth0, tun0)',
            plainMeaning:
              'Shows your IP addresses: `127.0.0.1` (`lo` = yourself), your local Wi-Fi/LAN IP (`eth0`), and your CTF VPN tunnel IP (`tun0`).'
          },
          {
            realWorld: 'Handwritten VIP Speed-Dial List Checked Before the Phonebook',
            cyberTerm: '/etc/hosts & /etc/resolv.conf',
            plainMeaning:
              '`/etc/hosts` maps custom names (like `rootforge.thm`) straight to an IP address; `/etc/resolv.conf` lists which DNS server IP to ask next.'
          },
          {
            realWorld: 'Club Bouncer Who Only Lets Visitors Through Approved Doors',
            cyberTerm: 'ufw (Uncomplicated Firewall)',
            plainMeaning:
              'Easy-to-read Linux firewall commands like `ufw allow 22/tcp` and `ufw status` that block unwanted ports.'
          },
          {
            realWorld: 'The Public Padlock Bolted to the Server Door',
            cyberTerm: 'id_rsa.pub & ~/.ssh/authorized_keys',
            plainMeaning:
              'Your public key (`id_rsa.pub`) is safe to share—you paste it into `~/.ssh/authorized_keys` on the server you want to log into.'
          },
          {
            realWorld: 'The Secret Metal Key That Never Leaves Your Pocket',
            cyberTerm: 'id_rsa (Keep chmod 600!)',
            plainMeaning:
              'Your private key! Anyone who steals `id_rsa` can log in as you without a password—and Linux refuses to use `id_rsa` unless its permissions are locked down to `chmod 600`!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: How Sysadmins Lock Down Network & SSH vs. How Attackers Pivot with Keys & /etc/hosts',
        whyItMattersSimple:
          'Look at how both sides use these exact same files:\n• **Defenders** run `ufw allow 22/tcp && ufw enable` to hide internal ports from Nmap scans, generate SSH keys with `ssh-keygen`, and disable password logins in `/etc/ssh/sshd_config` so `john` and password guessing become 100% useless!\n• **Attackers & CTF Players** run `ip a` to find their `tun0` VPN IP for reverse shells, add CTF domains like `10.10.250.99 rootforge.thm` to `/etc/hosts` when a web redirect fails, and hunt for leaked `id_rsa` private keys on web/FTP/SMB shares to walk straight into SSH (`chmod 600 id_rsa && ssh -i id_rsa user@IP`)!',
        whyItMattersTechnical:
          'Understanding `iproute2`, `/etc/hosts`, `ufw`, and OpenSSH key management bridges system hardening and offensive tradecraft: virtual-host routing requires `/etc/hosts` entries, reverse shell payloads require the `tun0` IPv4 address from `ip a`, and SSH private key exfiltration (`id_rsa`) bypasses password authentication entirely.',
        topTargets: [
          {
            artifact: 'Network Interfaces: ip a (Spotting tun0)',
            locationExample: 'ip a  -->  tun0: 10.8.42.15',
            hackerUse:
              'Before launching a reverse shell on TryHackMe/HTB, run `ip a` and copy your `tun0` IP address (NOT `eth0`!) so the target machine knows where to call your Netcat listener back!',
            defenderFix:
              'Bind internal services (databases, Redis, admin panels) strictly to `127.0.0.1` (`lo`) instead of `0.0.0.0` so external interfaces cannot reach them.'
          },
          {
            artifact: 'Local Domain Mapping: /etc/hosts',
            locationExample: '10.10.250.99   rootforge.thm',
            hackerUse:
              'If you type `http://10.10.250.99` in a CTF and the browser redirects to `http://rootforge.thm` with "Server Not Found", add `10.10.250.99 rootforge.thm` to `/etc/hosts`!',
            defenderFix:
              'Monitor `/etc/hosts` and `/etc/resolv.conf` integrity to prevent DNS hijacking or rogue hostname redirection.'
          },
          {
            artifact: 'Linux Firewall Shield: ufw status',
            locationExample: 'ufw status  -->  22/tcp ALLOW, 80/tcp ALLOW',
            hackerUse:
              'Once inside a box, running `ufw status` shows which ports are blocked from the outside world—helping you spot internal-only ports to forward!',
            defenderFix:
              'Set `ufw default deny incoming`, explicitly allow only required ports (`ufw allow 22/tcp`), and enable the firewall (`ufw enable`).'
          },
          {
            artifact: 'SSH Private & Authorized Keys: ~/.ssh/',
            locationExample: '~/.ssh/id_rsa  &  ~/.ssh/authorized_keys',
            hackerUse:
              'If you find an `id_rsa` file via LFI, FTP, or SMB, save it, run `chmod 600 id_rsa` (mandatory!), and log in with `ssh -i id_rsa user@IP`! Or drop your own `id_rsa.pub` into a user’s `~/.ssh/authorized_keys` for clean SSH access.',
            defenderFix:
              'Protect `~/.ssh` with `0700` and `authorized_keys` with `0600`, and password-protect private keys with a passphrase.'
          }
        ]
      },
      visualModel: {
        title: 'How `ip a`, `/etc/hosts`, `ufw`, and SSH Key Authentication Work Together',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 4 stages below to see how to read `ip a`, why `/etc/hosts` solves CTF redirect errors, how `ufw` filters doors, and how `id_rsa` + `authorized_keys` unlock SSH.',
        subtitleTechnical:
          'Inspect interface addressing (`lo`, `eth0`, `tun0`), local resolver overrides (`/etc/hosts`), `ufw` rulesets, and OpenSSH public-key authentication.',
        steps: [
          {
            id: 'mod17-step-1',
            label: '1. Reading `ip a`: The 3 Interfaces (`lo`, `eth0`, `tun0`)',
            actor: 'iproute2 (ip a)',
            simpleDesc:
              'When you type `ip a`, don’t get intimidated by the MAC addresses! Look for the 3 interface names and the word **`inet`** (which means IPv4 address): `1) lo` is `127.0.0.1` (your own machine); `2) eth0` is your normal local network; `3) tun0` is your TryHackMe / HTB VPN tunnel IP!',
            technicalDesc:
              '`ip a` queries kernel netlink sockets to display link-layer (`link/ether`) and network-layer (`inet`) addresses across active interfaces.',
            packetOrCommandPreview:
              '$ ip a\n1: lo: <LOOPBACK,UP>\n    inet 127.0.0.1/8        <-- Loopback ("Myself")\n2: eth0: <BROADCAST,UP>\n    inet 192.168.1.50/24    <-- Normal Local Network\n3: tun0: <POINTOPOINT,UP>\n    inet 10.10.14.22/23     <-- YOUR CTF VPN IP (Use this for Reverse Shells!)'
          },
          {
            id: 'mod17-step-2',
            label: '2. `/etc/hosts` & `/etc/resolv.conf`: Teaching Linux Custom Domain Names',
            actor: 'Local Name Resolver',
            simpleDesc:
              'In many CTF rooms, visiting `http://10.10.250.99` bounces your browser to `http://rootforge.thm`—and your browser says "Site can’t be reached" because public internet DNS doesn’t know fake `.thm` or `.htb` names! Adding `10.10.250.99 rootforge.thm` to `/etc/hosts` teaches your Linux machine that exact name instantly.',
            technicalDesc:
              'Static entries in `/etc/hosts` override DNS queries for virtual host (`Host:` header) routing in CTF environments, while `/etc/resolv.conf` specifies upstream DNS nameserver IPs.',
            packetOrCommandPreview:
              '$ cat /etc/hosts\n127.0.0.1       localhost\n10.10.250.99    rootforge.thm portal.rootforge.thm\n\n$ cat /etc/resolv.conf\nnameserver 1.1.1.1'
          },
          {
            id: 'mod17-step-3',
            label: '3. `ufw` (Uncomplicated Firewall): Locking the Building Doors',
            actor: 'UFW Firewall',
            simpleDesc:
              'A smart sysadmin doesn’t leave 65,535 doors unguarded. Using `ufw`, they set a simple bouncer list: allow Port 22 (SSH) and Port 80 (HTTP), and block everything else! Running `ufw status` prints the exact allow/deny table.',
            technicalDesc:
              '`ufw` configures kernel netfilter hooks to enforce default-deny inbound policies while permitting explicitly whitelisted TCP/UDP ports.',
            packetOrCommandPreview:
              '$ ufw status\nStatus: active\n\nTo                         Action      From\n--                         ------      ----\n22/tcp                     ALLOW       Anywhere\n80/tcp                     ALLOW       Anywhere\n3306/tcp                   DENY        Anywhere  (MySQL hidden from external Nmap!)'
          },
          {
            id: 'mod17-step-4',
            label: '4. SSH Key Authentication: `ssh-keygen`, `id_rsa` & `authorized_keys`',
            actor: 'OpenSSH Key Pair',
            simpleDesc:
              'Running `ssh-keygen` creates two files in `~/.ssh/`: **`id_rsa.pub`** (the Public Padlock, which is placed inside `~/.ssh/authorized_keys` on the server) and **`id_rsa`** (your Private Key). Remember the #1 rule in CTFs: if you download a leaked `id_rsa` key, you MUST run `chmod 600 id_rsa` first, or SSH will refuse to use it!',
            technicalDesc:
              'OpenSSH enforces strict file mode checks on private keys, rejecting any `id_rsa` with group/world permissions (`permissions 0644 for id_rsa are too open`). Setting `chmod 600 id_rsa` satisfies the check.',
            packetOrCommandPreview:
              '# On Your AttackBox after finding a leaked id_rsa key:\n$ chmod 600 id_rsa\n$ ssh -i id_rsa cadet@10.10.170.22\n\n# On the Server inside ~/.ssh/:\n-rw------- 1 cadet cadet  authorized_keys  (Holds allowed public keys)'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Inspect Your Network Interfaces & Find Your `tun0` VPN IP',
          fullCommand: 'ip a',
          summarySimple:
            'Lists all network connections on your Linux machine (`lo`, `eth0`, and `tun0`) along with their `inet` IP addresses.',
          summaryTechnical:
            'Displays all network interfaces and assigned IPv4/IPv6 addresses via `iproute2`.',
          sampleOutput:
            '1: lo: inet 127.0.0.1/8\n2: eth0: inet 192.168.1.50/24\n3: tun0: inet 10.10.14.22/23',
          tokens: [
            {
              part: 'ip',
              role: 'command',
              simpleMeaning: 'The modern Linux networking command that replaced the old `ifconfig` tool.',
              technicalMeaning: 'Primary `iproute2` network configuration utility.'
            },
            {
              part: 'a',
              role: 'argument',
              simpleMeaning: 'Short for `address`—tells `ip` to show all IP addresses on every network card.',
              technicalMeaning: 'Abbreviation for the `address` subcommand.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Check Which Port Doors the Linux Firewall (`ufw`) Allows or Blocks',
          fullCommand: 'ufw status',
          summarySimple:
            'Prints a clean table showing whether the Uncomplicated Firewall (`ufw`) is active and which ports are allowed in.',
          summaryTechnical:
            'Queries active `ufw` netfilter rules and inbound port policies.',
          sampleOutput:
            'Status: active\nTo          Action      From\n22/tcp      ALLOW       Anywhere\n80/tcp      ALLOW       Anywhere',
          tokens: [
            {
              part: 'ufw',
              role: 'command',
              simpleMeaning: 'Stands for "Uncomplicated Firewall"—the beginner-friendly Linux firewall manager.',
              technicalMeaning: 'Host firewall configuration tool managing `iptables`/`nftables`.'
            },
            {
              part: 'status',
              role: 'argument',
              simpleMeaning: 'Asks `ufw` to print its current active rule table.',
              technicalMeaning: 'Displays active firewall state and rule list.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Lock Down a Private SSH Key (`chmod 600`) & Verify `authorized_keys`',
          fullCommand: 'chmod 600 ~/.ssh/id_rsa && cat ~/.ssh/authorized_keys',
          summarySimple:
            'Sets strict owner-only permissions (`600`) on your private SSH key so OpenSSH accepts it, then reads `~/.ssh/authorized_keys` to verify the hardened key login!',
          summaryTechnical:
            'Applies mode `0600` (`-rw-------`) to `~/.ssh/id_rsa` and inspects authorized public keys in `~/.ssh/authorized_keys`.',
          sampleOutput:
            '[Permissions updated] ~/.ssh/id_rsa now has permissions: -rw-------\nssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICyberForgeKey cadet@cyberforge\n# Hardened SSH Key Login Verified! Flag: flag{linux_network_ufw_ssh_hardened_17}',
          tokens: [
            {
              part: 'chmod 600 ~/.ssh/id_rsa',
              role: 'command',
              simpleMeaning:
                'Locks your private key to `-rw-------` (Owner read/write only). Without `chmod 600`, SSH refuses to use a private key!',
              technicalMeaning: 'Restricts file permissions on the private key to octal `0600`.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the next command immediately after permissions are updated.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'cat ~/.ssh/authorized_keys',
              role: 'command',
              simpleMeaning: 'Reads the list of public padlocks allowed to log into this Linux account via SSH.',
              technicalMeaning: 'Outputs the contents of `~/.ssh/authorized_keys`.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod17-out-1',
          title: 'Example 1: Why SSH Rejects a Leaked Key Until You Run `chmod 600 id_rsa`',
          command: 'ssh -i id_rsa user@10.10.170.22',
          contextSimple:
            'Every single CTF player hits this scary-looking error the first time they download a leaked `id_rsa` key. Here is what it means and the 5-second fix:',
          contextTechnical:
            'OpenSSH private key permission enforcement and remediation via `chmod 600`.',
          lines: [
            {
              line: '@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@',
              annotationSimple:
                'OpenSSH prints a giant warning banner to get your attention—don’t panic, your key is NOT broken!',
              annotationTechnical: 'Standard OpenSSH security warning header.'
            },
            {
              line: 'WARNING: UNPROTECTED PRIVATE KEY FILE! Permissions 0644 for id_rsa are too open.',
              annotationSimple:
                'Here is the exact reason: when you downloaded `id_rsa`, Linux gave it default `644` (`-rw-r--r--`) permissions. SSH says: "I refuse to use a private key that other users on your computer are allowed to read!"',
              annotationTechnical:
                'Mode `0644` permits group/other read access, violating OpenSSH key privacy requirements.'
            },
            {
              line: 'FIX: $ chmod 600 id_rsa && ssh -i id_rsa user@10.10.170.22',
              annotationSimple:
                'Running `chmod 600 id_rsa` changes it to `-rw-------` (only YOU can read it), and SSH immediately lets you log right in!',
              annotationTechnical:
                'Setting mode `0600` resolves the check and authenticates using the `-i` identity file.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Linux Networking / SSH Hardening & HTB Virtual Hosts',
        platform: 'TryHackMe',
        scenarioSimple:
          'Three things from this module will save you in almost every CTF room: 1) Running `ip a` to check your `tun0` IP; 2) Adding `<TARGET_IP> domain.thm` to `/etc/hosts` whenever a room uses a custom domain name; and 3) Running `chmod 600 id_rsa` before logging in with `ssh -i id_rsa user@IP`!',
        scenarioTechnical:
          'Core operational habits across both offensive CTFs (`tun0` verification, `/etc/hosts` vhost routing, `chmod 600 id_rsa`) and defensive sysadmin hardening (`ufw`, `authorized_keys`).',
        clueToLookFor:
          'If a CTF website link points to `http://internal.box.htb` instead of an IP address, that is your 100% cue to open `/etc/hosts`!',
        numberOneMistake:
          'Using your `eth0` IP address (`192.168.x.x`) instead of your `tun0` VPN IP (`10.10.x.x` or `10.8.x.x`) inside a reverse shell—the target machine can only reach you through the `tun0` VPN tunnel!',
        proTip:
          'Remember which SSH key goes where: `.pub` = **PUB**lic padlock (goes onto the server inside `~/.ssh/authorized_keys`). No `.pub` (`id_rsa`) = Private key (stays with you, locked with `chmod 600`, used with `ssh -i id_rsa`).'
      },
      lab: {
        id: 'lab-17-1',
        title: 'Micro-Lab 17: Inspect `ip a`, Check `/etc/hosts` & `ufw`, and Verify SSH `authorized_keys`',
        scenarioSimple:
          'Practice essential Linux networking and SSH hardening! Step 1: Run `ip a` to inspect your network interfaces (`lo`, `eth0`, `tun0`) and `cat /etc/hosts` to see the local domain mapping. Step 2: Check the firewall status with `ufw status`. Step 3: Read `~/.ssh/authorized_keys` (`cat ~/.ssh/authorized_keys`) to verify the SSH key configuration and capture the flag!',
        scenarioTechnical:
          'Enumerate network interfaces (`ip a`), local hostname mappings (`cat /etc/hosts`), firewall rules (`ufw status`), and authorized SSH keys (`cat ~/.ssh/authorized_keys`).',
        targetIp: '10.10.170.22 (Hardened Node)',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-netnode',
        flagValue: 'flag{linux_network_ufw_ssh_hardened_17}',
        xpReward: 350,
        objectives: [
          {
            id: 'obj-17-1',
            label: 'Step 1: Inspect network interfaces (`ip a`) or local hosts (`cat /etc/hosts`)',
            checkCommandOrOutput: 'ip a|tun0|/etc/hosts'
          },
          {
            id: 'obj-17-2',
            label: 'Step 2: Check active Linux firewall rules (`ufw status`)',
            checkCommandOrOutput: 'ufw'
          },
          {
            id: 'obj-17-3',
            label: 'Step 3: Inspect `~/.ssh/authorized_keys` and submit the flag',
            checkCommandOrOutput: 'flag{linux_network_ufw_ssh_hardened_17}'
          }
        ],
        hints: [
          'Hint 1: Type `ip a` to see your `lo`, `eth0`, and `tun0` network interfaces, and type `cat /etc/hosts` to inspect local domain mappings.',
          'Hint 2: Check which ports the firewall allows by typing: `ufw status`',
          'Reveal Step: Read the SSH authorized keys file with `cat ~/.ssh/authorized_keys` (or `cat .ssh/authorized_keys`) and submit `flag{linux_network_ufw_ssh_hardened_17}`!'
        ],
        filesystem: MODULE_17_FILESYSTEM
      },
      quizQuestion: {
        question:
          'When you run `ip a` on your Linux AttackBox while connected to TryHackMe or Hack The Box, which network interface holds your VPN tunnel IP address?',
        options: [
          '`lo` (127.0.0.1)',
          '`tun0` (Tunnel 0)',
          '`printer0`',
          '`cdrom0`'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! `tun0` is your encrypted OpenVPN tunnel interface. Whenever a target CTF machine needs to connect back to you, you always give it your `tun0` IP address!'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 3: Why do CTF players and sysadmins add lines like `10.10.250.99 rootforge.thm` to the `/etc/hosts` file?',
          options: [
            'So Linux immediately translates the custom hostname `rootforge.thm` to IP `10.10.250.99` without needing a public internet DNS server',
            'To make the hard drive spin faster',
            'To delete old log files',
            'To change the root password'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Linux checks `/etc/hosts` before asking external DNS servers, making it essential for accessing virtual hosts like `rootforge.thm` or `internal.htb`.'
        },
        {
          question:
            'Question 2 of 3: In SSH key-based authentication (`ssh-keygen`), what is the difference between `id_rsa` and `id_rsa.pub`?',
          options: [
            '`id_rsa.pub` is the Public padlock that goes into `~/.ssh/authorized_keys` on the server; `id_rsa` is your secret Private key that stays with you (protected with `chmod 600`)',
            'Both files should be posted publicly on social media',
            '`id_rsa` goes on the server and `id_rsa.pub` is deleted',
            'They are both firewall rules'
          ],
          correctIndex: 0,
          explanation:
            'Exactly right! The `.pub` file is the public lock placed in `authorized_keys`, while `id_rsa` is your private key (which requires `chmod 600 id_rsa` so SSH trusts it).'
        },
        {
          question:
            'Question 3 of 3: What does the command `ufw status` show a system administrator or security auditor?',
          options: [
            'The list of active firewall rules showing which network ports (`22/tcp`, `80/tcp`) are allowed (`ALLOW`) or blocked (`DENY`)',
            'The temperature of the CPU',
            'The contents of `/etc/shadow`',
            'A list of zipped folders'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! `ufw` (Uncomplicated Firewall) displays whether the host firewall is active and which ports are permitted or denied.'
        }
      ]
    }
  ]
};

export const STAGE6_MODULE_18: ModuleItem = {
  id: 'mod-18',
  stageId: 'stage-6',
  number: 18,
  title: 'Module 18: Storage, Archives & Packages (+ 3-Step Sysadmin Drill)',
  summary:
    'Master tar (-xzvf / -czvf), gzip, zip/unzip, disk space checks (df -h & du -sh), package management (apt update/upgrade), and complete a 3-step simulated sysadmin & CTF drill.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-18-1',
      moduleId: 'mod-18',
      number: '18.1',
      title: 'Storage (`df -h`, `du -sh`), Archives (`tar -xzvf`), & Package Management (`apt`)',
      subtitle:
        'How to unpack `.tar.gz` backup files without memorizing 20 flags, check hard drive space, keep Linux patched with `apt`, and pass the 3-step Stage 6 Sysadmin Drill.',
      estimatedMinutes: 20,
      xp: 400,
      analogy: {
        objectTitle:
          'Vacuum-Sealed Moving Boxes (`tar.gz`), Warehouse Fuel Gauges (`df -h` vs `du -sh`), & The Official App Store (`apt`)',
        simpleStory:
          'To round out your Deep Linux & Sysadmin toolkit, let’s make 3 everyday Linux chores effortless:\n1. **Vacuum-Sealed Moving Boxes (`tar` + `gzip` = `.tar.gz`):** On Windows, one `.zip` file both bundles files together and squishes them smaller. Linux splits that into two steps: **`tar`** (Tape Archive) puts 50 files into one big cardboard box (`.tar`), and **`gzip`** vacuum-seals the box to shrink its size (`.tar.gz`). You only ever need to memorize ONE 4-letter flag combo to unpack them: **`tar -xzvf filename.tar.gz`** — **X**tract **Z**ipped **V**erbose **F**ile!\n2. **Two Storage Gauges (`df -h` vs `du -sh`):** **`df -h`** (Disk Free) shows how full the whole hard drive warehouse is. **`du -sh`** (Disk Usage) weighs a single folder so you can find which folder is eating all the space (the `-h` stands for **Human-readable**, meaning it prints `4.2G` and `15M` instead of `4509715660` bytes!).\n3. **The Official Linux App Store (`apt`):** Instead of downloading shady `.exe` installers from random websites, Ubuntu/Debian Linux uses **`apt`**. Running `sudo apt update` refreshes the store catalog, and `sudo apt upgrade` installs the latest security patches for every program on the computer at once!',
        technicalStory:
          'POSIX archiving separates file concatenation (`tar`) from stream compression (`gzip` via `-z`, `bzip2` via `-j`, `xz` via `-J`). Extracting a gzip-compressed tarball (`tar -xzvf archive.tar.gz`) invokes `-x` (extract), `-z` (filter through `gzip`), `-v` (verbose file listing), and `-f` (target archive filename). Filesystem capacity is queried at the block-device mount level via `df -h` (`statvfs`) and at the directory subtree level via `du -sh`. On Debian/Ubuntu systems, `apt` and `dpkg` manage `.deb` package repositories, dependency resolution, and security patching.',
        mappings: [
          {
            realWorld: 'Unpacking a Vacuum-Sealed Moving Box',
            cyberTerm: 'tar -xzvf backup.tar.gz',
            plainMeaning:
              'Unpacks a `.tar.gz` archive: -x (Extract), -z (un-Gzip), -v (Verbose: show filenames as they unpack), -f (File name comes next).'
          },
          {
            realWorld: 'Packing Files Into a Vacuum-Sealed Box',
            cyberTerm: 'tar -czvf backup.tar.gz folder/',
            plainMeaning:
              'Just swap `-x` (Extract) for `-c` (Create)! Packs `folder/` into a new compressed `backup.tar.gz` file.'
          },
          {
            realWorld: 'Checking the Whole Hard Drive Warehouse Fuel Gauge',
            cyberTerm: 'df -h (Disk Free - Human Readable)',
            plainMeaning:
              'Shows total, used, and free space on every mounted drive in easy units like MB (`M`) and GB (`G`).'
          },
          {
            realWorld: 'Weighing One Specific Folder on a Scale',
            cyberTerm: 'du -sh /var/log (Disk Usage - Summary Human)',
            plainMeaning:
              'Calculates the total size (`-s` summary, `-h` human units) of a specific folder.'
          },
          {
            realWorld: 'Refreshing the App Store Catalog & Installing All Security Patches',
            cyberTerm: 'sudo apt update && sudo apt upgrade',
            plainMeaning:
              '`apt update` downloads the latest list of available versions; `apt upgrade` actually installs the security updates.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Backup Archives (.tar.gz) & Package Lists (dpkg / apt) Are CTF Goldmines',
        whyItMattersSimple:
          'Why do ethical hackers and sysadmins care so much about `tar`, `df -h`, and `apt`?\n• **In CTFs (Attacker Side):** Whenever you explore `/var/backups`, `/opt`, or `/var/www/html`, you will frequently find a compressed backup file like `backup_archive.tar.gz` or `site_backup.zip`. Beginners try to run `cat backup_archive.tar.gz` and get a screen full of garbled binary symbols! Pros immediately unpack it with `tar -xzvf backup_archive.tar.gz` to reveal old SSH keys, `.git` history, or database passwords!\n• **In Sysadmin Defense (Blue Team Side):** Running `sudo apt update && sudo apt upgrade` patches the exact CVEs (known software vulnerabilities) that attackers search for when they inspect Nmap `-sV` banners or run `dpkg -l`!',
        whyItMattersTechnical:
          'Post-exploitation enumeration frequently targets archival artifacts (`.tar.gz`, `.tgz`, `.zip`, `.bak`) in `/var/backups` or `/tmp` containing historical credentials or source code. Additionally, querying installed package versions via `dpkg -l` or `apt list --installed` identifies unpatched user-space binaries and kernel images susceptible to local privilege escalation.',
        topTargets: [
          {
            artifact: 'Forgotten Server Backup Archives',
            locationExample: '/var/backups/backup_archive.tar.gz',
            hackerUse:
              'Never ignore a `.tar.gz`, `.tgz`, or `.zip` file! Copy it to `/tmp` or your current folder and unpack it with `tar -xzvf <file>` or `unzip <file>` to inspect every file inside.',
            defenderFix:
              'Store backup archives on isolated off-server storage with strict `0600` root-only permissions and encryption (`gpg`).'
          },
          {
            artifact: 'Installed Package Inventory: dpkg -l & apt',
            locationExample: 'dpkg -l  |  apt update && apt upgrade',
            hackerUse:
              'Run `dpkg -l` to list every installed program and its exact version number—useful for spotting an outdated sudo, polkit, or kernel version.',
            defenderFix:
              'Enable `unattended-upgrades` and regularly run `sudo apt update && sudo apt upgrade` to patch vulnerable packages.'
          },
          {
            artifact: 'Disk Space Exhaustion & Hidden Partitions: df -h',
            locationExample: 'df -h  &  du -sh /* 2>/dev/null',
            hackerUse:
              '`df -h` reveals extra mounted hard drives, NFS network shares, or secondary partitions (like `/mnt/secret_vault`) that you might miss if you only check `/home`!',
            defenderFix:
              'Monitor disk utilization with `df -h` and separate `/var/log` and `/tmp` onto dedicated partitions so log flooding cannot crash the root `/` partition.'
          }
        ]
      },
      visualModel: {
        title: 'How `tar -xzvf`, `df -h` / `du -sh`, and `apt` Work Step by Step',
        type: 'folder-tree',
        subtitleSimple:
          'Click through the 4 steps below to lock in the `tar -xzvf` flag trick, compare `df -h` vs `du -sh`, and review the 3-step Stage 6 terminal drill.',
        subtitleTechnical:
          'Compare tarball extraction flags (`-xzvf`), block vs. directory storage metrics (`df` vs `du`), and Debian APT lifecycle commands.',
        steps: [
          {
            id: 'mod18-step-1',
            label: '1. The Only `tar` Trick You Need: `-xzvf` (Unpack) vs `-czvf` (Pack)',
            actor: 'tar + gzip',
            simpleDesc:
              'People joke that nobody remembers `tar` flags—until they learn this 4-letter rhythm:\n• **Unpack (`.tar.gz`):** `tar -xzvf archive.tar.gz` -> **X**tract **Z**ipped **V**erbose **F**ile.\n• **Pack (`.tar.gz`):** `tar -czvf archive.tar.gz my_folder/` -> **C**reate **Z**ipped **V**erbose **F**ile.\nNotice that `-f` (File) must ALWAYS be the last letter right before the `.tar.gz` filename!',
            technicalDesc:
              'The `-f` flag expects the archive filename as its immediate next token; placing `-f` at the end of `-xzvf` ensures proper argument parsing.',
            packetOrCommandPreview:
              '# Unpack a .tar.gz archive in your current folder:\n$ tar -xzvf backup_archive.tar.gz\nextracted_loot.txt\nconfig_notes.txt\n\n# Unpack a .zip archive:\n$ unzip archive.zip'
          },
          {
            id: 'mod18-step-2',
            label: '2. Storage Check: `df -h` (Whole Disks) vs `du -sh` (Single Folder)',
            actor: 'Disk Free & Disk Usage',
            simpleDesc:
              'Need to see all hard drives and mounted shares on a Linux box? Run `df -h`. Need to see how big one specific folder is? Run `du -sh /var/www`. Always include `-h` so Linux prints human-friendly `MB` and `GB`!',
            technicalDesc:
              '`df -h` reads superblock statistics for mounted filesystems; `du -sh` sums inode block allocations across a directory tree.',
            packetOrCommandPreview:
              '$ df -h\nFilesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   12G   28G  30% /\n10.10.10.5:/srv 100G   45G   55G  45% /mnt/nfs_backup  <-- Mounted share!\n\n$ du -sh /var/www/html\n24M     /var/www/html'
          },
          {
            id: 'mod18-step-3',
            label: '3. Keeping Linux Patched: `apt update` vs `apt upgrade`',
            actor: 'APT Package Manager',
            simpleDesc:
              'Beginners often think `apt update` updates their programs. Surprise! `apt update` only downloads the newest **menu catalog** from Ubuntu’s servers. You must run `apt upgrade` right after it to actually download and install the new program versions!',
            technicalDesc:
              '`apt update` synchronizes package index lists from `/etc/apt/sources.list`; `apt upgrade` resolves and installs updated `.deb` packages.',
            packetOrCommandPreview:
              '# Step 1: Refresh the package catalog\n$ sudo apt update\n# Step 2: Install all security patches\n$ sudo apt upgrade -y'
          },
          {
            id: 'mod18-step-4',
            label: '4. Your 3-Step Stage 6 Terminal Drill Preview',
            actor: 'Sysadmin & CTF Drill',
            simpleDesc:
              'In the terminal lab below, you will combine all three Stage 6 modules in a fast 3-step drill:\n1) Inspect the SSH service (`systemctl status ssh`)\n2) Unpack the backup archive (`tar -xzvf backup_archive.tar.gz`) and read `extracted_loot.txt`\n3) Verify the firewall (`ufw status`)!',
            technicalDesc:
              'Hands-on verification combining `systemd` service inspection, `tar` gzip extraction, and `ufw` firewall auditing.',
            packetOrCommandPreview:
              '1. $ systemctl status ssh\n2. $ tar -xzvf backup_archive.tar.gz && cat extracted_loot.txt\n3. $ ufw status'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Check Mounted Hard Drives & Available Space in Human Units',
          fullCommand: 'df -h && du -sh /home/cadet',
          summarySimple:
            'Shows free space across all mounted hard drives (`df -h`) and measures the total size of `/home/cadet` (`du -sh`) in human-readable MB/GB.',
          summaryTechnical:
            'Reports filesystem block utilization (`df -h`) and summarizes directory disk usage (`du -sh`).',
          sampleOutput:
            'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   12G   28G  30% /\n---\n4.2M    /home/cadet',
          tokens: [
            {
              part: 'df -h',
              role: 'command',
              simpleMeaning: 'Stands for "Disk Free (Human-readable)"—shows all mounted drives and how full they are.',
              technicalMeaning: 'Displays mounted filesystem capacity in powers of 1024 (`M`, `G`).'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the second command immediately after `df -h`.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'du -sh /home/cadet',
              role: 'command',
              simpleMeaning: 'Stands for "Disk Usage (Summary + Human-readable)"—weighs the `/home/cadet` folder.',
              technicalMeaning: 'Calculates total disk space consumed by `/home/cadet`.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Unpack a Compressed `.tar.gz` Backup Archive',
          fullCommand: 'tar -xzvf backup_archive.tar.gz',
          summarySimple:
            'Extracts (`-x`) a gzip-compressed (`-z`) archive while printing each unpacked filename (`-v`) from file (`-f`) `backup_archive.tar.gz`.',
          summaryTechnical:
            'Decompresses and extracts a GNU tar gzip archive into the current working directory.',
          sampleOutput:
            'extracted_loot.txt\n[Archive unpacked! Run "cat extracted_loot.txt" to read the extracted file]',
          tokens: [
            {
              part: 'tar',
              role: 'command',
              simpleMeaning: 'Short for "Tape Archive"—the standard Linux tool for packing and unpacking `.tar` and `.tar.gz` bundles.',
              technicalMeaning: 'GNU archiving utility.'
            },
            {
              part: '-xzvf',
              role: 'flag',
              simpleMeaning:
                'The 4 magic letters: -x (eXtract), -z (un-gZip), -v (Verbose: list files as they come out), -f (File name follows next).',
              technicalMeaning: 'Combined extraction, gzip decompression, verbose output, and file specification flags.'
            },
            {
              part: 'backup_archive.tar.gz',
              role: 'argument',
              simpleMeaning: 'The compressed backup file you want to unpack into your current folder.',
              technicalMeaning: 'Target tarball path.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Complete the 3-Step Stage 6 Sysadmin Drill in One Chain',
          fullCommand: 'systemctl status ssh && tar -xzvf backup_archive.tar.gz && ufw status',
          summarySimple:
            'Checks the SSH daemon status, unpacks `backup_archive.tar.gz` into your folder, and verifies the `ufw` firewall rules in one smooth pipeline!',
          summaryTechnical:
            'Chains systemd service verification, tarball extraction, and firewall status auditing.',
          sampleOutput:
            '● ssh.service - OpenBSD Secure Shell server (Active: active running)\n---\nextracted_loot.txt\n---\nStatus: active (22/tcp ALLOW, 80/tcp ALLOW)',
          tokens: [
            {
              part: 'systemctl status ssh',
              role: 'command',
              simpleMeaning: 'Step 1: Confirms the SSH background service is active and running.',
              technicalMeaning: 'Queries `ssh.service` status.'
            },
            {
              part: 'tar -xzvf backup_archive.tar.gz',
              role: 'command',
              simpleMeaning: 'Step 2: Unpacks `backup_archive.tar.gz` to extract `extracted_loot.txt` into your folder!',
              technicalMeaning: 'Extracts the compressed tarball.'
            },
            {
              part: 'ufw status',
              role: 'command',
              simpleMeaning: 'Step 3: Verifies the active Linux firewall rules.',
              technicalMeaning: 'Displays active UFW rules.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Linux System Administration & CTF Backup Hunting',
        platform: 'TryHackMe',
        scenarioSimple:
          'Whenever you find a `.tar.gz` file on a CTF server, don’t try to `cat` it directly! Run `tar -xzvf filename.tar.gz` to unpack the real text files inside, then use `ls -la` and `cat` to read what popped out!',
        scenarioTechnical:
          'Extracting compressed backups in `/var/backups` or `/home` and auditing mounted filesystems via `df -h` are standard post-exploitation enumeration steps.',
        clueToLookFor:
          'Look for files ending in `.tar`, `.tar.gz`, `.tgz`, or `.zip` inside `/var/backups`, `/opt`, or `/home`, and check `df -h` for unusual mounted drives like `/mnt/backup`.',
        numberOneMistake:
          'Putting `-f` in the middle of the flags (like `tar -fxzv file.tar.gz`)—because `-f` demands the filename immediately after it, always keep **`f` as the very last letter** (`-xzvf`)!',
        proTip:
          'Once you run `tar -xzvf backup_archive.tar.gz` in the terminal lab below, our virtual filesystem creates `extracted_loot.txt` right in your folder so you can read it with `cat extracted_loot.txt`!'
      },
      lab: {
        id: 'lab-18-1',
        title: 'Micro-Lab 18: 3-Step Sysadmin Drill (Inspect Service, Unpack Archive, Check Firewall)',
        scenarioSimple:
          'Complete the 3-step Stage 6 Sysadmin & CTF Drill! Step 1: Inspect the SSH service status with `systemctl status ssh`. Step 2: Unpack `backup_archive.tar.gz` using `tar -xzvf backup_archive.tar.gz`, then read the newly extracted file with `cat extracted_loot.txt`. Step 3: Check the firewall status with `ufw status` and submit the flag!',
        scenarioTechnical:
          'Execute the 3-step Stage 6 verification drill: query `ssh.service` via `systemctl status ssh`, extract `backup_archive.tar.gz` via `tar -xzvf backup_archive.tar.gz` and read `extracted_loot.txt`, and audit firewall rules via `ufw status`.',
        targetIp: '10.10.180.18 (Sysadmin Archive Node)',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-storage',
        flagValue: 'flag{stage6_sysadmin_archive_master_18}',
        xpReward: 400,
        objectives: [
          {
            id: 'obj-18-1',
            label: 'Step 1: Inspect the SSH service (`systemctl status ssh`)',
            checkCommandOrOutput: 'systemctl'
          },
          {
            id: 'obj-18-2',
            label: 'Step 2: Unpack `backup_archive.tar.gz` (`tar -xzvf backup_archive.tar.gz`)',
            checkCommandOrOutput: 'extracted_loot.txt|tar'
          },
          {
            id: 'obj-18-3',
            label: 'Step 3: Check firewall (`ufw status`), read `cat extracted_loot.txt`, & submit the flag',
            checkCommandOrOutput: 'flag{stage6_sysadmin_archive_master_18}'
          }
        ],
        hints: [
          'Hint 1: First inspect the running SSH service by typing: `systemctl status ssh`',
          'Hint 2: Next unpack the compressed backup file in your folder by typing: `tar -xzvf backup_archive.tar.gz`',
          'Reveal Step: Check the firewall with `ufw status`, then read the newly unpacked file with `cat extracted_loot.txt` and submit `flag{stage6_sysadmin_archive_master_18}`!'
        ],
        filesystem: MODULE_18_FILESYSTEM
      },
      quizQuestion: {
        question:
          'What does each letter in the classic Linux archive command `tar -xzvf backup_archive.tar.gz` stand for?',
        options: [
          'eXtract, un-gZip, Verbose (show filenames), File',
          'eXit, Zero, Verify, Format',
          'Delete, Zip, View, Find',
          'Copy, Zoom, Paste, Folder'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! `-x` = Extract, `-z` = Gzip compression, `-v` = Verbose list of files, and `-f` = File name follows next!'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 3: You find a compressed backup file named `backup_archive.tar.gz` on a Linux server. Which command unpacks it into your current folder?',
          options: [
            '`tar -xzvf backup_archive.tar.gz`',
            '`cat backup_archive.tar.gz`',
            '`chmod 777 backup_archive.tar.gz`',
            '`ping backup_archive.tar.gz`'
          ],
          correctIndex: 0,
          explanation:
            'Correct! `tar -xzvf` decompresses (`-z`) and extracts (`-x`) the files inside the `.tar.gz` archive.'
        },
        {
          question:
            'Question 2 of 3: What is the difference between `df -h` and `du -sh <folder>`?',
          options: [
            '`df -h` shows free/used space across all mounted hard drives and partitions, while `du -sh` calculates the total size of a specific folder in human-readable units (`MB`/`GB`)',
            '`df -h` deletes files and `du -sh` undeletes them',
            'They both configure the firewall',
            '`df -h` only works on Windows'
          ],
          correctIndex: 0,
          explanation:
            'Exactly right! Use `df -h` (Disk Free) to see all mounted drives/partitions and `du -sh` (Disk Usage) to weigh a specific directory.'
        },
        {
          question:
            'Question 3 of 3: On Ubuntu/Debian Linux, why do sysadmins run `sudo apt update` followed by `sudo apt upgrade`?',
          options: [
            '`apt update` refreshes the catalog list of available packages from the repository, and `apt upgrade` downloads and installs the new security patches',
            '`apt update` formats the disk and `apt upgrade` installs Windows',
            'They both do the exact same thing',
            'To turn off SSH'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! `apt update` updates the package index list, and `apt upgrade` actually upgrades the installed software packages to their patched versions.'
        }
      ]
    }
  ]
};

export const STAGE6_SYSADMIN: StageItem = {
  id: 'stage-6',
  number: 6,
  title: 'Stage 6: Deep Linux & System Administration',
  tagline:
    'Master processes & systemd services, Linux networking & SSH key hardening, and storage, tar archives & apt package management.',
  status: 'active',
  modules: [
    STAGE6_MODULE_16,
    STAGE6_MODULE_17,
    STAGE6_MODULE_18
  ]
};
