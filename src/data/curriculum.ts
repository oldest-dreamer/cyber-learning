import { StageItem, VirtualFileNode } from '../types/academy';
import { STAGE2_MODULE_4 } from './stage2_mod4';
import { STAGE2_MODULE_5 } from './stage2_mod5';
import { STAGE2_MODULE_6 } from './stage2_mod6';
import { STAGE3_MODULE_7, STAGE3_MODULE_8 } from './stage3_recon';
import { STAGE3_MODULE_9 } from './stage3_mod9';
import { STAGE4_MODULE_10 } from './stage4_mod10';
import { STAGE4_MODULE_11 } from './stage4_mod11';
import { STAGE4_MODULE_12 } from './stage4_mod12';
import { STAGE5_MODULE_13 } from './stage5_mod13';
import { STAGE5_MODULE_14, STAGE5_MODULE_15 } from './stage5_finale';
import { STAGE6_SYSADMIN } from './stage6_sysadmin';
import { STAGE7_CODING } from './stage7_coding';
import { STAGE8_BLUETEAM } from './stage8_blueteam';

const MODULE_1_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'welcome.txt': {
            name: 'welcome.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              'Welcome to CyberForge Linux Box #01!\nRemember: Regular "ls" hides files that start with a dot (.).\nTry checking the "mission_brief" directory and look for hidden files using: ls -la'
          },
          '.secret_note': {
            name: '.secret_note',
            type: 'file',
            hidden: true,
            permissions: '-rw-------',
            owner: 'cadet',
            content: 'Nice catch! Dot-files are invisible unless you run ls -la. Keep exploring /home/cadet/mission_brief!'
          },
          mission_brief: {
            name: 'mission_brief',
            type: 'dir',
            permissions: 'drwxr-xr-x',
            owner: 'cadet',
            children: {
              'readme.txt': {
                name: 'readme.txt',
                type: 'file',
                permissions: '-rw-r--r--',
                owner: 'cadet',
                content: 'Almost there! The flag is stored in a hidden file right inside this folder. Run "ls -la" to reveal it!'
              },
              '.first_flag.txt': {
                name: '.first_flag.txt',
                type: 'file',
                hidden: true,
                permissions: '-rw-r--r--',
                owner: 'cadet',
                content: 'CONGRATULATIONS! Your first Linux terminal flag is:\nflag{linux_tree_navigator_01}'
              }
            }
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
          'syslog.txt': {
            name: 'syslog.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'root',
            content: '[SYSTEM] Linux Kernel 6.8 booted cleanly. All doors monitored.'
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
      'hostname': {
        name: 'hostname',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content: 'cyberforge-training-01'
      }
    }
  }
};

const MODULE_2_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'network_target.txt': {
            name: 'network_target.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              'TARGET BRIEFING:\nTarget IP (House Address): 10.10.14.88\nStep 1: Verify the house is online using: ping 10.10.14.88\nStep 2: Knock on its port doors to see what services are open using: nmap -sV 10.10.14.88'
          }
        }
      }
    }
  }
};

const MODULE_3_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'ctf_checklist.txt': {
            name: 'ctf_checklist.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              'FIRST CTF ROOM PLAYBOOK:\nTarget Web Server: http://10.10.99.42\n1. Inspect the front page headers & HTML: curl -i http://10.10.99.42\n2. Check what paths search engines are told to ignore: curl http://10.10.99.42/robots.txt\n3. Fetch the secret path you discover to grab user.txt!'
          },
          'common.txt': {
            name: 'common.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: 'index.html\nrobots.txt\nadmin\nbackup\nsecret-portal'
          }
        }
      }
    }
  }
};

