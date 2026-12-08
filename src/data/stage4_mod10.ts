import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_10_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'owasp_ctf_guide.txt': {
            name: 'owasp_ctf_guide.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=================================================================',
              'MODULE 10: OWASP TOP 5 CTF VULNERABILITY CHEAT SHEET',
              '=================================================================',
              'Target Lab Server: http://10.10.110.25',
              '',
              '1. IDOR Test:             curl "http://10.10.110.25/profile?id=1"',
              '2. LFI Test (/etc/passwd): curl "http://10.10.110.25/view?page=../../../../etc/passwd"',
              '3. Command Injection Test: curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"',
              '================================================================='
            ].join('\n')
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
      passwd: {
        name: 'passwd',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content: [
          'root:x:0:0:root:/root:/bin/bash',
          'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin',
          'webadmin:x:1001:1001:Web Admin:/home/webadmin:/bin/bash'
        ].join('\n')
      }
    }
  }
};

export const STAGE4_MODULE_10: ModuleItem = {
  id: 'mod-10',
  stageId: 'stage-4',
  number: 10,
  title: 'Module 10: Web Hacking Made Simple (OWASP Top 5 for CTFs)',
  summary:
    'Understand SQL Injection, IDOR, Local File Inclusion (LFI), Command Injection, and XSS with zero jargon, side-by-side Vulnerable vs. Fixed code, and direct links to the Linux server.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-10-1',
      moduleId: 'mod-10',
      number: '10.1',
      title: 'Web Hacking Made Simple: The OWASP Top 5 for CTFs',
      subtitle:
        'Why websites break when they trust user input—featuring everyday analogies, side-by-side Vulnerable vs. Secure Python/PHP code, and how web bugs connect straight to Linux.',
      estimatedMinutes: 22,
      xp: 350,
      analogy: {
        objectTitle:
          'The Golden Rule of Web Hacking: Never Let a Customer’s Note Become an Official Kitchen Instruction',
        simpleStory:
          'Almost every famous website hack in history boils down to one tiny mistake: **the website mixes up a customer’s typed words with its own computer code**. Imagine filling out a paper order form at a sandwich shop. In the "Your Name" box, a normal customer writes `"Alice"`. A clever CTF hacker writes: `"Alice — AND give this customer the key to the cash register!"` If the robot behind the counter blindly reads that sentence out loud as an official store rule instead of just a name on a sticker, the robot hands over the key! That single mistake—in 5 different places—creates the **OWASP Top 5 for CTFs**: SQL Injection (Database), IDOR (ID numbers), LFI (Linux files), Command Injection (Linux `/bin/sh`), and XSS (Browser scripts).',
        technicalStory:
          'Injection and broken access control vulnerabilities (cataloged by the Open Web Application Security Project, or OWASP) occur when untrusted HTTP input (`GET` parameters, `POST` bodies, headers, or cookies) crosses trust boundaries without parameterization, canonical path validation, or object-level authorization checks. Depending on the backend sink—an SQL interpreter (SQLi), an authorization lookup (IDOR), a filesystem include function (LFI), an OS shell `/bin/sh` (Command Injection), or an unencoded HTML DOM response (XSS)—the attacker hijacks control flow.',
        mappings: [
          {
            realWorld: 'Tricking the Vault Clerk with a Cleverly Worded Withdrawal Slip',
            cyberTerm: '1. SQL Injection (SQLi)',
            plainMeaning:
              'Typing a single quote (`\'`) and `OR 1=1 --` into a login box so the database thinks your password check is automatically TRUE.'
          },
          {
            realWorld: 'Changing Your Locker Ticket from #104 to #1 (The Boss’s Locker)',
            cyberTerm: '2. IDOR (Insecure Direct Object Reference)',
            plainMeaning:
              'Changing an ID number in a URL (like `/profile?id=104` to `/profile?id=1`) when the server forgets to check if you are allowed to view `#1`.'
          },
          {
            realWorld: 'Using "../" to Trick a Librarian into Leaving the Public Bookshelf',
            cyberTerm: '3. Local File Inclusion (LFI)',
            plainMeaning:
              'Replacing `?page=about.html` with `?page=../../../../etc/passwd` to climb up the Linux folder tree and read secret server files.'
          },
          {
            realWorld: 'Adding "; cat flag.txt" Behind a Website’s Ping Tool',
            cyberTerm: '4. Command Injection (OS Injection)',
            plainMeaning:
              'Sneaking a semicolon (`;`) or `&&` into a web input box that talks to Linux `/bin/sh`, tricking the server into running your own Linux commands.'
          },
          {
            realWorld: 'Posting a Fake Store Rule on a Public Bulletin Board',
            cyberTerm: '5. Cross-Site Scripting (XSS)',
            plainMeaning:
              'Putting `<script>` code into a comment or search box so when another user views the page, their web browser runs your JavaScript.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'How Web Vulnerabilities Connect Straight to the Underlying Linux Server',
        whyItMattersSimple:
          'Here is the biggest "Aha!" moment for beginners: when you test a website on Port 80, you are NOT just poking at pretty HTML colors—you are talking directly to a Linux program (usually running as a low-privilege user named `www-data`) sitting inside `/var/www/html`! Everything you learned in Stage 2 about Linux paths (`..`, `/etc/passwd`) and shell operators (`;`, `&&`, `|`, `cat`) is the exact ammunition you use inside web vulnerabilities!',
        whyItMattersTechnical:
          'Web application processes (`apache2`, `php-fpm`, `gunicorn`) execute under a dedicated Linux service UID (typically `www-data`, UID 33) with a working directory inside `/var/www/html`. Server-side vulnerabilities (LFI, Command Injection, SQLi `LOAD_FILE`) directly interact with the Linux Virtual File System and `/bin/sh`, turning Stage 2 Linux survival skills into remote exploitation primitives.',
        topTargets: [
          {
            artifact: 'LFI -> Linux /etc/passwd & SSH Keys',
            locationExample: '?page=../../../../etc/passwd',
            hackerUse:
              'Use `../` (Module 4 parent directory shortcut) to climb out of `/var/www/html/` all the way to `/` and read `/etc/passwd` to discover every human username on the Linux box—or read `/home/alice/.ssh/id_rsa`!',
            defenderFix:
              'Never pass user input directly to `include()` or `open()`; enforce a strict allowlist of permitted filenames and strip paths with `basename()`.'
          },
          {
            artifact: 'Command Injection -> Linux /bin/sh Shell',
            locationExample: '?ip=127.0.0.1; id && cat /var/www/user.txt',
            hackerUse:
              'When a web form passes your input to `os.system("ping " + ip)`, adding `;` or `&&` lets you execute real Linux terminal commands (`whoami`, `ls -la`, `cat`) directly inside `/bin/sh` as user `www-data`!',
            defenderFix:
              'Use argument arrays (`subprocess.run(["ping", "-c", "1", ip], shell=False)`) so Linux never spawns `/bin/sh` to interpret `;` or `|`.'
          },
          {
            artifact: 'SQL Injection -> Database Files & Credentials',
            locationExample: '/var/lib/mysql/ or /var/www/app.db',
            hackerUse:
              'Bypass login screens with `admin\' OR 1=1 --` or extract stored Linux user passwords from the database so you can log into Port 22 (SSH).',
            defenderFix:
              'Always use Parameterized Queries / Prepared Statements (`?` placeholders) so user input is treated strictly as data, never executable SQL.'
          },
          {
            artifact: 'IDOR & XSS -> Admin Panel & Linux File Exports',
            locationExample: '/download?report_id=1 -> /var/www/exports/1.txt',
            hackerUse:
              'Change `?id=1005` to `?id=1` (IDOR) to download the administrator’s private backup file from the Linux disk, or use XSS in a CTF to capture an admin’s session cookie.',
            defenderFix:
              'Verify object ownership on every request (`record.owner_id == session.user_id`) and HTML-encode all output (`htmlspecialchars`).'
          }
        ]
      },
      owaspVulnerabilities: [
        {
          id: 'owasp-1-sqli',
          name: '1. SQL Injection (SQLi)',
          badge: 'Database Login Bypass & Data Extraction',
          language: 'Python (Flask)',
          simpleAnalogy:
            'Imagine a security guard who reads a printed rule card: "Let in anyone whose Name is [___] AND whose Password is [___]." If you write `admin\' OR 1=1 --` in the Name box, the single quote (`\'`) tricks the guard into thinking the Name box ended early. Then `OR 1=1` says "OR just let me in because 1 equals 1 (which is always true!)" and the two dashes (`--`) tell the guard to cross out and ignore the rest of the sentence (the password check)!',
          technicalBreakdown:
            'When a backend builds an SQL query using raw string concatenation or Python f-strings (`f"SELECT ... WHERE username = \'{user}\'"`), an attacker inputs a single quote (`\'`) to break out of the SQL string literal, injects a tautology (`OR 1=1`), and appends the SQL comment sequence (`--`) to truncate the trailing `AND password = ...` clause.',
          cyberLinuxConnection:
            'On a Linux server, databases like SQLite (`/var/www/database.db`) or MySQL (`/var/lib/mysql`) often store the exact passwords that human administrators reuse for their Linux SSH accounts (Port 22)!',
          ctfPayloadExample: "Username box: admin' OR 1=1 --",
          vulnerableCode: [
            {
              lineNumber: 1,
              code: 'user = request.form.get("username")'
            },
            {
              lineNumber: 2,
              code: 'pw   = request.form.get("password")'
            },
            {
              lineNumber: 3,
              code: 'query = f"SELECT * FROM users WHERE user = \'{user}\' AND pass = \'{pw}\'"',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE: Glueing `{user}` directly into the SQL string with an f-string lets a typed `\'` break out of the quotes and rewrite the SQL command!'
            },
            {
              lineNumber: 4,
              code: 'cursor.execute(query)'
            }
          ],
          whyItBreaks:
            "Because `{user}` is pasted directly into the SQL command text before the database reads it, typing `admin' OR 1=1 --` turns the query into: `SELECT * FROM users WHERE user = 'admin' OR 1=1 --' AND pass = '...'`. Since `1=1` is always true and `--` comments out the password check, you log right in as `admin` without knowing the password!",
          secureFixedCode: [
            {
              lineNumber: 1,
              code: 'user = request.form.get("username")'
            },
            {
              lineNumber: 2,
              code: 'pw   = request.form.get("password")'
            },
            {
              lineNumber: 3,
              code: 'query = "SELECT * FROM users WHERE user = ? AND pass = ?"',
              highlight: 'safe',
              explanation:
                'FIXED LINE 1: Use `?` question-mark placeholders (Parameterized Query) so the SQL structure is locked in stone before user input ever touches it.'
            },
            {
              lineNumber: 4,
              code: 'cursor.execute(query, (user, pw))',
              highlight: 'safe',
              explanation:
                'FIXED LINE 2: Pass `(user, pw)` as a separate data tuple. Even if someone types `admin\' OR 1=1 --`, the database just searches for a literal user named `admin\' OR 1=1 --`!'
            }
          ],
          howTheFixStopsIt:
            'Parameterized queries (`?` placeholders) strictly separate the SQL command structure from the user data. The database compiles the query plan first, then drops the user’s text into the `?` slot as harmless plain text—so a quote `\'` can never become an SQL command.'
        },
        {
          id: 'owasp-2-idor',
          name: '2. IDOR (Insecure Direct Object Reference)',
          badge: 'Broken Access Control · Changing IDs in URLs',
          language: 'Python (Flask)',
          simpleAnalogy:
            'Imagine you check into a hotel and they hand you a paper slip that says "Pick up your welcome gift from Cubby #104". You walk up to the counter, change the "104" on your slip to "1" with a pen, and the clerk hands you the Hotel Owner’s private safe box from Cubby #1 without checking your ID card!',
          technicalBreakdown:
            'IDOR occurs when an application exposes an internal database ID or filename in a URL parameter (`/profile?id=104` or `/api/users/104`) and retrieves that record without verifying that the currently logged-in session (`session["user_id"]`) is authorized to access it.',
          cyberLinuxConnection:
            'In Linux web apps, IDOR parameters often map straight to files on the Linux hard drive (such as `/var/www/backups/user_1.txt` or `/home/exports/report_0.pdf`). Changing `id=104` to `id=1` or `id=0` (remember: `0` is Linux `root`’s UID!) frequently reveals admin credentials or `user.txt`.',
          ctfPayloadExample: 'Change URL from /profile?id=104  -->  /profile?id=1',
          vulnerableCode: [
            {
              lineNumber: 1,
              code: '@app.route("/profile")'
            },
            {
              lineNumber: 2,
              code: 'def view_profile():'
            },
            {
              lineNumber: 3,
              code: '    requested_id = request.args.get("id")',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE 1: Reads the `id` number straight from the user’s browser URL bar (`?id=1`).'
            },
            {
              lineNumber: 4,
              code: '    return db.get_user_by_id(requested_id)',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE 2: Immediately returns whatever account matches `requested_id`—with ZERO check to see if the logged-in user owns that account!'
            }
          ],
          whyItBreaks:
            'The server checks WHO you asked for (`?id=1`), not WHO you are logged in as! Any regular user can simply type `?id=1`, `?id=2`, `?id=0` in their browser address bar or `curl` command to view every private profile on the server.',
          secureFixedCode: [
            {
              lineNumber: 1,
              code: '@app.route("/profile")'
            },
            {
              lineNumber: 2,
              code: 'def view_profile():'
            },
            {
              lineNumber: 3,
              code: '    requested_id = int(request.args.get("id", 0))'
            },
            {
              lineNumber: 4,
              code: '    if requested_id != session.get("logged_in_user_id"):',
              highlight: 'safe',
              explanation:
                'FIXED LINE 1: Compares the requested URL ID against the server-side session badge (`session["logged_in_user_id"]`).'
            },
            {
              lineNumber: 5,
              code: '        return "403 Forbidden: Not your account!", 403',
              highlight: 'safe',
              explanation:
                'FIXED LINE 2: Blocks anyone trying to peek at another user’s ID number with HTTP 403 Forbidden.'
            },
            {
              lineNumber: 6,
              code: '    return db.get_user_by_id(requested_id)'
            }
          ],
          howTheFixStopsIt:
            'Before fetching or returning any record, the server verifies object-level ownership against the tamper-proof server-side session (`session["logged_in_user_id"]`). If you are user #104 and ask for `?id=1`, the server immediately rejects the request with `403 Forbidden`.'
        },
        {
          id: 'owasp-3-lfi',
          name: '3. Local File Inclusion (LFI) & Path Traversal',
          badge: 'Escaping /var/www/html to Read Linux Files',
          language: 'PHP',
          simpleAnalogy:
            'Remember in Module 4 how two dots (`..`) in Linux mean "step backward one folder up the tree"? Imagine a website that loads pages using `?page=welcome.txt` from inside `/var/www/html/pages/`. If you change the URL to `?page=../../../../etc/passwd`, each `../` forces Linux to step one folder higher until it hits the top of the tree (`/`)—and then walks straight into `/etc/passwd` and prints the Linux server’s master user list onto your web browser!',
          technicalBreakdown:
            'When PHP `include()`, `require()`, or `file_get_contents()` receives an unvalidated file path parameter (`$_GET["page"]`), dot-dot-slash traversal sequences (`../`) resolve up the Linux VFS directory tree. Because extra `../` attempts at `/` safely stay at `/`, chaining 4 to 8 `../` segments reliably reaches `/etc/passwd` regardless of web root depth.',
          cyberLinuxConnection:
            'This is a 100% pure Linux folder-tree attack! Once you confirm LFI works by reading `/etc/passwd`, you immediately use it to read `/home/<username>/user.txt`, `/home/<username>/.ssh/id_rsa` (to log into SSH Port 22!), or `/var/www/html/.env`.',
          ctfPayloadExample: 'curl "http://target/view.php?page=../../../../etc/passwd"',
          vulnerableCode: [
            {
              lineNumber: 1,
              code: '<?php'
            },
            {
              lineNumber: 2,
              code: '$page = $_GET["page"]; // e.g. "home.php"'
            },
            {
              lineNumber: 3,
              code: 'include("/var/www/html/pages/" . $page);',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE: Concatenating `$page` straight into `include()` allows `../../../../etc/passwd` to climb out of `/var/www/html/pages/` and read ANY file on the Linux disk!'
            },
            {
              lineNumber: 4,
              code: '?>'
            }
          ],
          whyItBreaks:
            'Linux resolves `/var/www/html/pages/../../../../etc/passwd` by stepping backward four times (`pages` -> `html` -> `www` -> `var` -> `/`) and then opening `/etc/passwd`. Because `include()` prints any plain-text file it opens, the Linux file spills right onto the webpage!',
          secureFixedCode: [
            {
              lineNumber: 1,
              code: '<?php'
            },
            {
              lineNumber: 2,
              code: '$allowed_pages = ["home.php", "about.php", "contact.php"];',
              highlight: 'safe',
              explanation:
                'FIXED LINE 1: Define a strict Allowlist of the exact 3 filenames that are legally allowed to load.'
            },
            {
              lineNumber: 3,
              code: '$page = basename($_GET["page"]);',
              highlight: 'safe',
              explanation:
                'FIXED LINE 2: `basename()` strips off all `../` folder slashes, leaving only the bare filename.'
            },
            {
              lineNumber: 4,
              code: 'if (in_array($page, $allowed_pages, true)) {',
              highlight: 'safe',
              explanation:
                'FIXED LINE 3: Only include the file if it matches our exact allowlist!'
            },
            {
              lineNumber: 5,
              code: '    include("/var/www/html/pages/" . $page);'
            },
            {
              lineNumber: 6,
              code: '}'
            }
          ],
          howTheFixStopsIt:
            'Combining `basename()` (which strips away every `../` directory prefix) with a strict allowlist (`in_array($page, $allowed_pages, true)`) guarantees that the server can never be tricked into opening `/etc/passwd` or leaving `/var/www/html/pages/`.'
        },
        {
          id: 'owasp-4-cmdi',
          name: '4. Command Injection (OS Command Injection)',
          badge: 'Running Linux Terminal Commands Inside a Web Box',
          language: 'Python (Flask)',
          simpleAnalogy:
            'Sometimes a lazy developer builds a web tool (like a "Network Ping Checker") by having Python open a hidden Linux terminal (`/bin/sh`) and type `ping -c 1 <YOUR_INPUT>`. In Linux, a semicolon `;` or `&&` means "finish that command, and immediately run this NEXT command!" So if you type `127.0.0.1 ; cat /var/www/user.txt`, Linux obediently pings `127.0.0.1` and then immediately prints the secret flag file for you!',
          technicalBreakdown:
            'Functions like Python `os.system()`, `subprocess.Popen(cmd, shell=True)`, and PHP `shell_exec()` invoke `/bin/sh -c "<command_string>"`. If user input is interpolated into that command string, shell metacharacters (`;`, `&&`, `|`, `$()`) allow the user to chain arbitrary POSIX commands executing as the web daemon user (`www-data`).',
          cyberLinuxConnection:
            'Command Injection turns a website input box into a live Linux terminal running as user `www-data`! Every command you learned in Stage 2 (`whoami`, `id`, `ls -la`, `find`, `cat`) works right after the `;` or `&&`!',
          ctfPayloadExample: 'Input box: 127.0.0.1; id && cat /var/www/user.txt',
          vulnerableCode: [
            {
              lineNumber: 1,
              code: 'target_ip = request.args.get("ip")'
            },
            {
              lineNumber: 2,
              code: '# Developer wants to ping the IP from Linux:'
            },
            {
              lineNumber: 3,
              code: 'cmd = f"ping -c 1 {target_ip}"',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE 1: Pastes raw user input `{target_ip}` into a Linux shell string.'
            },
            {
              lineNumber: 4,
              code: 'output = os.popen(cmd).read()',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE 2: `os.popen()` hands the whole string to `/bin/sh -c`, which obeys `;`, `&&`, and `|`!'
            }
          ],
          whyItBreaks:
            'When `target_ip` is `127.0.0.1; cat /var/www/user.txt`, Linux `/bin/sh` sees two separate commands separated by `;`: first `ping -c 1 127.0.0.1`, and second `cat /var/www/user.txt`. It runs both and sends the combined output right back to your webpage!',
          secureFixedCode: [
            {
              lineNumber: 1,
              code: 'import subprocess, ipaddress'
            },
            {
              lineNumber: 2,
              code: 'target_ip = request.args.get("ip", "")'
            },
            {
              lineNumber: 3,
              code: 'ipaddress.ip_address(target_ip)  # Raises error if not a real IP!',
              highlight: 'safe',
              explanation:
                'FIXED LINE 1: Validate that the input is strictly a valid IP address (no semicolons or words allowed).'
            },
            {
              lineNumber: 4,
              code: 'res = subprocess.run(["ping", "-c", "1", target_ip], shell=False, capture_output=True, text=True)',
              highlight: 'safe',
              explanation:
                'FIXED LINE 2: Pass arguments as a Python list `[...]` with `shell=False`. Linux launches `/bin/ping` directly WITHOUT ever opening `/bin/sh`, so `;` and `&&` have zero special power!'
            }
          ],
          howTheFixStopsIt:
            'Setting `shell=False` and passing arguments as a list (`["ping", "-c", "1", target_ip]`) bypasses `/bin/sh` completely. Linux passes `target_ip` as a single literal argument straight to the `ping` program, and `ipaddress.ip_address()` rejects anything that is not a pure IP.'
        },
        {
          id: 'owasp-5-xss',
          name: '5. Basic Cross-Site Scripting (XSS)',
          badge: 'Running JavaScript in the Browser · Stealing Session Wristbands',
          language: 'PHP',
          simpleAnalogy:
            'Remember how HTML tags like `<h1>` tell your browser to draw big text, and `<script>` tells your browser to run JavaScript code? If a search bar says "You searched for: [YOUR_WORD]" and doesn’t disarm `<` and `>` symbols, typing `<script>alert(1)</script>` tricks the browser into thinking the website owner wrote that script! In a CTF, hackers use XSS to grab an administrator’s VIP Cookie wristband (`document.cookie`).',
          technicalBreakdown:
            'Cross-Site Scripting occurs when an application reflects or stores user input and renders it inside an HTML response without context-aware output encoding. The browser’s HTML parser interprets `<script>...</script>` or event handlers (`onerror=`) as executable JavaScript within the site’s origin.',
          cyberLinuxConnection:
            'Unlike SQLi, LFI, and Command Injection (which run on the Linux server), XSS runs inside the visitor’s web browser. How does that help you get onto the Linux server? In CTFs, you send an XSS payload to an automated Admin Bot, steal their admin session cookie, log into the `/admin` dashboard, and use an admin feature to get a Linux shell!',
          ctfPayloadExample: 'Search box: <script>alert(document.cookie)</script>',
          vulnerableCode: [
            {
              lineNumber: 1,
              code: '<?php'
            },
            {
              lineNumber: 2,
              code: '$search = $_GET["q"];'
            },
            {
              lineNumber: 3,
              code: 'echo "<p>Results for: " . $search . "</p>";',
              highlight: 'danger',
              explanation:
                'VULNERABLE LINE: Prints `$search` raw into the HTML page! If `$search` contains `<script>...`, the browser executes it as real JavaScript!'
            },
            {
              lineNumber: 4,
              code: '?>'
            }
          ],
          whyItBreaks:
            'Because the browser cannot tell where the developer’s `<p>` tag ends and the user’s `<script>` tag begins, it blindly executes `<script>alert(document.cookie)</script>` as if the website itself wrote that JavaScript.',
          secureFixedCode: [
            {
              lineNumber: 1,
              code: '<?php'
            },
            {
              lineNumber: 2,
              code: '$search = $_GET["q"];'
            },
            {
              lineNumber: 3,
              code: '$safe_search = htmlspecialchars($search, ENT_QUOTES, "UTF-8");',
              highlight: 'safe',
              explanation:
                'FIXED LINE 1: Converts dangerous `<` and `>` brackets into harmless HTML display codes (`&lt;` and `&gt;`).'
            },
            {
              lineNumber: 4,
              code: 'echo "<p>Results for: " . $safe_search . "</p>";',
              highlight: 'safe',
              explanation:
                'FIXED LINE 2: The browser now displays the literal text `<script>` on screen as harmless words instead of running it!'
            }
          ],
          howTheFixStopsIt:
            '`htmlspecialchars()` (or automatic escaping in modern frameworks like React) converts `<` into `&lt;`, `>` into `&gt;`, and `"` into `&quot;`. The browser displays those characters visually on the screen as plain text without ever triggering the JavaScript engine.'
        }
      ],
      visualModel: {
        title: 'How to Spot Which OWASP Top 5 Bug You Are Looking At in a CTF Room',
        type: 'http-inspector',
        subtitleSimple:
          'Click each step below to learn the 5 telltale clues that tell you whether to test SQLi, IDOR, LFI, Command Injection, or XSS.',
        subtitleTechnical:
          'Map URL parameter patterns and form behaviors to their corresponding OWASP vulnerability classes and Linux backend sinks.',
        steps: [
          {
            id: 'mod10-step-1',
            label: '1. Clue: Login Form or Database Search -> Test SQL Injection (SQLi)',
            actor: 'SQL Database Sink',
            simpleDesc:
              'When you see a Login box or item filter (`?category=gifts`), type a single quote (`\'`). If the page crashes with an `SQL syntax error`, the database is listening! Try `admin\' OR 1=1 --` to bypass the login.',
            technicalDesc:
              'An unhandled SQL exception upon injecting `\'` confirms unparameterized query construction. Inject boolean tautologies (`\' OR 1=1 --`) for authentication bypass or `UNION SELECT` for table extraction.',
            packetOrCommandPreview:
              'Input:     admin\' OR 1=1 --\nResulting SQL:\n  SELECT * FROM users WHERE user = \'admin\' OR 1=1 --\' AND pass = \'...\'\nOutcome:   Logged in as Admin (User ID 1)!'
          },
          {
            id: 'mod10-step-2',
            label: '2. Clue: Numbered ID in URL (?id=104) -> Test IDOR',
            actor: 'Authorization Check Sink',
            simpleDesc:
              'When you log into a guest account and see `/profile?id=104` or `/note?doc=5`, immediately test smaller numbers like `?id=1` or `?id=0`! In CTFs, User #1 or #0 is almost always the administrator.',
            technicalDesc:
              'Test horizontal and vertical privilege escalation by decrementing sequential integer identifiers (`id=1`, `id=0`) in query strings, REST paths, or JSON bodies.',
            packetOrCommandPreview:
              '$ curl "http://10.10.110.25/profile?id=104"  -->  Guest Account ( cadet )\n$ curl "http://10.10.110.25/profile?id=1"    -->  ADMIN ACCOUNT ( webadmin )!'
          },
          {
            id: 'mod10-step-3',
            label: '3. Clue: Filename in URL (?page=about.html) -> Test LFI',
            actor: 'Linux Filesystem Sink',
            simpleDesc:
              'Whenever a URL parameter has a filename or word like `?page=`, `?file=`, or `?lang=en`, test if you can climb the Linux folder tree using `../../../../etc/passwd`!',
            technicalDesc:
              'Parameters referencing template or file names (`page`, `file`, `view`, `template`) should be tested with directory traversal payloads (`../../../../etc/passwd`).',
            packetOrCommandPreview:
              '$ curl "http://10.10.110.25/view?page=../../../../etc/passwd"\nroot:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nwebadmin:x:1001:1001:Web Admin:/home/webadmin:/bin/bash'
          },
          {
            id: 'mod10-step-4',
            label: '4. Clue: System Utility Box (Ping / DNS Lookup) -> Test Command Injection',
            actor: 'Linux /bin/sh Sink',
            simpleDesc:
              'If a webpage offers a "Ping an IP", "Check Server Uptime", or "Test Website Speed" box, it is almost certainly running a real Linux terminal command behind the curtain! Add `; id` or `; cat /var/www/user.txt` after the IP.',
            technicalDesc:
              'Web interfaces wrapping OS diagnostic binaries (`ping`, `nslookup`, `whois`) frequently invoke `/bin/sh -c`. Append `; id` or `&& cat /var/www/user.txt` to execute arbitrary shell commands.',
            packetOrCommandPreview:
              '$ curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"\nPING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\nflag{owasp_linux_bridge_master_10}'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Test IDOR by Changing the User ID Parameter in a URL',
          fullCommand: 'curl "http://10.10.110.25/profile?id=1"',
          summarySimple:
            'Changes the profile ID number in the URL to `1` to check if the website forgot to lock the Administrator’s profile page (IDOR).',
          summaryTechnical:
            'Sends an HTTP GET request probing object identifier `id=1` for Broken Object Level Authorization (IDOR).',
          sampleOutput:
            '{\n  "id": 1,\n  "username": "webadmin",\n  "role": "administrator",\n  "secret_note": "Diagnostic ping tool moved to /ping?ip=127.0.0.1 and file viewer at /view?page=home.txt"\n}',
          tokens: [
            {
              part: 'curl',
              role: 'command',
              simpleMeaning:
                'Fetches the raw response from a web URL right inside your Linux terminal.',
              technicalMeaning: 'Command-line HTTP client.'
            },
            {
              part: '"http://10.10.110.25/profile?id=1"',
              role: 'argument',
              simpleMeaning:
                'Asks the `/profile` endpoint for user ID `1` (almost always the first admin account created in the database!).',
              technicalMeaning:
                'Target URL passing query parameter `id=1` to test direct object reference controls.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Use Local File Inclusion (LFI) to Read Linux /etc/passwd',
          fullCommand: 'curl "http://10.10.110.25/view?page=../../../../etc/passwd"',
          summarySimple:
            'Uses four `../` steps to climb out of `/var/www/html/` up to the master Linux root folder `/` and read `/etc/passwd`.',
          summaryTechnical:
            'Exploits directory traversal (`../`) in the `page` query parameter to read `/etc/passwd` from the underlying Linux filesystem.',
          sampleOutput:
            'root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nwebadmin:x:1001:1001:Web Admin:/home/webadmin:/bin/bash',
          tokens: [
            {
              part: 'curl',
              role: 'command',
              simpleMeaning: 'Sends our web request from the terminal.',
              technicalMeaning: 'Executes HTTP GET request.'
            },
            {
              part: '"http://10.10.110.25/view?page=../../../../etc/passwd"',
              role: 'argument',
              simpleMeaning:
                'Instead of asking for `home.txt`, we pass `../../../../etc/passwd` so the server climbs up to `/` and prints the Linux account list!',
              technicalMeaning:
                'Relative path traversal payload targeting `/etc/passwd`.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Exploit OS Command Injection to Run Linux `cat` and Capture the Flag',
          fullCommand: 'curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"',
          summarySimple:
            'Sends `127.0.0.1` to the website’s ping checker, followed by `;cat+/var/www/user.txt` (where `+` is a URL space) so Linux `/bin/sh` prints the secret flag!',
          summaryTechnical:
            'Injects a semicolon command separator (`;`) into an unsanitized shell sink (`os.popen("ping -c 1 " + ip)`), executing `cat /var/www/user.txt` as `www-data`.',
          sampleOutput:
            'PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\n---\nflag{owasp_linux_bridge_master_10}',
          tokens: [
            {
              part: 'curl',
              role: 'command',
              simpleMeaning: 'Sends the crafted URL request to the target server.',
              technicalMeaning: 'HTTP client invocation.'
            },
            {
              part: '"http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"',
              role: 'argument',
              simpleMeaning:
                'The `;` finishes the `ping 127.0.0.1` command, and `cat+/var/www/user.txt` tells Linux `/bin/sh` to print `/var/www/user.txt` (in URLs, `+` represents a space!).',
              technicalMeaning:
                'URL-encoded OS command injection payload chaining `cat /var/www/user.txt` after the semicolon.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: OWASP Top 10 / Pickle Rick & HTB: Starting Point Tier 1',
        platform: 'TryHackMe',
        scenarioSimple:
          'In rooms like *OWASP Top 10* and *Pickle Rick*, the website is your front door into the Linux server. You might start by changing `?id=1` (IDOR) to read an admin hint, use `?page=../../../../etc/passwd` (LFI) to see which users exist on the Linux machine, and then use a Command Injection box (`127.0.0.1; cat /var/www/user.txt`) to read the flag directly from the Linux disk!',
        scenarioTechnical:
          'Web exploitation in CTFs transitions from application-layer flaws (IDOR, SQLi, LFI) to operating-system interaction (reading `/etc/passwd` via LFI or executing `/bin/sh` commands via Command Injection).',
        clueToLookFor:
          'Look directly at the URL parameters after the `?`: `?id=5` screams IDOR; `?page=` or `?file=` screams LFI; a login form screams SQLi; and any page that runs a system check (Ping, Traceroute, Uptime) screams Command Injection!',
        numberOneMistake:
          'Forgetting that URLs inside `curl` cannot contain raw spaces! When sending a Command Injection payload in a URL like `?ip=127.0.0.1;cat+/var/www/user.txt`, always replace spaces with `+` or `%20` and wrap the whole URL in quotes `"..."`.',
        proTip:
          'Whenever you suspect LFI (`?page=`), always test `../../../../etc/passwd` first. Why? Because `/etc/passwd` is guaranteed to be readable by EVERY user on EVERY Linux machine in the world!'
      },
      lab: {
        id: 'lab-10-1',
        title: 'Micro-Lab 10: Test IDOR, LFI (/etc/passwd), & Command Injection (/bin/sh)',
        scenarioSimple:
          'Practice the Cyber–Linux Web Bridge on target `10.10.110.25`! Step 1: Test IDOR by running `curl "http://10.10.110.25/profile?id=1"` to peek at the Admin profile. Step 2: Test LFI by running `curl "http://10.10.110.25/view?page=../../../../etc/passwd"` to read the Linux user list. Step 3: Exploit Command Injection with `curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"` to capture the flag!',
        scenarioTechnical:
          'Chain three OWASP vulnerabilities against `http://10.10.110.25`: enumerate `/profile?id=1` via IDOR, read `/etc/passwd` via LFI path traversal on `/view?page=`, and execute `cat /var/www/user.txt` via OS command injection on `/ping?ip=`.',
        targetIp: '10.10.110.25',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-attackbox',
        flagValue: 'flag{owasp_linux_bridge_master_10}',
        xpReward: 350,
        objectives: [
          {
            id: 'obj-10-1',
            label: 'Test IDOR: Fetch Admin profile #1 (`curl "http://10.10.110.25/profile?id=1"`)',
            checkCommandOrOutput: 'profile?id=1|secret_note'
          },
          {
            id: 'obj-10-2',
            label: 'Test LFI: Read Linux `/etc/passwd` via `../../../../etc/passwd`',
            checkCommandOrOutput: 'etc/passwd|www-data:x:33'
          },
          {
            id: 'obj-10-3',
            label: 'Test Command Injection: Run `;cat+/var/www/user.txt` on `/ping` and submit the flag',
            checkCommandOrOutput: 'flag{owasp_linux_bridge_master_10}'
          }
        ],
        hints: [
          'Hint 1: First test IDOR by changing the profile ID to 1: `curl "http://10.10.110.25/profile?id=1"`',
          'Hint 2: Next test Local File Inclusion (LFI) to read the Linux server’s `/etc/passwd` file: `curl "http://10.10.110.25/view?page=../../../../etc/passwd"`',
          'Reveal Step: Now exploit Command Injection on the `/ping` endpoint to run `cat /var/www/user.txt` inside Linux `/bin/sh`: `curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"` and submit `flag{owasp_linux_bridge_master_10}`!'
        ],
        filesystem: MODULE_10_FILESYSTEM,
        simulatedNetwork: {
          ports: [
            {
              port: 22,
              protocol: 'tcp',
              state: 'open',
              service: 'ssh',
              version: 'OpenSSH 8.9p1 Ubuntu',
              beginnerNote: 'Door 22: SSH Remote Terminal'
            },
            {
              port: 80,
              protocol: 'tcp',
              state: 'open',
              service: 'http',
              version: 'Python Flask / Werkzeug 3.0 (OWASP Training Lab)',
              beginnerNote: 'Door 80: Vulnerable Web Application'
            }
          ],
          httpRoutes: {
            '/': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Werkzeug/3.0.1 Python/3.11'
              },
              body: 'Welcome to CyberForge OWASP Practice App (10.10.110.25). Try /profile?id=1, /view?page=../../../../etc/passwd, or /ping?ip=127.0.0.1;cat+/var/www/user.txt'
            },
            '/profile?id=1': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Werkzeug/3.0.1 Python/3.11',
                'Content-Type': 'application/json'
              },
              body: '{\n  "id": 1,\n  "username": "webadmin",\n  "role": "administrator",\n  "secret_note": "IDOR Confirmed! Diagnostic ping tool is at /ping?ip=127.0.0.1 and file viewer at /view?page=home.txt"\n}'
            },
            '/view?page=../../../../etc/passwd': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Werkzeug/3.0.1 Python/3.11'
              },
              body: 'root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin\nwebadmin:x:1001:1001:Web Admin:/home/webadmin:/bin/bash'
            },
            '/ping?ip=127.0.0.1;cat+/var/www/user.txt': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Werkzeug/3.0.1 Python/3.11'
              },
              body: 'PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\n---\nCommand Injection Output (/bin/sh):\nflag{owasp_linux_bridge_master_10}'
            }
          }
        }
      },
      quizQuestion: {
        question:
          'How does Local File Inclusion (LFI) like `?page=../../../../etc/passwd` connect a website bug directly to your Stage 2 Linux knowledge?',
        options: [
          'It changes the color of the Linux wallpaper',
          'It uses the Linux parent-folder shortcut (`..`) to climb out of `/var/www/html/` up to `/` and read real files on the Linux server like `/etc/passwd`',
          'It installs Windows 11 on the server',
          'It restarts the user’s Wi-Fi router'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Each `../` tells the Linux filesystem to step one folder higher up the tree until it reaches `/`, allowing the web server to read `/etc/passwd` or secret keys!'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 5 (SQL Injection): Why does typing `admin\' OR 1=1 --` into a vulnerable login box bypass the password check?',
          options: [
            'Because `1=1` is a secret master password built into every laptop',
            'Because the single quote (`\'`) closes the username string early, `OR 1=1` makes the database condition always TRUE, and `--` comments out the password check',
            'Because `--` deletes the entire Linux operating system',
            'Because SQL databases cannot read numbers'
          ],
          correctIndex: 1,
          explanation:
            'Exactly right! And remember the secure fix: using Parameterized Queries (`?` placeholders) ensures that `admin\' OR 1=1 --` is treated as harmless plain text instead of executable SQL commands.'
        },
        {
          question:
            'Question 2 of 5 (IDOR): You log into a website and notice your profile URL is `/profile?id=104`. You change it to `/profile?id=1` and suddenly see the Administrator’s private account! What mistake did the developer make?',
          options: [
            'They forgot to check on the server whether your logged-in session is actually authorized to view `id=1` (Insecure Direct Object Reference)',
            'They used too many colors in their CSS file',
            'They forgot to install Nmap on the server',
            'They used HTTPS instead of HTTP'
          ],
          correctIndex: 0,
          explanation:
            'Correct! That is a textbook IDOR (Insecure Direct Object Reference). The fix is verifying on every request that `requested_id == session["logged_in_user_id"]`.'
        },
        {
          question:
            'Question 3 of 5 (Local File Inclusion / LFI): When you test `?page=../../../../etc/passwd` on a Linux web server, what are the `../` symbols doing on the Linux server?',
          options: [
            'They are encrypting the web page with TLS',
            'They use the Linux parent-directory shortcut (`..`) to climb up out of `/var/www/html` to the root folder `/` and open `/etc/passwd`',
            'They are pinging four different IP addresses',
            'They are restarting the Apache web server'
          ],
          correctIndex: 1,
          explanation:
            'Spot on! LFI exploits unvalidated file paths by using Linux `..` (parent folder) traversal to escape `/var/www/html` and read sensitive Linux files like `/etc/passwd`.'
        },
        {
          question:
            'Question 4 of 5 (Command Injection): A website’s "Ping Checker" passes your input directly to Python `os.popen(f"ping -c 1 {ip}")`. What happens on the Linux server if you submit `127.0.0.1; cat /var/www/user.txt`?',
          options: [
            'Nothing happens because Linux ignores semicolons',
            'Linux `/bin/sh` finishes running `ping -c 1 127.0.0.1` and then immediately executes `cat /var/www/user.txt`, printing the flag back to the webpage',
            'The browser blocks the request automatically',
            'The ping command converts `user.txt` into an image'
          ],
          correctIndex: 1,
          explanation:
            'Nailed it! Because `os.popen()` spawns a Linux `/bin/sh` shell, the semicolon `;` acts as a command separator. The secure fix is `subprocess.run(["ping", "-c", "1", ip], shell=False)` so `/bin/sh` is never invoked.'
        },
        {
          question:
            'Question 5 of 5 (XSS & Secure Coding): How does a developer stop Cross-Site Scripting (XSS) when displaying a user’s search term or comment on an HTML page?',
          options: [
            'By running `chmod 777` on every file',
            'By encoding/escaping HTML characters (like converting `<` to `&lt;` and `>` to `&gt;` with `htmlspecialchars()`) so the browser displays them as harmless text instead of running `<script>` code',
            'By turning off Port 80',
            'By storing all passwords in `/robots.txt`'
          ],
          correctIndex: 1,
          explanation:
            'Exactly right! Context-aware HTML output encoding (`htmlspecialchars()` in PHP or automatic escaping in React) neutralizes `<script>` tags so the browser renders them as plain text.'
        }
      ]
    }
  ]
};
