import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_32_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'public_osint_report.txt': {
            name: 'public_osint_report.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== PASSIVE OSINT DOSSIER: ACADEMY.LAB ===\nTarget Domain: academy.lab (10.10.10.15)\nCertificate Transparency (crt.sh) Subdomains:\n- portal.academy.lab\n- staging-archive.academy.lab\n\nGit Commit History Leak (git log -p commit 4a8f19c):\n- Removed file: .env.backup\n- Leaked DNS TXT Verification Note: flag{passive_osint_and_dorking_detective_32}'
          },
          'dork_cheatsheet.txt': {
            name: 'dork_cheatsheet.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== SEARCH ENGINE DORKING QUICK CARD ===\nsite:academy.lab              -> Restrict results to academy.lab\nfiletype:pdf                  -> Match only PDF documents\nintitle:"index of"            -> Find exposed directory listings\n"confidential" -template      -> Require exact word & exclude -template'
          }
        }
      }
    }
  }
};

export const STAGE11_MODULE_32: ModuleItem = {
  id: 'mod-32',
  stageId: 'stage-11',
  number: 32,
  title: 'Module 32: OSINT Basics (Open-Source Intelligence)',
  summary:
    'Master ethical Passive Reconnaissance: Search Engine Dorking (site:, filetype:, intitle:), Domain & Infrastructure OSINT (whois, DNS TXT records, crt.sh Certificate Transparency, Wayback Machine), Geolocation & Git commit history leaks, and Defensive OSINT.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-32-1',
      moduleId: 'mod-32',
      number: '32.1',
      title: 'OSINT Basics (Open-Source Intelligence)',
      subtitle:
        'Solve the jigsaw puzzle using only public library clues—without sending a single noisy scan packet to the target server.',
      estimatedMinutes: 22,
      xp: 300,
      analogy: {
        objectTitle: 'Solving a Jigsaw Puzzle Using Only Clues Left in the Public Library (Passive vs. Active Recon)',
        simpleStory:
          '**OSINT (Open-Source Intelligence)** is like piecing together a mystery using only things sitting out in the public library—old newspaper archives, public business registries, public code repositories, and street signs in the background of public photos. Because you never step onto private property or rattle the target’s doors with Nmap, this is called **Passive Reconnaissance** (as opposed to **Active Reconnaissance**, where your computer sends packets directly to the target server). Most importantly, ethical OSINT is used **strictly** for authorized security assessments, fictional CTF challenges, and auditing your own digital footprint—never for stalking, doxxing, or harassing real people.',
        technicalStory:
          '**Open-Source Intelligence (OSINT)** and **Passive Reconnaissance** gather actionable technical intelligence from third-party public data sources (search engine indices, WHOIS databases, DNS resource records, Certificate Transparency logs, and public Git repositories) without generating direct network traffic (`SYN` probes or HTTP floods) against the target’s infrastructure.',
        mappings: [
          {
            realWorld: 'Reading About a Building in the Library vs. Knocking on Its Doors',
            cyberTerm: 'Passive Recon (OSINT) vs. Active Recon (Nmap / Gobuster)',
            plainMeaning:
              'Passive Recon checks public records without touching the target; Active Recon sends traffic directly to the target server (which shows up in their logs!).'
          },
          {
            realWorld: 'Asking the Librarian for "Only PDFs from One Exact Shelf"',
            cyberTerm: 'Search Engine Dorking (`site:`, `filetype:`, `intitle:`)',
            plainMeaning:
              'Special search filters that narrow billions of web results down to exposed PDFs, config files, or open folders on a single domain.'
          },
          {
            realWorld: 'Public Land-Deed Registry & Public SSL Receipt Ledger',
            cyberTerm: '`whois` & Certificate Transparency (`crt.sh`)',
            plainMeaning:
              '`whois` shows who registered a domain and when; `crt.sh` lists every public HTTPS certificate ever issued—revealing hidden subdomains!'
          },
          {
            realWorld: 'Time-Machine Scrapbook of Old Website Snapshots',
            cyberTerm: 'The Wayback Machine (`web.archive.org`)',
            plainMeaning:
              'Lets you view how a website looked 3 years ago—often revealing old login pages, employee names, or forgotten paths.'
          },
          {
            realWorld: 'Reading Crossed-Out Pages in an Old Public Notebook',
            cyberTerm: 'Git Commit History (`git log -p`)',
            plainMeaning:
              'Even if a developer deletes a leaked `.env` password file today, the password remains visible inside old public Git commits unless rotated!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'How Linux CLI Pipelines Turn Slow OSINT Clicking Into 2-Second Recon (& Ethical Boundaries)',
        whyItMattersSimple:
          'You don’t need fancy paid tools to do great OSINT—your Linux terminal already has `whois`, `dig`, `nslookup`, `curl`, `grep`, and `git`! With one Linux pipeline, you can query a domain’s `TXT` records (`dig TXT academy.lab`), fetch public subdomain certificates from `crt.sh` (`curl -s ... | grep`), or inspect every historical edit inside a downloaded Git repo (`git log -p`). Always remember the **Golden Rule of OSINT**: use these skills strictly on authorized targets, CTF personas, or your own organization’s defensive footprint.',
        whyItMattersTechnical:
          'Linux CLI utilities automate OSINT collection by querying WHOIS servers (TCP/43), parsing DNS `TXT`/`SPF`/`DMARC` records, consuming JSON APIs from Certificate Transparency logs (`crt.sh`), and auditing `.git` object histories (`git log -p`) via standard text pipelines.',
        topTargets: [
          {
            artifact: 'Public DNS `TXT` Records & `whois` Registration Data',
            locationExample: 'whois academy.lab  &&  dig TXT academy.lab',
            hackerUse:
              'Identifies domain registrars, third-party mail/cloud providers in `SPF` `TXT` records, and verification tokens left in DNS.',
            defenderFix:
              'Enable WHOIS privacy protection where permitted and remove obsolete verification tokens or internal notes from public DNS `TXT` records.'
          },
          {
            artifact: 'Certificate Transparency Subdomain Logs (`crt.sh`)',
            locationExample: 'curl -s "https://crt.sh/?q=example.com&output=json" | head',
            hackerUse:
              'Discovers staging and dev subdomains (`dev.example.com`, `vpn.example.com`) completely passively without running a single noisy DNS brute-force scan.',
            defenderFix:
              'Use internal private CA certificates (or wildcard certs carefully) for internal-only hosts so private hostnames are not published to public CT logs.'
          },
          {
            artifact: 'Deleted Secrets in Public Git Commit History (`.git`)',
            locationExample: 'git log -p',
            hackerUse:
              'Reviews every past commit diff (`-p`) in a public or leaked `.git` repository to find API keys or passwords that a developer "deleted" in a later commit.',
            defenderFix:
              'Immediately **revoke and rotate** any secret ever committed to Git, and use pre-commit secret scanners (`gitleaks`, `trufflehog`) to block accidental commits.'
          }
        ]
      },
      visualModel: {
        title: 'The 5 Core OSINT Pillars for CTFs & Defenders',
        type: 'http-inspector',
        subtitleSimple:
          'Click through the 5 pillars below to master Search Engine Dorking, Domain & Infrastructure OSINT, Image & Geolocation clues, Username/Git footprints, and Defensive OSINT.',
        subtitleTechnical:
          'Structured 5-pillar OSINT methodology covering advanced search operators, passive infrastructure enumeration, media/geolocation analysis, source-control history auditing, and defensive attack-surface reduction.',
        steps: [
          {
            id: 'step-32-1',
            actor: 'Pillar 1 · Search Engine Dorking (Google Dorks)',
            label: 'Precision Search Operators: `site:`, `filetype:`, `intitle:`, `"..."`, and `-exclude`',
            simpleDesc:
              'Typing normal words into a search engine returns millions of noisy ads. **Search Engine Dorking** uses special operators to ask the search engine’s index laser-focused questions! Combine `site:example.com` (search ONLY that domain) with `filetype:pdf` (only PDF documents) or `intitle:"index of"` (misconfigured web folders that list all their files publicly). Use `"exact phrase"` in quotes to require exact words and a minus sign `-word` to hide results you don’t want.',
            technicalDesc:
              'Search engine dorking leverages indexing operators (`site:`, `filetype:`/`ext:`, `intitle:`, `inurl:`) to identify inadvertently indexed documents, directory listings, and configuration files passively without sending traffic to the target server.',
            packetOrCommandPreview:
              '=== THE 5 MUST-KNOW SEARCH ENGINE DORK OPERATORS ===\nOPERATOR                WHAT IT DOES IN PLAIN ENGLISH\n-----------------------------------------------------------------------------------------------\nsite:example.com        Shows results ONLY from example.com (and its subdomains).\nfiletype:pdf            Finds ONLY downloadable .pdf files (also try: txt, xlsx, bak, env).\nintitle:"index of"      Finds open web folders where Apache/Nginx lists every file on screen.\n"student handbook"      Forces the search engine to match that exact phrase word-for-word.\n-archive                Excludes any page that contains the word "archive".\n\nCombined Example:  site:target.edu filetype:pdf "student handbook" -archive'
          },
          {
            id: 'step-32-2',
            actor: 'Pillar 2 · Domain & Infrastructure OSINT',
            label: '`whois`, DNS `TXT`/`MX`, Certificate Transparency (`crt.sh`) & The Wayback Machine',
            simpleDesc:
              'Before touching a target website, check four public infrastructure records: **1. `whois`** reveals when the domain was registered, the registrar, and the name servers. **2. Public DNS (`dig TXT` / `MX`)** reveals which email service they use and security notes stored in `TXT` records. **3. Certificate Transparency (`crt.sh`)** is a public logbook of every SSL/HTTPS certificate ever created—searching a domain on `crt.sh` reveals hidden subdomains like `staging.company.com` for free! **4. The Wayback Machine (`web.archive.org`)** shows historical snapshots of how the website looked months or years ago.',
            technicalDesc:
              'Passive infrastructure recon correlates WHOIS registrant records, DNS `A`/`MX`/`TXT` (`SPF`/`DMARC`) resource records, RFC 6962 Certificate Transparency logs (`crt.sh`), and historical DOM snapshots archived by the Internet Archive (`web.archive.org`).',
            packetOrCommandPreview:
              '=== 4 PASSIVE DOMAIN & INFRASTRUCTURE SOURCES ===\n1. whois academy.lab        -> Domain registration dates, registrar, and authoritative Name Servers.\n2. dig TXT academy.lab      -> Public text notes, email security rules (SPF), and CTF verification flags.\n3. https://crt.sh/?q=domain -> Public HTTPS certificate ledger that reveals subdomains passively!\n4. https://web.archive.org  -> The Wayback Machine: read deleted pages & old versions of a site.'
          },
          {
            id: 'step-32-3',
            actor: 'Pillar 3 · Image & Geolocation Clues',
            label: 'EXIF Metadata, Reverse Image Search & Visual Landmarks',
            simpleDesc:
              'When an OSINT CTF challenge gives you a photograph, inspect both the **invisible file tags** and the **visible background**! First, run `exiftool` (Module 31!) to check if the camera left behind GPS coordinates, the photographer’s username, or the exact timestamp. Next, run a **Reverse Image Search** to see if the photo was cropped from a public website or travel blog. Finally, look closely at street signs, language on storefronts, driving side of the road, and building logos to pinpoint the city.',
            technicalDesc:
              'Image OSINT (IMINT) combines technical metadata extraction (`exiftool` EXIF/XMP/GPS tags) with reverse image indexing and visual geolocation heuristics (signage typography, utility poles, sun angle, and landmarks).',
            packetOrCommandPreview:
              '=== IMAGE & GEOLOCATION OSINT CHECKLIST ===\n1. Invisible Metadata : Run "exiftool photo.jpg" -> Check GPS Position, Artist, Make/Model, Create Date.\n2. Reverse Image      : Upload to Reverse Image Search -> Find the original uncropped photo or blog post.\n3. Visual Landmarks   : Zoom in on street signs, phone area codes, train station maps, and shop names.'
          },
          {
            id: 'step-32-4',
            actor: 'Pillar 4 · Username & Public Code Footprints',
            label: 'Username Reuse Across Platforms & Git Commit History (`git log -p`)',
            simpleDesc:
              'Humans love reusing the exact same handle (like `cyber_fox99`) on GitHub, Reddit, Twitter, and forums—so finding one username in a photo’s `Artist` tag often leads straight to a public **GitHub repository** in a CTF! Once you find a public repo, don’t just look at the files visible today. Run `git log -p` to view the **commit history**: if a developer accidentally uploaded a password inside `.env` on Monday and "fixed" it by deleting the line on Tuesday, Monday’s commit still shows the password in plain sight!',
            technicalDesc:
              'Cross-platform username correlation pivots from a single handle to public source-control repositories. Because Git is an immutable content-addressable ledger, secrets committed in earlier blobs remain retrievable via `git log -p` or `git show <commit>` until history is rewritten and credentials are rotated.',
            packetOrCommandPreview:
              '$ git log -p\ncommit 4a8f19c2d10e...\nAuthor: cyber_fox99 <fox@academy.lab>\nDate:   Mon Dec 8 14:12:00 2026 +0000\n\n    Remove temporary database credentials before release\n\n--- a/.env\n+++ /dev/null\n-DB_USER=admin\n-DB_PASS=WinterFox2026!   <-- Still visible in git history even after being deleted!'
          },
          {
            id: 'step-32-5',
            actor: 'Pillar 5 · Defensive OSINT & Ethical Boundaries',
            label: 'Auditing Your Own Footprint & The Strict Ethics of OSINT',
            simpleDesc:
              '**Defensive OSINT** means running these exact same checks on your *own* company (or yourself) before attackers do: searching Google Dorks for accidentally exposed PDFs, checking `crt.sh` for forgotten test servers, stripping EXIF GPS data from photos, and rotating any API key ever pushed to GitHub. Above all, remember that ethical OSINT respects privacy and the law—never use OSINT to dox, harass, or intrude on private individuals.',
            technicalDesc:
              'External Attack Surface Management (EASM) continuously applies passive OSINT techniques to identify shadow IT subdomains, leaked repository secrets, and indexed sensitive documents so defenders can remediate exposure proactively.',
            packetOrCommandPreview:
              '=== DEFENSIVE OSINT & ETHICAL RULES ===\n[x] DO: Audit your own organization\'s domains, crt.sh logs, and public GitHub repos for accidental leaks.\n[x] DO: Rotate (change) any API key or password the moment it touches a Git commit.\n[x] DO: Strip EXIF GPS tags from personal photos before posting to public sites.\n[!] NEVER: Use OSINT to stalk, dox, or harass real people, or cross from public records into unauthorized logins.'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Look Up Domain Registration Details (`whois`) & Public DNS `TXT` Notes (`dig TXT`)',
          fullCommand: 'whois academy.lab && dig TXT academy.lab',
          summarySimple:
            'Checks the public domain registration card for `academy.lab` (`whois`), and then asks DNS for any public text notes (`TXT` records) attached to `academy.lab` (`dig TXT`).',
          summaryTechnical:
            'Queries the WHOIS registry database (`whois academy.lab`) and resolves DNS `TXT` resource records (`dig TXT academy.lab`).',
          sampleOutput:
            'Domain Name: ACADEMY.LAB\nRegistrar: CyberForge Registry LLC\nCreation Date: 2024-01-15T09:00:00Z\nName Server: NS1.ACADEMY.LAB\n\n;; ANSWER SECTION:\nacademy.lab.\t\t300\tIN\tTXT\t"v=spf1 include:_spf.academy.lab ~all"\nacademy.lab.\t\t300\tIN\tTXT\t"flag{dns_txt_osint}"',
          tokens: [
            {
              part: 'whois',
              role: 'command',
              simpleMeaning:
                'Asks the official internet domain registry "Who registered this domain name, when was it created, and what Name Servers does it use?"',
              technicalMeaning: 'RFC 3912 client querying domain registration and ASN records over TCP port 43.'
            },
            {
              part: 'academy.lab',
              role: 'argument',
              simpleMeaning:
                'The domain name you are looking up in the `whois` directory.',
              technicalMeaning: 'Target domain argument.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the `dig TXT` command right after `whois` finishes.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'dig',
              role: 'command',
              simpleMeaning:
                'The Linux DNS lookup tool (from Module 23!).',
              technicalMeaning: 'DNS diagnostic lookup utility.'
            },
            {
              part: 'TXT',
              role: 'argument',
              simpleMeaning:
                'Asks specifically for **TXT (Text) records**—where admins store email security rules (`v=spf1`), domain verification codes, and sometimes accidental notes or CTF flags!',
              technicalMeaning: 'Specifies DNS Resource Record type `TXT` (16).'
            },
            {
              part: 'academy.lab',
              role: 'argument',
              simpleMeaning:
                'The target domain whose `TXT` records we want to read.',
              technicalMeaning: 'Target FQDN.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Build a Precision Search Engine Dork for Exposed PDFs (`site:` + `filetype:`)',
          fullCommand: 'site:example.com filetype:pdf',
          summarySimple:
            'Typed into Google or DuckDuckGo, this search query filters out the rest of the internet and shows ONLY downloadable `.pdf` documents hosted on `example.com`.',
          summaryTechnical:
            'Combines the `site:` domain-scoping operator with the `filetype:` document-extension filter in a search engine query.',
          sampleOutput:
            '[Search Results for: site:example.com filetype:pdf]\n1. https://example.com/docs/employee_onboarding_2026.pdf\n2. https://portal.example.com/uploads/network_diagram_v2.pdf',
          tokens: [
            {
              part: 'site:example.com',
              role: 'flag',
              simpleMeaning:
                'Tells the search engine to return pages ONLY from `example.com` and its subdomains (Note: never put a space after the colon `:`).',
              technicalMeaning: 'Domain restriction search operator.'
            },
            {
              part: 'filetype:pdf',
              role: 'flag',
              simpleMeaning:
                'Tells the search engine to return ONLY PDF files (which often contain author metadata in `exiftool` or internal instructions!).',
              technicalMeaning: 'MIME/extension filter restricting results to `.pdf` documents.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Query Certificate Transparency Logs (`crt.sh`) & Audit Git Commit Diffs (`git log -p`)',
          fullCommand: 'curl -s "https://crt.sh/?q=example.com&output=json" | head && git log -p',
          summarySimple:
            'Fetches the public HTTPS certificate log for `example.com` from `crt.sh` in JSON format (`curl -s ... | head`) to discover subdomains passively, and inspects every line added or deleted across a Git repository’s history (`git log -p`).',
          summaryTechnical:
            'Queries the `crt.sh` Certificate Transparency JSON endpoint via `curl -s` and inspects full commit patch diffs (`git log -p`) in a local Git repository.',
          sampleOutput:
            '[{"issuer_name":"Let\'s Encrypt","name_value":"staging.example.com"}]\n\ncommit 4a8f19c2d10e...\n-API_SECRET="sk_live_9948102a_leaked"',
          tokens: [
            {
              part: 'curl -s',
              role: 'command',
              simpleMeaning:
                'Fetches a web URL from the terminal (`-s` = Silent mode, hiding the progress bar so only clean data prints).',
              technicalMeaning: 'Executes `curl` with `--silent` mode.'
            },
            {
              part: '"https://crt.sh/?q=example.com&output=json"',
              role: 'argument',
              simpleMeaning:
                'Asks the public Certificate Transparency database (`crt.sh`) for all certificates matching `example.com` formatted as JSON.',
              technicalMeaning: 'HTTPS GET query to `crt.sh` returning JSON certificate records.'
            },
            {
              part: '| head',
              role: 'operator',
              simpleMeaning:
                'Pipes the output into `head` so only the top 10 lines print cleanly on your screen.',
              technicalMeaning: 'Truncates output stream to the first 10 lines.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Chains the `git log -p` command next.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'git log -p',
              role: 'command',
              simpleMeaning:
                'Shows the full commit history of a Git repository, where `-p` (**Patch**) prints the exact lines added (`+`) or deleted (`-`) in every single commit!',
              technicalMeaning: 'Displays commit history with inline unified diff patches (`-p` / `--patch`).'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod32-out-whois',
          title: 'Annotated `whois academy.lab` Output (Reading a Domain Registration Card)',
          command: 'whois academy.lab',
          contextSimple:
            '`whois` acts like looking up the public property deed for a domain name—showing when it was registered and which DNS Name Servers run it.',
          contextTechnical:
            'Parsing core fields (`Domain Name`, `Registrar`, `Creation Date`, `Name Server`) from a WHOIS query response.',
          lines: [
            {
              line: 'Domain Name: ACADEMY.LAB\nRegistrar: CyberForge Registry LLC',
              annotationSimple:
                'Shows the exact domain name and the company (`Registrar`) where the owner purchased it.',
              annotationTechnical:
                'Registry domain identifier and sponsoring ICANN/registrar entity.'
            },
            {
              line: 'Creation Date: 2024-01-15T09:00:00Z\nRegistry Expiry Date: 2027-01-15T09:00:00Z',
              annotationSimple:
                'Tells you when the domain was first created (defenders check this to spot brand-new phishing domains created 2 days ago!).',
              annotationTechnical:
                'ISO-8601 timestamps indicating domain age and registration lifecycle.'
            },
            {
              line: 'Name Server: NS1.ACADEMY.LAB\nName Server: NS2.ACADEMY.LAB',
              annotationSimple:
                'Reveals the authoritative DNS servers responsible for `academy.lab`’s phonebook records.',
              annotationTechnical:
                'Authoritative `NS` delegation records for the zone.'
            }
          ]
        },
        {
          id: 'mod32-out-dig-txt',
          title: 'Annotated `dig TXT academy.lab` Output (Spotting SPF Rules & Hidden TXT Clues)',
          command: 'dig TXT academy.lab',
          contextSimple:
            'Many CTF rooms (and real companies) store text notes inside DNS `TXT` records. Running `dig TXT <domain>` prints them in one second!',
          contextTechnical:
            'Inspecting DNS `TXT` resource records for Sender Policy Framework (`v=spf1`) declarations and custom strings.',
          lines: [
            {
              line: ';; ANSWER SECTION:\nacademy.lab.\t\t300\tIN\tTXT\t"v=spf1 include:_spf.academy.lab ~all"',
              annotationSimple:
                '`v=spf1` is an email security rule (SPF) listing which mail servers are allowed to send email for `academy.lab`.',
              annotationTechnical:
                'Sender Policy Framework (RFC 7208) `TXT` record preventing email spoofing.'
            },
            {
              line: 'academy.lab.\t\t300\tIN\tTXT\t"flag{dns_txt_osint}"',
              annotationSimple:
                'Look at the second `TXT` record: a CTF verification flag (`"flag{dns_txt_osint}"`) sitting right inside the public DNS zone!',
              annotationTechnical:
                'Secondary `TXT` record exposing an embedded verification token.'
            }
          ]
        },
        {
          id: 'mod32-out-dork',
          title: 'Annotated Google Dork Query Breakdown (`site:` + `filetype:` + `"..."` + `-exclude`)',
          command: 'site:target.edu filetype:pdf "student handbook" -archive',
          contextSimple:
            'Read this 4-part Google Dork left-to-right to see how each operator narrows down the search results with surgical precision.',
          contextTechnical:
            'Deconstructing a compound boolean search-engine dork query.',
          lines: [
            {
              line: 'site:target.edu',
              annotationSimple:
                'Filter #1: Only show pages hosted inside the `target.edu` domain (and its subdomains).',
              annotationTechnical:
                'Scopes index query strictly to the `target.edu` namespace.'
            },
            {
              line: 'filetype:pdf',
              annotationSimple:
                'Filter #2: Ignore normal HTML web pages—only return downloadable `.pdf` documents.',
              annotationTechnical:
                'Restricts results by document file extension (`.pdf`).'
            },
            {
              line: '"student handbook" -archive',
              annotationSimple:
                'Filter #3 & #4: Every PDF MUST contain the exact phrase `"student handbook"`, and any result containing the word `archive` (`-archive`) is hidden!',
              annotationTechnical:
                'Enforces exact-phrase matching (`"..."`) combined with boolean NOT exclusion (`-archive`).'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Querying DNS & Inspecting Passive OSINT Dossiers in the Terminal',
        platform: 'TryHackMe',
        scenarioSimple:
          'You are investigating `academy.lab` (`10.10.10.15`). Use the simulated terminal below (with 100% supported commands `dig`, `nslookup`, `cat`, and `grep`) to: (1) query `academy.lab` in DNS (`dig academy.lab` or `nslookup academy.lab`), (2) inspect your passive dossier and dork notes (`cat dork_cheatsheet.txt` and `cat public_osint_report.txt`), and (3) submit the flag from `public_osint_report.txt` before solving the 4 "OSINT Detective" challenges!',
        scenarioTechnical:
          'Query DNS resolution (`dig academy.lab` or `nslookup academy.lab`) and inspect passive recon artifacts (`cat public_osint_report.txt`) in `/home/cadet` to retrieve the verification flag.',
        clueToLookFor:
          'Run `dig academy.lab` (or `nslookup academy.lab`), then run `cat public_osint_report.txt` (or `grep flag public_osint_report.txt`) to capture `flag{passive_osint_and_dorking_detective_32}`!',
        numberOneMistake:
          'Putting a space after the colon in a Google Dork (typing `site: example.com` instead of `site:example.com` breaks the operator completely!), or thinking that deleting a secret in a new Git commit erases it from `git log -p`.',
        proTip:
          'When hunting for subdomains in a real CTF or bug bounty, always check `crt.sh` (`https://crt.sh/?q=target.com`) first—it is 100% passive and reveals subdomains in 2 seconds.'
      },
      lab: {
        id: 'lab-32-1',
        title: 'Micro-Lab 32: Query DNS with dig/nslookup & Inspect the Passive OSINT Report',
        scenarioSimple:
          'Warm up in the Linux terminal below before solving the 4 "OSINT Detective" challenges: (1) query `academy.lab` using `dig academy.lab` or `nslookup academy.lab`, (2) review your Google Dork reference with `cat dork_cheatsheet.txt`, and (3) inspect the leaked Git commit note inside `public_osint_report.txt` (`cat public_osint_report.txt` or `grep flag public_osint_report.txt`) to claim your flag!',
        scenarioTechnical:
          'Execute DNS queries (`dig academy.lab` / `nslookup academy.lab`) and inspect `public_osint_report.txt` using `cat` or `grep` to extract the verification flag.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-osintlab',
        flagValue: 'flag{passive_osint_and_dorking_detective_32}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-32-1',
            label: 'Query `academy.lab` in DNS (`dig academy.lab` or `nslookup academy.lab`)',
            checkCommandOrOutput: 'dig|nslookup|10.10.10.15'
          },
          {
            id: 'obj-32-2',
            label: 'Inspect the Google Dork cheatsheet or OSINT report (`cat dork_cheatsheet.txt` or `cat public_osint_report.txt`)',
            checkCommandOrOutput: 'cat dork_cheatsheet.txt|cat public_osint_report.txt|crt.sh'
          },
          {
            id: 'obj-32-3',
            label: 'Extract the flag from `public_osint_report.txt` (`grep flag public_osint_report.txt`) and submit it below',
            checkCommandOrOutput: 'flag{passive_osint_and_dorking_detective_32}'
          }
        ],
        hints: [
          'Hint 1: Run `dig academy.lab` (or `nslookup academy.lab`) to test your DNS lookup.',
          'Hint 2: Next, read your passive OSINT dossier by running `cat public_osint_report.txt`.',
          'Full Working Solution: Run `dig academy.lab`, then `cat public_osint_report.txt`. Copy `flag{passive_osint_and_dorking_detective_32}` and submit it below!'
        ],
        filesystem: MODULE_32_FILESYSTEM
      },
      quizQuestion: {
        question:
          'What is the key difference between **Passive Reconnaissance (OSINT)** and **Active Reconnaissance**?',
        options: [
          '**Passive Recon (OSINT)** gathers clues from public third-party sources (search engines, `crt.sh`, Wayback Machine, public GitHub) without sending direct scan traffic to the target server; **Active Recon** (`nmap`, `gobuster`) sends packets directly to the target',
          'Passive Recon uses Nmap `-p-`, while Active Recon uses Google search',
          'Passive Recon is illegal, while Active Recon works without an internet connection',
          'There is no difference between them'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! Passive Recon inspects public library records without touching the target’s servers, whereas Active Recon knocks directly on the target’s doors (and leaves your IP in their server logs).'
      },
      quizQuestions: [
        {
          question:
            '[OSINT Detective 1 of 4] During an authorized security audit of `acme-corp.com`, you want to check if any `.pdf` files containing the exact phrase `"internal only"` have been indexed by Google. Which Google Dork query should you type?',
          options: [
            '`site:acme-corp.com filetype:pdf "internal only"` (with NO spaces after the colons!)',
            '`nmap -sV acme-corp.com.pdf`',
            '`gobuster dir -u acme-corp.com`',
            '`site: pdf filetype: acme-corp.com`'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! `site:acme-corp.com` restricts results to that domain, `filetype:pdf` matches only PDF documents, and `"internal only"` requires that exact phrase.'
        },
        {
          question:
            '[OSINT Detective 2 of 4] Which of the following actions crosses the line from **Passive Recon (OSINT)** into **Active Recon**?',
          options: [
            'Running `gobuster dir -u http://target.com -w common.txt` (sending 4,600 HTTP requests directly to the target’s web server)',
            'Searching `crt.sh` for public HTTPS certificates belonging to `target.com`',
            'Viewing a 2024 snapshot of `target.com` on the Wayback Machine (`web.archive.org`)',
            'Using a Google Dork `site:target.com` on Google'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! Searching Google, `crt.sh`, or the Wayback Machine queries third-party public databases (Passive). Running `gobuster` or `nmap` sends thousands of packets directly to the target server (Active).'
        },
        {
          question:
            '[OSINT Detective 3 of 4] A junior developer accidentally commits an AWS API key inside `config.py` and pushes it to a public GitHub repository. Ten minutes later, they delete that line, make a new commit saying `"Removed key"`, and push again. Why is the company STILL in danger?',
          options: [
            'Because Git saves every past snapshot—anyone who clones the repo and runs `git log -p` can still see the deleted API key in the earlier commit! The key MUST be revoked and rotated immediately',
            'Because GitHub refuses to allow new commits after a key is uploaded',
            'They are NOT in danger; deleting a line in a new commit erases all old Git history automatically',
            'Because `config.py` turns into a PNG image'
          ],
          correctIndex: 0,
          explanation:
            '100% right! Deleting a secret in a newer commit only hides it from the current folder view—`git log -p` shows every historical diff. Any leaked secret must be revoked/rotated right away.'
        },
        {
          question:
            '[OSINT Detective 4 of 4] You finish learning OSINT tools (`exiftool`, Google Dorks, username search). Under strict cybersecurity ethics, when is it appropriate to use OSINT techniques?',
          options: [
            'ONLY on fictional CTF challenge personas, organizations that have given you written authorization, or your own personal/company digital footprint to improve defense—never to dox, stalk, or harass real people',
            'Whenever you are curious about a classmate’s private home address',
            'To publish real employees’ personal phone numbers on public forums',
            'Ethics only apply to Nmap, never to public data'
          ],
          correctIndex: 0,
          explanation:
            'Well said! Even though OSINT uses public data, ethical professionals strictly respect privacy, legality, and authorization—never using OSINT for doxxing or harassment.'
        },
        {
          question:
            '[Quick Check 1 — Passive vs. Active Recon] Why doesn’t a search on **Certificate Transparency (`crt.sh`)** or the **Wayback Machine** trigger an alert in the target company’s firewall logs?',
          options: [
            'Because your browser is talking only to `crt.sh` or `web.archive.org` (Passive Recon)—not sending a single packet to the target company’s servers!',
            'Because `crt.sh` hacks the target’s firewall to delete its logs',
            'Because firewalls cannot log HTTPS traffic',
            'It DOES trigger an alert on the target’s firewall'
          ],
          correctIndex: 0,
          explanation:
            'Correct! In Passive Recon, you query public third-party archives rather than the target’s own servers.'
        },
        {
          question:
            '[Quick Check 2 — Google Dork Operators] What does the Google Dork `site:example.com intitle:"index of"` search for?',
          options: [
            'Pages on `example.com` whose HTML title contains `"index of"`—which is the default title Apache and Nginx use when an open folder lists all its files publicly!',
            'Pages that have been deleted from `example.com`',
            'Only `.mp4` video files on `example.com`',
            'The WHOIS owner of `example.com`'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! `intitle:"index of"` is the classic dork for finding misconfigured "directory listing" folders on a web server.'
        },
        {
          question:
            '[Quick Check 3 — The Wayback Machine] How does the **Wayback Machine (`web.archive.org`)** help during a CTF or security assessment?',
          options: [
            'It lets you browse historical snapshots of a website from months or years ago—revealing old comments, removed pages, or forgotten endpoints',
            'It cracks SHA-256 password hashes automatically',
            'It opens an SSH tunnel to port 8080',
            'It decrypts RSA private keys'
          ],
          correctIndex: 0,
          explanation:
            'Right! Even after a website removes a page today, an older snapshot saved on the Wayback Machine often still has the clue.'
        },
        {
          question:
            '[Quick Check 4 — Certificate Transparency (`crt.sh`)] What can you discover by searching a company’s domain name on **`crt.sh`**?',
          options: [
            'A list of subdomains (like `dev.company.com` or `portal.company.com`) that appear on public SSL/HTTPS certificates issued for that domain',
            'The plaintext passwords of all Domain Admins',
            'The source code of the Linux kernel',
            'Open UDP ports on `127.0.0.1`'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! Every time a public Certificate Authority issues an HTTPS certificate for a subdomain, it is logged publicly in Certificate Transparency logs searchable on `crt.sh`.'
        },
        {
          question:
            '[Quick Check 5 — Git Commit History (`git log -p`)] In a downloaded Git repository, what does running `git log -p` show you?',
          options: [
            'Every commit in the repository’s history along with the exact patch (`-p`) showing lines added (`+`) and removed (`-`) in each commit',
            'Only the currently logged-in Linux username',
            'A list of open TCP sockets',
            'The EXIF GPS coordinates of a JPEG'
          ],
          correctIndex: 0,
          explanation:
            'Correct! `git log` lists the commits, and adding `-p` (patch) displays the line-by-line changes inside every commit.'
        },
        {
          question:
            '[Quick Check 6 — Defensive OSINT] Why should defenders and companies regularly perform **Defensive OSINT** on their own domains and GitHub accounts?',
          options: [
            'To find and fix accidentally exposed files, forgotten staging subdomains, and leaked API keys before an attacker discovers them',
            'To make their website animations run at 120 FPS',
            'To replace DNS with ARP across the internet',
            'Defensive OSINT is only useful for hardware repair'
          ],
          correctIndex: 0,
          explanation:
            '100% right! Knowing what your own public footprint looks like from the outside is one of the highest-impact steps in modern cyber defense.'
        }
      ]
    }
  ]
};
