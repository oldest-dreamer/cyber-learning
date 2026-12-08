import { CheatSheetEntry, GlossaryTerm } from '../types/academy';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Terminal / CLI',
    category: 'Linux',
    simpleDefinition: 'A text-only chat window where you type direct commands to the computer instead of clicking icons with a mouse.',
    analogy: 'Texting a chef exact instructions instead of pointing at pictures on a paper menu.',
    technicalNote: 'Command Line Interface (CLI) emulator that passes character streams to an underlying shell process (e.g., bash or zsh).'
  },
  {
    term: 'Shell',
    category: 'Linux',
    simpleDefinition: 'The translator program inside the terminal that reads your typed words and tells the computer brain (kernel) what to do.',
    analogy: 'The bilingual interpreter standing between you and the engine room.',
    technicalNote: 'User-space command interpreter (`bash`, `zsh`, `sh`) that parses input, handles pipes/redirection, and invokes system calls.'
  },
  {
    term: 'Directory',
    category: 'Linux',
    simpleDefinition: 'The Linux word for a folder that holds files or other folders.',
    analogy: 'A labeled hanging folder inside a filing cabinet.',
    technicalNote: 'A special filesystem inode mapping human-readable filenames to underlying inode numbers.'
  },
  {
    term: 'Root ( / vs root user )',
    category: 'Linux',
    simpleDefinition: 'Two meanings: "/" is the very top master folder of the computer; "root" is the all-powerful super-admin account.',
    analogy: 'The ground floor of a skyscraper ("/") OR the building owner who holds the master key to every room ("root" user).',
    technicalNote: 'UID 0 superuser account with unrestricted kernel privileges; `/` is the root of the Virtual File System (VFS) tree.'
  },
  {
    term: 'IP Address',
    category: 'Networking',
    simpleDefinition: 'A unique number tag (like 10.10.14.25) given to a computer so other computers know exactly where to send messages.',
    analogy: 'The street mailing address painted on the front of a house.',
    technicalNote: '32-bit (IPv4) or 128-bit (IPv6) logical network layer identifier used for packet routing across subnets.'
  },
  {
    term: 'Port',
    category: 'Networking',
    simpleDefinition: 'A numbered doorway (from 1 to 65535) on a computer dedicated to a specific service, like Door 80 for websites or Door 22 for remote terminal login.',
    analogy: 'An apartment number inside a large building—the IP gets mail to the building, the Port gets it to the right room.',
    technicalNote: '16-bit transport layer (TCP/UDP) endpoint identifier that multiplexes network traffic to specific listening sockets/daemons.'
  },
  {
    term: 'Protocol',
    category: 'Networking',
    simpleDefinition: 'An agreed-upon language and set of rules two computers use so they understand each other (like HTTP for web pages).',
    analogy: 'Speaking English or Spanish with polite turn-taking rules on a phone call.',
    technicalNote: 'Standardized syntax, semantics, and timing rules governing data encapsulation across OSI/TCP-IP stack layers.'
  },
  {
    term: 'Daemon / Service',
    category: 'Linux',
    simpleDefinition: 'A background helper program that stays awake silently waiting to answer knocks on a specific port door.',
    analogy: 'A 24/7 hotel receptionist waiting behind desk #80 for guests to walk in.',
    technicalNote: 'Unattended background process (often managed by `systemd`) bound to a network socket or local IPC channel.'
  },
  {
    term: 'TCP vs UDP',
    category: 'Networking',
    simpleDefinition: 'Two ways to send data: TCP double-checks every piece arrived safely; UDP blasts data fast without checking.',
    analogy: 'TCP is a tracked registered phone call ("Are you there? Yes!"); UDP is tossing a postcard in a mailbox and walking away.',
    technicalNote: 'TCP is connection-oriented with 3-way handshake (SYN, SYN-ACK, ACK) and retransmission; UDP is connectionless best-effort.'
  },
  {
    term: 'DNS',
    category: 'Networking',
    simpleDefinition: 'The internet phonebook that turns human names like tryhackme.com into computer IP numbers like 104.26.10.229.',
    analogy: 'Your phone contacts list—you tap "Mom", and your phone dials her 10-digit number automatically.',
    technicalNote: 'Domain Name System (Port 53 UDP/TCP) resolving hierarchical domain records (A, AAAA, CNAME, TXT) to IP addresses.'
  },
  {
    term: 'HTTP Request & Response',
    category: 'Web',
    simpleDefinition: 'The polite question your browser sends a website ("May I see the homepage?") and the answer the server sends back.',
    analogy: 'Ordering a coffee at a counter (Request) and receiving the cup + receipt (Response).',
    technicalNote: 'Application-layer ASCII/binary message exchange consisting of Method/URI/Headers/Body and Status-Code/Headers/Body.'
  },
  {
    term: 'Cookie',
    category: 'Web',
    simpleDefinition: 'A tiny digital wristband a website gives your browser so it remembers you are logged in when you click to the next page.',
    analogy: 'A VIP wrist-stamp at an amusement park so you do not have to buy a ticket at every ride.',
    technicalNote: 'Key-value state token set via `Set-Cookie` HTTP response header and echoed by the client in subsequent `Cookie` headers.'
  },
  {
    term: 'Flag (user.txt / root.txt)',
    category: 'CTF',
    simpleDefinition: 'A secret code word (like flag{you_did_it}) hidden inside a practice target machine that proves you solved the puzzle.',
    analogy: 'The hidden treasure chest code at the end of an escape room.',
    technicalNote: 'Verification string stored in `/home/<user>/user.txt` (initial foothold) and `/root/root.txt` (privilege escalation).'
  },
  {
    term: 'OpenVPN',
    category: 'CTF',
    simpleDefinition: 'A secure private tunnel that connects your computer directly into TryHackMe or Hack The Box’s private practice lab network.',
    analogy: 'A secret underground subway tunnel taking you straight into a private training facility.',
    technicalNote: 'Virtual Private Network client creating a virtual network interface (`tun0`) with an encrypted tunnel to the lab subnet.'
  },
  {
    term: 'Payload',
    category: 'CTF',
    simpleDefinition: 'The specific command or input you send into a weak spot on a target to make it do what you want (like open a shell).',
    analogy: 'The custom-cut key blade you slide into a lock after figuring out how the pins work.',
    technicalNote: 'Actionable exploit code or instruction sequence delivered post-vulnerability trigger to achieve arbitrary code execution.'
  },
  {
    term: 'Privilege Escalation (PrivEsc)',
    category: 'CTF',
    simpleDefinition: 'Upgrading yourself from a regular low-power guest user account to the all-powerful "root" administrator account.',
    analogy: 'Starting with a visitor badge in the lobby and finding a way to get the building owner’s master keycard.',
    technicalNote: 'Exploiting misconfigured SUID binaries, sudoers rules, cron jobs, or kernel flaws to elevate from low UID to UID 0 (root).'
  },
  {
    term: 'Absolute vs Relative Path',
    category: 'Linux',
    simpleDefinition: 'An Absolute Path starts from the top "/" trunk (like /home/cadet/notes.txt); a Relative Path starts from wherever you are standing right now (like ./notes.txt or ../).',
    analogy: 'Absolute Path = full GPS street address from the city entrance; Relative Path = "walk two doors down from where you are standing."',
    technicalNote: 'Absolute paths begin with a leading slash `/` and resolve from VFS root; relative paths resolve against the process current working directory (`$PWD`).'
  },
  {
    term: 'Dot (./) & Double-Dot (..)',
    category: 'Linux',
    simpleDefinition: 'A single dot "." means "this exact folder I am standing in right now." Two dots ".." mean "the parent folder one step above me."',
    analogy: '"." is pointing straight down at the room floor beneath your feet; ".." is stepping back out into the hallway you came from.',
    technicalNote: 'Every POSIX directory contains hardlink entries `.` (pointing to its own inode) and `..` (pointing to the parent directory inode).'
  },
  {
    term: 'Magic Bytes & file Command',
    category: 'Linux',
    simpleDefinition: 'Hidden signature letters at the very start of a file that reveal what the file REALLY is (like a ZIP archive or program), even if someone renamed it to look like a .txt or .jpg file.',
    analogy: 'Tasting the drink inside a bottle instead of trusting the paper label taped to the outside.',
    technicalNote: 'The `file` utility inspects magic numbers (first few header bytes, e.g., `7F 45 4C 46` for ELF binaries or `89 50 4E 47` for PNG) against `/usr/share/misc/magic`.'
  },
  {
    term: 'strings Command',
    category: 'Linux',
    simpleDefinition: 'A detective tool that pulls every readable English word out of a scrambled computer program or binary file.',
    analogy: 'Shining a flashlight through a shredded document bag to spot readable English passwords and clues.',
    technicalNote: 'Scans binary or non-text files for contiguous sequences of printable ASCII/UTF-8 characters (default length >= 4 bytes).'
  },
  {
    term: '.env File',
    category: 'Web',
    simpleDefinition: 'A hidden dot-file used by web developers to store secret database passwords and API keys.',
    analogy: 'A sticky note with the master vault combination taped under the reception desk.',
    technicalNote: 'Environment configuration file (`KEY=VALUE`) loaded by frameworks (Node.js, Laravel, Django, Flask) at runtime.'
  }
];