export const CURRICULUM_STAGES: StageItem[] = [
  {
    id: 'stage-0',
    number: 0,
    title: 'Stage 0: Absolute Zero (Before You Touch Hacking)',
    tagline: 'Zero prior knowledge required. Understand what Linux, folders, IPs, and ports actually are in everyday words.',
    status: 'active',
    modules: [
      {
        id: 'mod-1',
        stageId: 'stage-0',
        number: 1,
        title: 'Module 1: What Are Computers, OS, Linux & The Terminal?',
        summary: 'GUI vs CLI, why hackers use Linux, what a "shell" is, and how Linux folders grow like an upside-down tree.',
        unlocked: true,
        lessons: [
          {
            id: 'lesson-1-1',
            moduleId: 'mod-1',
            number: '1.1',
            title: 'The Terminal, The Shell & Why Hackers Live in Linux',
            subtitle: 'Why clicking icons with a mouse slows you down—and how typing 3 letters gives you superpowers.',
            estimatedMinutes: 8,
            xp: 150,
            analogy: {
              objectTitle: 'Ordering at a Drive-Thru: Picture Menu (GUI) vs Direct Kitchen Radio (Terminal)',
              simpleStory:
                'Using Windows or Mac with a mouse (called a GUI, or Graphical User Interface) is like pointing at shiny photos on a restaurant menu. You can only order what is printed on the page. Opening the Linux Terminal (CLI, or Command Line Interface) is like having a walkie-talkie directly to the head chef. You can ask for "search 10,000 files for the word password in 0.2 seconds"—something there is no button for!',
              technicalStory:
                'A Graphical User Interface (GUI) renders windows and icons via a display server, restricting users to pre-programmed UI events. The Terminal Emulator provides raw standard input/output (stdin/stdout) streams to a Shell (like Bash or Zsh), which parses text commands and invokes Operating System kernel system calls directly—enabling automation, piping, and headless remote administration over SSH.',
              mappings: [
                {
                  realWorld: 'Restaurant Building & Kitchen Engine',
                  cyberTerm: 'Operating System (Linux Kernel)',
                  plainMeaning: 'The boss software that controls the computer hardware (CPU, memory, hard drive).'
                },
                {
                  realWorld: 'Pointing at Pictures on a Menu',
                  cyberTerm: 'GUI (Graphical User Interface)',
                  plainMeaning: 'Clicking visual windows, folders, and buttons with a mouse.'
                },
                {
                  realWorld: 'Texting the Head Chef Directly',
                  cyberTerm: 'Terminal / CLI (Command Line)',
                  plainMeaning: 'A text box where you type fast, exact instructions to the computer.'
                },
                {
                  realWorld: 'Bilingual Kitchen Translator',
                  cyberTerm: 'The Shell (Bash / Zsh)',
                  plainMeaning: 'The program inside the terminal that reads your typed English commands and translates them for the computer.'
                },
                {
                  realWorld: 'Upside-Down Family Tree starting at "/"',
                  cyberTerm: 'Linux Directory Tree',
                  plainMeaning: 'Unlike Windows (which uses C:\\), Linux puts every folder inside one giant master folder simply named "/" (Root).'
                }
              ]
            },
            visualModel: {
              title: 'How Linux Folders Work (No C:\\ Drive!) & How a Command Travels',
              type: 'folder-tree',
              subtitleSimple:
                'Click each step below to watch how your typed command travels through the Shell into the Linux folder tree starting at "/".',
              subtitleTechnical:
                'Trace how the Bash interpreter resolves working directories inside the Linux Virtual File System (VFS) hierarchy rooted at `/`.',
              steps: [
                {
                  id: 'step-1',
                  label: '1. The Master Trunk: / (Root Directory)',
                  actor: 'Filesystem Root (/)',
                  simpleDesc:
                    'Forget Windows "C:\\". In Linux, the entire computer starts at a single forward slash called "/" (pronounced "root"). Every single folder branches off from "/".',
                  technicalDesc:
                    'The Filesystem Hierarchy Standard (FHS) mounts the primary partition at `/`. All other devices, user directories, and virtual procfs nodes attach as subdirectories under `/`.',
                  packetOrCommandPreview: '/  (The trunk of the tree)\n├── home/   (Regular user bedrooms)\n├── etc/    (System settings & configs)\n├── var/    (Website files & logs)\n└── root/   (The Super-Admin private office)'
                },
                {
                  id: 'step-2',
                  label: '2. Your Bedroom: /home/cadet',
                  actor: 'User Home Directory',
                  simpleDesc:
                    'When you log in as a regular user named "cadet", you start inside your own personal folder: "/home/cadet". Each slash "/" simply means "go inside the next folder".',
                  technicalDesc:
                    'Unprivileged users (UID >= 1000) are assigned `/home/<username>` as `$HOME` (`~`), with read/write/execute permissions restricted to that user owner.',
                  packetOrCommandPreview: 'pwd  -->  /home/cadet\nwhoami  -->  cadet'
                },
                {
                  id: 'step-3',
                  label: '3. Seeing Invisible Files: Dot-Files (.secret)',
                  actor: 'Shell + ls Command',
                  simpleDesc:
                    'In Linux, any file or folder whose name starts with a period (like ".secret_note") is automatically hidden from regular view. You must add "-la" to your list command to expose them.',
                  technicalDesc:
                    'By convention, directory entries prefixed with `.` (along with `.` for current directory and `..` for parent directory) are omitted by `readdir` consumers unless the `-a` (all) flag is passed to `ls`.',
                  packetOrCommandPreview: '$ ls\nwelcome.txt   mission_brief\n\n$ ls -la\ndrwxr-xr-x cadet . \n-rw------- cadet .secret_note  <-- REVEALED!\n-rw-r--r-- cadet welcome.txt'
                },
                {
                  id: 'step-4',
                  label: '4. Walking Between Rooms & Reading Files',
                  actor: 'cd & cat Commands',
                  simpleDesc:
                    'Use "cd folder_name" (Change Directory) to walk into a folder, "cd .." to step one folder backward, and "cat filename" to print the words inside a file right onto your screen.',
                  technicalDesc:
                    '`cd` is a shell builtin invoking the `chdir()` syscall to update `$PWD`. `cat` (concatenate) opens a file descriptor, reads bytes until EOF, and writes them to `stdout`.',
                  packetOrCommandPreview: '$ cd mission_brief\n$ pwd\n/home/cadet/mission_brief\n$ cat readme.txt'
                }
              ]
            },
            commands: [
              {
                level: 'Baby Step',
                title: 'Check Who & Where You Are',
                fullCommand: 'whoami && pwd',
                summarySimple: 'Asks the computer two quick questions: "What user badge am I wearing?" and "Which folder room am I standing in?"',
                summaryTechnical: 'Chains `whoami` (effective username lookup) and `pwd` (print working directory) with the logical AND operator `&&`.',
                sampleOutput: 'cadet\n/home/cadet',
                tokens: [
                  {
                    part: 'whoami',
                    role: 'command',
                    simpleMeaning: 'Prints the username of the account you are currently logged into.',
                    technicalMeaning: 'Queries effective user ID (`geteuid`) and resolves it against `/etc/passwd`.'
                  },
                  {
                    part: '&&',
                    role: 'operator',
                    simpleMeaning: 'Means "and right after that finishes, immediately run the next command".',
                    technicalMeaning: 'Shell short-circuit logical AND operator: executes the second command only if exit code of the first is 0.'
                  },
                  {
                    part: 'pwd',
                    role: 'command',
                    simpleMeaning: 'Stands for "Print Working Directory"—shows the full folder path where you are standing right now.',
                    technicalMeaning: 'Reads the `$PWD` environment variable / resolves current working directory path from `/`.'
                  }
                ]
              },
              {
                level: 'Real Usage',
                title: 'Expose Hidden Files & Permissions',
                fullCommand: 'ls -la /home/cadet',
                summarySimple: 'Lists every single file inside `/home/cadet`, including hidden dot-files, who owns them, and who is allowed to read them.',
                summaryTechnical: 'Executes `ls` in long-listing mode (`-l`) including dot-prefixed entries (`-a`) on target directory path `/home/cadet`.',
                sampleOutput:
                  'drwxr-xr-x  cadet  .\n-rw-------  cadet  .secret_note\n-rw-r--r--  cadet  welcome.txt\ndrwxr-xr-x  cadet  mission_brief',
                tokens: [
                  {
                    part: 'ls',
                    role: 'command',
                    simpleMeaning: 'Short for "List"—shows the files and folders inside a directory.',
                    technicalMeaning: 'Standard GNU coreutil that enumerates directory entries.'
                  },
                  {
                    part: '-la',
                    role: 'flag',
                    simpleMeaning: 'Combines two upgrade switches: "-l" (show detailed list with owners/permissions) and "-a" (show ALL files, even hidden ones starting with a dot).',
                    technicalMeaning: 'Combined short option flags: `-l` formats inode metadata (mode bits, owner, size) and `-a` disables dot-file filtering.'
                  },
                  {
                    part: '/home/cadet',
                    role: 'argument',
                    simpleMeaning: 'The exact folder path you want to peek inside (if you leave this blank, it checks your current folder).',
                    technicalMeaning: 'Absolute target directory path argument passed to `ls`.'
                  }
                ]
              },
              {
                level: 'CTF Power Move',
                title: 'Hunt Down a Hidden Flag Across the Entire Computer',
                fullCommand: 'find / -name "*flag*" 2>/dev/null',
                summarySimple: 'Searches every single folder on the entire computer for any file with "flag" in its name, while throwing away annoying error messages.',
                summaryTechnical: 'Recursively traverses `/` matching filename glob `*flag*` while redirecting file descriptor 2 (`stderr`) to the null device.',
                sampleOutput: '/home/cadet/mission_brief/.first_flag.txt',
                tokens: [
                  {
                    part: 'find',
                    role: 'command',
                    simpleMeaning: 'The ultimate search-dog command that hunts through folders for files.',
                    technicalMeaning: 'Directory hierarchy traversal utility evaluating boolean expressions on each file.'
                  },
                  {
                    part: '/',
                    role: 'argument',
                    simpleMeaning: 'Tells find to start at the very top master folder ("/") so it checks the whole computer.',
                    technicalMeaning: 'Root starting path for recursive descent.'
                  },
                  {
                    part: '-name "*flag*"',
                    role: 'flag',
                    simpleMeaning: 'Says: match any filename that contains the word "flag" anywhere inside it (the * stars mean "anything before or after").',
                    technicalMeaning: 'Case-sensitive shell glob predicate tested against the base filename.'
                  },
                  {
                    part: '2>/dev/null',
                    role: 'operator',
                    simpleMeaning: 'The magic silencer! It takes all the ugly "Permission denied" error spam (channel 2) and dumps it into a black hole (/dev/null) so you only see real hits.',
                    technicalMeaning: 'Redirects standard error (`fd 2`) to the kernel discard device `/dev/null`.'
                  }
                ]
              }
            ],
            ctfBridge: {
              roomName: 'TryHackMe: Linux Fundamentals Part 1 & HTB: Starting Point',
              platform: 'TryHackMe',
              scenarioSimple:
                'You just logged into your very first target Linux machine. The room asks: "Find the hidden flag inside the user’s home folder." You type `ls`, see nothing useful, and think the machine is broken!',
              scenarioTechnical:
                'During post-exploitation enumeration, creators frequently store credentials, SSH private keys (`.ssh/id_rsa`), command history (`.bash_history`), or flags inside dot-prefixed files in `$HOME`.',
              clueToLookFor:
                'Whenever a folder looks suspiciously empty—or a CTF hint mentions "hidden in plain sight" or "dot files"—immediately run `ls -la`.',
              numberOneMistake:
                'Typing plain `ls` and assuming you saw every file in the folder, or forgetting that Linux is 100% CASE-SENSITIVE (`Readme.txt` and `readme.txt` are two completely different files!).',
              proTip:
                'In the terminal, use `cd ..` (with a space between cd and the two dots) to step back out of a folder, and press the Up Arrow key to reuse commands without retyping them.'
            },
            lab: {
              id: 'lab-1-1',
              title: 'Micro-Lab 1: Navigate the Linux Tree & Capture Your First Hidden Flag',
              scenarioSimple:
                'You are logged into the practice terminal below as user `cadet`. Use `whoami`, `pwd`, `ls -la`, `cd`, and `cat` to explore `/home/cadet/mission_brief`, reveal the hidden dot-file, and submit the `flag{...}` inside!',
              scenarioTechnical:
                'Enumerate `/home/cadet` and its subdirectories using standard POSIX navigation utilities (`pwd`, `ls -la`, `cd`, `cat` or `find`) to locate and read the hidden flag file.',
              targetIp: '10.10.10.11 (Local Shell)',
              initialDir: '/home/cadet',
              username: 'cadet',
              hostname: 'cyberforge-box01',
              flagValue: 'flag{linux_tree_navigator_01}',
              xpReward: 150,
              objectives: [
                {
                  id: 'obj-1',
                  label: 'Check your username or current folder (`whoami` or `pwd`)',
                  checkCommandOrOutput: 'whoami|pwd'
                },
                {
                  id: 'obj-2',
                  label: 'Reveal hidden dot-files using `ls -la`',
                  checkCommandOrOutput: 'ls -la'
                },
                {
                  id: 'obj-3',
                  label: 'Read the hidden flag inside `mission_brief` and submit it below',
                  checkCommandOrOutput: 'flag{linux_tree_navigator_01}'
                }
              ],
              hints: [
                'Start by typing `ls -la` and pressing Enter. Notice there is a folder called `mission_brief`.',
                'Move inside that folder by typing `cd mission_brief` and then run `ls -la` again to see the hidden file starting with a dot (`.`).',
                'Exact Solution: Type `cat /home/cadet/mission_brief/.first_flag.txt` (or after `cd mission_brief`, type `cat .first_flag.txt`), then paste `flag{linux_tree_navigator_01}` into the flag box!'
              ],
              filesystem: MODULE_1_FILESYSTEM
            },
            quizQuestion: {
              question: 'Why did the file `.first_flag.txt` NOT show up when you typed plain `ls` without `-la`?',
              options: [
                'Because the file was encrypted with a password',
                'Because in Linux, any file starting with a dot (.) is hidden unless you add the -a flag',
                'Because only the Windows C:\\ drive can display text files',
                'Because you need to restart the computer first'
              ],
              correctIndex: 1,
              explanation:
                'Spot on! In Linux, starting a filename with a dot (`.`) marks it as a hidden configuration or secret file. Running `ls -la` tells Linux to show ALL (`-a`) files in a detailed list (`-l`).'
            }
          }
        ]
      },
      {
        id: 'mod-2',
        stageId: 'stage-0',
        number: 2,
        title: 'Module 2: How the Internet Actually Talks (Zero-Jargon Networking)',
        summary: 'IP addresses as house addresses, Ports as numbered doors, TCP vs UDP (phone call vs postcard), DNS phonebook, and your first Nmap scan.',
        unlocked: true,
        lessons: [
          {
            id: 'lesson-2-1',
            moduleId: 'mod-2',
            number: '2.1',
            title: 'IP Addresses, Numbered Port Doors & How Nmap Knocks on Them',
            subtitle: 'Demystifying IPs, Local vs Public addresses, Ports 22/80/443, TCP vs UDP, and scanning a target machine.',
            estimatedMinutes: 10,
            xp: 200,
            analogy: {
              objectTitle: 'The Apartment Building Analogy: Street Address (IP) + Door Number (Port)',
              simpleStory:
                'Imagine a large apartment building. To deliver a pizza there, you need TWO numbers: First, the building’s street address (like "10.10.14.88")—that is the **IP Address**. Second, once you arrive at the building, there are 65,535 numbered doors! Door #80 is the public Lobby Cafe (Website), Door #22 is the Staff Backdoor (SSH Remote Terminal), and Door #3306 is the Vault (Database). Those numbered doors are **Ports**. In hacking, **Nmap** is simply a robot that walks down the hallway knocking on doors to tell you which ones are unlocked!',
              technicalStory:
                'At OSI Layer 3 (Network), an IPv4 address (e.g., `10.10.14.88`) routes packets to a specific host interface. At Layer 4 (Transport), a 16-bit Port integer (`1–65535`) multiplexes incoming TCP/UDP segments to the correct listening background daemon (such as `sshd` on TCP/22 or `nginx` on TCP/80). `nmap` performs port discovery by sending raw TCP SYN/UDP probes and analyzing response flags (`SYN-ACK` = Open, `RST` = Closed).',
              mappings: [
                {
                  realWorld: 'Building Street Address',
                  cyberTerm: 'IP Address (e.g. 10.10.14.88)',
                  plainMeaning: 'Four numbers separated by dots that uniquely identify one computer on a network.'
                },
                {
                  realWorld: 'Inside Room Number vs Building Street Address',
                  cyberTerm: 'Local (Private) IP vs Public IP',
                  plainMeaning: 'Your Wi-Fi home router gives your laptop a private room number (like 192.168.1.5), while the outside internet only sees your router’s single Public IP.'
                },
                {
                  realWorld: 'Numbered Doors on the Building (1 to 65,535)',
                  cyberTerm: 'Ports (e.g. Port 22, Port 80)',
                  plainMeaning: 'Virtual doorways on a computer so web traffic (Door 80) does not get mixed up with terminal logins (Door 22).'
                },
                {
                  realWorld: 'Polite Phone Call vs Tossing a Postcard',
                  cyberTerm: 'TCP vs UDP Protocols',
                  plainMeaning: 'TCP asks "Did you hear me?" and checks every piece arrived (used for websites/logins). UDP shoots data fast without checking (used for video streams/gaming).'
                },
                {
                  realWorld: 'Your Phone’s Contacts List',
                  cyberTerm: 'DNS (Domain Name System)',
                  plainMeaning: 'Translates easy human names like "google.com" into the real computer IP address automatically.'
                }
              ]
            },
            visualModel: {
              title: 'Interactive Port Scanner & TCP Phone Call vs UDP Postcard',
              type: 'network-doors',
              subtitleSimple:
                'Click each step below to see how your computer checks if a target house is awake (`ping`), knocks on its doors (`nmap`), and talks using TCP.',
              subtitleTechnical:
                'Step through ICMP Echo validation, TCP 3-Way Handshake (`SYN` -> `SYN-ACK` -> `ACK`), and service banner grabbing.',
              steps: [
                {
                  id: 'net-1',
                  label: '1. Are You Home? (Ping Check)',
                  actor: 'ICMP Ping',
                  simpleDesc:
                    'Before checking doors, we yell "Marco!" at the target IP (`ping 10.10.14.88`). If the computer yells back "Polo!" (64 bytes from 10.10.14.88), we know the machine is turned on and our VPN tunnel works.',
                  technicalDesc:
                    '`ping` transmits an ICMP Echo Request (Type 8). Receiving an ICMP Echo Reply (Type 0) confirms Layer 3 routing reachability and gives an initial TTL OS hint (TTL ~64 = Linux, ~128 = Windows).',
                  packetOrCommandPreview: 'YOU  --- [ICMP Echo Request: "Are you awake?"] --->  10.10.14.88\nYOU  <-- [ICMP Echo Reply: "64 bytes, TTL=64"] ----  10.10.14.88'
                },
                {
                  id: 'net-2',
                  label: '2. TCP vs UDP: The Phone Call vs The Postcard',
                  actor: 'Transport Protocol',
                  simpleDesc:
                    'Most important hacking ports use TCP. TCP works like a 3-step phone call: 1) You say "Hello?" (SYN), 2) The server says "Hi, I hear you!" (SYN-ACK), 3) You say "Great, let’s talk!" (ACK). UDP skips the greeting and just throws postcards at the door.',
                  technicalDesc:
                    'TCP establishes a stateful session via the 3-Way Handshake (`SYN` -> `SYN/ACK` -> `ACK`). Nmap uses this exact handshake response to prove whether a TCP port is `open` (`SYN-ACK`) or `closed` (`RST`).',
                  packetOrCommandPreview: 'TCP (Reliable Phone Call):\n1. Client --> [SYN]     "Knock knock on Door 80"\n2. Server <-- [SYN-ACK] "Door 80 is OPEN, come in!"\n3. Client --> [ACK]     "Connected!"'
                },
                {
                  id: 'net-3',
                  label: '3. The Big 3 Doors Every Hacker Memorizes',
                  actor: 'Target Ports 22, 80, 8080',
                  simpleDesc:
                    'Out of 65,535 doors, three show up in almost every beginner CTF room: Door 22 (SSH — remote terminal login), Door 80 (HTTP — standard unencrypted website), and Door 443 (HTTPS — encrypted lock-icon website).',
                  technicalDesc:
                    'Well-known IANA ports (0–1023): Port 22 runs OpenSSH (`sshd`), Port 80 runs HTTP daemons (`Apache`/`Nginx`), Port 443 runs TLS-wrapped HTTP, and non-standard ports like 8080 often host secondary admin web apps.',
                  packetOrCommandPreview: 'PORT     STATE   SERVICE   WHAT IT MEANS IN PLAIN ENGLISH\n22/tcp   open    ssh       Remote Terminal Login Door\n80/tcp   open    http      Main Website Front Door\n8080/tcp open    http-alt  Secret Dev Website Door!'
                },
                {
                  id: 'net-4',
                  label: '4. Reading Who Answers the Door (-sV Service Banner)',
                  actor: 'Nmap -sV Probe',
                  simpleDesc:
                    'Knowing a door is open is only half the secret. By adding "-sV" to Nmap, Nmap politely asks the receptionist behind each open door to show their name badge—sometimes revealing a secret note or vulnerable version!',
                  technicalDesc:
                    'The `-sV` flag triggers Nmap service/version detection probes, capturing server banners (e.g., `Server:` HTTP headers or SSH protocol banners) that expose exact software versions or CTF flags.',
                  packetOrCommandPreview: '$ nmap -sV 10.10.14.88\n8080/tcp open  http  CyberForge MiniWeb 1.2 (Banner: flag{ports_are_numbered_doors_02})'
                }
              ]
            },
            commands: [
              {
                level: 'Baby Step',
                title: 'Check if Target Computer is Reachable',
                fullCommand: 'ping -c 3 10.10.14.88',
                summarySimple: 'Sends 3 quick test echoes to IP address 10.10.14.88 to verify the target computer is awake and connected.',
                summaryTechnical: 'Transmits 3 ICMP Echo Request packets (`-c 3`) to target host `10.10.14.88` and measures round-trip latency.',
                sampleOutput:
                  'PING 10.10.14.88 (10.10.14.88) 56(84) bytes of data.\n64 bytes from 10.10.14.88: icmp_seq=1 ttl=64 time=18.2 ms\n--- 10.10.14.88 ping statistics ---\n3 packets transmitted, 3 received, 0% packet loss',
                tokens: [
                  {
                    part: 'ping',
                    role: 'command',
                    simpleMeaning: 'Sends a sonar-like "Are you awake?" signal across the network to another computer.',
                    technicalMeaning: 'Network diagnostic utility utilizing ICMP Echo Request/Reply packets.'
                  },
                  {
                    part: '-c 3',
                    role: 'flag',
                    simpleMeaning: 'Stands for "Count 3"—tells Linux to stop automatically after 3 pings (otherwise Linux pings forever!).',
                    technicalMeaning: 'Limits the number of ICMP Echo Requests sent before terminating.'
                  },
                  {
                    part: '10.10.14.88',
                    role: 'argument',
                    simpleMeaning: 'The IP address (street address) of the target machine you want to test.',
                    technicalMeaning: 'Destination IPv4 host address inside the CTF private subnet.'
                  }
                ]
              },
              {
                level: 'Real Usage',
                title: 'Knock on Doors & Read Service Name Badges',
                fullCommand: 'nmap -sV 10.10.14.88',
                summarySimple: 'Scans the top 1,000 most common port doors on 10.10.14.88 and asks every open door what program and version is running behind it.',
                summaryTechnical: 'Performs a TCP port scan on the top 1,000 ports of `10.10.14.88` with service and version interrogation (`-sV`).',
                sampleOutput:
                  'PORT     STATE SERVICE VERSION\n22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp   open  http    Apache httpd 2.4.52\n8080/tcp open  http    CyberForge DevNode (Banner: flag{ports_are_numbered_doors_02})',
                tokens: [
                  {
                    part: 'nmap',
                    role: 'command',
                    simpleMeaning: 'Short for "Network Mapper"—the #1 port scanner used by every cybersecurity professional.',
                    technicalMeaning: 'Open-source network discovery and security auditing scanner.'
                  },
                  {
                    part: '-sV',
                    role: 'flag',
                    simpleMeaning: 'Stands for "Service Version"—tells Nmap not just to check if a door is open, but to ask what exact software version is running behind it.',
                    technicalMeaning: 'Enables application-layer banner grabbing and signature matching against `nmap-service-probes`.'
                  },
                  {
                    part: '10.10.14.88',
                    role: 'argument',
                    simpleMeaning: 'The target computer’s IP address whose doors you are scanning.',
                    technicalMeaning: 'Target host IPv4 specification.'
                  }
                ]
              },
              {
                level: 'CTF Power Move',
                title: 'Full All-65,535-Doors Scan + Default Safe Scripts',
                fullCommand: 'nmap -p- -sC -sV --min-rate 5000 10.10.14.88',
                summarySimple: 'Checks ALL 65,535 doors at high speed (so no sneaky high-numbered door is missed), identifies software versions, and runs built-in detective checks.',
                summaryTechnical: 'Scans full TCP port range `1-65535` (`-p-`) at minimum 5,000 packets/sec, executing default NSE scripts (`-sC`) and version detection (`-sV`).',
                sampleOutput:
                  'PORT      STATE SERVICE VERSION\n22/tcp    open  ssh     OpenSSH 8.9p1\n80/tcp    open  http    Apache httpd 2.4.52\n|_http-title: CyberForge Portal\n8080/tcp  open  http    CyberForge DevNode (Banner: flag{ports_are_numbered_doors_02})',
                tokens: [
                  {
                    part: 'nmap',
                    role: 'command',
                    simpleMeaning: 'Launches the Network Mapper port scanner.',
                    technicalMeaning: 'Invokes the `nmap` binary.'
                  },
                  {
                    part: '-p-',
                    role: 'flag',
                    simpleMeaning: 'Shortcut meaning "scan all ports from 1 to 65,535" instead of only the default top 1,000.',
                    technicalMeaning: 'Expands port specification range to `1-65535`.'
                  },
                  {
                    part: '-sC -sV',
                    role: 'flag',
                    simpleMeaning: 'The famous "C & V combo": -sC runs safe automated checks (like checking website titles or anonymous logins) and -sV grabs software versions.',
                    technicalMeaning: 'Enables the `default` category of Nmap Scripting Engine (NSE) scripts alongside service version probing.'
                  },
                  {
                    part: '--min-rate 5000',
                    role: 'flag',
                    simpleMeaning: 'Tells Nmap to knock on at least 5,000 doors per second so your scan finishes in 15 seconds instead of 10 minutes.',
                    technicalMeaning: 'Forces the packet transmission scheduler to maintain a floor of 5,000 packets per second.'
                  },
                  {
                    part: '10.10.14.88',
                    role: 'argument',
                    simpleMeaning: 'The target machine IP address.',
                    technicalMeaning: 'Target IPv4 address.'
                  }
                ]
              }
            ],
            ctfBridge: {
              roomName: 'TryHackMe: Nmap Live Host Discovery & HTB: Meow / Fawn',
              platform: 'Hack The Box',
              scenarioSimple:
                'Every single TryHackMe and Hack The Box challenge starts the exact same way: they hand you one IP address (like `10.10.14.88`) and nothing else. Your very first job is always running `nmap -sV <IP>` to see which doors are open!',
              scenarioTechnical:
                'Active reconnaissance via `nmap` determines the external attack surface. Identifying open ports and exact daemon versions dictates whether your next phase is web enumeration (Port 80/443/8080), SMB/FTP anonymous access (Port 21/445), or credential attacks (Port 22).',
              clueToLookFor:
                'Look closely at the `PORT`, `STATE`, and `VERSION` columns in Nmap output. If you see an unusual port like `8080/tcp open`, there is almost always a hidden developer website or banner clue waiting there!',
              numberOneMistake:
                'Running `ping 10.10.14.88` without `-c 3` and panicking when the terminal keeps printing lines forever (Tip: in real Linux, press `Ctrl + C` to stop a running command; our smart terminal handles both!).',
              proTip:
                'Always save your Nmap output or copy the open ports into your **CTF Scratchpad** (top right button) so you never forget which doors were open.'
            },
            lab: {
              id: 'lab-2-1',
              title: 'Micro-Lab 2: Ping the Target House & Scan Its Port Doors with Nmap',
              scenarioSimple:
                'Your target machine IP is `10.10.14.88`. First, test if it is online using `ping 10.10.14.88`. Then scan its doors and read the service banners using `nmap -sV 10.10.14.88` to find the flag hidden on Port 8080!',
              scenarioTechnical:
                'Verify ICMP reachability of `10.10.14.88` and perform service version enumeration (`nmap -sV 10.10.14.88`) to extract the flag from the non-standard HTTP daemon banner on TCP/8080.',
              targetIp: '10.10.14.88',
              initialDir: '/home/cadet',
              username: 'cadet',
              hostname: 'cyberforge-attackbox',
              flagValue: 'flag{ports_are_numbered_doors_02}',
              xpReward: 200,
              objectives: [
                {
                  id: 'obj-2-1',
                  label: 'Verify target `10.10.14.88` is awake using `ping`',
                  checkCommandOrOutput: 'ping'
                },
                {
                  id: 'obj-2-2',
                  label: 'Scan open ports and versions with `nmap -sV 10.10.14.88`',
                  checkCommandOrOutput: 'nmap'
                },
                {
                  id: 'obj-2-3',
                  label: 'Submit the flag revealed in the Port 8080 service banner',
                  checkCommandOrOutput: 'flag{ports_are_numbered_doors_02}'
                }
              ],
              hints: [
                'Read your briefing file with `cat network_target.txt` or jump straight to pinging the target: `ping 10.10.14.88`',
                'Now knock on the target’s doors and ask for service versions by typing: `nmap -sV 10.10.14.88`',
                'Exact Solution: Run `nmap -sV 10.10.14.88`. Look at the line for `8080/tcp open`—copy `flag{ports_are_numbered_doors_02}` and submit it below!'
              ],
              filesystem: MODULE_2_FILESYSTEM,
              simulatedNetwork: {
                ports: [
                  {
                    port: 22,
                    protocol: 'tcp',
                    state: 'open',
                    service: 'ssh',
                    version: 'OpenSSH 8.9p1 Ubuntu 3ubuntu0.6',
                    beginnerNote: 'Door 22: Remote Terminal Login (SSH)'
                  },
                  {
                    port: 80,
                    protocol: 'tcp',
                    state: 'open',
                    service: 'http',
                    version: 'Apache httpd 2.4.52 ((Ubuntu))',
                    beginnerNote: 'Door 80: Standard Website Front Door'
                  },
                  {
                    port: 8080,
                    protocol: 'tcp',
                    state: 'open',
                    service: 'http',
                    version: 'CyberForge DevNode 1.2 (Banner: flag{ports_are_numbered_doors_02})',
                    beginnerNote: 'Door 8080: Alternate Developer Web Server (Contains Flag!)'
                  }
                ]
              }
            },
            quizQuestion: {
              question: 'In our Apartment Building analogy, if the IP Address `10.10.14.88` is the street address of the building, what is a Port (like Port 80 or Port 22)?',
              options: [
                'The Wi-Fi password of the building',
                'A numbered doorway inside the building that leads to a specific service (like Door 80 for a website)',
                'The name of the Linux hard drive',
                'A virus scanner that blocks hackers'
              ],
              correctIndex: 1,
              explanation:
                'Exactly right! The IP address gets your message to the right computer building (`10.10.14.88`), and the Port number tells the computer which doorway/service (`80` for Web, `22` for SSH) should answer.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'stage-1',
    number: 1,
    title: 'Stage 1: Web Basics & How TryHackMe / HTB Works',
    tagline: 'Look under the hood of websites (HTTP, status codes, cookies, hidden paths) and learn how CTF VPNs, AttackBoxes, and flags work.',
    status: 'active',
    modules: [
      {
        id: 'mod-3',
        stageId: 'stage-1',
        number: 3,
        title: 'Module 3: Inside a Website & Your First CTF Room',
        summary: 'HTTP GET vs POST, Status Codes (200/301/403/404/500), Cookies, AttackBox vs Target IP, OpenVPN tunnels, and hunting down user.txt.',
        unlocked: true,
        lessons: [
          {
            id: 'lesson-3-1',
            moduleId: 'mod-3',
            number: '3.1',
            title: 'How Websites Talk (HTTP) & Solving Your First Full CTF Web Room',
            subtitle: 'Understand requests, status codes, cookies, OpenVPN tunnels, and how to find secret web pages with curl and gobuster.',
            estimatedMinutes: 12,
            xp: 250,
            analogy: {
              objectTitle: 'The Cafe Order Slip (HTTP Request), Receipt Codes (200/404), & VIP Wristbands (Cookies)',
              simpleStory:
                'Every time you visit a website, your browser writes an order slip called an **HTTP Request**. A **GET** request means "Please bring me this menu page to read." A **POST** request means "Here is my filled-out login form or password—process it." The web server replies with a 3-digit **Status Code**: `200 OK` means "Here is your page!", `404 Not Found` means "That room doesn’t exist", and `403 Forbidden` means "That is the Staff-Only room—you aren’t allowed in (yet!)." Once you log in, the site hands you a **Cookie**—a digital VIP wristband so it remembers you on the next click.',
              technicalStory:
                'HTTP/1.1 is a stateless request-response protocol operating over TCP (typically port 80/443). Clients send an ASCII request line (`GET /index.html HTTP/1.1`) plus headers (`Host`, `User-Agent`, `Cookie`). The server returns a status line (`200 OK`, `301 Moved Permanently`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`), response headers (`Server`, `Set-Cookie`), and the response body. In CTF environments, connecting via OpenVPN (`tun0`) routes traffic from your AttackBox into the isolated private subnet hosting the target VM.',
              mappings: [
                {
                  realWorld: 'Asking to Read a Page vs Submitting a Form',
                  cyberTerm: 'HTTP GET vs HTTP POST',
                  plainMeaning: 'GET fetches a page or image; POST sends data (like a username and password) to the server.'
                },
                {
                  realWorld: '3-Digit Kitchen Shorthand (200, 301, 403, 404, 500)',
                  cyberTerm: 'HTTP Status Codes',
                  plainMeaning: '200 = Success! 301 = Page moved elsewhere. 403 = Locked/Staff Only. 404 = Page missing. 500 = Server crashed.'
                },
                {
                  realWorld: 'Amusement Park VIP Wristband',
                  cyberTerm: 'HTTP Cookie',
                  plainMeaning: 'A small nametag saved in your browser (like role=guest) that hackers often edit to trick a site into thinking role=admin!'
                },
                {
                  realWorld: 'Private Underground Subway Tunnel to the Lab',
                  cyberTerm: 'OpenVPN & AttackBox vs Target IP',
                  plainMeaning: 'Your machine is the AttackBox (your base). OpenVPN creates a safe private tunnel so you can reach the Target IP (the puzzle machine).'
                },
                {
                  realWorld: 'Two Escape Room Trophies: Lobby Code & Master Safe Code',
                  cyberTerm: 'user.txt & root.txt Flags',
                  plainMeaning: 'In TryHackMe/HTB, user.txt proves you broke in as a regular user; root.txt proves you became the all-powerful super-admin.'
                }
              ]
            },
            visualModel: {
              title: 'How a Real TryHackMe / HTB Room Connects + Live HTTP Request Inspector',
              type: 'ctf-vpn-bridge',
              subtitleSimple:
                'Click through the 4 stages of a real CTF room: connecting your AttackBox tunnel, reading HTTP status codes, checking `robots.txt`, and finding hidden folders.',
              subtitleTechnical:
                'Trace the end-to-end CTF workflow from OpenVPN `tun0` tunnel establishment to HTTP header inspection and directory enumeration.',
              steps: [
                {
                  id: 'ctf-1',
                  label: '1. Your AttackBox <--[OpenVPN Tunnel]--> Target IP (10.10.99.42)',
                  actor: 'CTF Network Architecture',
                  simpleDesc:
                    'Never mix up the two IPs in a CTF! 1) Your AttackBox IP (e.g. 10.8.0.5) is YOUR hacking computer. 2) The Target IP (10.10.99.42) is the practice puzzle box you are allowed to hack. OpenVPN connects them through a private encrypted tunnel.',
                  technicalDesc:
                    'OpenVPN creates virtual interface `tun0` on your AttackBox (e.g., `10.8.x.x` or `10.10.14.x`) and pushes static routes so packets destined for the target subnet (`10.10.99.42`) traverse the encrypted VPN tunnel.',
                  packetOrCommandPreview: '[YOUR ATTACKBOX: 10.8.0.5] ===( Encrypted OpenVPN Tunnel )===> [TARGET BOX: 10.10.99.42]\nGoal 1: Find user.txt (Regular User Flag)\nGoal 2: Find root.txt (Super-Admin Flag)'
                },
                {
                  id: 'ctf-2',
                  label: '2. Sending an HTTP GET Request & Decoding Status Codes',
                  actor: 'curl -i http://10.10.99.42',
                  simpleDesc:
                    'Instead of a normal browser that hides technical details, hackers use `curl -i` in the terminal. It prints the secret HTTP Headers (including Cookies and server clues) PLUS the raw HTML source code comments left by developers.',
                  technicalDesc:
                    '`curl -i` issues an `HTTP/1.1 GET /` request and outputs both the response status line/headers and the HTML payload, revealing custom `X-*` headers, `Set-Cookie` values, and unrendered `<!-- HTML comments -->`.',
                  packetOrCommandPreview: 'HTTP/1.1 200 OK\nServer: Apache/2.4.52\nSet-Cookie: session_role=visitor\nX-Dev-Hint: Remember to check /robots.txt!\n\n<html><!-- TODO: Hide the secret portal before launch --></html>'
                },
                {
                  id: 'ctf-3',
                  label: '3. The Status Code Cheat Card (200 / 301 / 403 / 404 / 500)',
                  actor: 'HTTP Response Status',
                  simpleDesc:
                    'When hunting for secret pages on a website, the 3-digit status code tells you everything: 200 means you hit gold! 301 means you are being redirected. 403 means a folder exists, you just need a key. 404 means nothing is there.',
                  technicalDesc:
                    'Directory brute-forcers like `gobuster` filter HTTP responses by status code: `200 OK` (accessible resource), `301/302` (redirect), `403 Forbidden` (directory exists, ACL blocked), `404 Not Found` (discarded), `500` (backend unhandled exception).',
                  packetOrCommandPreview: '200 OK         --> Page found and readable!\n301 Redirect   --> Moved to a new URL\n403 Forbidden  --> IT EXISTS! (But locked right now)\n404 Not Found  --> Nothing at this URL\n500 Error      --> Server code crashed (often a bug you can exploit!)'
                },
                {
                  id: 'ctf-4',
                  label: '4. Checking /robots.txt & Discovering Hidden Web Folders',
                  actor: 'Web Enumeration (curl & gobuster)',
                  simpleDesc:
                    'Website owners create a public file called `/robots.txt` to tell Google "Please do not show our secret folders in search results!" Of course, hackers read `/robots.txt` first to see an exact list of secret folders!',
                  technicalDesc:
                    'The `/robots.txt` exclusion standard lists `Disallow:` directives intended for search crawlers, inadvertently disclosing sensitive administrative or backup URI paths to attackers.',
                  packetOrCommandPreview: '$ curl http://10.10.99.42/robots.txt\nUser-agent: *\nDisallow: /secret-portal\n\n$ curl http://10.10.99.42/secret-portal\n--> REVEALS THE FLAG!'
                }
              ]
            },
            commands: [
              {
                level: 'Baby Step',
                title: 'Inspect a Webpage’s Hidden Headers & HTML Source',
                fullCommand: 'curl -i http://10.10.99.42',
                summarySimple: 'Downloads the front page of the target website straight into your terminal and shows both the secret response headers (-i) and raw HTML code.',
                summaryTechnical: 'Sends an HTTP GET request to `http://10.10.99.42` and includes protocol response headers (`-i`) in `stdout`.',
                sampleOutput:
                  'HTTP/1.1 200 OK\nServer: CyberForge-Web/2.1\nSet-Cookie: role=guest\nX-CTF-Clue: Search bots keep indexing our private files! Added /robots.txt\n\n<html>\n  <body><h1>CyberForge Employee Portal</h1><!-- Dev note: never forget /robots.txt --></body>\n</html>',
                tokens: [
                  {
                    part: 'curl',
                    role: 'command',
                    simpleMeaning: 'Stands for "Client URL"—a terminal web browser that fetches any web link and prints the raw code.',
                    technicalMeaning: 'Command-line tool for transferring data with URLs across HTTP/HTTPS/FTP.'
                  },
                  {
                    part: '-i',
                    role: 'flag',
                    simpleMeaning: 'Stands for "Include Headers"—shows the hidden status code (200 OK), cookies, and developer headers sent above the webpage.',
                    technicalMeaning: 'Includes the HTTP response headers in the terminal output.'
                  },
                  {
                    part: 'http://10.10.99.42',
                    role: 'argument',
                    simpleMeaning: 'The web address (protocol http:// + Target IP address) you want to inspect.',
                    technicalMeaning: 'Target URL specifying the HTTP scheme and host IPv4 address.'
                  }
                ]
              },
              {
                level: 'Real Usage',
                title: 'Read /robots.txt to Find What the Website Is Hiding',
                fullCommand: 'curl http://10.10.99.42/robots.txt',
                summarySimple: 'Fetches the website’s `/robots.txt` file to see which secret folders the owner told Google not to look at.',
                summaryTechnical: 'Requests the `/robots.txt` URI endpoint to enumerate `Disallow:` paths.',
                sampleOutput:
                  'User-agent: *\nDisallow: /admin-login\nDisallow: /secret-portal',
                tokens: [
                  {
                    part: 'curl',
                    role: 'command',
                    simpleMeaning: 'Fetches the web file and prints its contents right into your terminal.',
                    technicalMeaning: 'Issues an HTTP GET request and writes the response body to `stdout`.'
                  },
                  {
                    part: 'http://10.10.99.42/robots.txt',
                    role: 'argument',
                    simpleMeaning: 'Asks the web server at 10.10.99.42 specifically for the file named "robots.txt" inside its top web folder.',
                    technicalMeaning: 'Full URI targeting the robots exclusion configuration file.'
                  }
                ]
              },
              {
                level: 'CTF Power Move',
                title: 'Brute-Force Hidden Website Folders with Gobuster',
                fullCommand: 'gobuster dir -u http://10.10.99.42 -w common.txt',
                summarySimple: 'Automatically tests a dictionary list of folder names (`/admin`, `/backup`, `/secret-portal`) against the website and reports every one that answers with 200 or 403!',
                summaryTechnical: 'Runs Gobuster in directory enumeration mode (`dir`) against target URL (`-u`) iterating over wordlist entries (`-w common.txt`).',
                sampleOutput:
                  '===============================================================\nGobuster v3.6 - Directory Enumeration Mode\n===============================================================\n/index.html           (Status: 200) [Size: 412]\n/robots.txt           (Status: 200) [Size: 64]\n/admin                (Status: 403) [Size: 199]\n/secret-portal        (Status: 200) [Size: 318]',
                tokens: [
                  {
                    part: 'gobuster',
                    role: 'command',
                    simpleMeaning: 'A high-speed web detective tool that guesses thousands of hidden folder names on a website.',
                    technicalMeaning: 'Go-based URI/DNS/VHost brute-forcing tool.'
                  },
                  {
                    part: 'dir',
                    role: 'argument',
                    simpleMeaning: 'Tells Gobuster to use "Directory Mode" (hunting for hidden folders and files on a website).',
                    technicalMeaning: 'Selects the directory/file enumeration subcommand.'
                  },
                  {
                    part: '-u http://10.10.99.42',
                    role: 'flag',
                    simpleMeaning: 'Stands for "URL"—tells Gobuster which website to test.',
                    technicalMeaning: 'Target base URL parameter.'
                  },
                  {
                    part: '-w common.txt',
                    role: 'flag',
                    simpleMeaning: 'Stands for "Wordlist"—gives Gobuster a text file full of common secret folder names to try one by one.',
                    technicalMeaning: 'Path to the dictionary file used to generate HTTP GET requests.'
                  }
                ]
              }
            ],
            ctfBridge: {
              roomName: 'TryHackMe: Pickle Rick / Brookline Nine-Nine & HTB: Cap',
              platform: 'TryHackMe',
              scenarioSimple:
                'You scan a CTF box and find Port 80 (HTTP Website) open. When you open the website, it is just a boring static welcome page with zero links. Where do you go? You check the HTML comments (`curl -i`), check `/robots.txt`, and run `gobuster` to uncover the unlinked secret folder holding `user.txt`!',
              scenarioTechnical:
                'Initial web reconnaissance always follows a 3-step checklist: (1) inspect response headers, cookies, and HTML source comments; (2) check well-known metadata endpoints (`/robots.txt`, `/sitemap.xml`, `/.git`); (3) fuzz hidden directories with `gobuster` or `ffuf`.',
              clueToLookFor:
                'Look for `<!-- comments -->` in the HTML source, custom `X-` headers in `curl -i`, or any `Disallow: /something` line inside `/robots.txt`.',
              numberOneMistake:
                'Attacking your own AttackBox IP (`127.0.0.1` or `10.8.x.x`) instead of the Target Machine IP (`10.10.99.42`), or giving up when the homepage looks empty instead of checking `/robots.txt` and running `gobuster`.',
              proTip:
                'Whenever `gobuster` or `/robots.txt` reveals a path like `/secret-portal`, immediately attach it to the end of the target URL: `curl http://10.10.99.42/secret-portal`.'
            },
            lab: {
              id: 'lab-3-1',
              title: 'Micro-Lab 3: Your First Simulated CTF Room — Enumerate the Web Server & Capture user.txt',
              scenarioSimple:
                'Target Web Box `http://10.10.99.42` is live! Step 1: Inspect the homepage headers and HTML comments with `curl -i http://10.10.99.42`. Step 2: Check `curl http://10.10.99.42/robots.txt` (or run `gobuster dir -u http://10.10.99.42 -w common.txt`) to discover the hidden path. Step 3: Use `curl` to visit that hidden path and capture `flag{...}`!',
              scenarioTechnical:
                'Perform HTTP enumeration against `http://10.10.99.42` using `curl` and/or `gobuster`, identify the disallowed URI `/secret-portal`, and retrieve the `user.txt` flag.',
              targetIp: '10.10.99.42',
              initialDir: '/home/cadet',
              username: 'cadet',
              hostname: 'cyberforge-attackbox',
              flagValue: 'flag{first_ctf_room_pwned_03}',
              xpReward: 250,
              objectives: [
                {
                  id: 'obj-3-1',
                  label: 'Inspect the target front page (`curl -i http://10.10.99.42`)',
                  checkCommandOrOutput: 'curl -i http://10.10.99.42|curl http://10.10.99.42'
                },
                {
                  id: 'obj-3-2',
                  label: 'Find the hidden path via `/robots.txt` or `gobuster`',
                  checkCommandOrOutput: 'robots.txt|gobuster'
                },
                {
                  id: 'obj-3-3',
                  label: 'Fetch `/secret-portal` with `curl` and submit the `user.txt` flag',
                  checkCommandOrOutput: 'flag{first_ctf_room_pwned_03}'
                }
              ],
              hints: [
                'Start by inspecting the front page of the target server: type `curl -i http://10.10.99.42` and press Enter.',
                'Notice the clue about `/robots.txt`! Type `curl http://10.10.99.42/robots.txt` (or `gobuster dir -u http://10.10.99.42 -w common.txt`) to see the secret path `/secret-portal`.',
                'Exact Solution: Type `curl http://10.10.99.42/secret-portal` to reveal the `user.txt` contents, then submit `flag{first_ctf_room_pwned_03}` below!'
              ],
              filesystem: MODULE_3_FILESYSTEM,
              simulatedNetwork: {
                ports: [
                  {
                    port: 22,
                    protocol: 'tcp',
                    state: 'open',
                    service: 'ssh',
                    version: 'OpenSSH 8.9p1 Ubuntu',
                    beginnerNote: 'Door 22: SSH Remote Login'
                  },
                  {
                    port: 80,
                    protocol: 'tcp',
                    state: 'open',
                    service: 'http',
                    version: 'CyberForge-Web/2.1',
                    beginnerNote: 'Door 80: Target CTF Web Server'
                  }
                ],
                httpRoutes: {
                  '/': {
                    status: 200,
                    statusText: 'OK',
                    headers: {
                      Server: 'CyberForge-Web/2.1',
                      'Set-Cookie': 'role=visitor; Path=/',
                      'X-Developer-Note': 'Stop search engines from indexing our secret portal via /robots.txt'
                    },
                    body: '<html>\n  <head><title>CyberForge Corp Portal</title></head>\n  <body>\n    <h1>Welcome to CyberForge Corp</h1>\n    <p>Public brochure site. Nothing to see here...</p>\n    <!-- TODO (Bob): I hid the staging portal in /robots.txt so Google will not show it -->\n  </body>\n</html>'
                  },
                  '/index.html': {
                    status: 200,
                    statusText: 'OK',
                    headers: {
                      Server: 'CyberForge-Web/2.1',
                      'Set-Cookie': 'role=visitor; Path=/'
                    },
                    body: '<html>\n  <body>\n    <h1>Welcome to CyberForge Corp</h1>\n    <!-- TODO (Bob): Check /robots.txt -->\n  </body>\n</html>'
                  },
                  '/robots.txt': {
                    status: 200,
                    statusText: 'OK',
                    headers: {
                      Server: 'CyberForge-Web/2.1',
                      'Content-Type': 'text/plain'
                    },
                    body: 'User-agent: *\nDisallow: /admin\nDisallow: /secret-portal\n# Note: /secret-portal holds the backup user.txt flag!'
                  },
                  '/admin': {
                    status: 403,
                    statusText: 'Forbidden',
                    headers: {
                      Server: 'CyberForge-Web/2.1'
                    },
                    body: '403 Forbidden: Staff Keycard Required. Try another path from /robots.txt!'
                  },
                  '/secret-portal': {
                    status: 200,
                    statusText: 'OK',
                    headers: {
                      Server: 'CyberForge-Web/2.1',
                      'X-CTF-Status': 'FOOTHOLD_ACHIEVED'
                    },
                    body: '=== SECRET STAGING PORTAL ===\nWell done! You inspected the HTTP response, checked /robots.txt, and discovered the hidden endpoint.\n\nContents of /home/webadmin/user.txt:\nflag{first_ctf_room_pwned_03}'
                  }
                },
                hiddenDirs: [
                  { path: '/index.html', status: 200, size: 412 },
                  { path: '/robots.txt', status: 200, size: 96 },
                  { path: '/admin', status: 403, size: 199 },
                  { path: '/secret-portal', status: 200, size: 318 }
                ]
              }
            },
            quizQuestion: {
              question: 'When `gobuster` or `curl` tests a web folder and gets back HTTP Status Code `403 Forbidden` (instead of `404 Not Found`), what does that tell you?',
              options: [
                'The target computer is turned off',
                'That folder DOES exist on the server, you are just currently blocked from entering it',
                'Your internet connection dropped',
                'The folder does not exist at all'
              ],
              correctIndex: 1,
              explanation:
                'Spot on! `404 Not Found` means nothing is there, whereas `403 Forbidden` proves the secret door actually exists—it just has a lock on it that you might bypass with a cookie, credential, or deeper path!'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'stage-2',
    number: 2,
    title: 'Stage 2: Linux Power User & Bash Scripting for Hackers',
    tagline: 'Hunting hidden files, permissions (chmod/chown), piping commands together, SSH keys, and finding weak spots inside Linux.',
    status: 'active',
    modules: [
      STAGE2_MODULE_4,
      STAGE2_MODULE_5,
      STAGE2_MODULE_6
    ]
  },
  {
    id: 'stage-3',
    number: 3,
    title: 'Stage 3: Reconnaissance & Enumeration Mastery',
    tagline: 'How to systematically map every open port, hidden web directory, subdomain, and SMB/FTP share on a CTF target.',
    status: 'active',
    modules: [
      STAGE3_MODULE_7,
      STAGE3_MODULE_8,
      STAGE3_MODULE_9
    ]
  },
  {
    id: 'stage-4',
    number: 4,
    title: 'Stage 4: Web Exploitation & Gaining Your First Shell (Foothold)',
    tagline: 'Turn vulnerabilities into a live command shell on the target machine and capture user.txt.',
    status: 'active',
    modules: [
      STAGE4_MODULE_10,
      STAGE4_MODULE_11,
      STAGE4_MODULE_12
    ]
  },
  {
    id: 'stage-5',
    number: 5,
    title: 'Stage 5: Linux Privilege Escalation & Full CTF Box Walkthroughs',
    tagline: 'Escalate from a low-privilege user to root (UID 0), read /root/root.txt, and conquer complete TryHackMe & HTB boxes.',
    status: 'active',
    modules: [
      STAGE5_MODULE_13,
      STAGE5_MODULE_14,
      STAGE5_MODULE_15
    ]
  },
  STAGE6_SYSADMIN,
  STAGE7_CODING,
  STAGE8_BLUETEAM
];
