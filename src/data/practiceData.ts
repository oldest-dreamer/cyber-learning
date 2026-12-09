export type PracticeTopic =
  | 'Linux Basics'
  | 'Networking'
  | 'Recon'
  | 'Web Security'
  | 'PrivEsc'
  | 'Blue Team';

export interface QuickQuizItem {
  id: string;
  topic: PracticeTopic;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackSimple: string;
}

export interface CommandBuilderChallenge {
  id: string;
  number: number;
  topic: PracticeTopic;
  title: string;
  goalSimple: string;
  orderedTokens: string[];
  scrambledPool: string[];
  whyItWorksSimple: string;
  xpReward: number;
}

export const PRACTICE_TOPICS: PracticeTopic[] = [
  'Linux Basics',
  'Networking',
  'Recon',
  'Web Security',
  'PrivEsc',
  'Blue Team'
];

export const QUICK_QUIZ_QUESTIONS: QuickQuizItem[] = [
  // 1. Linux Basics (4 questions)
  {
    id: 'qq-linux-1',
    topic: 'Linux Basics',
    question: 'Which command reveals hidden dot-files (like `.env` or `.ssh`) along with file permissions and owners?',
    options: ['ls -la', 'pwd -h', 'cd ..', 'mkdir -p'],
    correctIndex: 0,
    feedbackSimple:
      '`ls -la` combines `-l` (long listing with permissions/owners) and `-a` (all files, including hidden files starting with a dot `.`).'
  },
  {
    id: 'qq-linux-2',
    topic: 'Linux Basics',
    question: 'What does the permission number `777` (`-rwxrwxrwx`) mean on a Linux file, and why is it dangerous?',
    options: [
      'Everyone on the server can Read, Write, and Execute the file—allowing any user to tamper with it!',
      'Only root can read the file.',
      'The file is encrypted with a 777-bit key.',
      'The file is automatically deleted after 7 days.'
    ],
    correctIndex: 0,
    feedbackSimple:
      '`7` (`4+2+1`) gives Read (`r`), Write (`w`), and Execute (`x`). Repeating `777` grants full edit and run power to Owner, Group, and Everyone Else!'
  },
  {
    id: 'qq-linux-3',
    topic: 'Linux Basics',
    question: 'What does appending `2>/dev/null` to the end of a `find` command do?',
    options: [
      'Redirects noisy "Permission denied" error messages (Stream 2) into the Linux black hole so only clean matches print.',
      'Deletes all files found by the command.',
      'Runs the command twice as fast.',
      'Upgrades your user to root.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'In Linux, `2` is Standard Error (`stderr`) and `/dev/null` is the black hole that discards unwanted error text.'
  },
  {
    id: 'qq-linux-4',
    topic: 'Linux Basics',
    question: 'In a Bash script, what does Exit Code `0` (checked via `$?`) mean?',
    options: [
      'The previous command finished with 100% Success (zero errors).',
      'The previous command crashed.',
      'Zero files exist in the directory.',
      'The server has 0% battery left.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'In Linux and Bash, Exit Code `0` always means Success, while any non-zero number (`1` to `255`) signals an error.'
  },

  // 2. Networking (4 questions)
  {
    id: 'qq-net-1',
    topic: 'Networking',
    question: 'Which Linux command displays all network interfaces (`lo`, `eth0`, `tun0`) and your CTF VPN IP address?',
    options: ['ip a', 'chmod 755', 'grep -c', 'tar -xzvf'],
    correctIndex: 0,
    feedbackSimple:
      '`ip a` (short for `ip address`) lists every network adapter, including your TryHackMe/HTB `tun0` VPN IP.'
  },
  {
    id: 'qq-net-2',
    topic: 'Networking',
    question: 'What is the fundamental difference between TCP and UDP?',
    options: [
      'TCP performs a reliable 3-way handshake (`SYN -> SYN-ACK -> ACK`), whereas UDP sends connectionless fire-and-forget packets.',
      'UDP is only used for SSH, and TCP is only used for DNS.',
      'TCP cannot carry web traffic.',
      'UDP is encrypted by default.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'TCP is like a phone call with a 3-way handshake (`SYN`, `SYN-ACK`, `ACK`), while UDP is like tossing a fast postcard without waiting for a receipt.'
  },
  {
    id: 'qq-net-3',
    topic: 'Networking',
    question: 'Which standard port numbers correspond to SSH, HTTP, and SMB?',
    options: [
      'SSH = 22, HTTP = 80, SMB = 445',
      'SSH = 80, HTTP = 21, SMB = 22',
      'SSH = 443, HTTP = 53, SMB = 3306',
      'SSH = 4444, HTTP = 22, SMB = 80'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Door 21 is FTP, Door 22 is SSH, Door 80/443 is HTTP/HTTPS, and Door 139/445 is SMB file sharing.'
  },
  {
    id: 'qq-net-4',
    topic: 'Networking',
    question: 'What local Linux file lets you map a custom hostname like `forge.thm` to a CTF box IP address like `10.10.10.15`?',
    options: ['/etc/hosts', '/etc/shadow', '/var/log/auth.log', '/bin/bash'],
    correctIndex: 0,
    feedbackSimple:
      'Linux checks `/etc/hosts` before asking an external DNS server, making it essential when a CTF web app uses virtual hosting.'
  },

  // 3. Recon (4 questions)
  {
    id: 'qq-recon-1',
    topic: 'Recon',
    question: 'What do the Nmap flags `-p-` and `-Pn` tell Nmap to do?',
    options: [
      '`-p-` scans all 65,535 TCP ports (instead of just the top 1,000), and `-Pn` skips the initial ping check.',
      '`-p-` scans only port 80, and `-Pn` prints the output in color.',
      '`-p-` deletes open ports, and `-Pn` runs a UDP scan.',
      '`-p-` cracks passwords, and `-Pn` restarts SSH.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Many CTF boxes hide services on high ports (like `8080` or `31337`) and block ping (`ICMP`), making `nmap -Pn -p-` a lifesaver!'
  },
  {
    id: 'qq-recon-2',
    topic: 'Recon',
    question: 'When inspecting a web application, what does HTTP Status Code `403 Forbidden` tell you during a `gobuster` scan?',
    options: [
      'A real folder or file exists at that URL (like `/admin`), even though direct access is currently locked!',
      'Nothing exists at that URL.',
      'The server has been shut down.',
      'Your VPN connection dropped.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Unlike `404 Not Found`, a `403 Forbidden` proves the door is real! You can often explore sub-paths inside it or log in first.'
  },
  {
    id: 'qq-recon-3',
    topic: 'Recon',
    question: 'In `gobuster dir -u http://10.10.10.15 -w common.txt -x php,bak,txt`, what does the `-x php,bak,txt` flag do?',
    options: [
      'Appends `.php`, `.bak`, and `.txt` to every word in the wordlist to uncover hidden scripts and backup notes.',
      'Excludes all `.php`, `.bak`, and `.txt` files from the results.',
      'Deletes `.bak` files on the target.',
      'Sets the number of CPU threads to 3.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'The `-x` extensions flag is how CTF players find forgotten developer backups like `config.php.bak` or `notes.txt`!'
  },
  {
    id: 'qq-recon-4',
    topic: 'Recon',
    question: 'Why should you always check `/robots.txt` and View Page Source (`curl`) on a CTF website first?',
    options: [
      'Administrators list paths they want search engines to ignore in `/robots.txt`, and developers often leave TODO notes or credentials in HTML comments (`<!-- ... -->`).',
      'Because `/robots.txt` automatically gives you a root shell.',
      'Because Nmap cannot scan Port 80.',
      'Because browsers hide HTML by default.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Checking HTML comments and `/robots.txt` takes 10 seconds and frequently reveals hidden portals or usernames!'
  },

  // 4. Web Security (4 questions)
  {
    id: 'qq-web-1',
    topic: 'Web Security',
    question: 'What vulnerability occurs when a URL like `/profile?id=104` lets you view another user\'s private record simply by changing `104` to `105`?',
    options: [
      'IDOR (Insecure Direct Object Reference / Broken Access Control)',
      'SQL Injection (SQLi)',
      'Cross-Site Scripting (XSS)',
      'Buffer Overflow'
    ],
    correctIndex: 0,
    feedbackSimple:
      'IDOR happens when the backend fetches a database record by ID without verifying that the logged-in user actually owns that record.'
  },
  {
    id: 'qq-web-2',
    topic: 'Web Security',
    question: 'When a parameter like `?page=../../../../etc/passwd` tricks a web app into reading files from the underlying Linux server, what is the flaw called?',
    options: [
      'Local File Inclusion (LFI) / Path Traversal',
      'Cross-Site Scripting (XSS)',
      'ARP Spoofing',
      'SSH Key Rotation'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Using `../` climbs up the Linux directory tree (`/var/www/html` -> `/`) so an unvalidated file-loader reads local files like `/etc/passwd`.'
  },
  {
    id: 'qq-web-3',
    topic: 'Web Security',
    question: 'What is the #1 defensive code fix that completely stops SQL Injection?',
    options: [
      'Prepared Statements (Parameterized Queries) using `?` placeholders so user input is treated strictly as literal data, never executable SQL commands.',
      'Hiding the search box with CSS.',
      'Changing Port 80 to Port 8080.',
      'Using `chmod 777` on the database.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Prepared statements separate the SQL query structure from user data so single quotes (`\'`) cannot alter query logic.'
  },
  {
    id: 'qq-web-4',
    topic: 'Web Security',
    question: 'Why do CTF players use a Reverse Shell (`nc -lvnp 4444`) instead of a Bind Shell when gaining a foothold?',
    options: [
      'Because server firewalls almost always block incoming connections to unknown ports, but allow outbound connections from the server back to your listener!',
      'Because Bind Shells only work on Windows.',
      'Because Netcat cannot connect to IP addresses.',
      'Because Reverse Shells do not use TCP.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Making the target server call YOU back (`Reverse Shell`) bypasses strict inbound firewall rules.'
  },

  // 5. PrivEsc (4 questions)
  {
    id: 'qq-privesc-1',
    topic: 'PrivEsc',
    question: 'What is the very first command you should run after landing on a Linux machine as a low-privilege user to check your sudo permissions?',
    options: ['sudo -l', 'rm -rf /', 'ufw enable', 'apt upgrade'],
    correctIndex: 0,
    feedbackSimple:
      '`sudo -l` lists any programs your user is allowed to run as `root` (often with `NOPASSWD`), which you can look up on GTFOBins!'
  },
  {
    id: 'qq-privesc-2',
    topic: 'PrivEsc',
    question: 'What makes a binary with the SUID bit set (`-rwsr-xr-x` owned by `root`) so important in Linux Privilege Escalation?',
    options: [
      'The `s` bit forces Linux to execute that program with the file OWNER\'s permissions (`root`) instead of the normal user who ran it!',
      'It means the file is a compressed zip archive.',
      'It prevents `root` from running the program.',
      'It means the binary only runs over SSH.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'If a program like `find`, `vim`, or `python3` has the SUID bit (`s`) owned by `root`, running it with a GTFOBins flag spawns a root shell!'
  },
  {
    id: 'qq-privesc-3',
    topic: 'PrivEsc',
    question: 'You inspect `/etc/crontab` and see `* * * * * root /opt/cleanup.sh`, and `ls -la /opt/cleanup.sh` shows `-rwxrwxrwx`. How does this lead to root?',
    options: [
      'Because `/opt/cleanup.sh` is world-writable (`777`), any user can edit the script, and `cron` will execute those edits as `root` within 60 seconds!',
      'Because `cron` only runs for normal users.',
      'It does not; `/etc/crontab` is only for logging.',
      'You must reboot the server first.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'A scheduled root `cron` job pointing to a writable script is a classic Linux Privilege Escalation vector.'
  },
  {
    id: 'qq-privesc-4',
    topic: 'PrivEsc',
    question: 'In Linux, where are actual salted password hashes stored (readable only by `root`), as opposed to public account info?',
    options: [
      'Hashes live in `/etc/shadow`, while public user/UID info lives in `/etc/passwd`.',
      'Hashes live in `/var/www/html/index.html`.',
      'Hashes live in `/etc/hosts`.',
      'Hashes live in `/tmp`.'
    ],
    correctIndex: 0,
    feedbackSimple:
      '`/etc/passwd` is world-readable so Linux tools can map UIDs to usernames, while `/etc/shadow` holds the protected password hashes.'
  },

  // 6. Blue Team (4 questions)
  {
    id: 'qq-blue-1',
    topic: 'Blue Team',
    question: 'Which Linux log file records SSH login failures (`Failed password`) and `sudo` command executions?',
    options: [
      '/var/log/auth.log',
      '/etc/resolv.conf',
      '/var/www/html/robots.txt',
      '/home/cadet/.bashrc'
    ],
    correctIndex: 0,
    feedbackSimple:
      '`/var/log/auth.log` is the primary Blue Team source for authentication and privilege escalation forensics.'
  },
  {
    id: 'qq-blue-2',
    topic: 'Blue Team',
    question: 'After spotting 500 `404 Not Found` lines from an attacker IP in `access.log`, why do defenders filter for Status `200` from that same IP?',
    options: [
      'To see which requests actually SUCCEEDED and how many bytes of data the server returned to the attacker!',
      'Because Status `200` means the IP was blocked.',
      'Because Status `200` deletes the attacker\'s files.',
      'Because `404` means the request succeeded.'
    ],
    correctIndex: 0,
    feedbackSimple:
      '`404` lines are failed guesses; `200 OK` lines reveal the exact pages, LFI paths, or backup archives the attacker successfully accessed.'
  },
  {
    id: 'qq-blue-3',
    topic: 'Blue Team',
    question: 'Why must you open a file in `"rb"` (Read Binary) mode when calculating its SHA-256 hash with Python\'s `hashlib`?',
    options: [
      'Because cryptographic hash functions calculate digests over exact raw bytes (`bytes`), not decoded text strings.',
      'Because `"rb"` stands for "Root Bash".',
      'Because `"r"` deletes binary files.',
      'Because `hashlib` only works on `.json` files.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'Opening in `"rb"` ensures Python reads the exact byte sequence without text-encoding errors.'
  },
  {
    id: 'qq-blue-4',
    topic: 'Blue Team',
    question: 'In a network packet capture (`.pcap`), what remains visible even when traffic uses encrypted HTTPS (TLS on Port 443)?',
    options: [
      'Source IP, Destination IP, TCP Ports, packet byte size, timing spikes, and preceding DNS lookups on Port 53.',
      'Plaintext passwords inside the HTTP POST body.',
      'The exact HTML source code of the web page.',
      'Nothing; the packets disappear from Wireshark.'
    ],
    correctIndex: 0,
    feedbackSimple:
      'TLS encrypts the inner application payload, but the outer IP/Port headers and earlier UDP/53 DNS queries remain visible on the wire.'
  }
];

export const COMMAND_BUILDER_CHALLENGES: CommandBuilderChallenge[] = [
  {
    id: 'cb-1',
    number: 1,
    topic: 'Linux Basics',
    title: 'Reveal Hidden Dot-Files & Permissions',
    goalSimple: 'Build the command to list ALL files (including hidden dot-files) with detailed permissions inside `/var/www/html`.',
    orderedTokens: ['ls', '-la', '/var/www/html'],
    scrambledPool: ['/var/www/html', 'ls', '-la', 'cd', '-r'],
    whyItWorksSimple: '`ls` lists files, `-la` turns on long format + hidden dot-files, and `/var/www/html` is the target folder.',
    xpReward: 50
  },
  {
    id: 'cb-2',
    number: 2,
    topic: 'Blue Team',
    title: 'Search Auth Log for Failed SSH Passwords',
    goalSimple: 'Build the command to search `/var/log/auth.log` for every line containing `"Failed password"`.',
    orderedTokens: ['grep', '"Failed password"', '/var/log/auth.log'],
    scrambledPool: ['/var/log/auth.log', '"Failed password"', 'grep', 'find', 'cat'],
    whyItWorksSimple: '`grep` searches for the pattern `"Failed password"` inside the file `/var/log/auth.log`.',
    xpReward: 50
  },
  {
    id: 'cb-3',
    number: 3,
    topic: 'Linux Basics',
    title: 'Hunt for .bak Backup Files Silently',
    goalSimple: 'Build the command to search from the root directory (`/`) for files matching `"*.bak"` while sending permission errors into `/dev/null`.',
    orderedTokens: ['find', '/', '-name', '"*.bak"', '2>/dev/null'],
    scrambledPool: ['2>/dev/null', '"*.bak"', 'find', '-name', '/', 'grep'],
    whyItWorksSimple: '`find / -name "*.bak"` searches the entire filesystem tree, and `2>/dev/null` silences noisy permission errors.',
    xpReward: 50
  },
  {
    id: 'cb-4',
    number: 4,
    topic: 'Linux Basics',
    title: 'Make a Bash Script Executable',
    goalSimple: 'Build the command that adds the execute (`+x`) permission bit to `ping_sweep.sh`.',
    orderedTokens: ['chmod', '+x', 'ping_sweep.sh'],
    scrambledPool: ['ping_sweep.sh', 'chmod', '+x', 'chown', '777'],
    whyItWorksSimple: '`chmod +x` grants execute permission so you can run `./ping_sweep.sh` directly.',
    xpReward: 50
  },
  {
    id: 'cb-5',
    number: 5,
    topic: 'Blue Team',
    title: 'Lock Down an SSH Private Key (600)',
    goalSimple: 'Build the command to set strict owner-only read/write permissions (`600`) on `~/.ssh/id_ed25519`.',
    orderedTokens: ['chmod', '600', '~/.ssh/id_ed25519'],
    scrambledPool: ['~/.ssh/id_ed25519', '600', 'chmod', '777', '644'],
    whyItWorksSimple: '`chmod 600` (`-rw-------`) ensures only the key owner can read or write the private SSH key.',
    xpReward: 50
  },
  {
    id: 'cb-6',
    number: 6,
    topic: 'Recon',
    title: 'Standard Nmap Default Scripts & Version Scan',
    goalSimple: 'Build the command to scan `10.10.10.15` with default safe scripts (`-sC`) and service version detection (`-sV`).',
    orderedTokens: ['nmap', '-sC', '-sV', '10.10.10.15'],
    scrambledPool: ['10.10.10.15', '-sV', 'nmap', '-sC', '-sU'],
    whyItWorksSimple: '`nmap -sC -sV <IP>` is the gold-standard starting scan for almost every TryHackMe and Hack The Box room.',
    xpReward: 50
  },
  {
    id: 'cb-7',
    number: 7,
    topic: 'Recon',
    title: 'Full 65,535-Port Nmap Scan (Skip Ping Check)',
    goalSimple: 'Build the command to scan `10.10.77.20` while skipping host discovery (`-Pn`) and checking all 65,535 ports (`-p-`).',
    orderedTokens: ['nmap', '-Pn', '-p-', '10.10.77.20'],
    scrambledPool: ['10.10.77.20', '-p-', 'nmap', '-Pn', '-p 80'],
    whyItWorksSimple: '`-Pn` bypasses blocked ping checks and `-p-` scans every TCP port from 1 to 65,535.',
    xpReward: 50
  },
  {
    id: 'cb-8',
    number: 8,
    topic: 'Recon',
    title: 'Save Nmap Scan Output to a File (-oN)',
    goalSimple: 'Build the command to run a version scan (`-sV`) saving normal output (`-oN`) to `scan.nmap` for target `10.10.10.15`.',
    orderedTokens: ['nmap', '-sV', '-oN', 'scan.nmap', '10.10.10.15'],
    scrambledPool: ['scan.nmap', '10.10.10.15', '-oN', 'nmap', '-sV'],
    whyItWorksSimple: '`-oN scan.nmap` immediately precedes the filename so Nmap writes a permanent copy of your scan results.',
    xpReward: 50
  },
  {
    id: 'cb-9',
    number: 9,
    topic: 'Web Security',
    title: 'Inspect HTTP Response Headers with curl',
    goalSimple: 'Build the command to fetch `http://10.10.99.42` while including (`-i`) the raw HTTP response headers.',
    orderedTokens: ['curl', '-i', 'http://10.10.99.42'],
    scrambledPool: ['http://10.10.99.42', 'curl', '-i', 'wget', '-X'],
    whyItWorksSimple: '`curl -i` prints the HTTP status line and response headers (`Server`, `X-Powered-By`, `Set-Cookie`) above the HTML body.',
    xpReward: 50
  },
  {
    id: 'cb-10',
    number: 10,
    topic: 'Recon',
    title: 'Discover Hidden Web Directories with Gobuster',
    goalSimple: 'Build the Gobuster directory mode (`dir`) command targeting (`-u`) `http://10.10.10.15` with wordlist (`-w`) `common.txt`.',
    orderedTokens: ['gobuster', 'dir', '-u', 'http://10.10.10.15', '-w', 'common.txt'],
    scrambledPool: ['common.txt', 'http://10.10.10.15', '-w', 'gobuster', '-u', 'dir'],
    whyItWorksSimple: '`gobuster dir` requires `-u <URL>` for the target website and `-w <wordlist>` for the list of directory names to test.',
    xpReward: 50
  },
  {
    id: 'cb-11',
    number: 11,
    topic: 'Recon',
    title: 'Gobuster Scan with Backup File Extensions (-x)',
    goalSimple: 'Build the Gobuster command for `http://10.10.88.50` using `-w` `common.txt` and file extensions `-x` `php,bak,txt`.',
    orderedTokens: ['gobuster', 'dir', '-u', 'http://10.10.88.50', '-w', 'common.txt', '-x', 'php,bak,txt'],
    scrambledPool: ['php,bak,txt', '-x', 'common.txt', '-w', 'http://10.10.88.50', '-u', 'dir', 'gobuster'],
    whyItWorksSimple: 'Adding `-x php,bak,txt` checks for files like `/config.php.bak` and `/notes.txt` alongside folders.',
    xpReward: 50
  },
  {
    id: 'cb-12',
    number: 12,
    topic: 'Web Security',
    title: 'Start a Netcat Reverse Shell Listener on Port 4444',
    goalSimple: 'Build the Netcat command to listen (`-lvnp`) on port `4444` for an incoming reverse shell.',
    orderedTokens: ['nc', '-lvnp', '4444'],
    scrambledPool: ['4444', 'nc', '-lvnp', 'ssh', '80'],
    whyItWorksSimple: '`nc -lvnp 4444` tells Netcat to Listen (`-l`), be Verbose (`-v`), skip slow DNS (`-n`), on Port (`-p`) `4444`.',
    xpReward: 50
  },
  {
    id: 'cb-13',
    number: 13,
    topic: 'Web Security',
    title: 'Crack an MD5 Hash with John the Ripper',
    goalSimple: 'Build the John the Ripper command specifying `--format=raw-md5` and `--wordlist=rockyou.txt` against `hash.txt`.',
    orderedTokens: ['john', '--format=raw-md5', '--wordlist=rockyou.txt', 'hash.txt'],
    scrambledPool: ['hash.txt', '--wordlist=rockyou.txt', 'john', '--format=raw-md5', 'nmap'],
    whyItWorksSimple: '`john` takes the hash format flag, the wordlist path (`rockyou.txt`), and finally the target hash file (`hash.txt`).',
    xpReward: 50
  },
  {
    id: 'cb-14',
    number: 14,
    topic: 'PrivEsc',
    title: 'Check Allowed Sudo Privileges',
    goalSimple: 'Build the 2-token command that lists (`-l`) every command your current user is allowed to run with `sudo`.',
    orderedTokens: ['sudo', '-l'],
    scrambledPool: ['-l', 'sudo', 'su', 'id', '-a'],
    whyItWorksSimple: '`sudo -l` is always check #1 in Linux Privilege Escalation!',
    xpReward: 50
  },
  {
    id: 'cb-15',
    number: 15,
    topic: 'PrivEsc',
    title: 'Find All SUID Binaries on the System',
    goalSimple: 'Build the command to search `/` for files with the SUID permission bit (`-perm` `-u=s`) while hiding errors (`2>/dev/null`).',
    orderedTokens: ['find', '/', '-perm', '-u=s', '2>/dev/null'],
    scrambledPool: ['2>/dev/null', '-u=s', '-perm', '/', 'find', '-name'],
    whyItWorksSimple: '`find / -perm -u=s 2>/dev/null` reveals every SUID binary on the machine so you can compare them against GTFOBins.',
    xpReward: 50
  },
  {
    id: 'cb-16',
    number: 16,
    topic: 'Networking',
    title: 'Check SSH Daemon Status with systemd',
    goalSimple: 'Build the command to check the `status` of the `ssh` background service using `systemctl`.',
    orderedTokens: ['systemctl', 'status', 'ssh'],
    scrambledPool: ['ssh', 'status', 'systemctl', 'service', 'top'],
    whyItWorksSimple: '`systemctl status ssh` shows whether the OpenSSH daemon is active, its Main PID, and recent log lines.',
    xpReward: 50
  },
  {
    id: 'cb-17',
    number: 17,
    topic: 'Linux Basics',
    title: 'Extract a .tar.gz Backup Archive',
    goalSimple: 'Build the command to extract (`-xzvf`) the compressed archive `backup_archive.tar.gz`.',
    orderedTokens: ['tar', '-xzvf', 'backup_archive.tar.gz'],
    scrambledPool: ['backup_archive.tar.gz', '-xzvf', 'tar', '-czvf', 'unzip'],
    whyItWorksSimple: '`tar -xzvf` eXtracts (`-x`) a gZipped (`-z`) archive Verbosely (`-v`) from File (`-f`) `backup_archive.tar.gz`.',
    xpReward: 50
  },
  {
    id: 'cb-18',
    number: 18,
    topic: 'Blue Team',
    title: 'Check Active UFW Firewall Rules',
    goalSimple: 'Build the command to display the `verbose` `status` of the Uncomplicated Firewall (`ufw`).',
    orderedTokens: ['ufw', 'status', 'verbose'],
    scrambledPool: ['verbose', 'ufw', 'status', 'allow', 'ip'],
    whyItWorksSimple: '`ufw status verbose` lists default incoming/outgoing policies and every active port rule.',
    xpReward: 50
  },
  {
    id: 'cb-19',
    number: 19,
    topic: 'Blue Team',
    title: 'Pipe Web Access Log to Isolate HTTP 200 Leaks',
    goalSimple: 'Build the pipeline to find `"10.10.99.77"` in `access.log` and pipe (`|`) into `grep` `"200"`.',
    orderedTokens: ['grep', '"10.10.99.77"', 'access.log', '|', 'grep', '"200"'],
    scrambledPool: ['"200"', '|', 'access.log', '"10.10.99.77"', 'grep', 'grep'],
    whyItWorksSimple: 'The first `grep` isolates requests from the suspect IP, and `| grep "200"` filters for successful HTTP 200 responses.',
    xpReward: 50
  },
  {
    id: 'cb-20',
    number: 20,
    topic: 'Blue Team',
    title: 'Terminate a Rogue Process by PID (SIGKILL)',
    goalSimple: 'Build the command to force-kill (`-9`) the rogue process running at PID `4812`.',
    orderedTokens: ['kill', '-9', '4812'],
    scrambledPool: ['4812', '-9', 'kill', 'top', 'stop'],
    whyItWorksSimple: '`kill -9 4812` sends `SIGKILL` to Process ID `4812`, immediately stopping the rogue process.',
    xpReward: 50
  }
];
