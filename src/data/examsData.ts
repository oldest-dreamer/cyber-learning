export interface ExamQuestionItem {
  id: string;
  stageId: string;
  moduleNumber: number;
  lessonTitle: string;
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationSimple: string;
}

export interface AcademyExamDefinition {
  id: string;
  type: 'stage-checkpoint' | 'final-simulator';
  stageId?: string;
  stageNumber?: number;
  title: string;
  subtitle: string;
  timeLimitSeconds: number;
  passThresholdPercent: number;
  xpReward: number;
  questions: ExamQuestionItem[];
}

// ============================================================================
// 9 STAGE CHECKPOINT EXAMS (STAGES 0–8, 10 QUESTIONS EACH = 90 QUESTIONS)
// ============================================================================
export const STAGE_CHECKPOINT_EXAMS: AcademyExamDefinition[] = [
  // --------------------------------------------------------------------------
  // STAGE 0 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-0',
    type: 'stage-checkpoint',
    stageId: 'stage-0',
    stageNumber: 0,
    title: 'Stage 0 Checkpoint Exam: Linux Tree, IPs, Ports & Packets',
    subtitle: 'Verify your foundation in how the Linux filesystem tree, shells, IP addresses, ports, and TCP/HTTP packets work.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 250,
    questions: [
      {
        id: 's0-q1',
        stageId: 'stage-0',
        moduleNumber: 1,
        lessonTitle: 'Module 1: The Terminal, The Shell & Linux Tree',
        topic: 'Linux Filesystem Tree',
        question: 'In Linux, what is the very top master directory from which every other folder (/home, /etc, /var) branches off?',
        options: ['C:\\Windows', '/ (Root directory)', '/home/root', '/bin/master'],
        correctIndex: 1,
        explanationSimple: 'Unlike Windows drive letters (C:\\), Linux organizes the entire filesystem as an upside-down tree starting at a single forward slash: / (Root).'
      },
      {
        id: 's0-q2',
        stageId: 'stage-0',
        moduleNumber: 1,
        lessonTitle: 'Module 1: The Terminal, The Shell & Linux Tree',
        topic: 'Terminal & Shell Basics',
        question: 'What is the role of the "Shell" (such as Bash or Zsh) inside a Linux terminal?',
        options: [
          'It physically cools down the CPU fan',
          'It reads your typed text commands and translates them into instructions for the Linux operating system kernel',
          'It blocks all incoming network packets like a firewall',
          'It only displays graphical desktop icons'
        ],
        correctIndex: 1,
        explanationSimple: 'The Terminal is the window you type into, while the Shell (Bash/Zsh) is the command interpreter inside it that translates your text commands for the OS.'
      },
      {
        id: 's0-q3',
        stageId: 'stage-0',
        moduleNumber: 1,
        lessonTitle: 'Module 1: The Terminal, The Shell & Linux Tree',
        topic: 'Hidden Files & Navigation',
        question: 'Why does a plain "ls" command fail to show a file named ".secret_flag.txt", and which flag fixes that?',
        options: [
          'Files starting with a dot (.) are hidden in Linux; "ls -la" reveals all files including dot-files',
          'Dot-files are encrypted; only "ls --decrypt" shows them',
          'Plain "ls" only shows directories; "ls -d" shows files',
          'Dot-files only appear after rebooting the server'
        ],
        correctIndex: 0,
        explanationSimple: 'In Linux, any file or folder whose name begins with a dot (.) is hidden from standard directory listings unless you add the -a (all) flag, as in ls -la.'
      },
      {
        id: 's0-q4',
        stageId: 'stage-0',
        moduleNumber: 1,
        lessonTitle: 'Module 1: The Terminal, The Shell & Linux Tree',
        topic: 'Linux Directory Roles',
        question: 'Which standard Linux directory stores system-wide configuration files such as user account lists (/etc/passwd) and host mappings (/etc/hosts)?',
        options: ['/tmp', '/etc', '/home', '/dev/null'],
        correctIndex: 1,
        explanationSimple: '/etc holds system-wide configuration files. /home holds regular user folders, and /var holds variable data like web files and logs.'
      },
      {
        id: 's0-q5',
        stageId: 'stage-0',
        moduleNumber: 1,
        lessonTitle: 'Module 1: The Terminal, The Shell & Linux Tree',
        topic: 'Hidden Files & Navigation',
        question: 'If you are standing in /home/cadet/mission_brief and want to read ".first_flag.txt" right inside that folder, which command prints its text?',
        options: [
          'cd .first_flag.txt',
          'cat .first_flag.txt',
          'pwd .first_flag.txt',
          'mkdir .first_flag.txt'
        ],
        correctIndex: 1,
        explanationSimple: 'cat reads and prints the contents of a file directly to your terminal screen.'
      },
      {
        id: 's0-q6',
        stageId: 'stage-0',
        moduleNumber: 2,
        lessonTitle: 'Module 2: IPs, Ports, Packets & The Internet',
        topic: 'IPs & Ports Mental Model',
        question: 'In our house-and-doors analogy for networking, if an IP address (like 10.10.14.88) is the street address of the building, what is a Port number (like Port 22 or Port 80)?',
        options: [
          'The brand of hard drive inside the computer',
          'A specific numbered service door on that computer where a program listens for connections',
          'The password required to log into Linux',
          'The physical Wi-Fi router antenna'
        ],
        correctIndex: 1,
        explanationSimple: 'An IP address gets packets to the right computer (the building), while the Port number (1–65535) routes traffic to the specific service door (SSH on 22, HTTP on 80).'
      },
      {
        id: 's0-q7',
        stageId: 'stage-0',
        moduleNumber: 2,
        lessonTitle: 'Module 2: IPs, Ports, Packets & The Internet',
        topic: 'Common Service Ports',
        question: 'Which default TCP port pair corresponds to SSH (remote terminal login) and HTTP (unencrypted web server)?',
        options: [
          'SSH = Port 22, HTTP = Port 80',
          'SSH = Port 80, HTTP = Port 443',
          'SSH = Port 21, HTTP = Port 3306',
          'SSH = Port 53, HTTP = Port 25'
        ],
        correctIndex: 0,
        explanationSimple: 'Port 22 is the standard door for SSH remote command-line access, and Port 80 is the standard door for HTTP web traffic (443 is HTTPS).'
      },
      {
        id: 's0-q8',
        stageId: 'stage-0',
        moduleNumber: 2,
        lessonTitle: 'Module 2: IPs, Ports, Packets & The Internet',
        topic: 'Network Connectivity & DNS',
        question: 'What does DNS (Domain Name System) do whenever you type a website name like "tryhackme.com"?',
        options: [
          'It translates the human-friendly domain name into a numeric IP address like a phonebook',
          'It cracks password hashes stored on the server',
          'It upgrades a dumb reverse shell into a full TTY',
          'It deletes old log files from /var/log'
        ],
        correctIndex: 0,
        explanationSimple: 'Computers route packets using numeric IP addresses, so DNS acts as the internet’s phonebook translating domain names into IPs.'
      },
      {
        id: 's0-q9',
        stageId: 'stage-0',
        moduleNumber: 2,
        lessonTitle: 'Module 2: IPs, Ports, Packets & The Internet',
        topic: 'Network Connectivity & DNS',
        question: 'Which command sends ICMP Echo Request packets to quickly test if a target IP address is online and reachable?',
        options: ['chmod', 'ping', 'cat', 'ls -la'],
        correctIndex: 1,
        explanationSimple: 'ping sends ICMP Echo Requests to a target IP and waits for Echo Replies to confirm basic network reachability.'
      },
      {
        id: 's0-q10',
        stageId: 'stage-0',
        moduleNumber: 2,
        lessonTitle: 'Module 2: IPs, Ports, Packets & The Internet',
        topic: 'IPs & Ports Mental Model',
        question: 'What does running "nmap -sV 10.10.14.88" tell you about the target machine?',
        options: [
          'Which TCP port doors are open and what software service version is listening behind each open door',
          'The plaintext root password of the server',
          'Every file inside /home/cadet',
          'The CPU temperature of your local laptop'
        ],
        correctIndex: 0,
        explanationSimple: 'Nmap scans port doors, and the -sV flag probes open ports to detect exact service names and software versions (like OpenSSH 8.2p1 or Apache 2.4.41).'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 1 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-1',
    type: 'stage-checkpoint',
    stageId: 'stage-1',
    stageNumber: 1,
    title: 'Stage 1 Checkpoint Exam: How Hackers Think & First Web CTF Box',
    subtitle: 'Test your grasp of the 5-step attacker lifecycle, HTTP headers, robots.txt, and solving your first beginner CTF box.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 250,
    questions: [
      {
        id: 's1-q1',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: '5-Step CTF Lifecycle',
        question: 'What is the correct order of the 5-Step CTF & Penetration Testing Lifecycle taught in Stage 1?',
        options: [
          'Recon -> Enumeration -> Foothold (Exploitation) -> Privilege Escalation -> Documentation/Loot',
          'Privilege Escalation -> Recon -> Reboot -> Foothold -> Formatting',
          'Foothold -> Password Cracking -> Nmap -> Recon -> Logout',
          'Documentation -> Root Flag -> User Flag -> Port Scan -> Ping'
        ],
        correctIndex: 0,
        explanationSimple: 'You always start broad (Recon), inspect open services closely (Enumeration), gain initial access (Foothold), climb to admin (PrivEsc), and document findings.'
      },
      {
        id: 's1-q2',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'Web Enumeration Basics',
        question: 'Why do CTF players and security testers check "/robots.txt" on a target web server?',
        options: [
          'It lists folders (like /admin or /secret-portal) that the site owner asked search engine crawlers not to index',
          'It automatically gives you a root reverse shell',
          'It contains the Linux kernel binary',
          'It disables the server firewall'
        ],
        correctIndex: 0,
        explanationSimple: 'Website owners use /robots.txt to tell search engine bots which paths to avoid—which unintentionally hands testers a roadmap of sensitive hidden directories.'
      },
      {
        id: 's1-q3',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'HTTP Headers & curl',
        question: 'What does the "-i" flag do in the command "curl -i http://10.10.99.42"?',
        options: [
          'Includes the HTTP response headers (such as Server version, status code, and custom X-Headers) above the HTML body',
          'Installs a new package via apt',
          'Ignores all network errors and shuts down the port',
          'Enables interactive Python mode'
        ],
        correctIndex: 0,
        explanationSimple: 'curl -i prints both the HTTP response headers and the page body, letting you spot clues in headers that normal browser tabs hide.'
      },
      {
        id: 's1-q4',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'HTTP Status Codes',
        question: 'When inspecting web responses or Gobuster output, what do HTTP status codes 200, 301/302, 403, and 404 mean?',
        options: [
          '200 = OK (Page found), 301/302 = Redirect, 403 = Forbidden (Exists but blocked), 404 = Not Found',
          '200 = Error, 301 = Deleted, 403 = Not Found, 404 = Success',
          'All four numbers represent open TCP port numbers',
          'They indicate how many users are logged into SSH'
        ],
        correctIndex: 0,
        explanationSimple: '200 means the resource loaded cleanly; 301/302 redirects you elsewhere; 403 means a folder exists even if access is denied; 404 means the path does not exist.'
      },
      {
        id: 's1-q5',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'Web Enumeration Basics',
        question: 'Why should you always view raw HTML source code (or run curl) on a CTF webpage instead of only looking at the rendered browser screen?',
        options: [
          'Developers frequently leave HTML comments (<!-- TODO: ... -->) with usernames, backup paths, or hints that are invisible on the rendered page',
          'Viewing HTML source automatically changes your IP address',
          'Browsers cannot display text unless you use curl',
          'HTML comments execute Bash commands on the server'
        ],
        correctIndex: 0,
        explanationSimple: 'HTML comments (<!-- ... -->) are sent to every visitor inside the page source code even though the browser does not draw them on screen.'
      },
      {
        id: 's1-q6',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: '5-Step CTF Lifecycle',
        question: 'What is the difference between "Reconnaissance" and "Enumeration"?',
        options: [
          'Recon finds the building and which doors are unlocked; Enumeration looks closely inside each open door to list exact versions, users, and hidden paths',
          'Recon is illegal while Enumeration is legal',
          'Recon only works on Windows; Enumeration only works on Linux',
          'They are the exact same command'
        ],
        correctIndex: 0,
        explanationSimple: 'Recon discovers the attack surface (IPs and open ports), whereas Enumeration actively probes those services for specific paths, banners, and misconfigurations.'
      },
      {
        id: 's1-q7',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'CTF Flags & Ethics',
        question: 'In TryHackMe and Hack The Box challenges, what is the difference between "user.txt" and "root.txt"?',
        options: [
          'user.txt proves you gained an initial non-admin foothold; root.txt proves you escalated privileges to full superuser (root)',
          'user.txt is for Windows; root.txt is for Mac',
          'user.txt is encrypted; root.txt is always blank',
          'Both files are located in /tmp on every machine'
        ],
        correctIndex: 0,
        explanationSimple: 'Capturing user.txt marks the completion of the Foothold phase; capturing root.txt inside /root marks the completion of Privilege Escalation.'
      },
      {
        id: 's1-q8',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'Web Enumeration Basics',
        question: 'What does a directory brute-forcing tool like Gobuster actually do?',
        options: [
          'It rapidly requests thousands of candidate folder/file names from a wordlist (like common.txt) against a web URL and reports which ones return non-404 status codes',
          'It cracks WPA2 Wi-Fi passwords',
          'It compiles C programs into Linux kernels',
          'It restarts the Apache web server'
        ],
        correctIndex: 0,
        explanationSimple: 'Gobuster automates checking URLs like /admin, /backup, and /portal using a wordlist and tells you which paths actually exist.'
      },
      {
        id: 's1-q9',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: 'CTF Flags & Ethics',
        question: 'Why must you ONLY run port scanners and enumeration tools against authorized lab targets (like your local VMs, TryHackMe, or Hack The Box)?',
        options: [
          'Scanning or probing systems without explicit permission is unethical and illegal; authorized labs give you safe, legal environments to practice',
          'Nmap only works on IP addresses starting with 10.10',
          'Internet routers block all Linux laptops',
          'Authorized labs do not use real TCP ports'
        ],
        correctIndex: 0,
        explanationSimple: 'Authorization is the dividing line between professional cybersecurity testing and unauthorized intrusion.'
      },
      {
        id: 's1-q10',
        stageId: 'stage-1',
        moduleNumber: 3,
        lessonTitle: 'Module 3: The 5-Step Attacker Lifecycle & First Web CTF',
        topic: '5-Step CTF Lifecycle',
        question: 'Why is keeping structured notes in a CTF Scratchpad critical during every room?',
        options: [
          'A clue found in Step 1 (like a username in an HTML comment or a version number in Nmap) is often the exact key needed three steps later',
          'Linux deletes your terminal scrollback every 30 seconds',
          'You cannot run curl without a text file',
          'Notes automatically increase Nmap scan speed'
        ],
        correctIndex: 0,
        explanationSimple: 'Recording open ports, discovered paths, usernames, and hashes prevents you from losing critical breadcrumbs as you move from Recon to PrivEsc.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 2 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-2',
    type: 'stage-checkpoint',
    stageId: 'stage-2',
    stageNumber: 2,
    title: 'Stage 2 Checkpoint Exam: Linux Navigation, Pipes & Permissions',
    subtitle: 'Test your mastery of find, 2>/dev/null, grep, pipes (|), chmod/chown, /etc/passwd, and SUID permission bits.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 300,
    questions: [
      {
        id: 's2-q1',
        stageId: 'stage-2',
        moduleNumber: 4,
        lessonTitle: 'Module 4: Navigation, File Manipulation & Finding Anything',
        topic: 'Linux Find & Redirection',
        question: 'Why do we append "2>/dev/null" to the command "find / -name user.txt 2>/dev/null"?',
        options: [
          'It redirects Standard Error (stream 2) into /dev/null so hundreds of "Permission denied" errors are hidden and only real matches appear',
          'It searches twice as fast by using two CPU cores',
          'It deletes any file named user.txt',
          'It limits the search to 2 folders deep'
        ],
        correctIndex: 0,
        explanationSimple: 'In Linux, stream 2 is Standard Error (stderr) and /dev/null is the discard sink. 2>/dev/null silences permission errors so your match stands out.'
      },
      {
        id: 's2-q2',
        stageId: 'stage-2',
        moduleNumber: 4,
        lessonTitle: 'Module 4: Navigation, File Manipulation & Finding Anything',
        topic: 'File Inspection',
        question: 'You find a file named "avatar.jpg" in a CTF challenge, but image viewers refuse to open it. Which command inspects its magic bytes to tell you what the file truly is?',
        options: ['file avatar.jpg', 'mkdir avatar.jpg', 'chmod avatar.jpg', 'pwd avatar.jpg'],
        correctIndex: 0,
        explanationSimple: 'The file utility checks internal file headers (magic bytes) rather than trusting the filename extension, revealing if a .jpg is actually a .zip or ELF binary.'
      },
      {
        id: 's2-q3',
        stageId: 'stage-2',
        moduleNumber: 5,
        lessonTitle: 'Module 5: Grep, Pipes, Redirection & TextFu',
        topic: 'Pipes & Text Filtering',
        question: 'What does the pipe symbol "|" do in a command like "strings mystery_bin | grep -i flag"?',
        options: [
          'It sends the text output (stdout) of the left command directly as the input (stdin) to the right command',
          'It runs both commands only if the first command fails',
          'It overwrites mystery_bin with the word flag',
          'It opens two separate terminal windows'
        ],
        correctIndex: 0,
        explanationSimple: 'A pipe (|) connects commands together like plumbing: the output of strings flows directly into grep for filtering.'
      },
      {
        id: 's2-q4',
        stageId: 'stage-2',
        moduleNumber: 5,
        lessonTitle: 'Module 5: Grep, Pipes, Redirection & TextFu',
        topic: 'Pipes & Text Filtering',
        question: 'What is the difference between single ">" and double ">>" when redirecting output to a file?',
        options: [
          '">" overwrites the entire target file from scratch, whereas ">>" safely appends new lines to the end of the file',
          '">" appends to the file, whereas ">>" deletes the file',
          'Both symbols do the exact same thing',
          '">>" only works for root users'
        ],
        correctIndex: 0,
        explanationSimple: 'Single > replaces existing file contents completely; double >> appends to the end without erasing previous lines.'
      },
      {
        id: 's2-q5',
        stageId: 'stage-2',
        moduleNumber: 5,
        lessonTitle: 'Module 5: Grep, Pipes, Redirection & TextFu',
        topic: 'Encoding & Grep',
        question: 'You find the string "ZmxhZ3tsMW51eF9wMXBlc30=" inside a config file. Which command decodes it back into readable text?',
        options: [
          'echo "ZmxhZ3tsMW51eF9wMXBlc30=" | base64 -d',
          'grep -v "ZmxhZ3tsMW51eF9wMXBlc30="',
          'chmod +x "ZmxhZ3tsMW51eF9wMXBlc30="',
          'wc -l "ZmxhZ3tsMW51eF9wMXBlc30="'
        ],
        correctIndex: 0,
        explanationSimple: 'Strings padded with "=" at the end are typically Base64 encoded; piping them into "base64 -d" decodes them into plain text.'
      },
      {
        id: 's2-q6',
        stageId: 'stage-2',
        moduleNumber: 6,
        lessonTitle: 'Module 6: Permissions, Users, Groups & SUID',
        topic: 'Linux Permissions (rwx)',
        question: 'In numeric (octal) Linux permissions, what are the numeric values for Read (r), Write (w), and Execute (x)?',
        options: [
          'Read = 4, Write = 2, Execute = 1',
          'Read = 1, Write = 2, Execute = 4',
          'Read = 5, Write = 3, Execute = 1',
          'Read = 7, Write = 7, Execute = 7'
        ],
        correctIndex: 0,
        explanationSimple: 'Read is 4, Write is 2, and Execute is 1. Adding them gives combinations like 7 (4+2+1 = rwx), 6 (4+2 = rw-), and 5 (4+1 = r-x).'
      },
      {
        id: 's2-q7',
        stageId: 'stage-2',
        moduleNumber: 6,
        lessonTitle: 'Module 6: Permissions, Users, Groups & SUID',
        topic: 'Linux Permissions (rwx)',
        question: 'Why must you run "chmod 600 id_rsa" on a recovered SSH private key before using it with "ssh -i id_rsa"?',
        options: [
          'Mode 600 restricts the key to Owner Read/Write only (rw-------); OpenSSH refuses to use private keys that other users can read',
          'Mode 600 makes the key world-executable by all users',
          'Mode 600 converts an MD5 hash into an RSA key',
          'Mode 600 deletes the passphrase automatically'
        ],
        correctIndex: 0,
        explanationSimple: 'OpenSSH enforces strict permissions on private keys: if Group or Others have any access (like 644 or 777), SSH rejects the key as unprotected.'
      },
      {
        id: 's2-q8',
        stageId: 'stage-2',
        moduleNumber: 6,
        lessonTitle: 'Module 6: Permissions, Users, Groups & SUID',
        topic: 'SUID & Special Permissions',
        question: 'What makes a file with the permission string "-rwsr-xr-x" owned by root so important in cybersecurity?',
        options: [
          'The "s" indicates the SUID bit is set, meaning anyone who runs that program executes it with the file owner’s (root’s) privileges',
          'The "s" means the file is scanned by antivirus',
          'The "s" means the file can only be opened over SSH',
          'The "s" means the file is a symbolic link'
        ],
        correctIndex: 0,
        explanationSimple: 'SUID (Set Owner User ID) causes an executable to run with the privileges of its owner (root) instead of the user who launched it.'
      },
      {
        id: 's2-q9',
        stageId: 'stage-2',
        moduleNumber: 6,
        lessonTitle: 'Module 6: Permissions, Users, Groups & SUID',
        topic: 'Users & /etc/passwd',
        question: 'Which command lists the exact commands your current user account is permitted to run with root privileges via sudo?',
        options: ['sudo -l', 'whoami -a', 'chmod 777', 'ls -la /tmp'],
        correctIndex: 0,
        explanationSimple: 'sudo -l reads /etc/sudoers and prints which commands (including any NOPASSWD entries) your current user can run as root.'
      },
      {
        id: 's2-q10',
        stageId: 'stage-2',
        moduleNumber: 6,
        lessonTitle: 'Module 6: Permissions, Users, Groups & SUID',
        topic: 'Users & /etc/passwd',
        question: 'How does Linux separate user account metadata from actual password hashes?',
        options: [
          '/etc/passwd is world-readable and holds account names/UIDs/shells, while /etc/shadow is restricted to root and holds the password hashes',
          '/etc/shadow is world-readable and /etc/passwd is restricted to root',
          'Both files store plaintext passwords',
          'Linux stores password hashes inside /var/www/html'
        ],
        correctIndex: 0,
        explanationSimple: 'Many programs need to look up UIDs to usernames in /etc/passwd, so password hashes are isolated inside the root-protected /etc/shadow file.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 3 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-3',
    type: 'stage-checkpoint',
    stageId: 'stage-3',
    stageNumber: 3,
    title: 'Stage 3 Checkpoint Exam: Network Recon, Nmap & Web Enumeration',
    subtitle: 'Validate your understanding of passive vs active recon, Nmap scan flags, Gobuster, and enumerating FTP/SMB/SSH.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 300,
    questions: [
      {
        id: 's3-q1',
        stageId: 'stage-3',
        moduleNumber: 7,
        lessonTitle: 'Module 7: Passive vs Active Recon & Nmap Deep Dive',
        topic: 'Passive vs Active Recon',
        question: 'Which of the following is an example of Passive Reconnaissance rather than Active Reconnaissance?',
        options: [
          'Reviewing public DNS records, WHOIS info, or public GitHub commits without sending scan traffic directly to the target server',
          'Running nmap -p- -sV directly against the target IP',
          'Running gobuster dir with 50 threads against the target web server',
          'Attempting an anonymous FTP login directly on port 21'
        ],
        correctIndex: 0,
        explanationSimple: 'Passive recon gathers intelligence from public third-party sources without touching the target server, whereas active recon sends packets directly to the target.'
      },
      {
        id: 's3-q2',
        stageId: 'stage-3',
        moduleNumber: 7,
        lessonTitle: 'Module 7: Passive vs Active Recon & Nmap Deep Dive',
        topic: 'Nmap Flags & Scanning',
        question: 'By default, how many TCP ports does Nmap scan if you do NOT specify a "-p" flag, and which flag scans all 65,535 ports?',
        options: [
          'Default scans the top 1,000 most common ports; "-p-" scans all 65,535 ports',
          'Default scans all 65,535 ports; "-p-" scans only port 80',
          'Default scans 10 ports; "-p100" scans all ports',
          'Default scans UDP only'
        ],
        correctIndex: 0,
        explanationSimple: 'A standard Nmap scan checks the 1,000 most common ports. Adding -p- forces Nmap to check ports 1 through 65,535 so hidden high ports are not missed.'
      },
      {
        id: 's3-q3',
        stageId: 'stage-3',
        moduleNumber: 7,
        lessonTitle: 'Module 7: Passive vs Active Recon & Nmap Deep Dive',
        topic: 'Nmap Flags & Scanning',
        question: 'What does the "-Pn" flag tell Nmap to do when a target host appears offline even though you know it is running?',
        options: [
          'Skip the initial ICMP ping check and treat the host as online, proceeding straight to port scanning',
          'Scan only printer ports',
          'Print output in XML format',
          'Run a passive DNS lookup only'
        ],
        correctIndex: 0,
        explanationSimple: 'Firewalls often block ICMP ping requests; -Pn tells Nmap not to abort if ping fails and to scan the TCP ports directly.'
      },
      {
        id: 's3-q4',
        stageId: 'stage-3',
        moduleNumber: 7,
        lessonTitle: 'Module 7: Passive vs Active Recon & Nmap Deep Dive',
        topic: 'Nmap Flags & Scanning',
        question: 'In Nmap output, what is the difference between a port marked "closed" and a port marked "filtered"?',
        options: [
          '"closed" means the host replied with a reset (no service listening); "filtered" means a firewall silently dropped the probe with no reply',
          '"closed" means a firewall blocked it; "filtered" means a web server answered',
          'Both mean the service is open and ready for login',
          '"filtered" means the port only accepts Base64 text'
        ],
        correctIndex: 0,
        explanationSimple: 'A closed port actively replies that nothing is listening (RST), whereas a filtered port gives no response because a firewall is dropping the packets.'
      },
      {
        id: 's3-q5',
        stageId: 'stage-3',
        moduleNumber: 8,
        lessonTitle: 'Module 8: Web Enumeration, Gobuster & Service Probing',
        topic: 'Gobuster & Web Fuzzing',
        question: 'In the command "gobuster dir -u http://10.10.10.25 -w common.txt -x php,txt,bak", why is the "-x php,txt,bak" flag so valuable?',
        options: [
          'It appends .php, .txt, and .bak extensions to every word in the wordlist, discovering leftover backup files like config.php.bak or notes.txt',
          'It excludes all .php and .txt files from the scan',
          'It exports the report as a PDF',
          'It cracks password hashes inside common.txt'
        ],
        correctIndex: 0,
        explanationSimple: 'Without -x, Gobuster only looks for directory names; adding -x php,txt,bak finds specific script files and developer backup files.'
      },
      {
        id: 's3-q6',
        stageId: 'stage-3',
        moduleNumber: 8,
        lessonTitle: 'Module 8: Web Enumeration, Gobuster & Service Probing',
        topic: 'FTP & SMB Enumeration',
        question: 'When Nmap shows Port 21 (FTP) open with "ftp-anon: Anonymous FTP login allowed", what username should you test first?',
        options: ['anonymous (with any or blank password)', 'root_admin_99', 'www-data', 'gobuster'],
        correctIndex: 0,
        explanationSimple: 'Misconfigured FTP servers often allow anyone to log in with the username "anonymous" and download forgotten files or backups.'
      },
      {
        id: 's3-q7',
        stageId: 'stage-3',
        moduleNumber: 8,
        lessonTitle: 'Module 8: Web Enumeration, Gobuster & Service Probing',
        topic: 'FTP & SMB Enumeration',
        question: 'Which command lists available network file shares on an SMB server (Ports 139/445) without a password (null session)?',
        options: [
          'smbclient -L //10.10.10.25 -N',
          'nmap -Pn 10.10.10.25',
          'curl -I http://10.10.10.25',
          'chmod 777 //10.10.10.25'
        ],
        correctIndex: 0,
        explanationSimple: 'smbclient -L lists shared folders on an SMB host, and -N attempts an unauthenticated "No password" connection.'
      },
      {
        id: 's3-q8',
        stageId: 'stage-3',
        moduleNumber: 9,
        lessonTitle: 'Module 9: Mini-Box #1 ("The Forgotten Dev Server")',
        topic: 'Recon-to-Foothold Chain',
        question: 'During Mini-Box #1, you find a developer note mentioning username "maya" and also recover a private SSH key "id_rsa" on a non-standard SSH port 2222. Which command logs you in?',
        options: [
          'ssh -i id_rsa -p 2222 maya@10.10.88.15',
          'ssh maya@10.10.88.15:80',
          'curl -i id_rsa maya@10.10.88.15',
          'gobuster ssh -i id_rsa'
        ],
        correctIndex: 0,
        explanationSimple: 'In ssh, -i specifies the private identity key file and -p specifies a non-default TCP port number.'
      },
      {
        id: 's3-q9',
        stageId: 'stage-3',
        moduleNumber: 7,
        lessonTitle: 'Module 7: Passive vs Active Recon & Nmap Deep Dive',
        topic: 'Cyber-Linux Recon Bridge',
        question: 'Once you are inside a target Linux machine, which local command reveals internal services listening only on 127.0.0.1 (localhost) that your external Nmap scan could not reach?',
        options: ['ss -tulnp', 'pwd', 'whoami', 'echo $HOME'],
        correctIndex: 0,
        explanationSimple: 'ss -tulnp lists all local TCP/UDP listening sockets, including services bound strictly to 127.0.0.1.'
      },
      {
        id: 's3-q10',
        stageId: 'stage-3',
        moduleNumber: 8,
        lessonTitle: 'Module 8: Web Enumeration, Gobuster & Service Probing',
        topic: 'Gobuster & Web Fuzzing',
        question: 'If a web server redirects "http://10.10.10.25" to "http://internal.forge.htb" and your browser says "Server Not Found", which Linux file on your attack box maps that hostname to 10.10.10.25?',
        options: ['/etc/hosts', '/etc/shadow', '/var/log/auth.log', '/bin/bash'],
        correctIndex: 0,
        explanationSimple: 'Adding "10.10.10.25 internal.forge.htb" to /etc/hosts lets your Linux machine resolve lab domain names locally without public DNS.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 4 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-4',
    type: 'stage-checkpoint',
    stageId: 'stage-4',
    stageNumber: 4,
    title: 'Stage 4 Checkpoint Exam: Web Flaws, Reverse Shells & Hashes',
    subtitle: 'Test your knowledge of IDOR, SQLi, Command Injection, Bind vs Reverse Shells, Netcat listeners, and hash cracking.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 350,
    questions: [
      {
        id: 's4-q1',
        stageId: 'stage-4',
        moduleNumber: 10,
        lessonTitle: 'Module 10: OWASP Web Vulnerabilities & WebFlaw Playground',
        topic: 'IDOR & Broken Access Control',
        question: 'You log into a web portal and see "/profile?user_id=104". Changing it to "/profile?user_id=1" displays the Administrator’s private profile. What is this vulnerability called, and how do developers fix it?',
        options: [
          'IDOR (Insecure Direct Object Reference); fix it by verifying on the server that the logged-in session owns the requested record',
          'SQL Injection; fix it by changing the font size',
          'Buffer Overflow; fix it by rebooting Apache',
          'ARP Spoofing; fix it by disabling HTTPS'
        ],
        correctIndex: 0,
        explanationSimple: 'IDOR occurs when an app trusts a user-supplied ID without checking server-side authorization for the current logged-in session.'
      },
      {
        id: 's4-q2',
        stageId: 'stage-4',
        moduleNumber: 10,
        lessonTitle: 'Module 10: OWASP Web Vulnerabilities & WebFlaw Playground',
        topic: 'Directory Traversal / LFI',
        question: 'Why does a parameter like "?page=../../../../etc/passwd" work in a vulnerable file-viewer endpoint, and why can’t it usually read "/root/root.txt" immediately?',
        options: [
          'The "../" climbs up the Linux directory tree, but the web server runs as the low-privilege "www-data" user who can read /etc/passwd but lacks permission to read /root',
          'The web server always runs as root',
          '/etc/passwd is stored on the visitor’s laptop',
          '../ encrypts the URL request'
        ],
        correctIndex: 0,
        explanationSimple: 'Path traversal reads files using the Linux permissions of the web server account (typically www-data), which can read world-readable files like /etc/passwd.'
      },
      {
        id: 's4-q3',
        stageId: 'stage-4',
        moduleNumber: 10,
        lessonTitle: 'Module 10: OWASP Web Vulnerabilities & WebFlaw Playground',
        topic: 'SQLi & Command Injection',
        question: 'What is the defensive golden rule for preventing SQL Injection in backend code?',
        options: [
          'Use Parameterized Queries (Prepared Statements) so user input is treated strictly as data, never as executable SQL commands',
          'Hide the login form using CSS',
          'Change the database port from 3306 to 3307',
          'Store all passwords in MD5'
        ],
        correctIndex: 0,
        explanationSimple: 'Parameterized queries separate the SQL command structure from user-provided values, making SQL injection impossible.'
      },
      {
        id: 's4-q4',
        stageId: 'stage-4',
        moduleNumber: 10,
        lessonTitle: 'Module 10: OWASP Web Vulnerabilities & WebFlaw Playground',
        topic: 'SQLi & Command Injection',
        question: 'A web tool lets users ping an IP by running `os.system("ping -c 1 " + user_input)`. Why does entering `127.0.0.1; id` execute the `id` command?',
        options: [
          'In a Linux shell, the semicolon (;) separates two commands and runs the second command immediately after the first',
          'The ping utility has a built-in id flag',
          '127.0.0.1 is the root password',
          'Python automatically runs id on every string'
        ],
        correctIndex: 0,
        explanationSimple: 'Passing raw user input into a system shell allows command separators like ;, &&, or | to chain arbitrary OS commands.'
      },
      {
        id: 's4-q5',
        stageId: 'stage-4',
        moduleNumber: 11,
        lessonTitle: 'Module 11: Reverse Shells, Listeners & Password Hashes',
        topic: 'Bind vs Reverse Shells',
        question: 'Why do penetration testers almost always use a Reverse Shell instead of a Bind Shell?',
        options: [
          'Firewalls block incoming connections to random new ports on a server (blocking Bind Shells), but usually allow the server to initiate an outbound connection back to your listener (Reverse Shell)',
          'Bind shells only work on macOS',
          'Reverse shells do not require a network connection',
          'Bind shells automatically format the hard drive'
        ],
        correctIndex: 0,
        explanationSimple: 'In a Reverse Shell, you listen on your attack box and make the target server call outward to you, bypassing strict inbound firewall rules.'
      },
      {
        id: 's4-q6',
        stageId: 'stage-4',
        moduleNumber: 11,
        lessonTitle: 'Module 11: Reverse Shells, Listeners & Password Hashes',
        topic: 'Netcat Listeners & Shell Upgrades',
        question: 'Which command opens a Netcat listener on local TCP port 4444 on your attack box to catch an incoming reverse shell?',
        options: ['nc -lvnp 4444', 'nmap -p 4444', 'chmod 4444 nc', 'curl -i 4444'],
        correctIndex: 0,
        explanationSimple: 'nc -lvnp 4444 tells Netcat to Listen (-l), be Verbose (-v), skip DNS lookups (-n), and bind to local Port 4444 (-p 4444).'
      },
      {
        id: 's4-q7',
        stageId: 'stage-4',
        moduleNumber: 11,
        lessonTitle: 'Module 11: Reverse Shells, Listeners & Password Hashes',
        topic: 'Netcat Listeners & Shell Upgrades',
        question: 'Why is a raw Netcat shell called a "dumb shell", and what does running `python3 -c \'import pty; pty.spawn("/bin/bash")\'` accomplish?',
        options: [
          'A raw Netcat shell lacks a pseudo-terminal (PTY), so commands like su/sudo break and Ctrl+C kills your connection; spawning a Python PTY upgrades it into an interactive terminal',
          'It cracks all password hashes in /etc/shadow',
          'It upgrades Python 2 to Python 3',
          'It changes your user ID to 0 (root)'
        ],
        correctIndex: 0,
        explanationSimple: 'Interactive programs like sudo, su, and ssh require a real terminal device (PTY); Python’s pty.spawn provides one.'
      },
      {
        id: 's4-q8',
        stageId: 'stage-4',
        moduleNumber: 11,
        lessonTitle: 'Module 11: Reverse Shells, Listeners & Password Hashes',
        topic: 'Hashing vs Encryption',
        question: 'What is the fundamental difference between Encryption and Hashing?',
        options: [
          'Encryption is two-way (meant to be decrypted with a key); Hashing is a one-way mathematical fingerprint that cannot be reversed—only compared against candidate words',
          'Hashing is two-way and Encryption is one-way',
          'Hashes can only be 4 characters long',
          'Encryption does not use math'
        ],
        correctIndex: 0,
        explanationSimple: 'Because hashes are one-way functions, tools like John the Ripper and Hashcat work by hashing words from a wordlist (like rockyou.txt) until a fingerprint matches.'
      },
      {
        id: 's4-q9',
        stageId: 'stage-4',
        moduleNumber: 11,
        lessonTitle: 'Module 11: Reverse Shells, Listeners & Password Hashes',
        topic: 'Spotting Hash Formats',
        question: 'How can you recognize a bcrypt password hash vs a raw MD5 hash at a glance?',
        options: [
          'A raw MD5 hash is 32 hexadecimal characters, while a bcrypt hash starts with a prefix like "$2a$", "$2b$", or "$2y$"',
          'MD5 starts with "$2y$" and bcrypt is 10 characters long',
          'Both look identical',
          'bcrypt hashes always end with ".txt"'
        ],
        correctIndex: 0,
        explanationSimple: 'MD5 produces a 32-character hex string; SHA-256 produces 64 hex characters; bcrypt hashes begin with $2a$, $2b$, or $2y$ followed by a cost factor and salt.'
      },
      {
        id: 's4-q10',
        stageId: 'stage-4',
        moduleNumber: 12,
        lessonTitle: 'Module 12: Mini-Box #2 ("The Leaky Web App")',
        topic: 'Web-to-Shell Walkthrough',
        question: 'In Mini-Box #2, after discovering an LFI vulnerability on a web parameter, you read a config file containing an MD5 password hash and crack it with John + rockyou.txt. What does that cracked password allow you to do?',
        options: [
          'Authenticate over SSH (or su) as that Linux user to establish a stable shell foothold and capture user.txt',
          'Recompile the Linux kernel',
          'Bypass DNS for all websites',
          'Turn off the monitor'
        ],
        correctIndex: 0,
        explanationSimple: 'Developers frequently reuse passwords between web config files and their Linux SSH user accounts, turning a web info leak into an SSH foothold.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 5 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-5',
    type: 'stage-checkpoint',
    stageId: 'stage-5',
    stageNumber: 5,
    title: 'Stage 5 Checkpoint Exam: Linux Privilege Escalation & CTF Battle Plan',
    subtitle: 'Verify your mastery of sudo -l, SUID, GTFOBins, cron jobs, PATH hijacking, LinPEAS, and full end-to-end CTF methodology.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 350,
    questions: [
      {
        id: 's5-q1',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'PrivEsc Mindset & sudo -l',
        question: 'You run "sudo -l" as a normal user and see: `(root) NOPASSWD: /usr/bin/find`. Why is this an immediate privilege escalation vector?',
        options: [
          'Because /usr/bin/find has an "-exec" flag that can launch "/bin/sh", and running it with sudo executes that shell as root without needing a password',
          'Because find deletes /etc/shadow',
          'Because NOPASSWD means the server has no firewall',
          'Because find only works for root anyway'
        ],
        correctIndex: 0,
        explanationSimple: 'Many standard Linux utilities (documented on GTFOBins) can spawn shell commands. If sudo allows running one as root, any shell it spawns inherits root privileges.'
      },
      {
        id: 's5-q2',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'GTFOBins & SUID',
        question: 'What is GTFOBins, and how do you use it during Linux Privilege Escalation?',
        options: [
          'A curated reference catalog showing how legitimate Unix binaries (like find, vim, python, tar, bash) can be used to spawn shells or read files when granted sudo or SUID privileges',
          'A malware scanner for Windows laptops',
          'A password manager for storing SSH keys',
          'A Linux folder where deleted files go'
        ],
        correctIndex: 0,
        explanationSimple: 'GTFOBins does not list exploits for broken software; it documents built-in features of normal Linux binaries that become dangerous when given SUID or sudo rights.'
      },
      {
        id: 's5-q3',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'GTFOBins & SUID',
        question: 'When you run `find / -perm -u=s -type f 2>/dev/null`, why must you keep `-p` in `/bin/bash -p` if bash itself has the SUID bit set?',
        options: [
          'Without -p (privileged mode), Bash automatically drops SUID root privileges back down to your real user ID for safety',
          '-p prints the current folder path',
          '-p prompts for a new password',
          '-p pings localhost'
        ],
        correctIndex: 0,
        explanationSimple: 'Bash drops effective UID privileges by default unless launched with the -p flag, which preserves the SUID root effective user ID.'
      },
      {
        id: 's5-q4',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'Cron Jobs & Writable Scripts',
        question: 'You inspect `/etc/crontab` and see root running `/opt/cleanup.sh` every minute. Running `ls -l /opt/cleanup.sh` shows `-rwxrwxrwx 1 root root`. How does this lead to root?',
        options: [
          'Because the script is world-writable (777), your normal user can append a command to `/opt/cleanup.sh` and root will execute it within 60 seconds',
          'Because /etc/crontab contains root’s plaintext password',
          'Because cron jobs stop the SSH daemon',
          'It does not help because only root can run cron'
        ],
        correctIndex: 0,
        explanationSimple: 'If a script executed by root’s cron schedule is writable by a non-root user, modifying that script causes root to run your commands on the next schedule tick.'
      },
      {
        id: 's5-q5',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'PATH Hijacking',
        question: 'How does a Linux PATH Hijacking privilege escalation attack work?',
        options: [
          'A root SUID binary calls a program by relative name (e.g., "backup" or "tar" instead of "/bin/tar"), allowing you to prepend "/tmp" to $PATH and place your own executable with that name in /tmp',
          'You delete /bin and /usr/bin',
          'You change the URL path in a web browser',
          'You rename /home/cadet to /root'
        ],
        correctIndex: 0,
        explanationSimple: 'When a command is invoked without an absolute path (/bin/tar), Linux searches $PATH left-to-right. Controlling $PATH lets you trick the SUID program into running your binary.'
      },
      {
        id: 's5-q6',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'LinPEAS & Automated Enum',
        question: 'Why should you learn manual PrivEsc commands (`sudo -l`, SUID `find`, `/etc/crontab`) BEFORE relying on an automated script like LinPEAS?',
        options: [
          'LinPEAS prints hundreds of lines of output; without knowing the underlying Linux concepts, you will drown in noise instead of spotting the highlighted misconfiguration',
          'LinPEAS is illegal in CTFs',
          'LinPEAS only checks network cables',
          'Manual commands are slower than reading 2,000 lines'
        ],
        correctIndex: 0,
        explanationSimple: 'LinPEAS simply automates the exact manual checks you learned (`sudo -l`, SUID, cron, permissions) and color-codes high-probability findings in red/yellow.'
      },
      {
        id: 's5-q7',
        stageId: 'stage-5',
        moduleNumber: 14,
        lessonTitle: 'Module 14: The TryHackMe / Hack The Box Battle Plan',
        topic: 'CTF Battle Plan & Unsticking',
        question: 'According to our "What To Do When You Are Stuck" decision tree, what should you check if your initial Nmap scan found zero open ports or only SSH?',
        options: [
          'Re-run Nmap across all 65,535 TCP ports (`nmap -p-`) and check top UDP ports (`nmap -sU --top-ports 20`) or add `-Pn`',
          'Immediately format your virtual machine',
          'Run John the Ripper on an empty file',
          'Wait 2 hours without typing any commands'
        ],
        correctIndex: 0,
        explanationSimple: 'Hidden services frequently live on non-default high TCP ports (like 8080, 3000, or 50000) or UDP ports missed by a quick 1,000-port scan.'
      },
      {
        id: 's5-q8',
        stageId: 'stage-5',
        moduleNumber: 14,
        lessonTitle: 'Module 14: The TryHackMe / Hack The Box Battle Plan',
        topic: 'CTF Battle Plan & Unsticking',
        question: 'When transferring enumeration tools like `linpeas.sh` from your attack box onto a target Linux server where you have a low-privilege foothold, which directory is almost always world-writable?',
        options: ['/tmp (or /dev/shm)', '/root', '/etc', '/boot'],
        correctIndex: 0,
        explanationSimple: '/tmp and /dev/shm are world-writable staging folders where any user account (including www-data) can save and execute helper scripts.'
      },
      {
        id: 's5-q9',
        stageId: 'stage-5',
        moduleNumber: 15,
        lessonTitle: 'Module 15: Final Boss CTF Box ("Operation RootForge")',
        topic: 'End-to-End CTF Box',
        question: 'In "Operation RootForge", what connects the Recon phase to the Foothold phase, and what connects the Foothold phase to Root?',
        options: [
          'Gobuster uncovers a hidden web note/credential leading to an SSH user foothold (user.txt); then sudo -l / SUID enumeration reveals a GTFOBins binary leading to root (root.txt)',
          'Ping gives you root.txt immediately',
          'Only one command is needed for the entire box',
          'You guess a 30-character random root password'
        ],
        correctIndex: 0,
        explanationSimple: 'Every complete CTF box chains your skills together: Network Recon -> Web Enumeration -> Initial Foothold (user.txt) -> Linux PrivEsc (root.txt).'
      },
      {
        id: 's5-q10',
        stageId: 'stage-5',
        moduleNumber: 13,
        lessonTitle: 'Module 13: Linux Privilege Escalation (User to Root)',
        topic: 'Writable /etc/passwd',
        question: 'Historically, why does /etc/passwd accept a password hash in its second colon-separated field if /etc/passwd is accidentally made writable by a normal user?',
        options: [
          'For backward compatibility with early Unix, if the second field of /etc/passwd contains a valid hash instead of "x", Linux authenticates against that hash directly—letting an attacker add a new UID 0 root user',
          'It does not; /etc/passwd ignores the second field',
          'Writing to /etc/passwd reboots the server',
          '/etc/passwd only accepts Base64 images'
        ],
        correctIndex: 0,
        explanationSimple: 'If /etc/passwd is ever world-writable, appending a line with UID 0 and an openssl-generated password hash creates an instant root-equivalent account.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 6 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-6',
    type: 'stage-checkpoint',
    stageId: 'stage-6',
    stageNumber: 6,
    title: 'Stage 6 Checkpoint Exam: Deep Linux & System Administration',
    subtitle: 'Test your knowledge of processes, systemd services, ufw firewalls, SSH hardening, tar archives, and disk/package management.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 300,
    questions: [
      {
        id: 's6-q1',
        stageId: 'stage-6',
        moduleNumber: 16,
        lessonTitle: 'Module 16: Processes, Services & Background Tasks',
        topic: 'Processes & Daemons',
        question: 'In Linux, what is a PID, and what is the difference between a foreground command and a daemon?',
        options: [
          'A PID is a unique Process ID number; a daemon is a long-running background service (like sshd or nginx) managed by systemd without an interactive user terminal',
          'A PID is a password hash; a daemon is a virus',
          'A PID is a hard drive partition',
          'Daemons can only run when a user moves the mouse'
        ],
        correctIndex: 0,
        explanationSimple: 'Every running program gets a numeric Process ID (PID). Background services that run continuously (usually ending in "d" like sshd) are called daemons.'
      },
      {
        id: 's6-q2',
        stageId: 'stage-6',
        moduleNumber: 16,
        lessonTitle: 'Module 16: Processes, Services & Background Tasks',
        topic: 'systemd & systemctl',
        question: 'Which command checks whether the OpenSSH background service is currently running and shows its recent log lines?',
        options: [
          'systemctl status ssh',
          'chmod status ssh',
          'tar -xzvf ssh',
          'df -h ssh'
        ],
        correctIndex: 0,
        explanationSimple: 'systemctl is the command-line controller for systemd services; "systemctl status <service>" displays its active state, PID, and recent journal logs.'
      },
      {
        id: 's6-q3',
        stageId: 'stage-6',
        moduleNumber: 16,
        lessonTitle: 'Module 16: Processes, Services & Background Tasks',
        topic: 'Processes & Signals',
        question: 'What is the difference between `kill 1492` (SIGTERM / 15) and `kill -9 1492` (SIGKILL / 9)?',
        options: [
          'SIGTERM (default) politely asks the process to save its work and exit cleanly; SIGKILL (-9) immediately forces the kernel to terminate a frozen or stubborn process',
          'kill -9 kills 9 processes at once',
          'kill 1492 restarts the server in the year 1492',
          'SIGTERM deletes the program from the hard drive'
        ],
        correctIndex: 0,
        explanationSimple: 'Sysadmins try normal kill (SIGTERM) first so databases/apps can close files safely, and use kill -9 (SIGKILL) when a process refuses to stop.'
      },
      {
        id: 's6-q4',
        stageId: 'stage-6',
        moduleNumber: 17,
        lessonTitle: 'Module 17: Linux Networking & SSH Hardening',
        topic: 'Networking Config Files',
        question: 'On a Linux machine, what is the difference between `/etc/hosts` and `/etc/resolv.conf`?',
        options: [
          '/etc/hosts maps specific hostnames to IPs locally on your machine; /etc/resolv.conf specifies which DNS server IP (nameserver) to query for everything else',
          'Both files store firewall rules',
          '/etc/resolv.conf stores SSH private keys',
          '/etc/hosts lists open TCP ports'
        ],
        correctIndex: 0,
        explanationSimple: 'Linux checks /etc/hosts first for manual hostname overrides, and then queries the DNS nameserver listed in /etc/resolv.conf.'
      },
      {
        id: 's6-q5',
        stageId: 'stage-6',
        moduleNumber: 17,
        lessonTitle: 'Module 17: Linux Networking & SSH Hardening',
        topic: 'UFW Firewall Management',
        question: 'Why is the baseline firewall policy `sudo ufw default deny incoming` combined with `sudo ufw allow 22/tcp` such an effective security control?',
        options: [
          'It blocks all unexpected incoming port connections by default while explicitly allowing only authorized ports like SSH',
          'It blocks all outgoing internet browsing',
          'It disables SSH completely',
          'It makes all 65,535 ports open to the public'
        ],
        correctIndex: 0,
        explanationSimple: 'Default-deny incoming ensures that even if an internal database or test app accidentally binds to 0.0.0.0, external scanners cannot reach it.'
      },
      {
        id: 's6-q6',
        stageId: 'stage-6',
        moduleNumber: 17,
        lessonTitle: 'Module 17: Linux Networking & SSH Hardening',
        topic: 'SSH Key Hardening',
        question: 'When hardening `/etc/ssh/sshd_config` on a production Linux server, which two settings stop brute-force password bots and direct root logins?',
        options: [
          'PermitRootLogin no and PasswordAuthentication no (requiring SSH keys inside ~/.ssh/authorized_keys)',
          'PermitRootLogin yes and Port 80',
          'PasswordAuthentication yes and chmod 777 /etc/shadow',
          'UseDNS no and Banner none'
        ],
        correctIndex: 0,
        explanationSimple: 'Disabling root SSH logins and requiring cryptographic SSH key authentication completely neutralizes automated password-guessing attacks.'
      },
      {
        id: 's6-q7',
        stageId: 'stage-6',
        moduleNumber: 18,
        lessonTitle: 'Module 18: Storage, Archives & Packages',
        topic: 'Archives & Compression',
        question: 'What do the flags `-xzvf` mean in the command `tar -xzvf site_backup.tar.gz`?',
        options: [
          '-x = Extract, -z = decompress gzip (.gz), -v = verbose file list, -f = specify the archive filename',
          '-x = Delete archive, -z = zip format, -v = verify hash, -f = force root',
          '-x = Create archive, -z = zero bytes',
          'They scan the archive for open ports'
        ],
        correctIndex: 0,
        explanationSimple: 'Remember "eXtract GZip Verbose File" (-xzvf) to unpack .tar.gz archives, and -czvf ("Create GZip Verbose File") to create one.'
      },
      {
        id: 's6-q8',
        stageId: 'stage-6',
        moduleNumber: 18,
        lessonTitle: 'Module 18: Storage, Archives & Packages',
        topic: 'Disk Usage & Storage',
        question: 'What is the difference between `df -h` and `du -sh /var/log/*`?',
        options: [
          'df -h shows overall free/used disk space per mounted partition; du -sh measures how much disk space specific folders or files are consuming',
          'df -h deletes files; du -sh duplicates files',
          'Both commands list running processes',
          'du -sh only works on USB drives'
        ],
        correctIndex: 0,
        explanationSimple: 'When a server alerts that a disk is 99% full (seen with df -h), sysadmins run du -sh on directories to find which folder or runaway log ate the space.'
      },
      {
        id: 's6-q9',
        stageId: 'stage-6',
        moduleNumber: 18,
        lessonTitle: 'Module 18: Storage, Archives & Packages',
        topic: 'Package Management (APT)',
        question: 'On Ubuntu/Debian Linux, why do sysadmins run `sudo apt update` BEFORE `sudo apt upgrade`?',
        options: [
          'apt update refreshes the local catalog of available package versions and security patches from repositories; apt upgrade then downloads and installs the newer versions',
          'apt update reboots the kernel',
          'apt update uninstalls old software',
          'apt upgrade only works without an internet connection'
        ],
        correctIndex: 0,
        explanationSimple: 'apt update updates the package index list so apt knows which new security patches exist; apt upgrade installs them.'
      },
      {
        id: 's6-q10',
        stageId: 'stage-6',
        moduleNumber: 18,
        lessonTitle: 'Module 18: Storage, Archives & Packages',
        topic: 'Archives & Compression',
        question: 'From a cybersecurity perspective, why do penetration testers always check `/var/backups`, `/opt`, and `/tmp` for `.tar.gz` or `.zip` files?',
        options: [
          'Admins frequently leave compressed backup archives of web roots or home folders containing old database passwords, `.env` files, or SSH keys',
          'tar files automatically grant SUID root privileges',
          'Linux stores the active kernel inside /var/backups/backup.zip',
          'Compressed files bypass all file permissions'
        ],
        correctIndex: 0,
        explanationSimple: 'Backup archives often contain snapshots of configuration files and credentials that have weaker file permissions than the live production files.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 7 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-7',
    type: 'stage-checkpoint',
    stageId: 'stage-7',
    stageNumber: 7,
    title: 'Stage 7 Checkpoint Exam: Practical Bash Scripting & Python for Cyber',
    subtitle: 'Verify your ability to read and write Bash automation scripts, exit codes, and Python security utilities.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 350,
    questions: [
      {
        id: 's7-q1',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Bash Shebang & Variables',
        question: 'What is the purpose of the shebang line `#!/bin/bash` at the very top (Line 1) of a script file?',
        options: [
          'It tells the Linux kernel which interpreter (/bin/bash) to launch when you execute the script directly (e.g., ./backup.sh)',
          'It is a decorative comment ignored by Linux',
          'It encrypts the script so other users cannot read it',
          'It runs the script as root automatically'
        ],
        correctIndex: 0,
        explanationSimple: 'The #! (shebang) directs the operating system to use /bin/bash (or /usr/bin/env python3 for Python scripts) to interpret the file.'
      },
      {
        id: 's7-q2',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Bash Shebang & Variables',
        question: 'In a Bash script, why does `TARGET = "10.10.10.25"` (with spaces around `=`) throw an error, while `TARGET="10.10.10.25"` works?',
        options: [
          'Bash splits commands on spaces; with spaces around "=", Bash thinks "TARGET" is a command name and "=" is its first argument',
          'Bash does not support strings',
          'Variables in Bash must start with a number',
          'You must use === in Bash assignments'
        ],
        correctIndex: 0,
        explanationSimple: 'In Bash variable assignment, there must be zero spaces around the equals sign (`VAR="value"`), and you reference the value later with `$VAR`.'
      },
      {
        id: 's7-q3',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Arguments & Exit Codes',
        question: 'If you run `./audit.sh /var/log/auth.log`, which variable inside `audit.sh` holds `/var/log/auth.log`, and which variable holds the exit code of the last command?',
        options: [
          '$1 holds the first command-line argument; $? holds the exit code of the last command (0 = success, non-zero = error)',
          '$0 holds the argument; $99 holds the exit code',
          '$ARG holds the argument; $ERR holds the exit code',
          '$? holds the argument; $1 holds the exit code'
        ],
        correctIndex: 0,
        explanationSimple: 'In Bash, positional arguments are $1, $2, $3..., and $? stores the numeric exit status of the most recently executed command (0 means success).'
      },
      {
        id: 's7-q4',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Bash Conditionals & Loops',
        question: 'What does the Bash conditional `if [ ! -f "$LOG_FILE" ]; then` check?',
        options: [
          'It checks if the file path stored in $LOG_FILE does NOT (!) exist as a regular file (-f)',
          'It deletes $LOG_FILE immediately',
          'It checks if $LOG_FILE is larger than 100GB',
          'It formats the hard drive'
        ],
        correctIndex: 0,
        explanationSimple: 'In Bash test brackets, `-f` checks if a regular file exists, and `!` negates the check—allowing your script to exit gracefully if a user passes a missing filename.'
      },
      {
        id: 's7-q5',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Command Substitution',
        question: 'What does `$(date +%F)` or `$(grep -c "Failed password" "$LOG_FILE")` do inside a Bash variable assignment?',
        options: [
          'Command Substitution: it runs the command inside `$(...)` and captures its printed output into the variable',
          'It prints the literal text "$(date +%F)" without running date',
          'It comments out the line',
          'It starts a background daemon'
        ],
        correctIndex: 0,
        explanationSimple: '`$(command)` executes the inner command in a subshell and substitutes its stdout right into your variable or string.'
      },
      {
        id: 's7-q6',
        stageId: 'stage-7',
        moduleNumber: 20,
        lessonTitle: 'Module 20: Python for Cybersecurity Beginners',
        topic: 'Python File & JSON Parsing',
        question: 'In Python, why is opening a file with `with open(log_path, "r") as f:` considered best practice?',
        options: [
          'The `with` context manager automatically closes the file handle cleanly when the block finishes, even if an error occurs',
          'It automatically uploads the file to a web server',
          'It deletes the file after reading it',
          'It converts Python into Bash'
        ],
        correctIndex: 0,
        explanationSimple: 'Using `with open(...)` guarantees that file descriptors are closed properly without leaking OS resources.'
      },
      {
        id: 's7-q7',
        stageId: 'stage-7',
        moduleNumber: 20,
        lessonTitle: 'Module 20: Python for Cybersecurity Beginners',
        topic: 'Python FileIntegrity & hashlib',
        question: 'In a Python File Integrity Monitor using `hashlib.sha256()`, why do we read files in binary mode (`"rb"`) in chunks (e.g., 4096 bytes) instead of `.read()` all at once?',
        options: [
          'Binary mode hashes exact raw bytes, and reading in 4KB chunks prevents a large file from exhausting RAM',
          'sha256 only works on files smaller than 10 bytes',
          'Text mode is faster for images',
          'Python cannot read files larger than 1KB without root'
        ],
        correctIndex: 0,
        explanationSimple: 'Cryptographic hashes operate on raw bytes (`"rb"`), and chunked reading lets you hash multi-gigabyte files using minimal memory.'
      },
      {
        id: 's7-q8',
        stageId: 'stage-7',
        moduleNumber: 20,
        lessonTitle: 'Module 20: Python for Cybersecurity Beginners',
        topic: 'Python HTTP & Security Checks',
        question: 'When auditing an HTTP response in Python, why do defensive security scripts check for headers like `Content-Security-Policy` and `X-Frame-Options`?',
        options: [
          'Those browser security headers help defend users against Cross-Site Scripting (XSS) and Clickjacking attacks',
          'Those headers contain the server’s SSH private key',
          'Those headers speed up Nmap port scans',
          'Those headers compress images into .tar.gz'
        ],
        correctIndex: 0,
        explanationSimple: 'Security headers instruct the user’s browser to restrict unauthorized script execution (CSP) and block malicious iframe embedding (X-Frame-Options).'
      },
      {
        id: 's7-q9',
        stageId: 'stage-7',
        moduleNumber: 20,
        lessonTitle: 'Module 20: Python for Cybersecurity Beginners',
        topic: 'Bash vs Python Choice',
        question: 'According to our Cyber–Linux Bridge, when should you choose a Bash script vs a Python script?',
        options: [
          'Choose Bash for gluing together native Linux commands (`grep`, `tar`, `ufw`, `df`); choose Python when you need structured JSON parsing, dictionaries, HTTP APIs, or cross-platform logic',
          'Always use Bash for 10,000-line web apps and Python only for `ls`',
          'Bash cannot read files; Python cannot run on Linux',
          'They have identical syntax'
        ],
        correctIndex: 0,
        explanationSimple: 'Bash excels at fast Linux command pipelines and system glue, whereas Python excels whenever data structures, JSON/HTTP parsing, or complex error handling are needed.'
      },
      {
        id: 's7-q10',
        stageId: 'stage-7',
        moduleNumber: 19,
        lessonTitle: 'Module 19: Practical Bash Scripting From Scratch',
        topic: 'Defensive Scripting Habits',
        question: 'Why should you always wrap Bash variables in double quotes (like `"$LOG_FILE"`) instead of leaving them unquoted (`$LOG_FILE`)?',
        options: [
          'Quoting prevents word-splitting bugs or accidental glob expansion if a filename or argument contains spaces or special characters',
          'Double quotes make the script run 10x faster',
          'Unquoted variables are not allowed in Linux',
          'Double quotes encrypt the variable value'
        ],
        correctIndex: 0,
        explanationSimple: 'Without double quotes, a filename containing spaces splits into multiple separate arguments and can break commands or introduce security bugs.'
      }
    ]
  },

  // --------------------------------------------------------------------------
  // STAGE 8 CHECKPOINT EXAM (10 QUESTIONS)
  // --------------------------------------------------------------------------
  {
    id: 'exam-stage-8',
    type: 'stage-checkpoint',
    stageId: 'stage-8',
    stageNumber: 8,
    title: 'Stage 8 Checkpoint Exam: Log Analysis, Wireshark & Blue Team Defense',
    subtitle: 'Validate your skills in dissecting /var/log/auth.log, web access logs, packet layers, HTTP vs HTTPS visibility, and spotting attack patterns.',
    timeLimitSeconds: 600,
    passThresholdPercent: 80,
    xpReward: 350,
    questions: [
      {
        id: 's8-q1',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Linux auth.log Forensics',
        question: 'In `/var/log/auth.log`, you see 45 `Failed password for admin from 10.10.99.77` lines within 10 seconds, followed by 1 `Accepted password for admin from 10.10.99.77`. What just happened?',
        options: [
          'A brute-force password attack succeeded: the attacker guessed the valid password on the 46th attempt and logged in',
          'The admin forgot their password and never got in',
          'The server rebooted normally',
          'The firewall blocked 10.10.99.77 permanently'
        ],
        correctIndex: 0,
        explanationSimple: 'A rapid burst of "Failed password" events from one IP followed by an "Accepted password" from that same IP is the classic signature of a successful brute-force compromise.'
      },
      {
        id: 's8-q2',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Linux auth.log Forensics',
        question: 'You see this entry in `/var/log/auth.log`: `sudo: www-data : TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh ;`. Why is this a critical Blue Team alert?',
        options: [
          'The low-privilege web server account (www-data) normally never runs interactive sudo commands; here it just used a GTFOBins `find -exec` command to escalate to root',
          'It is a normal daily Apache log rotation',
          'It means someone visited index.html',
          'It means the hard drive is empty'
        ],
        correctIndex: 0,
        explanationSimple: 'Seeing the web service account (`www-data`) execute interactive shell or sudo commands indicates an attacker achieved Remote Code Execution and escalated privileges.'
      },
      {
        id: 's8-q3',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Web Access Log Analysis',
        question: 'In a web server `access.log`, you see hundreds of requests from one IP hitting `/admin`, `/backup.zip`, `/.env`, and `/config.php.bak` mostly returning status `404`, except `/.env` returns `200 1420`. What does `200 1420` tell you?',
        options: [
          'The scanner ran directory enumeration (like Gobuster), and `/.env` actually existed and returned 1,420 bytes of sensitive data (status 200 OK)',
          'All requests failed because 200 means Not Found',
          '1420 is the TCP port number of the web server',
          'The server blocked the IP on /.env'
        ],
        correctIndex: 0,
        explanationSimple: 'A burst of 404s is the noisy footprint of Gobuster/ffuf; the single 200 response with a non-zero byte count shows the exact file the attacker successfully downloaded.'
      },
      {
        id: 's8-q4',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Web Access Log Analysis',
        question: 'Which suspicious web log pattern indicates a Directory Traversal / Local File Inclusion (LFI) attempt?',
        options: [
          'GET /download.php?file=../../../../etc/passwd HTTP/1.1',
          'GET /styles/main.css HTTP/1.1',
          'GET /images/logo.png HTTP/1.1',
          'POST /logout HTTP/1.1'
        ],
        correctIndex: 0,
        explanationSimple: 'Repeated "../" sequences inside query parameters attempt to escape the web root folder and read sensitive Linux system files.'
      },
      {
        id: 's8-q5',
        stageId: 'stage-8',
        moduleNumber: 22,
        lessonTitle: 'Module 22: Network Traffic Basics (Wireshark Mental Model)',
        topic: 'Packet Layers & Handshakes',
        question: 'In a network packet capture (PCAP), what is the 3-step packet sequence that establishes a normal TCP connection?',
        options: [
          'SYN -> SYN-ACK -> ACK (The TCP 3-Way Handshake)',
          'GET -> POST -> DELETE',
          'PING -> PONG -> RESET',
          'WHOIS -> DNS -> HTTP'
        ],
        correctIndex: 0,
        explanationSimple: 'Every TCP connection begins with the client sending SYN, the server replying SYN-ACK, and the client confirming with ACK.'
      },
      {
        id: 's8-q6',
        stageId: 'stage-8',
        moduleNumber: 22,
        lessonTitle: 'Module 22: Network Traffic Basics (Wireshark Mental Model)',
        topic: 'Packet Layers & Handshakes',
        question: 'How does an Nmap port scan look inside a packet capture compared to normal web browsing?',
        options: [
          'One source IP rapidly sends SYN packets to hundreds or thousands of different destination ports on the target within seconds',
          'One source IP sends a single HTTPS request every 10 minutes',
          'The packets have no IP addresses',
          'The packets only use port 443'
        ],
        correctIndex: 0,
        explanationSimple: 'Port scans stand out in Wireshark as a high-velocity fan-out of SYN packets probing many sequential or common port numbers from a single source IP.'
      },
      {
        id: 's8-q7',
        stageId: 'stage-8',
        moduleNumber: 22,
        lessonTitle: 'Module 22: Network Traffic Basics (Wireshark Mental Model)',
        topic: 'HTTP vs HTTPS Visibility',
        question: 'When inspecting traffic in Wireshark, what can an observer see in an encrypted HTTPS (TLS) connection vs an unencrypted HTTP connection?',
        options: [
          'In HTTP, full URLs, headers, cookies, and passwords are visible in plain text; in HTTPS, the payload is encrypted, though source/destination IPs, ports, and often DNS/SNI domain names remain visible',
          'In HTTPS, even the IP addresses are invisible to routers',
          'In HTTP, all payloads are encrypted with AES-256',
          'HTTPS hides the packet size and timestamp'
        ],
        correctIndex: 0,
        explanationSimple: 'TLS encrypts the HTTP application layer (paths, forms, passwords, cookies), but network routers and packet captures still see the IP header, TCP port, and connection timing.'
      },
      {
        id: 's8-q8',
        stageId: 'stage-8',
        moduleNumber: 22,
        lessonTitle: 'Module 22: Network Traffic Basics (Wireshark Mental Model)',
        topic: 'DNS & Beaconing Anomalies',
        question: 'While reviewing DNS and outbound traffic logs, you notice an internal server making an outbound connection to an unknown external IP on port 4444 every 60.0 seconds like clockwork. What does this pattern suggest?',
        options: [
          'Automated C2 (Command-and-Control) beaconing or a cron-triggered reverse shell calling back to an attacker listener',
          'Normal human web browsing',
          'A local printer out of paper',
          'Standard apt package updates'
        ],
        correctIndex: 0,
        explanationSimple: 'Fixed-interval outbound connections (especially to non-standard ports like 4444 or strange domains) indicate automated beaconing or a persistent cron reverse shell.'
      },
      {
        id: 's8-q9',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Purple Team Connection',
        question: 'How does knowing offensive tools (Nmap, Gobuster, John, GTFOBins) make you a much stronger Blue Team defender?',
        options: [
          'Because every offensive tool leaves a predictable signature in Linux logs and network packets once you understand how the tool works under the hood',
          'Blue teamers never look at Linux logs',
          'Offensive tools delete all network cards',
          'Defenders only use Windows Notepad'
        ],
        correctIndex: 0,
        explanationSimple: 'When you know what Gobuster, LFI, or sudo -l privilege escalation actually does, you immediately recognize their exact footprints in access.log and auth.log.'
      },
      {
        id: 's8-q10',
        stageId: 'stage-8',
        moduleNumber: 21,
        lessonTitle: 'Module 21: Reading Linux & Web Logs Like a Detective',
        topic: 'Incident Triage Pipeline',
        question: 'Which Linux pipeline ranks the top attacking IP addresses from `/var/log/nginx/access.log` during an incident?',
        options: [
          "awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -nr | head -n 10",
          'chmod 777 /var/log/nginx/access.log',
          'rm -rf /var/log/nginx/access.log',
          'pwd | ls -la'
        ],
        correctIndex: 0,
        explanationSimple: 'Extracting column 1 with awk, sorting, counting unique occurrences with uniq -c, and reverse-numeric sorting (sort -nr) surfaces the loudest IPs in seconds.'
      }
    ]
  }
];

// ============================================================================
// 40-QUESTION FINAL READINESS SIMULATOR (MIXED ACROSS ALL STAGES 0–8, 80% PASS)
// ============================================================================
// We select 40 high-signal questions evenly spanning Stages 0 through 8 so every
// stage and topic is tested in the comprehensive Final Readiness Simulator.
export const FINAL_SIMULATOR_QUESTIONS: ExamQuestionItem[] = [
  // Stage 0 (4 Qs)
  STAGE_CHECKPOINT_EXAMS[0].questions[0],
  STAGE_CHECKPOINT_EXAMS[0].questions[2],
  STAGE_CHECKPOINT_EXAMS[0].questions[5],
  STAGE_CHECKPOINT_EXAMS[0].questions[9],
  // Stage 1 (4 Qs)
  STAGE_CHECKPOINT_EXAMS[1].questions[0],
  STAGE_CHECKPOINT_EXAMS[1].questions[1],
  STAGE_CHECKPOINT_EXAMS[1].questions[2],
  STAGE_CHECKPOINT_EXAMS[1].questions[3],
  // Stage 2 (5 Qs)
  STAGE_CHECKPOINT_EXAMS[2].questions[0],
  STAGE_CHECKPOINT_EXAMS[2].questions[2],
  STAGE_CHECKPOINT_EXAMS[2].questions[4],
  STAGE_CHECKPOINT_EXAMS[2].questions[6],
  STAGE_CHECKPOINT_EXAMS[2].questions[7],
  // Stage 3 (5 Qs)
  STAGE_CHECKPOINT_EXAMS[3].questions[0],
  STAGE_CHECKPOINT_EXAMS[3].questions[1],
  STAGE_CHECKPOINT_EXAMS[3].questions[2],
  STAGE_CHECKPOINT_EXAMS[3].questions[4],
  STAGE_CHECKPOINT_EXAMS[3].questions[8],
  // Stage 4 (5 Qs)
  STAGE_CHECKPOINT_EXAMS[4].questions[0],
  STAGE_CHECKPOINT_EXAMS[4].questions[2],
  STAGE_CHECKPOINT_EXAMS[4].questions[4],
  STAGE_CHECKPOINT_EXAMS[4].questions[6],
  STAGE_CHECKPOINT_EXAMS[4].questions[7],
  // Stage 5 (5 Qs)
  STAGE_CHECKPOINT_EXAMS[5].questions[0],
  STAGE_CHECKPOINT_EXAMS[5].questions[1],
  STAGE_CHECKPOINT_EXAMS[5].questions[2],
  STAGE_CHECKPOINT_EXAMS[5].questions[3],
  STAGE_CHECKPOINT_EXAMS[5].questions[4],
  // Stage 6 (4 Qs)
  STAGE_CHECKPOINT_EXAMS[6].questions[1],
  STAGE_CHECKPOINT_EXAMS[6].questions[4],
  STAGE_CHECKPOINT_EXAMS[6].questions[5],
  STAGE_CHECKPOINT_EXAMS[6].questions[6],
  // Stage 7 (4 Qs)
  STAGE_CHECKPOINT_EXAMS[7].questions[1],
  STAGE_CHECKPOINT_EXAMS[7].questions[2],
  STAGE_CHECKPOINT_EXAMS[7].questions[6],
  STAGE_CHECKPOINT_EXAMS[7].questions[8],
  // Stage 8 (4 Qs)
  STAGE_CHECKPOINT_EXAMS[8].questions[0],
  STAGE_CHECKPOINT_EXAMS[8].questions[1],
  STAGE_CHECKPOINT_EXAMS[8].questions[2],
  STAGE_CHECKPOINT_EXAMS[8].questions[6]
];

export const FINAL_SIMULATOR_EXAM: AcademyExamDefinition = {
  id: 'exam-final-simulator',
  type: 'final-simulator',
  title: 'CyberForge Final Readiness Simulator (40-Question Comprehensive Exam)',
  subtitle:
    'Full 40-question timed examination spanning Stages 0–8 (Linux Mastery, Recon, Web Security, Shells, PrivEsc, Sysadmin, Scripting & Blue Team Defense). Pass threshold: 80% (32/40).',
  timeLimitSeconds: 2400, // 40 minutes
  passThresholdPercent: 80,
  xpReward: 1000,
  questions: FINAL_SIMULATOR_QUESTIONS
};
