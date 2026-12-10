export type ThmAccessType = 'free' | 'premium' | 'check';

export interface ThmAlsoTryItem {
  name: string;
  slug?: string;
  access?: ThmAccessType;
}

export type ThmRoomRef = {
  name: string;
  why: string;
  tasksToDo: string[];
  slug?: string;
  access?: ThmAccessType;
  alsoTry?: ThmAlsoTryItem[];
};

const PREFLIGHT_ROOM: ThmRoomRef = {
  name: 'Tutorial',
  access: 'check',
  why: 'Learn how TryHackMe works by starting your first authorized practice machine and connecting with the browser AttackBox.',
  tasksToDo: [
    'Start the practice target machine and wait for its lab IP address to appear',
    'Open the in-browser AttackBox (or connect your VM with OpenVPN) and confirm your lab connection',
    'Follow the guided walkthrough to retrieve and submit your first practice flag'
  ],
  alsoTry: [
    {
      name: 'OpenVPN',
      slug: 'openvpn',
      access: 'free'
    }
  ]
};

export const THM_ROOMS: Record<string, ThmRoomRef> = {
  preflight: PREFLIGHT_ROOM,
  'mod-0': PREFLIGHT_ROOM,

  'mod-1': {
    name: 'Linux Fundamentals Part 1',
    slug: 'linuxfundamentalspart1',
    access: 'check',
    why: 'Get comfortable with what Linux is and run your very first basic terminal commands on an interactive machine.',
    tasksToDo: [
      'Do only the Linux background and first-machine introduction sections for now',
      'Start the in-browser Linux machine and run your first echo and whoami commands',
      'Save the later filtering and operator sections for Module 5'
    ]
  },

  'mod-2': {
    name: 'What is Networking?',
    access: 'check',
    why: 'Reinforce how IP addresses, networks, and ping packets allow computers to find and talk to each other.',
    tasksToDo: [
      'Read the beginner breakdown of how the internet and local networks are structured',
      'Review how IP addresses and MAC addresses identify devices on a network',
      'Use the interactive ping exercise to watch packets travel to a target host'
    ]
  },

  'mod-3': {
    name: 'How Websites Work',
    access: 'check',
    why: 'See how browsers and web servers talk to each other and how viewing page source code reveals hidden clues.',
    tasksToDo: [
      'Inspect how HTML, JavaScript, and web requests build the page you see in a browser',
      'View the raw HTML source code of the practice page to spot hidden comments and links',
      'Explore how exposed sensitive files and directories can leak website secrets'
    ],
    alsoTry: [
      {
        name: 'HTTP in Detail',
        access: 'check'
      }
    ]
  },

  'mod-4': {
    name: 'Linux Fundamentals Part 2',
    slug: 'linuxfundamentalspart2',
    access: 'check',
    why: 'Practice moving around the Linux directory tree, using command flags, and hunting files on a real Linux machine.',
    tasksToDo: [
      'Deploy the Linux machine and practice using command flags like ls -a and --help',
      'Practice creating, copying, moving, and inspecting files across folders',
      'Read the common Linux directories section (/etc, /var, /root, /tmp) to cement your mental map'
    ]
  },

  'mod-5': {
    name: 'Linux Fundamentals Part 1',
    slug: 'linuxfundamentalspart1',
    access: 'check',
    why: 'Put grep text searching and output redirection operators (> and >>) to work on a live Linux terminal.',
    tasksToDo: [
      'Focus specifically on the searching for files and shell operators sections',
      'Use grep to filter out specific text inside a larger file on the deployed machine',
      'Practice redirecting command output into files using both single > (overwrite) and double >> (append)'
    ]
  },

  'mod-6': {
    name: 'Linux Fundamentals Part 2',
    slug: 'linuxfundamentalspart2',
    access: 'check',
    why: 'Practice logging into a remote Linux box over SSH and inspecting rwx file permissions and user ownership.',
    tasksToDo: [
      'Focus specifically on the SSH login and filesystem permissions sections',
      'Connect to the deployed machine from your terminal using ssh username@target-ip',
      'Use ls -lh to inspect file owners, groups, and rwx permission strings and switch users'
    ]
  },

  'mod-7': {
    name: 'Nmap',
    access: 'check',
    why: 'Practice port scanning fundamentals, Nmap scan switches, and reading open, closed, and filtered port states.',
    tasksToDo: [
      'Review how TCP ports and the 3-way handshake work during port scanning',
      'Practice choosing the right Nmap flags for SYN scans, port ranges (-p-), and service detection',
      'Run Nmap scans against the target machine to discover its open services'
    ],
    alsoTry: [
      {
        name: 'Nmap Live Host Discovery',
        access: 'free'
      }
    ]
  },

  'mod-8': {
    name: 'Content Discovery',
    slug: 'contentdiscovery',
    access: 'free',
    why: 'Practice finding hidden website pages using robots.txt, page source, HTTP headers, and automated directory brute-forcing.',
    tasksToDo: [
      'Manually check robots.txt, sitemap.xml, and HTTP response headers with curl on the target site',
      'Inspect the page source code and framework clues to uncover unlinked portals',
      'Run automated directory discovery with a wordlist to uncover hidden paths on the web server'
    ]
  },

  'mod-9': {
    name: 'Network Services',
    slug: 'networkservices',
    access: 'free',
    why: 'Enumerate real SMB, Telnet, and FTP services step by step to turn misconfigurations into initial footholds.',
    tasksToDo: [
      'Scan the target machine to locate open SMB and FTP service doors',
      'Enumerate anonymous shares and public files to uncover leaked user notes and keys',
      'Use the discovered credentials to log in and capture the service flags'
    ],
    alsoTry: [
      {
        name: 'Network Services 2',
        slug: 'networkservices2',
        access: 'free'
      }
    ]
  },

  'mod-10': {
    name: 'OWASP Top 10',
    slug: 'owasptop10',
    access: 'check',
    why: 'Get hands-on practice spotting and exploiting common web vulnerabilities like IDOR, command injection, and broken authentication.',
    tasksToDo: [
      'Walk through the interactive web labs for Broken Access Control (IDOR) and Injection flaws',
      'Test changing URL parameters and input fields to see how the backend server responds',
      'Review the defensive remediation notes explaining how developers patch each flaw'
    ],
    alsoTry: [
      {
        name: 'OWASP Juice Shop',
        slug: 'owaspjuiceshop',
        access: 'free'
      }
    ]
  },

  'mod-11': {
    name: 'Hashing - Crypto 101',
    access: 'check',
    why: 'Solidify how one-way password hashes work, how Linux stores them in /etc/shadow, and how wordlist cracking compares fingerprints.',
    tasksToDo: [
      'Practice identifying common hash formats by their length and prefix (such as MD5, SHA-256, and bcrypt)',
      'Inspect how salts and /etc/shadow hash prefixes protect stored passwords',
      'Use a hash cracker with a wordlist to recover plaintext passwords from sample hashes'
    ],
    alsoTry: [
      {
        name: 'John the Ripper',
        access: 'check'
      },
      {
        name: 'What the Shell?',
        access: 'check'
      }
    ]
  },

  'mod-12': {
    name: 'Simple CTF',
    access: 'free',
    why: 'Put your Stage 3 and Stage 4 skills together on a real beginner CTF machine from initial Nmap scan to shell foothold.',
    tasksToDo: [
      'Scan the target with Nmap and run directory enumeration to find the web application path',
      'Identify the vulnerable web application version and recover user credentials',
      'Log in over SSH to grab the user flag and check sudo permissions'
    ]
  },

  'mod-13': {
    name: 'Linux PrivEsc',
    slug: 'linprivesc',
    access: 'free',
    why: 'Practice every major Linux privilege escalation vector—sudo -l, SUID binaries, GTFOBins, cron jobs, and PATH hijacking—on one dedicated training box.',
    tasksToDo: [
      'Test sudo -l and SUID binary enumeration using GTFOBins to spawn a root shell',
      'Inspect scheduled cron jobs and writable system files (/etc/passwd) for misconfigurations',
      'Practice escalating privileges through PATH hijacking and leaked history/config credentials'
    ],
    alsoTry: [
      {
        name: 'Linux Privilege Escalation',
        access: 'free'
      },
      {
        name: 'Linux PrivEsc Arena',
        access: 'free'
      }
    ]
  },

  'mod-14': {
    name: 'Bounty Hacker',
    access: 'free',
    why: 'Apply your structured 5-phase CTF checklist and note-taking workflow on a fast, beginner-friendly boot-to-root machine.',
    tasksToDo: [
      'Follow the Recon -> Enumeration checklist using Nmap and anonymous FTP inspection',
      'Use the leaked notes and wordlist clue you find to gain an SSH foothold and read user.txt',
      'Run sudo -l and check GTFOBins to escalate cleanly to root.txt'
    ],
    alsoTry: [
      {
        name: 'Basic Pentesting',
        slug: 'basicpentestingjt',
        access: 'free'
      }
    ]
  },

  'mod-15': {
    name: 'Kenobi',
    access: 'check',
    why: 'Tackle a classic end-to-end boot-to-root box that mirrors Operation RootForge with service enumeration, SSH key recovery, and SUID PATH privilege escalation.',
    tasksToDo: [
      'Enumerate open shares and services to locate internal log notes and copy a private SSH key',
      'Gain your initial user foothold over SSH and capture the user flag',
      'Hunt for unusual SUID binaries with find and escalate to root'
    ],
    alsoTry: [
      {
        name: 'Basic Pentesting',
        slug: 'basicpentestingjt',
        access: 'free'
      }
    ]
  },

  'mod-16': {
    name: 'Linux Fundamentals Part 3',
    slug: 'linuxfundamentalspart3',
    access: 'premium',
    why: 'Practice managing running processes, background jobs, systemctl services, and scheduled cron tasks on a live Linux server.',
    tasksToDo: [
      'Use ps and top to inspect running processes and stop/manage jobs',
      'Practice controlling background services with systemctl status and start/enable',
      'Inspect and edit crontabs to see how automated scheduled tasks run in Linux'
    ]
  },

  'mod-17': {
    name: 'Linux Fundamentals Part 2',
    slug: 'linuxfundamentalspart2',
    access: 'check',
    why: 'Reinforce remote SSH connections, command flags, and checking permissions on sensitive networking and SSH files.',
    tasksToDo: [
      'Focus specifically on the SSH section to practice authenticating to a remote Linux host',
      'Inspect network and host configuration files inside /etc on the remote machine',
      'Verify strict permission bits on sensitive SSH and user files'
    ]
  },

  'mod-18': {
    name: 'Linux Fundamentals Part 3',
    slug: 'linuxfundamentalspart3',
    access: 'premium',
    why: 'Practice working with package repositories (apt), archives, and system utilities inside the terminal.',
    tasksToDo: [
      'Focus on the package management section to see how apt repositories and updates work',
      'Practice editing and saving files cleanly inside terminal text editors',
      'Explore how backups, archives, and system files are organized on disk'
    ]
  },

  'mod-19': {
    name: 'Bash Scripting',
    access: 'check',
    why: 'Build and run your own Bash scripts using variables, command-line arguments ($1), conditionals (if/else), and loops.',
    tasksToDo: [
      'Write a simple Bash script starting with #!/bin/bash and make it executable with chmod +x',
      'Practice passing command-line parameters ($1, $2) and variables without spaces around =',
      'Combine loops and if/else conditionals to automate a multi-step Linux task'
    ]
  },

  'mod-20': {
    name: 'Python Basics',
    access: 'check',
    why: 'Practice Python fundamentals—variables, loops, functions, and reading files—Right inside an interactive coding workspace.',
    tasksToDo: [
      'Write and run short Python snippets using variables, lists, and conditional logic',
      'Practice using loops and functions to process text and structured data',
      'Read files and apply basic Python modules to automate repetitive security checks'
    ]
  },

  'mod-21': {
    name: 'Linux Fundamentals Part 3',
    slug: 'linuxfundamentalspart3',
    access: 'premium',
    why: 'Inspect real /var/log files on a running Linux machine to spot authentication events and web server access logs.',
    tasksToDo: [
      'Focus specifically on the system logs (/var/log) section of the room',
      'Inspect Apache/web access logs and authentication logs inside /var/log',
      'Use grep and text filters to trace which IP address accessed the server and what actions occurred'
    ]
  },

  'mod-22': {
    name: 'Traffic Analysis Essentials',
    access: 'check',
    why: 'Build your defensive network traffic mental model by analyzing packet flows and spotting suspicious scan and attack patterns.',
    tasksToDo: [
      'Review how network traffic flows and packet headers reveal who talked to whom and on which port',
      'Compare normal baseline traffic against suspicious port scanning and brute-force spikes',
      'Inspect captured network events to answer incident triage questions'
    ],
    alsoTry: [
      {
        name: 'Wireshark: The Basics',
        access: 'check'
      }
    ]
  },

  'mod-23': {
    name: 'Introductory Networking',
    access: 'check',
    why: 'Practice the TCP/IP and OSI networking models, ping/traceroute diagnostics, and DNS lookups on a live interactive network.',
    tasksToDo: [
      'Compare the 4-layer TCP/IP model and 7-layer OSI model while tracing how packets encapsulate IPs and ports',
      'Use ping and traceroute to test target IP reachability and inspect each router hop along the path',
      'Run dig and nslookup queries to resolve domain names into IPv4 A records and inspect DNS server responses'
    ],
    alsoTry: [
      {
        name: 'DNS in Detail',
        access: 'check'
      },
      {
        name: 'What is Networking?',
        access: 'check'
      }
    ]
  },

  'mod-24': {
    name: 'Linux Fundamentals Part 2',
    slug: 'linuxfundamentalspart2',
    access: 'check',
    why: 'Practice opening, editing, and saving files directly inside a live Linux terminal over SSH without needing a graphical desktop.',
    tasksToDo: [
      'Connect to the deployed Linux machine over SSH and practice creating and editing text files in nano (Ctrl+O to save, Ctrl+X to exit)',
      'Open a practice file in vim to drill switching between Normal Mode (Esc) and Insert Mode (i), then exiting cleanly with :wq or :q!',
      'Start a named tmux session (tmux new -s box1) and practice splitting panes (Ctrl+B then % or ") to organize your terminal workspace'
    ],
    alsoTry: [
      {
        name: 'Tmux',
        access: 'check'
      }
    ]
  },

  'mod-25': {
    name: 'Linux Fundamentals Part 2',
    slug: 'linuxfundamentalspart2',
    access: 'check',
    why: 'Practice inspecting Linux environment variables, locating command binaries across $PATH, and spotting unsafe relative command calls.',
    tasksToDo: [
      'Run env and echo $PATH on the deployed Linux machine to inspect active session variables and colon-separated search directories',
      'Use which to locate the exact folder path (/usr/bin/...) where common Linux commands live',
      'Practice exporting a custom environment variable and review how prepending a folder to $PATH changes which binary runs first'
    ],
    alsoTry: [
      {
        name: 'Linux PrivEsc',
        slug: 'linprivesc',
        access: 'free'
      }
    ]
  },

  'mod-26': {
    name: 'Linux Fundamentals Part 3',
    slug: 'linuxfundamentalspart3',
    access: 'premium',
    why: 'Practice hosting a quick Python HTTP server and transferring files cleanly between machines using wget and scp.',
    tasksToDo: [
      'Focus specifically on the transferring files section using python3 -m http.server and wget into a writable directory like /tmp',
      'Practice copying files securely over SSH using scp <source> <destination>',
      'Run ss -tuln on the deployed machine to inspect which ports listen on 0.0.0.0 versus local-only 127.0.0.1'
    ],
    alsoTry: [
      {
        name: 'Network Services',
        slug: 'networkservices',
        access: 'free'
      }
    ]
  },

  'mod-27': {
    name: 'Burp Suite: The Basics',
    access: 'check',
    why: 'Get hands-on practice launching Burp Suite, opening its built-in browser, inspecting HTTP History, and editing live requests.',
    tasksToDo: [
      'Open Burp Suite on the AttackBox and launch Burp’s built-in browser from Proxy -> Intercept with zero proxy configuration',
      'Browse the target web app with Intercept turned OFF and review the captured requests and responses inside Proxy -> HTTP History',
      'Send an interesting request from HTTP History to Repeater (Ctrl+R), modify a parameter or header, and click Send to inspect the server’s response'
    ],
    alsoTry: [
      {
        name: 'HTTP in Detail',
        access: 'check'
      },
      {
        name: 'OWASP Juice Shop',
        slug: 'owaspjuiceshop',
        access: 'free'
      }
    ]
  },

  'mod-28': {
    name: 'Windows Fundamentals 1',
    access: 'check',
    why: 'Get comfortable navigating a real Windows virtual machine, exploring C:\\Windows\\System32, user accounts, and core system tools.',
    tasksToDo: [
      'Explore the Windows file system structure (C:\\Users, C:\\Program Files, and C:\\Windows\\System32) inside the interactive Windows VM',
      'Inspect local user accounts, groups, and token privileges using whoami and whoami /priv in Command Prompt and PowerShell',
      'Review how Windows Services and the Registry manage background processes and system configuration'
    ],
    alsoTry: [
      {
        name: 'Windows Fundamentals 2',
        access: 'check'
      },
      {
        name: 'Windows PrivEsc',
        access: 'free'
      }
    ]
  },

  'mod-29': {
    name: 'Active Directory Basics',
    access: 'check',
    why: 'Explore how corporate Windows networks organize domains, users, OUs, and Group Policies on a hands-on Active Directory Domain Controller.',
    tasksToDo: [
      'Walk through how Active Directory domains, trees, forests, and Domain Controllers organize a corporate Windows network',
      'Inspect Organizational Units (OUs), security groups (such as Domain Admins), and how Group Policy Objects (GPOs) push rules to domain computers',
      'Review how Kerberos authentication issues TGT and TGS tickets to verify domain users without sending plaintext passwords'
    ],
    alsoTry: [
      {
        name: 'Windows Fundamentals 1',
        access: 'check'
      }
    ]
  },

  'mod-30': {
    name: 'Cryptography Basics',
    access: 'check',
    why: 'Build a rock-solid foundation separating encoding from real encryption, and see how symmetric and asymmetric keys protect data.',
    tasksToDo: [
      'Review the core differences between reversible encoding (Base64, Hex), keyed encryption (AES, RSA), and one-way hashing (SHA-256)',
      'Practice decoding Base64, Hexadecimal, and ROT13 strings using Linux CLI pipes (base64 -d, xxd -r -p, tr) or CyberChef',
      'Compare how Symmetric encryption uses one shared key while Asymmetric encryption pairs a Public Key with a Private Key'
    ],
    alsoTry: [
      {
        name: 'Hashing - Crypto 101',
        access: 'check'
      },
      {
        name: 'Crack the hash',
        access: 'free'
      }
    ]
  },

  'mod-31': {
    name: 'CTF collection Vol.1',
    access: 'free',
    why: 'Put your 5-step file forensics and steganography checklist to work on 20 bite-sized beginner CTF challenges.',
    tasksToDo: [
      'Run file and exiftool on downloaded challenge images to check their real Magic Bytes and uncover hidden metadata comments',
      'Pipe strings into grep (strings <file> | grep -i thm) to pull readable flags out of binary and image files',
      'Use binwalk -e and steghide extract -sf on the steganography tasks to carve out embedded archives and hidden text files'
    ],
    alsoTry: [
      {
        name: 'Brooklyn Nine Nine',
        access: 'free'
      }
    ]
  },

  'mod-32': {
    name: 'OhSINT',
    access: 'free',
    why: 'Solve a classic beginner OSINT investigation starting from a single downloadable photo and tracing public clues step by step.',
    tasksToDo: [
      'Run exiftool on the challenge photo to extract the fictional persona’s username and copyright metadata',
      'Use search engine operators and public code/social pages tied to that username to uncover archived posts and commit history clues',
      'Practice combining passive domain, DNS, and Wayback Machine checks without sending a single scan packet'
    ],
    alsoTry: [
      {
        name: 'Google Dorking',
        access: 'free'
      },
      {
        name: 'Passive Reconnaissance',
        access: 'check'
      }
    ]
  },

  'mod-33': {
    name: 'Threat Intelligence Tools',
    access: 'check',
    why: 'Practice analyzing real-world Indicators of Compromise (IOCs) safely and mapping adversary behavior using the Pyramid of Pain and MITRE ATT&CK.',
    tasksToDo: [
      'Inspect sample file hashes, IP addresses, and suspicious URLs using threat-intelligence lookup tools without exposing private files',
      'Walk through the 6 levels of the Pyramid of Pain from trivial file hashes at the bottom to durable behavioral TTPs at the top',
      'Look up real attacker Tactics ("Why") and Techniques ("How" T-numbers) inside the MITRE ATT&CK matrix'
    ],
    alsoTry: [
      {
        name: 'MITRE',
        access: 'check'
      },
      {
        name: 'Intro to Cyber Threat Intel',
        access: 'check'
      }
    ]
  }
};

function isThmRoomRef(val: unknown): val is ThmRoomRef {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.name === 'string' &&
    typeof obj.why === 'string' &&
    Array.isArray(obj.tasksToDo) &&
    obj.tasksToDo.every((t) => typeof t === 'string')
  );
}

function hasThmRoomProperty(mod: unknown): mod is { thmRoom: ThmRoomRef } {
  if (!mod || typeof mod !== 'object' || Array.isArray(mod)) return false;
  const record = mod as Record<string, unknown>;
  return isThmRoomRef(record.thmRoom);
}

export function getThmRoom(moduleId: string, module?: unknown): ThmRoomRef | undefined {
  if (hasThmRoomProperty(module)) {
    return module.thmRoom;
  }
  return THM_ROOMS[moduleId];
}