export const CHEAT_SHEET_ENTRIES: CheatSheetEntry[] = [
  // Linux
  {
    category: 'Linux',
    command: 'whoami && id',
    plainEnglish: 'Shows your current username and what security groups/powers you belong to.',
    whenToUseInCtf: 'Always the very first command you run after logging into any machine.'
  },
  {
    category: 'Linux',
    command: 'pwd',
    plainEnglish: 'Print Working Directory — tells you which folder you are currently standing inside.',
    whenToUseInCtf: 'When you feel lost in the folder tree and need your exact GPS location.'
  },
  {
    category: 'Linux',
    command: 'ls -la',
    plainEnglish: 'Lists ALL files in the current folder, including secret hidden files that start with a dot (.).',
    whenToUseInCtf: 'Finding hidden `.ssh` keys, `.bash_history` clues, or secret `.env` password files.'
  },
  {
    category: 'Linux',
    command: 'head -n 20 <file> / tail -n 20 <file>',
    plainEnglish: 'Peeks at only the first 20 lines (head) or last 20 lines (tail) of a huge log file without flooding your screen.',
    whenToUseInCtf: 'Inspecting giant `/var/log/auth.log` or web access logs to see recent login attempts.'
  },
  {
    category: 'Linux',
    command: 'file mystery_item && strings mystery_item',
    plainEnglish: 'Checks what a file REALLY is by its magic bytes (`file`), then extracts all readable human text hidden inside it (`strings`).',
    whenToUseInCtf: 'When a CTF room gives you a weird binary program, image, or mystery file with no extension.'
  },
  {
    category: 'Linux',
    command: 'find / -name "user.txt" 2>/dev/null',
    plainEnglish: 'Searches the entire computer live for a file named user.txt and hides annoying "Permission Denied" errors.',
    whenToUseInCtf: 'Instantly locating hidden flags, `.bak` backups, or configuration files across thousands of folders.'
  },
  {
    category: 'Linux',
    command: 'locate .env',
    plainEnglish: 'Instantly searches Linux’s pre-built filename index database for any file matching ".env".',
    whenToUseInCtf: 'Super-fast 0.1-second file lookup when you want to find `.env`, `wp-config.php`, or `id_rsa` immediately.'
  },
  {
    category: 'Linux',
    command: 'grep -rn "password" /var/www/ 2>/dev/null',
    plainEnglish: 'Reads inside every file in `/var/www/` looking for the word "password" and prints the line number.',
    whenToUseInCtf: 'Hunting for hardcoded database passwords left behind by sloppy web developers.'
  },
  // Nmap
  {
    category: 'Nmap',
    command: 'nmap -sV -sC 10.10.10.5',
    plainEnglish: 'Knocks on the top 1,000 port doors, checks what software version answers (-sV), and runs safe starter checks (-sC).',
    whenToUseInCtf: 'Your standard opening scan at the start of every single TryHackMe or HTB box.'
  },
  {
    category: 'Nmap',
    command: 'nmap -p- --min-rate 5000 10.10.10.5',
    plainEnglish: 'Fast-scans all 65,535 port doors instead of just the default top 1,000.',
    whenToUseInCtf: 'When the standard scan looks empty and you suspect a secret web server is hiding on a high port like 8080 or 31337.'
  },
  // Web
  {
    category: 'Web',
    command: 'curl -i http://10.10.10.5/',
    plainEnglish: 'Fetches a web page right in your terminal and shows the hidden HTTP response headers (-i) plus raw HTML code.',
    whenToUseInCtf: 'Checking hidden server headers, custom cookies, or HTML comments without opening a browser.'
  },
  {
    category: 'Web',
    command: 'gobuster dir -u http://10.10.10.5 -w common.txt',
    plainEnglish: 'Rapidly tests thousands of dictionary words (/admin, /backup, /secret) to discover unlinked web folders.',
    whenToUseInCtf: 'When a website front page looks boring and you need to find the hidden `/admin` or `/uploads` panel.'
  },
  // PrivEsc
  {
    category: 'PrivEsc',
    command: 'sudo -l',
    plainEnglish: 'Lists which commands your current user is allowed to run with root super-admin powers.',
    whenToUseInCtf: 'The #1 easiest way to become root—check if any listed program is on GTFOBins.'
  },
  {
    category: 'PrivEsc',
    command: 'find / -perm -4000 -type f 2>/dev/null',
    plainEnglish: 'Finds all SUID files—special programs that temporarily run with the file owner’s (often root’s) superpowers.',
    whenToUseInCtf: 'When `sudo -l` fails and you need another path to read `/root/root.txt`.'
  }
];
