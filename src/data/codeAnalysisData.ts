export type DefensiveCategory =
  | 'Input Validation'
  | 'Access Control'
  | 'Credential Handling';

export type SnippetLanguage = 'Python' | 'JavaScript' | 'PHP' | 'Bash';

export interface CodeSnippetLine {
  lineNumber: number;
  code: string;
  isRisky?: boolean;
  safeNote: string;
}

export interface DiffCodeLine {
  lineNumber: number;
  code: string;
  status?: 'removed' | 'added' | 'unchanged';
}

export interface CodeAnalysisChallenge {
  id: string;
  number: number;
  title: string;
  language: SnippetLanguage;
  category: DefensiveCategory;
  xpReward: number;
  contextSimple: string;
  contextTechnical: string;
  riskyLineNumber: number;
  whyRiskySimple: string;
  whyRiskyTechnical: string;
  linuxServerImpact: string;
  defensivePrinciple: string;
  flawedLines: CodeSnippetLine[];
  hardenedDiffLines: DiffCodeLine[];
  howTheFixProtects: string;
}

export const CODE_ANALYSIS_CHALLENGES: CodeAnalysisChallenge[] = [
  {
    id: 'ca-1-python-cmd',
    number: 1,
    title: 'Server Ping Diagnostics Utility',
    language: 'Python',
    category: 'Input Validation',
    xpReward: 150,
    contextSimple:
      'A junior developer wrote a small Python helper that lets an internal dashboard check if a server IP address responds to a ping.',
    contextTechnical:
      'A Python backend handler takes a `target_host` string parameter and invokes the Linux `/bin/ping` utility to verify ICMP reachability.',
    riskyLineNumber: 4,
    whyRiskySimple:
      'Line 4 glues `target_host` directly onto a text string and hands it to `os.system()`. Because `os.system()` opens a real Linux shell, anyone who adds a semicolon (`;`) after the IP address can trick the server into running extra Linux commands!',
    whyRiskyTechnical:
      '`os.system()` passes the concatenated string directly to `/bin/sh -c`. Metacharacters such as `;`, `&&`, or `|` break out of the intended `ping` argument context and execute arbitrary child processes under the service account.',
    linuxServerImpact:
      'The Python web process spawns `/bin/sh` on the underlying Linux server, giving the caller the same file and network permissions as the Linux user running the app (e.g., `www-data`).',
    defensivePrinciple:
      'Never concatenate untrusted input into a shell command string. Pass arguments as a separated list with `shell=False`.',
    flawedLines: [
      {
        lineNumber: 1,
        code: 'import os',
        safeNote:
          'Importing the standard `os` module is safe by itself—keep looking for the line that executes a command with user input!'
      },
      {
        lineNumber: 2,
        code: 'def check_server_ping(target_host):',
        safeNote:
          'This line simply defines the Python function and its parameter name `target_host`.'
      },
      {
        lineNumber: 3,
        code: '    print(f"Checking reachability for {target_host}...")',
        safeNote:
          'Printing a status message to the console log does not execute system commands.'
      },
      {
        lineNumber: 4,
        code: '    return os.system("ping -c 1 " + target_host)',
        isRisky: true,
        safeNote: 'Risky line!'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: 'import subprocess',
        status: 'added'
      },
      {
        lineNumber: 2,
        code: 'import ipaddress',
        status: 'added'
      },
      {
        lineNumber: 3,
        code: 'def check_server_ping(target_host):',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: '    ipaddress.ip_address(target_host)  # Strict IP format check',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: '    return subprocess.run(["ping", "-c", "1", target_host], shell=False)',
        status: 'added'
      }
    ],
    howTheFixProtects:
      'First, `ipaddress.ip_address()` rejects anything that is not a valid IP address. Second, `subprocess.run(["ping", "-c", "1", target_host], shell=False)` passes `target_host` directly to `/bin/ping` as a single argument without ever opening `/bin/sh`, so semicolons and pipes cannot execute.'
  },
  {
    id: 'ca-2-php-sql',
    number: 2,
    title: 'User Profile Database Lookup',
    language: 'PHP',
    category: 'Input Validation',
    xpReward: 150,
    contextSimple:
      'A PHP web page looks up a student\'s public profile email in a SQL database when they type a username into a search box.',
    contextTechnical:
      'A PHP script constructs a SQL `SELECT` statement using a request parameter `$userInput` and executes it against a relational database.',
    riskyLineNumber: 3,
    whyRiskySimple:
      'Line 3 builds the SQL query by pasting `$userInput` directly inside single quotes (`\'`). If the input contains a quote character (`\'`), it breaks out of the data slot and changes the instructions sent to the database!',
    whyRiskyTechnical:
      'String concatenation inside a SQL statement mixes code structure with untrusted data, creating a classic SQL Injection (SQLi) condition where crafted input alters the AST of the SQL query.',
    linuxServerImpact:
      'A compromised database query can expose password hashes stored in user tables or, if database file privileges are misconfigured, read and write files on the Linux server.',
    defensivePrinciple:
      'Always separate SQL code from user data using Prepared Statements (Parameterized Queries) with `?` placeholders.',
    flawedLines: [
      {
        lineNumber: 1,
        code: '<?php',
        safeNote: 'Standard PHP opening tag—nothing risky here.'
      },
      {
        lineNumber: 2,
        code: '$userInput = $_GET["username"];',
        safeNote:
          'Reading input from `$_GET` is normal; the risk happens on the line where that input is glued directly into a database command.'
      },
      {
        lineNumber: 3,
        code: '$sql = "SELECT id, email FROM users WHERE username = \'" . $userInput . "\'";',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 4,
        code: '$result = $pdo->query($sql);',
        safeNote:
          'This line runs `$sql`, but Line 3 is where the unsafe string concatenation actually occurs.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: '<?php',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: '$userInput = $_GET["username"];',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: '$stmt = $pdo->prepare("SELECT id, email FROM users WHERE username = ?");',
        status: 'added'
      },
      {
        lineNumber: 4,
        code: '$stmt->execute([$userInput]);',
        status: 'added'
      }
    ],
    howTheFixProtects:
      'Using `$pdo->prepare()` with a `?` placeholder compiles the SQL structure first, and `$stmt->execute([$userInput])` sends the user input in a separate data channel. Single quotes or SQL keywords inside `$userInput` are treated purely as harmless literal text.'
  },
  {
    id: 'ca-3-js-idor',
    number: 3,
    title: 'Billing Invoice API Endpoint',
    language: 'JavaScript',
    category: 'Access Control',
    xpReward: 150,
    contextSimple:
      'An Express.js API route fetches a customer\'s billing invoice from the database when they visit `/api/invoices/1042` and immediately sends it back.',
    contextTechnical:
      'A Node.js/Express route handler retrieves an invoice document by `req.params.invoiceId` and serializes it to the client without verifying resource ownership.',
    riskyLineNumber: 5,
    whyRiskySimple:
      'Line 5 immediately returns the invoice to the browser without checking if the logged-in user (`req.session.userId`) actually owns that invoice! Anyone logged in could change the URL from `1042` to `1043` and read someone else\'s private invoice.',
    whyRiskyTechnical:
      'This is an Insecure Direct Object Reference (IDOR) / Broken Object Level Authorization (BOLA). Authentication (`req.session.userId` exists) is present, but authorization (`invoice.ownerId === req.session.userId`) is missing prior to returning the record.',
    linuxServerImpact:
      'Allows horizontal privilege escalation across application accounts hosted on the server without needing any special exploit payload—just changing an ID number.',
    defensivePrinciple:
      'Always verify resource ownership on the server (`invoice.ownerId === req.session.userId`) before returning private records.',
    flawedLines: [
      {
        lineNumber: 1,
        code: 'app.get("/api/invoices/:invoiceId", async (req, res) => {',
        safeNote:
          'Declaring the Express route and `:invoiceId` URL parameter is standard practice.'
      },
      {
        lineNumber: 2,
        code: '  if (!req.session.userId) return res.status(401).send("Login required");',
        safeNote:
          'This line properly checks that the user is logged in (Authentication), so this line is helpful—look below for where Ownership (Authorization) is skipped!'
      },
      {
        lineNumber: 3,
        code: '  const invoice = await db.invoices.findById(req.params.invoiceId);',
        safeNote:
          'Loading the invoice from the database is fine as long as the very next step verifies who owns it before sending it back.'
      },
      {
        lineNumber: 4,
        code: '  if (!invoice) return res.status(404).send("Not found");',
        safeNote: 'Returning 404 when an invoice ID does not exist is safe.'
      },
      {
        lineNumber: 5,
        code: '  return res.json(invoice); // Sent directly without owner check!',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 6,
        code: '});',
        safeNote: 'Closing bracket for the route handler.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: 'app.get("/api/invoices/:invoiceId", async (req, res) => {',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: '  if (!req.session.userId) return res.status(401).send("Login required");',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: '  const invoice = await db.invoices.findById(req.params.invoiceId);',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: '  if (!invoice || invoice.ownerId !== req.session.userId) {',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: '    return res.status(403).json({ error: "Access Denied: Not your invoice" });',
        status: 'added'
      },
      {
        lineNumber: 6,
        code: '  }',
        status: 'added'
      },
      {
        lineNumber: 7,
        code: '  return res.json(invoice);',
        status: 'unchanged'
      },
      {
        lineNumber: 8,
        code: '});',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      'Before sending the invoice JSON, the server checks `invoice.ownerId !== req.session.userId`. If a user tries to peek at another customer\'s invoice ID, the server blocks the request with `HTTP 403 Forbidden`.'
  },
  {
    id: 'ca-4-bash-chmod',
    number: 4,
    title: 'Scheduled Root Cron Maintenance Setup',
    language: 'Bash',
    category: 'Access Control',
    xpReward: 150,
    contextSimple:
      'An administrator wrote a setup script to install `/opt/nightly_backup.sh`, which Linux runs automatically every night as `root` (`UID 0`).',
    contextTechnical:
      'A provisioning script configures filesystem permissions on a root-executed cron script located at `/opt/nightly_backup.sh`.',
    riskyLineNumber: 4,
    whyRiskySimple:
      'Line 4 runs `chmod 777` on a script that `root` executes automatically! `777` (`-rwxrwxrwx`) gives **Everyone** on the server permission to rewrite the file. Any low-privilege user can add a command to `/opt/nightly_backup.sh` and take over `root` when the timer ticks!',
    whyRiskyTechnical:
      'Granting world-writable permissions (`0777` / `o+w`) on a root-owned cron target creates a trivial local Privilege Escalation vector. Any local account can append arbitrary commands that execute under `UID 0`.',
    linuxServerImpact:
      'Directly breaks the #1 Linux security boundary between normal users (`UID 1000+`) and `root` (`UID 0`), allowing full server takeover on the next scheduled cron run.',
    defensivePrinciple:
      'Principle of Least Privilege: Scripts executed by `root` must be owned by `root:root` and locked to `700` (`-rwx------`) or `755` (`-rwxr-xr-x`), never writable by non-root users.',
    flawedLines: [
      {
        lineNumber: 1,
        code: '#!/bin/bash',
        safeNote: 'Standard Bash shebang line.'
      },
      {
        lineNumber: 2,
        code: 'cp ./nightly_backup.sh /opt/nightly_backup.sh',
        safeNote: 'Copying the script into `/opt` is standard.'
      },
      {
        lineNumber: 3,
        code: 'chown root:root /opt/nightly_backup.sh',
        safeNote:
          'Setting the owner and group to `root:root` is actually a great security step! Look at the next line to see how permissions undo that protection.'
      },
      {
        lineNumber: 4,
        code: 'chmod 777 /opt/nightly_backup.sh',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 5,
        code: 'echo "[+] Nightly backup script installed."',
        safeNote: 'Just prints a completion message.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: '#!/bin/bash',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: 'cp ./nightly_backup.sh /opt/nightly_backup.sh',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: 'chown root:root /opt/nightly_backup.sh',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: 'chmod 700 /opt/nightly_backup.sh  # Owner (root) rwx ONLY (-rwx------)',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: 'echo "[+] Nightly backup script installed."',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      'Changing `chmod 777` to `chmod 700` (`-rwx------`) ensures that ONLY `root` can read, modify, or execute `/opt/nightly_backup.sh`. Normal users and compromised web accounts (`www-data`) cannot alter or inspect the script.'
  },
  {
    id: 'ca-5-python-secrets',
    number: 5,
    title: 'Database Connection Configuration',
    language: 'Python',
    category: 'Credential Handling',
    xpReward: 150,
    contextSimple:
      'A Python web application connects to a production PostgreSQL database when the server starts up.',
    contextTechnical:
      'A Python database connector module initializes a production connection string using credentials defined in source code.',
    riskyLineNumber: 3,
    whyRiskySimple:
      'Line 3 hardcodes the real production database password right inside the `.py` code file! Anyone who gets access to the Git repository, a backup `.tar.gz` file, or a file-read bug on the web server immediately gets the master database password.',
    whyRiskyTechnical:
      'Embedding plaintext credentials in tracked source code violates secret-management boundaries (CWE-798), persisting sensitive keys across version control history, build artifacts, and filesystem backups.',
    linuxServerImpact:
      'If an attacker discovers a Local File Inclusion (LFI) or exposed backup archive in `/var/www/`, reading this single `.py` file hands them direct access to the backend database.',
    defensivePrinciple:
      'Never hardcode passwords or API keys in source code. Load secrets at runtime from protected environment variables (`os.environ.get()`).',
    flawedLines: [
      {
        lineNumber: 1,
        code: 'import psycopg2',
        safeNote: 'Importing the PostgreSQL database driver is safe.'
      },
      {
        lineNumber: 2,
        code: 'DB_HOST = "10.10.20.5"',
        safeNote: 'Storing an internal hostname or IP is normal configuration.'
      },
      {
        lineNumber: 3,
        code: 'DB_PASSWORD = "Prod_SuperSecret_Admin_2026!"',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 4,
        code: 'conn = psycopg2.connect(host=DB_HOST, user="app_user", password=DB_PASSWORD)',
        safeNote:
          'Passing `password=DB_PASSWORD` to `connect()` is fine once `DB_PASSWORD` is loaded safely from outside the source code.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: 'import os',
        status: 'added'
      },
      {
        lineNumber: 2,
        code: 'import psycopg2',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: 'DB_HOST = os.environ.get("DB_HOST", "10.10.20.5")',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: 'DB_PASSWORD = os.environ["DB_PASSWORD"]  # Loaded from protected env',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: 'conn = psycopg2.connect(host=DB_HOST, user="app_user", password=DB_PASSWORD)',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      'By reading `os.environ["DB_PASSWORD"]`, the source code contains zero secrets. Even if the `.py` file is shared on GitHub or read from a backup archive, the production password remains safely isolated in the server\'s protected runtime environment.'
  },
  {
    id: 'ca-6-php-lfi',
    number: 6,
    title: 'Dynamic Help Page Template Loader',
    language: 'PHP',
    category: 'Input Validation',
    xpReward: 150,
    contextSimple:
      'A PHP website loads different help articles from `/var/www/html/templates/` based on the `?page=` parameter in the browser URL.',
    contextTechnical:
      'A PHP controller dynamically includes a local filesystem template path constructed from an unvalidated `$_GET["page"]` parameter.',
    riskyLineNumber: 3,
    whyRiskySimple:
      'Line 3 glues `$page` straight onto `/var/www/html/templates/` and calls `include()`. Remember from Linux basics that `../` moves UP one folder! Someone can pass `../../../../etc/passwd` to climb out of the web folder and read sensitive Linux system files.',
    whyRiskyTechnical:
      'Passing unvalidated user input to PHP\'s `include()` enables Path Traversal (`../`) and Local File Inclusion (LFI), allowing arbitrary file disclosure from the underlying Linux filesystem.',
    linuxServerImpact:
      'Connects a web URL parameter directly to the Linux root directory tree (`/`), exposing `/etc/passwd`, application config files, and SSH keys if readable by `www-data`.',
    defensivePrinciple:
      'Validate file/template names against a strict server-side allowlist of exact known filenames before touching the Linux filesystem.',
    flawedLines: [
      {
        lineNumber: 1,
        code: '<?php',
        safeNote: 'Standard PHP tag.'
      },
      {
        lineNumber: 2,
        code: '$page = $_GET["page"] ?? "welcome.php";',
        safeNote:
          'Grabbing the query parameter with a default value is fine—the danger is how `$page` is used on the next line without checking if it is on an approved list.'
      },
      {
        lineNumber: 3,
        code: 'include("/var/www/html/templates/" . $page);',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 4,
        code: '?>',
        safeNote: 'Closing PHP tag.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: '<?php',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: '$allowedPages = ["welcome.php", "faq.php", "contact.php"];',
        status: 'added'
      },
      {
        lineNumber: 3,
        code: '$page = $_GET["page"] ?? "welcome.php";',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: 'if (!in_array($page, $allowedPages, true)) {',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: '  http_response_code(400); exit("Invalid page requested.");',
        status: 'added'
      },
      {
        lineNumber: 6,
        code: '}',
        status: 'added'
      },
      {
        lineNumber: 7,
        code: 'include("/var/www/html/templates/" . $page);',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      '`in_array($page, $allowedPages, true)` guarantees that only the 3 exact filenames on the allowlist can ever be loaded. Any attempt to pass `../` or `/etc/passwd` is immediately rejected with `HTTP 400` before `include()` runs.'
  },
  {
    id: 'ca-7-js-passwords',
    number: 7,
    title: 'New Account Registration Handler',
    language: 'JavaScript',
    category: 'Credential Handling',
    xpReward: 150,
    contextSimple:
      'A Node.js registration route creates a new user account in the database when a visitor signs up with a username and password.',
    contextTechnical:
      'An Express registration endpoint persists user credentials directly to the database collection during account creation.',
    riskyLineNumber: 4,
    whyRiskySimple:
      'Line 4 saves `rawPassword` directly into the database as plain, readable text! If a backup of the database is ever leaked, every user\'s real password is exposed immediately with zero protection.',
    whyRiskyTechnical:
      'Storing passwords in cleartext (CWE-256) completely bypasses cryptographic credential protection. Even fast unsalted hashes like MD5 are unsafe; passwords must be hashed with a slow, salted key-derivation function such as `bcrypt` or `Argon2id`.',
    linuxServerImpact:
      'Just like Linux protects account passwords inside `/etc/shadow` using salted hashes (`$y$` / `$6$`), web apps running on Linux must hash passwords before saving them to disk.',
    defensivePrinciple:
      'Never store plaintext passwords. Always hash passwords using a slow, salted algorithm like `bcrypt` or `Argon2` before writing to the database.',
    flawedLines: [
      {
        lineNumber: 1,
        code: 'app.post("/api/register", async (req, res) => {',
        safeNote: 'Standard Express POST route for account registration.'
      },
      {
        lineNumber: 2,
        code: '  const { username, rawPassword } = req.body;',
        safeNote:
          'Extracting `username` and `rawPassword` from the POST request is normal—what matters is hashing `rawPassword` before storing it!'
      },
      {
        lineNumber: 3,
        code: '  if (!username || rawPassword.length < 12) return res.status(400).send("Weak input");',
        safeNote:
          'Enforcing a minimum password length of 12 characters is a good defensive check!'
      },
      {
        lineNumber: 4,
        code: '  await db.users.create({ username, password: rawPassword });',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 5,
        code: '  return res.status(201).json({ status: "Account created" });',
        safeNote: 'Returns HTTP 201 Created status message.'
      },
      {
        lineNumber: 6,
        code: '});',
        safeNote: 'Closing route handler.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: 'app.post("/api/register", async (req, res) => {',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: '  const { username, rawPassword } = req.body;',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: '  if (!username || rawPassword.length < 12) return res.status(400).send("Weak input");',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: '  const passwordHash = await bcrypt.hash(rawPassword, 12); // Salted slow hash',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: '  await db.users.create({ username, passwordHash });',
        status: 'added'
      },
      {
        lineNumber: 6,
        code: '  return res.status(201).json({ status: "Account created" });',
        status: 'unchanged'
      },
      {
        lineNumber: 7,
        code: '});',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      '`bcrypt.hash(rawPassword, 12)` generates a unique random salt and runs a deliberately slow one-way cryptographic hash (`$2b$12$...`). Even if the database table is leaked, attackers cannot read the original password.'
  },
  {
    id: 'ca-8-bash-sshkey',
    number: 8,
    title: 'SSH Private Key Provisioning Script',
    language: 'Bash',
    category: 'Credential Handling',
    xpReward: 150,
    contextSimple:
      'A Bash deployment script sets up a user\'s `.ssh` folder and configures permissions on their private SSH key (`id_ed25519`).',
    contextTechnical:
      'A shell script configures POSIX file mode bits on an OpenSSH Ed25519 private key inside `/home/deploy/.ssh/`.',
    riskyLineNumber: 4,
    whyRiskySimple:
      'Line 4 sets `chmod 644` (`-rw-r--r--`) on a **private** SSH key (`id_ed25519`)! Remember: `644` means Group (`4`) and Everyone Else (`4`) can **Read** the file. Any other account on the Linux machine can copy the private key and log in as `deploy`!',
    whyRiskyTechnical:
      'Mode `0644` grants world-readable (`o+r`) and group-readable (`g+r`) access to an asymmetric private key. In addition to exposing the key to every local user on the host, OpenSSH will reject the key with `UNPROTECTED PRIVATE KEY FILE!`.',
    linuxServerImpact:
      'In CTFs and real servers, a world-readable `id_rsa` or `id_ed25519` private key is one of the fastest ways an attacker pivots from a restricted web shell (`www-data`) to a full SSH user session.',
    defensivePrinciple:
      'Private SSH keys (`id_ed25519`, `id_rsa`) must always be locked to `chmod 600` (`-rw-------` — owner read/write ONLY).',
    flawedLines: [
      {
        lineNumber: 1,
        code: '#!/bin/bash',
        safeNote: 'Standard Bash shebang.'
      },
      {
        lineNumber: 2,
        code: 'mkdir -p /home/deploy/.ssh',
        safeNote: 'Creating the `.ssh` directory if it does not exist is safe.'
      },
      {
        lineNumber: 3,
        code: 'chmod 700 /home/deploy/.ssh',
        safeNote:
          'Locking the `.ssh` directory itself to `700` (`drwx------`) is actually the correct security practice! Check the next line where the private key permissions are set.'
      },
      {
        lineNumber: 4,
        code: 'chmod 644 /home/deploy/.ssh/id_ed25519',
        isRisky: true,
        safeNote: 'Risky line!'
      },
      {
        lineNumber: 5,
        code: 'chown -R deploy:deploy /home/deploy/.ssh',
        safeNote: 'Setting ownership of `.ssh` to the `deploy` user is correct.'
      }
    ],
    hardenedDiffLines: [
      {
        lineNumber: 1,
        code: '#!/bin/bash',
        status: 'unchanged'
      },
      {
        lineNumber: 2,
        code: 'mkdir -p /home/deploy/.ssh',
        status: 'unchanged'
      },
      {
        lineNumber: 3,
        code: 'chmod 700 /home/deploy/.ssh',
        status: 'unchanged'
      },
      {
        lineNumber: 4,
        code: 'chmod 600 /home/deploy/.ssh/id_ed25519  # Private key: Owner rw ONLY (-rw-------)',
        status: 'added'
      },
      {
        lineNumber: 5,
        code: 'chown -R deploy:deploy /home/deploy/.ssh',
        status: 'unchanged'
      }
    ],
    howTheFixProtects:
      'Setting `chmod 600` (`-rw-------`) removes all read permissions for Group (`0`) and Others (`0`). Only the `deploy` user (and `root`) can read the private key, satisfying OpenSSH\'s strict security check and blocking local key theft.'
  }
];
