import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_33_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'incident_triage.log': {
            name: 'incident_triage.log',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              'Dec 10 08:10:01 soc-node sshd[1901]: Failed password for root from 198.51.100.42 port 51200 ssh2\nDec 10 08:10:03 soc-node sshd[1902]: Failed password for root from 198.51.100.42 port 51201 ssh2\nDec 10 08:10:05 soc-node sshd[1903]: Failed password for root from 198.51.100.42 port 51202 ssh2\nDec 10 08:10:09 soc-node sshd[1904]: Failed password for admin from 203.0.113.17 port 44110 ssh2\nDec 10 08:11:15 soc-node edr-agent[2010]: [IOC_ALERT] Suspicious binary /tmp/update.sh SHA256=e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855 MITRE=T1059.004\nDec 10 08:11:20 soc-node edr-agent[2011]: [CTI_VERIFIED_FLAG] Top Attacker IP: 198.51.100.42 | Flag: flag{cti_pyramid_of_pain_and_mitre_33}'
          },
          'cti_playbook.txt': {
            name: 'cti_playbook.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== SOC ANALYST CTI TRIAGE PLAYBOOK ===\n1. Inspect the incident log:      cat incident_triage.log\n2. Filter failed SSH logins:      grep "Failed password" incident_triage.log\n3. Count & rank duplicate lines:  grep "Failed password" incident_triage.log | sort | uniq -c | sort -nr\n4. Extract the verified CTI flag: grep "flag{" incident_triage.log'
          }
        }
      }
    }
  }
};

export const STAGE11_MODULE_33: ModuleItem = {
  id: 'mod-33',
  stageId: 'stage-11',
  number: 33,
  title: 'Module 33: Cyber Threat Intelligence Basics (IOCs, Pyramid of Pain, MITRE ATT&CK & CVEs)',
  summary:
    'Think like a Threat Intelligence & SOC analyst: inspect the 4 core IOC types safely (VirusTotal, AbuseIPDB, URLhaus), climb David Bianco’s Pyramid of Pain from Hash Values to TTPs, separate MITRE ATT&CK Tactics ("Why") from Techniques ("How"), and prioritize CVEs/CVSS scores by real-world exposure.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-33-1',
      moduleId: 'mod-33',
      number: '33.1',
      title: 'Cyber Threat Intelligence Basics: IOCs, Pyramid of Pain, MITRE ATT&CK & CVEs',
      subtitle:
        'Use weather-radar threat intelligence to spot attacker footprints (IOCs), target their behavior (TTPs) at the top of the Pyramid of Pain, and prioritize CVEs calmly.',
      estimatedMinutes: 24,
      xp: 300,
      analogy: {
        objectTitle: 'Weather Radar + Neighborhood Watch: Locking the Right Doors Before the Storm Hits',
        simpleStory:
          '**Cyber Threat Intelligence (CTI)** is like combining a weather radar with a neighborhood watch. Instead of sitting in the dark waiting for a burglar to break a window, defenders share and study the burglar’s known footprints (**IOCs**, or Indicators of Compromise), the tools in their backpack, and their favorite break-in habits (**TTPs**, or Tactics, Techniques, and Procedures). By reading the global burglar encyclopedia (**MITRE ATT&CK**) and checking official recall notices for weak door locks (**CVEs**), you know exactly which doors to reinforce first!',
        technicalStory:
          '**Cyber Threat Intelligence (CTI)** operationalizes evidence-based knowledge regarding adversary **Indicators of Compromise (IOCs)**, **Tactics, Techniques, and Procedures (TTPs)** cataloged in the **MITRE ATT&CK** matrix, and software vulnerabilities tracked via **CVE** identifiers and **CVSS** severity metrics to drive proactive detection engineering and risk-based patching.',
        mappings: [
          {
            realWorld: 'Muddy Bootprints & Getaway Car License Plates',
            cyberTerm: 'IOCs (Indicators of Compromise)',
            plainMeaning:
              'Technical clues left behind by an attack: malicious **File Hashes** (`SHA-256`/`MD5`), bad **IP Addresses**, **Domain Names**, and **Suspicious URLs**.'
          },
          {
            realWorld: 'How Hard It Is for a Burglar to Change Their Disguise vs. Their Habits',
            cyberTerm: 'The Pyramid of Pain (Hashes at Bottom -> TTPs at Top)',
            plainMeaning:
              'Shows that blocking a file hash takes an attacker 1 second to bypass, whereas detecting their core behavior (TTPs) stops them cold.'
          },
          {
            realWorld: 'Global Encyclopedia of Every Known Burglar Goal & Trick',
            cyberTerm: 'MITRE ATT&CK Framework (Tactics vs. Techniques)',
            plainMeaning:
              '**Tactic** = the attacker’s Goal ("Why", like *Privilege Escalation*); **Technique** = the exact Method ("How", like `T1059` running a script).'
          },
          {
            realWorld: 'Official Safety Recall ID Number + 0-to-10 Danger Score',
            cyberTerm: 'CVE (`CVE-2024-12345`) & CVSS Score (`0.0 – 10.0`)',
            plainMeaning:
              'CVE is the universal ID tag for a known software bug; CVSS scores its severity from Low (`0.1–3.9`) to Critical (`9.0–10.0`).'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'How Blue Teamers Extract IOCs & Match CVEs Right Inside the Linux Terminal',
        whyItMattersSimple:
          'Threat Intelligence starts right on your Linux command line! When a Blue Teamer spots a strange file in `/tmp`, they run `sha256sum /tmp/update.sh` (Module 30!) to get its 64-character fingerprint and paste that hash into **VirusTotal**. When someone hammers SSH, they pipe `/var/log/auth.log` through `grep`, `sort`, and `uniq -c` (Module 5 & 21!) to rank the top attacking IPs and look them up on **AbuseIPDB**. And when `nmap -sV` (Module 7!) reveals `Apache 2.4.49`, they check that exact version against **CVE** databases to patch exposed servers first.',
        whyItMattersTechnical:
          'Linux CLI utilities form the front line of host and network IOC extraction: `sha256sum`/`md5sum` generate file digests for threat-feed lookups, log pipelines (`grep | awk | sort | uniq -c | sort -nr`) aggregate attacking IPv4 indicators from `/var/log/auth.log`, and service banners from `nmap -sV` or `dpkg -l` map directly to NVD CVE advisories.',
        topTargets: [
          {
            artifact: 'Suspicious Binaries & Scripts in `/tmp` or `/dev/shm`',
            locationExample: 'sha256sum /tmp/update.sh',
            hackerUse:
              'Attackers drop staging scripts or compiled binaries into world-writable `/tmp` during post-exploitation.',
            defenderFix:
              'Hash unknown binaries with `sha256sum` and search the hash on VirusTotal (never upload confidential company documents!).'
          },
          {
            artifact: 'Top Brute-Force Attacker IPs in `/var/log/auth.log`',
            locationExample: 'grep "Failed password" /var/log/auth.log | sort | uniq -c | sort -nr',
            hackerUse:
              'Automated botnets spray thousands of SSH login attempts across internet-facing port 22.',
            defenderFix:
              'Extract top offending IPs, check their reputation on AbuseIPDB/whois, and block them automatically with `ufw` or `fail2ban`.'
          },
          {
            artifact: 'Outdated Service Banners Exposed on `0.0.0.0`',
            locationExample: 'nmap -sV 10.10.10.15  -->  Apache httpd 2.4.49',
            hackerUse:
              'Search the exact service version (`Apache 2.4.49`) for public CVE exploits (`CVE-2021-41773`).',
            defenderFix:
              'Prioritize patching Critical/High CVEs on internet-facing services first (`apt update && apt upgrade`).'
          }
        ]
      },
      visualModel: {
        title: 'IOCs & Safety Rules, The Pyramid of Pain, MITRE ATT&CK & Reading CVEs/CVSS',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 4 cards below to master Indicators of Compromise (IOCs), the 6 levels of the Pyramid of Pain, MITRE ATT&CK Tactics vs. Techniques, and CVE/CVSS prioritization.',
        subtitleTechnical:
          'Comprehensive CTI reference covering atomic/computed/behavioral indicators, David Bianco’s Pyramid of Pain, MITRE ATT&CK taxonomy, and CVSS v3.1 risk contextualization.',
        steps: [
          {
            id: 'step-33-1',
            actor: 'Step 1 · Indicators of Compromise (IOCs)',
            label: 'The 4 Core IOC Types & 2 Golden VirusTotal Safety Rules',
            simpleDesc:
              '**Indicators of Compromise (IOCs)** are the digital footprints left behind when an attacker touches a system. The 4 core IOCs every beginner checks are: **(1) File Hashes** (`SHA-256` or `MD5` fingerprints of malicious files), **(2) IP Addresses** (`198.51.100.42`), **(3) Domain Names** (`evil-login.net`), and **(4) Suspicious URLs**. Defenders look up IOCs on free reputation databases like **VirusTotal** (hashes/URLs), **AbuseIPDB** (bad IPs), and **URLhaus** (malware links). Memorize two golden safety rules: **(a) NEVER click or visit a suspicious URL directly** in your normal browser, and **(b) NEVER upload private company or HR files to public VirusTotal**—because any file uploaded to VirusTotal can be downloaded by paid subscribers worldwide! Search by the `sha256sum` hash instead.',
            technicalDesc:
              'IOCs encompass atomic indicators (IPv4/IPv6 addresses, FQDNs, URIs) and computed indicators (`SHA-256`, `MD5` file digests). Operational security (OPSEC) requires querying public multi-engine sandboxes (VirusTotal) by cryptographic hash rather than uploading proprietary documents that could leak sensitive data to third parties.',
            packetOrCommandPreview:
              '=== THE 4 CORE IOC TYPES & WHERE DEFENDERS CHECK THEM ===\n1. File Hashes (SHA-256 / MD5) -> Search the hash string on VirusTotal (virustotal.com)\n2. IP Addresses                -> Check abuse reports on AbuseIPDB (abuseipdb.com) & whois\n3. Domain Names                -> Check WHOIS age, DNS records, and VirusTotal\n4. Suspicious URLs             -> Check on URLhaus (urlhaus.abuse.ch) or VirusTotal\n\n[!] GOLDEN SAFETY RULE #1: NEVER click a suspicious link directly on your machine!\n[!] GOLDEN SAFETY RULE #2: NEVER upload private/confidential company files to public VirusTotal (search by SHA-256 hash instead!).'
          },
          {
            id: 'step-33-2',
            actor: 'Step 2 · The Pyramid of Pain',
            label: 'From Trivial (Hash Values at Bottom) to Tough! (TTPs at the Very Top)',
            simpleDesc:
              'Created by security researcher David Bianco, the **Pyramid of Pain** shows how much pain you cause an attacker when you detect and block different types of clues—reading from bottom to top: At the very bottom (**Trivial**) sit **Hash Values**: if you block a malware file’s SHA-256 hash, the attacker just adds one extra space to their script and gets a brand-new hash in 1 second! One step up (**Easy**) are **IP Addresses** (they switch VPNs in 30 seconds), then **Domain Names** (**Simple**), **Network/Host Artifacts** (**Annoying**), and **Tools** (**Challenging**). At the very top (**Tough!**) sit **TTPs (Tactics, Techniques, and Procedures)**—the attacker’s actual behavior! When you detect *how* an attacker behaves (like "any web server spawning `/bin/bash`"), they have to rebuild their entire playbook from scratch.',
            technicalDesc:
              'The Pyramid of Pain ranks indicator durability against adversary evasion cost. Low-level atomic/computed indicators (Hashes, IPs, Domains) have near-zero rotation cost, whereas behavioral detections targeting **TTPs** force adversaries to re-engineer their core tradecraft.',
            packetOrCommandPreview:
              '=== THE PYRAMID OF PAIN (BOTTOM TO TOP) ===\n                    /\\ \n                   /  \\        6. TTPs (Tough!)          -> Attacker\'s behavior & playbook (MITRE ATT&CK)\n                  /----\\       5. Tools (Challenging)    -> Blocking/detecting their custom hacking software\n                 /------\\      4. Artifacts (Annoying)   -> Weird User-Agents, /tmp paths, registry keys\n                /--------\\     3. Domain Names (Simple)  -> Buying & registering a new domain name\n               /----------\\    2. IP Addresses (Easy)    -> Switching to a new cloud server or VPN IP\n              /------------\\   1. Hash Values (Trivial)  -> Changing 1 byte creates a totally new SHA-256 hash!'
          },
          {
            id: 'step-33-3',
            actor: 'Step 3 · MITRE ATT&CK in 60 Seconds',
            label: 'The Global Encyclopedia of Attacker Behavior: Tactic ("Why") vs. Technique ("How")',
            simpleDesc:
              '**MITRE ATT&CK** is a free public chart used by every Red Team and Blue Team on Earth to describe attacker behavior (**TTPs**) using the exact same language. Its columns and rows separate two simple ideas: a **Tactic is the "Why"** (the attacker’s big-picture goal at that stage of the break-in, like *Initial Access*, *Persistence*, or *Privilege Escalation*), and a **Technique is the "How"** (the specific method they use to achieve that goal, labeled with a `T-number` like `T1059` Command and Scripting Interpreter or `T1548` Abuse Elevation Control Mechanism such as `sudo`/SUID from Module 13!).',
            technicalDesc:
              'The MITRE ATT&CK matrix organizes adversary tradecraft across column headers representing **Tactics** (tactical objectives from *Reconnaissance* and *Initial Access* through *Privilege Escalation* and *Exfiltration*) and cells representing **Techniques** (`Txxxx`) and **Sub-Techniques** (`Txxxx.xxx`).',
            packetOrCommandPreview:
              '=== MITRE ATT&CK: TACTIC ("THE WHY") vs. TECHNIQUE ("THE HOW") ===\n• TACTIC (The Column Header / "WHY" Goal):\n  Examples: Initial Access  |  Execution  |  Persistence  |  Privilege Escalation  |  Credential Access\n\n• TECHNIQUE (The T-Number Cell / "HOW" Method):\n  - T1059     : Command and Scripting Interpreter (e.g., T1059.004 Unix Shell / Bash scripts)\n  - T1548     : Abuse Elevation Control Mechanism (e.g., SUID binaries & sudo -l from Module 13!)\n  - T1110     : Brute Force (e.g., repeated SSH "Failed password" attempts in /var/log/auth.log)'
          },
          {
            id: 'step-33-4',
            actor: 'Step 4 · Reading CVEs & CVSS Scores Without Panic',
            label: 'Decoding `CVE-2024-12345`, Severity Ranges (`0.1` to `10.0`) & Real-World Exposure',
            simpleDesc:
              'When a security bug is discovered in popular software (like Apache, OpenSSH, or Windows), it gets an official ID tag called a **CVE (Common Vulnerabilities and Exposures)** formatted as `CVE-YEAR-NUMBER` (like `CVE-2024-12345`). Alongside the CVE sits a **CVSS (Common Vulnerability Scoring System)** danger score from `0.0` to `10.0`: **Low (`0.1–3.9`)**, **Medium (`4.0–6.9`)**, **High (`7.0–8.9`)**, and **Critical (`9.0–10.0`)**. Smart defenders never look at the CVSS number alone—they check **exposure**: a `9.8 Critical` bug on your public internet web server (`0.0.0.0:443`) is an immediate drop-everything emergency, whereas the same `9.8` bug on an unplugged test printer in a locked closet is much lower risk!',
            technicalDesc:
              'CVE identifiers standardize vulnerability tracking across vendors, while CVSS v3.1/v4.0 base scores (`0.0–10.0`) quantify technical exploitability and impact. Effective vulnerability management combines CVSS severity with asset exposure (internet-facing vs. air-gapped) and active exploitation status (CISA KEV).',
            packetOrCommandPreview:
              '=== DECODING A CVE ID & CVSS SEVERITY SCALE ===\nID Format : CVE-2024-12345   (CVE + Year Discovered + Unique Serial Number)\n\nCVSS SCORE RANGE     SEVERITY RATING     REAL-WORLD PRIORITIZATION RULE\n-----------------------------------------------------------------------------------------------\n0.1 - 3.9            LOW                 Patch during routine maintenance.\n4.0 - 6.9            MEDIUM              Schedule patch; review compensating controls.\n7.0 - 8.9            HIGH                High priority—especially if reachable over the network.\n9.0 - 10.0           CRITICAL            Drop-everything emergency if exposed to the internet!'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Calculate SHA-256 & MD5 File Hash IOCs to Search on VirusTotal (`sha256sum` & `md5sum`)',
          fullCommand: 'sha256sum /tmp/suspicious.bin && md5sum /tmp/suspicious.bin',
          summarySimple:
            'Generates both the 64-character SHA-256 hash fingerprint and the 32-character MD5 hash fingerprint of `/tmp/suspicious.bin` so you can safely search those hashes on VirusTotal without uploading any private files.',
          summaryTechnical:
            'Computes cryptographic SHA-256 and MD5 file digests (`sha256sum`, `md5sum`) for computed-IOC threat intelligence lookups.',
          sampleOutput:
            'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  /tmp/suspicious.bin\nd41d8cd98f00b204e9800998ecf8427e  /tmp/suspicious.bin',
          tokens: [
            {
              part: 'sha256sum',
              role: 'command',
              simpleMeaning:
                'Calculates the 64-character SHA-256 fingerprint of a file—the gold-standard file hash IOC used by VirusTotal and EDR tools.',
              technicalMeaning: 'GNU coreutil computing 256-bit SHA-2 digests.'
            },
            {
              part: '/tmp/suspicious.bin',
              role: 'argument',
              simpleMeaning:
                'The unknown binary file discovered inside `/tmp` that we want to fingerprint.',
              technicalMeaning: 'Target file path.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs `md5sum` right after `sha256sum` finishes.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'md5sum',
              role: 'command',
              simpleMeaning:
                'Calculates the older 32-character MD5 hash fingerprint (still listed alongside SHA-256 in many older threat reports).',
              technicalMeaning: 'GNU coreutil computing 128-bit MD5 digests.'
            },
            {
              part: '/tmp/suspicious.bin',
              role: 'argument',
              simpleMeaning:
                'The same suspicious file being hashed with MD5.',
              technicalMeaning: 'Target file path.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Filter Linux Auth Logs for Brute-Force Attempts (`grep`) & Check IP Ownership (`whois`)',
          fullCommand: 'grep "Failed password" /var/log/auth.log && whois 198.51.100.42',
          summarySimple:
            'Pulls every failed SSH password attempt out of `/var/log/auth.log` to reveal the attacker’s IP address (`198.51.100.42`), and then runs `whois` on that IP to see which network provider or country owns it.',
          summaryTechnical:
            'Filters `/var/log/auth.log` for `sshd` authentication failures (`MITRE T1110 Brute Force`) and queries Regional Internet Registry (RIR) ASN/netblock ownership via `whois`.',
          sampleOutput:
            'Dec 10 08:10:01 soc-node sshd[1901]: Failed password for root from 198.51.100.42 port 51200 ssh2\n\nNetRange:       198.51.100.0 - 198.51.100.255\nCIDR:           198.51.100.0/24\nOrgName:        Example Cloud Hosting Provider',
          tokens: [
            {
              part: 'grep "Failed password"',
              role: 'command',
              simpleMeaning:
                'Searches a log file and prints ONLY lines containing the exact phrase `"Failed password"`.',
              technicalMeaning: 'Pattern-matching filter targeting OpenSSH authentication failure events.'
            },
            {
              part: '/var/log/auth.log',
              role: 'argument',
              simpleMeaning:
                'The Linux authentication log file where every SSH login and `sudo` command is recorded (Module 21!).',
              technicalMeaning: 'Debian/Ubuntu system authentication log path.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs `whois` on the suspicious IP address next.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'whois 198.51.100.42',
              role: 'command',
              simpleMeaning:
                'Looks up the public internet registration record for IP address `198.51.100.42` (showing which ISP or cloud host owns that IP block).',
              technicalMeaning: 'Queries RIR (ARIN/RIPE/APNIC) WHOIS databases for IP netblock attribution.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Rank Top Brute-Force Attacker IPs with a Linux SOC Pipeline (`grep | sort | uniq -c | sort -nr`)',
          fullCommand: 'grep "Failed password" /var/log/auth.log | sort | uniq -c | sort -nr',
          summarySimple:
            'Grabs all failed login lines (`grep`), sorts identical lines together (`sort`), counts how many times each attacker hit the server (`uniq -c`), and ranks the heaviest attackers at the very top (`sort -nr`)!',
          summaryTechnical:
            'Aggregates and ranks authentication failure frequency by piping `grep` matches through lexicographical `sort`, run-length counting (`uniq -c`), and reverse numeric sorting (`sort -nr`).',
          sampleOutput:
            '    142 198.51.100.42\n     38 203.0.113.17\n      4 10.10.10.5',
          tokens: [
            {
              part: 'grep "Failed password" /var/log/auth.log',
              role: 'command',
              simpleMeaning:
                'Extracts all failed SSH login lines from the authentication log.',
              technicalMeaning: 'Filters log lines matching `"Failed password"`.'
            },
            {
              part: '| sort',
              role: 'operator',
              simpleMeaning:
                'Sorts the matching lines alphabetically so identical entries stand right next to each other (required before running `uniq`!).',
              technicalMeaning: 'Orders input lines lexicographically.'
            },
            {
              part: '| uniq -c',
              role: 'flag',
              simpleMeaning:
                'Merges duplicate lines and prints a **Count (`-c`)** in front of each one showing how many times it appeared!',
              technicalMeaning: 'Collapses adjacent duplicate lines and prefixes occurrence counts (`-c`).'
            },
            {
              part: '| sort -nr',
              role: 'flag',
              simpleMeaning:
                'Sorts the counted results **Numerically (`-n`)** in **Reverse (`-r`)** order—putting the #1 noisy attacker IP right at the top of the list!',
              technicalMeaning: 'Sorts numerically (`-n`) in descending/reverse order (`-r`).'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod33-out-sha256',
          title: 'Annotated `sha256sum /tmp/update.sh` Output (Extracting a File Hash IOC)',
          command: 'sha256sum /tmp/update.sh',
          contextSimple:
            'When you find an unfamiliar script or binary in `/tmp`, hashing it with `sha256sum` gives you a safe 64-character string to search on VirusTotal.',
          contextTechnical:
            'Generating a SHA-256 file digest for threat-intelligence lookup.',
          lines: [
            {
              line: '$ sha256sum /tmp/update.sh',
              annotationSimple:
                'Reads the bytes inside `/tmp/update.sh` without executing the dangerous script!',
              annotationTechnical:
                'Computes the SHA-256 digest of `/tmp/update.sh` safely without invoking execution.'
            },
            {
              line: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  /tmp/update.sh',
              annotationSimple:
                'The 64-character hex string on the left is your **File Hash IOC** (note: in the Pyramid of Pain, hashes sit at the bottom as *Trivial* because changing 1 character in `update.sh` changes this entire hash!).',
              annotationTechnical:
                '64-hex-character SHA-256 digest followed by the target file path.'
            }
          ]
        },
        {
          id: 'mod33-out-soc-pipeline',
          title: 'Annotated Linux Auth Log IOC Extraction Pipeline (`grep | awk | sort | uniq -c | sort -nr | head`)',
          command: 'grep "Failed password" /var/log/auth.log | awk \'{print $11}\' | sort | uniq -c | sort -nr | head -n 3',
          contextSimple:
            'Look how a 6-stage Linux pipe turns 10,000 messy log lines into a clean top-3 leaderboard of attacking IP addresses in 0.1 seconds!',
          contextTechnical:
            'Extracting and ranking source IPv4 IOCs from OpenSSH authentication failure logs.',
          lines: [
            {
              line: '   142 198.51.100.42',
              annotationSimple:
                ' Attacker #1: IP address `198.51.100.42` failed to guess our SSH password **142 times**! This is our top IP IOC to check on AbuseIPDB and block in `ufw`.',
              annotationTechnical:
                'Top offending IPv4 indicator (`198.51.100.42`) with 142 failed SSH authentication events (`MITRE T1110.001`).'
            },
            {
              line: '    38 203.0.113.17',
              annotationSimple:
                'Attacker #2: IP address `203.0.113.17` tried 38 failed passwords.',
              annotationTechnical:
                'Secondary external IPv4 indicator with 38 failed attempts.'
            },
            {
              line: '     4 10.10.10.5',
              annotationSimple:
                'Notice `10.10.10.5` is a private internal IP (Module 23!) with only 4 failures—likely an internal coworker who mistyped their password rather than an internet botnet.',
              annotationTechnical:
                'Low-frequency RFC 1918 internal IP (`10.10.10.5`) distinguished from high-volume external brute-force activity.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Triaging Incident Logs for IOCs, MITRE Techniques & Flags',
        platform: 'TryHackMe',
        scenarioSimple:
          'You are on duty at the SOC desk and find `incident_triage.log` and `cti_playbook.txt` in `/home/cadet`. Use the simulated terminal below (with 100% supported commands `cat`, `grep`, `sort`, `uniq -c`, and `ls`) to: (1) inspect `incident_triage.log` (`cat incident_triage.log`), (2) filter the failed SSH login lines (`grep "Failed password" incident_triage.log`), and (3) extract the CTI verification flag (`grep "flag{" incident_triage.log`) before completing the 4 "SOC Analyst Triage" challenges!',
        scenarioTechnical:
          'Analyze `incident_triage.log` using `cat`, `grep "Failed password" incident_triage.log`, and `sort | uniq -c` to identify the top brute-force IPv4 indicator (`198.51.100.42`), SHA-256 file hash IOC, MITRE technique (`T1059.004`), and verification flag.',
        clueToLookFor:
          'Run `cat incident_triage.log` or `grep "Failed password" incident_triage.log` to spot the top attacker IP (`198.51.100.42`), and submit `flag{cti_pyramid_of_pain_and_mitre_33}`!',
        numberOneMistake:
          'Uploading a confidential company document or `.env` file directly to public VirusTotal (where external subscribers can download it!) instead of running `sha256sum` locally and searching ONLY the hash!',
        proTip:
          'When reading MITRE ATT&CK IDs in security alerts, remember: **Tactic = "Why"** (the column goal, like *Execution* or *Privilege Escalation*), and **Technique = "How"** (the `T-number`, like `T1059.004` Unix Shell).'
      },
      lab: {
        id: 'lab-33-1',
        title: 'Micro-Lab 33: Triage incident_triage.log for Attacker IP IOCs, Hashes & MITRE Alerts',
        scenarioSimple:
          'Complete your final curriculum Micro-Lab in the terminal below using supported Linux commands (`cat`, `grep`, `sort`, `uniq`, `ls`): (1) read your playbook or incident log (`cat cti_playbook.txt` or `cat incident_triage.log`), (2) filter the failed login attempts with `grep "Failed password" incident_triage.log`, and (3) grab the verification flag (`grep "flag{" incident_triage.log`) and submit it below!',
        scenarioTechnical:
          'Triage `incident_triage.log` using `cat` and `grep` (and optionally `sort | uniq -c`) to extract the brute-force IPv4 IOC (`198.51.100.42`), SHA-256 hash indicator, and verification flag.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-soclabs',
        flagValue: 'flag{cti_pyramid_of_pain_and_mitre_33}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-33-1',
            label: 'Inspect the SOC incident log or playbook (`cat incident_triage.log` or `cat cti_playbook.txt`)',
            checkCommandOrOutput: 'cat incident_triage.log|cat cti_playbook.txt|T1059.004'
          },
          {
            id: 'obj-33-2',
            label: 'Filter for failed SSH logins (`grep "Failed password" incident_triage.log`)',
            checkCommandOrOutput: 'grep|198.51.100.42'
          },
          {
            id: 'obj-33-3',
            label: 'Extract the CTI verification flag (`flag{cti_pyramid_of_pain_and_mitre_33}`) and submit it below',
            checkCommandOrOutput: 'flag{cti_pyramid_of_pain_and_mitre_33}'
          }
        ],
        hints: [
          'Hint 1: Type `cat incident_triage.log` to read all 6 lines of the SOC incident log.',
          'Hint 2: Filter for the SSH brute-force attempts by running `grep "Failed password" incident_triage.log`.',
          'Full Working Solution: Run `cat incident_triage.log`, then `grep "Failed password" incident_triage.log`. Copy `flag{cti_pyramid_of_pain_and_mitre_33}` from the last line of the log and submit it below!'
        ],
        filesystem: MODULE_33_FILESYSTEM
      },
      quizQuestion: {
        question:
          'In David Bianco’s **Pyramid of Pain**, why do **Hash Values** (`SHA-256` / `MD5`) sit at the very bottom (*Trivial*), while **TTPs (Tactics, Techniques, and Procedures)** sit at the very top (*Tough!*)?',
        options: [
          'Because an attacker can change 1 byte of a file to get a brand-new hash in 1 second, whereas detecting their core behavior (TTPs) forces them to reinvent how they attack from scratch!',
          'Because SHA-256 hashes are illegal to block in firewalls',
          'Because TTPs are just IPv4 addresses written in hexadecimal',
          'Because Hash Values are harder to change than TTPs'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! Re-hashing a file by adding one blank comment line takes an attacker zero effort (*Trivial*), whereas catching their behavioral **TTPs** at the top of the Pyramid of Pain stops their entire playbook.'
      },
      quizQuestions: [
        {
          question:
            '[SOC Analyst Triage 1 of 4] You block an attacker’s C2 server IP (`198.51.100.42`) and block their malware script’s SHA-256 hash, but 10 minutes later they attack again from a new VPN IP with a slightly modified script that still spawns `/bin/bash` from Apache. Which level of the **Pyramid of Pain** should your detection rule target to stop them even when they change IPs and file hashes?',
          options: [
            'The top of the pyramid: **TTPs (Tactics, Techniques, and Procedures)**—write a behavioral rule alerting whenever Apache (`www-data`) spawns `/bin/bash`!',
            'Only the bottom of the pyramid: keep blocking MD5 hashes one by one',
            'Only the MAC address of your own laptop',
            'Rename `/var/log/auth.log`'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! While hashes (*Trivial*) and IPs (*Easy*) change in seconds, the attacker’s behavior (**TTP**: web server spawning a shell) stays the same—giving you a durable, high-pain detection!'
        },
        {
          question:
            '[SOC Analyst Triage 2 of 4] An employee receives a strange internal spreadsheet named `Q4_Executive_Payroll_Confidential.xlsx` and asks if you should upload the file directly to public **VirusTotal** to check if it is safe. What should you do instead, and why?',
          options: [
            'Do NOT upload the confidential file to public VirusTotal (because uploaded files can be viewed/downloaded by external subscribers)! Instead, run `sha256sum` on the file locally and search ONLY the hash string on VirusTotal',
            'Upload the confidential payroll file to 5 different public websites immediately',
            'Double-click the spreadsheet and enable all macros on your main admin laptop',
            'Email the spreadsheet to everyone in the company to ask if it opens'
          ],
          correctIndex: 0,
          explanation:
            'Golden OPSEC rule! Public VirusTotal shares uploaded files with its global intelligence community. Always search by the file’s `SHA-256` hash (`sha256sum`) or use an isolated internal sandbox for confidential documents.'
        },
        {
          question:
            '[SOC Analyst Triage 3 of 4] An alert fires in your SOC dashboard reading: `MITRE ATT&CK — Privilege Escalation: T1548.001 (Setuid and Setgid)`. In MITRE ATT&CK, which part is the **Tactic ("The Why")** and which part is the **Technique ("The How")**?',
          options: [
            '**Privilege Escalation** is the **Tactic** (the attacker’s goal / "Why"), and **`T1548.001` (Setuid and Setgid)** is the **Technique / Sub-Technique** (the specific method / "How")',
            '`T1548.001` is a CVE number, and Privilege Escalation is an IP address',
            'Both are MD5 file hashes',
            'Privilege Escalation is the Technique, and `T1548.001` is the firewall port'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! In MITRE ATT&CK, the **Tactic** is the overarching goal (*Privilege Escalation*), and the **Technique** (`T1548.001`) is the specific mechanism used to achieve it (abusing SUID binaries from Module 13!).'
        },
        {
          question:
            '[SOC Analyst Triage 4 of 4] Your vulnerability scanner reports two bugs:\n• **Bug A:** `CVE-2024-11111` (CVSS `9.8 Critical`) on an offline test raspberry pi unplugged from all networks.\n• **Bug B:** `CVE-2024-22222` (CVSS `8.8 High`) on your company’s main public login server (`0.0.0.0:443`) actively being scanned on the internet.\nWhich one should your team patch FIRST?',
          options: [
            '**Bug B first**, because even though `8.8 High` is slightly lower than `9.8`, Bug B sits on an **internet-exposed** production server where attackers can actually reach it right now!',
            'Bug A first, because 9.8 is higher than 8.8 regardless of whether the device is unplugged',
            'Neither—CVSS scores under 10.0 never need patching',
            'Unplug the production web server forever'
          ],
          correctIndex: 0,
          explanation:
            'Real-world security wisdom! A CVSS score measures theoretical severity, but real risk depends on **exposure**—an actively exposed `8.8 High` on your public web server always takes priority over an offline lab toy.'
        },
        {
          question:
            '[Quick Check 1 — What Is an IOC?] What does **IOC** stand for, and what are the 4 most common examples?',
          options: [
            '**Indicator of Compromise** — digital footprints of an attack such as malicious **File Hashes** (`SHA-256`/`MD5`), **IP Addresses**, **Domain Names**, and **Suspicious URLs**',
            'Internal Operating Computer — a type of CPU fan',
            'Input Output Cable — an Ethernet wire',
            'Internet Open Certificate — a public HTTPS key'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Indicators of Compromise (IOCs) are the observable technical artifacts defenders use to detect and scope intrusions.'
        },
        {
          question:
            '[Quick Check 2 — Order of the Pyramid of Pain] Put the 6 layers of the **Pyramid of Pain** in order from the bottom (*Trivial* for attackers to change) to the top (*Tough!* for attackers to change):',
          options: [
            '1. Hash Values (Bottom/Trivial) -> 2. IP Addresses -> 3. Domain Names -> 4. Network/Host Artifacts -> 5. Tools -> 6. **TTPs** (Top/Tough!)',
            '1. TTPs (Bottom) -> 2. Tools -> 3. Domains -> 4. IPs -> 5. Hashes (Top)',
            '1. Ports -> 2. Cables -> 3. Routers -> 4. Switches',
            'All 6 layers are equally easy to change'
          ],
          correctIndex: 0,
          explanation:
            'Memorize that climb from bottom to top: **Hashes** (Trivial) -> **IPs** (Easy) -> **Domains** (Simple) -> **Artifacts** (Annoying) -> **Tools** (Challenging) -> **TTPs** (Tough!).'
        },
        {
          question:
            '[Quick Check 3 — Checking IOCs Safely] Which free community databases do defenders use to look up suspicious **file hashes**, **IP addresses**, and **malware URLs** safely?',
          options: [
            '**VirusTotal** (for file hashes, domains, and URLs), **AbuseIPDB** (for checking reported attacker IPs), and **URLhaus** (for tracking malware distribution URLs)',
            'Only `/etc/fstab` and `nano`',
            'Only `chmod` and `chown`',
            'By clicking every link directly in an unpatched browser'
          ],
          correctIndex: 0,
          explanation:
            'Right! VirusTotal, AbuseIPDB, and URLhaus are three of the most widely used free threat-intelligence lookup tools in the world.'
        },
        {
          question:
            '[Quick Check 4 — MITRE ATT&CK Tactic vs. Technique] In the **MITRE ATT&CK** framework, what is the difference between a **Tactic** and a **Technique**?',
          options: [
            'A **Tactic** is the **"Why"** (the attacker’s high-level goal, like *Initial Access* or *Persistence*); a **Technique** is the **"How"** (the specific action/method with a `T-number` like `T1059`)',
            'A Tactic is for Blue Teams, and a Technique is only for Windows',
            'A Tactic is a SHA-256 hash, and a Technique is an IPv4 address',
            'There is no difference'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! **Tactic = Why (Goal)**; **Technique = How (Method `Txxxx`)**.'
        },
        {
          question:
            '[Quick Check 5 — What Does CVE Stand For?] What is a **CVE** (such as `CVE-2024-12345`)?',
          options: [
            '**Common Vulnerabilities and Exposures** — the standardized public ID tag assigned to a known cybersecurity flaw in a software product',
            'Central Virtual Ethernet — a type of VPN tunnel',
            'Command Vim Editor — a terminal shortcut',
            'Certified Virus Encryption — a ransomware key'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! A CVE ID (`CVE-YEAR-NUMBER`) gives security teams around the world one universal reference tag for a specific software vulnerability.'
        },
        {
          question:
            '[Quick Check 6 — Reading CVSS Scores] On the **CVSS** `0.0` to `10.0` severity scale, what score range represents a **Critical** vulnerability?',
          options: [
            '`9.0 – 10.0` (**Critical** — while `0.1–3.9` is Low, `4.0–6.9` is Medium, and `7.0–8.9` is High)',
            '`1.0 – 2.0`',
            '`100 – 500`',
            '`0.0`'
          ],
          correctIndex: 0,
          explanation:
            '100% right! `9.0 – 10.0` is **Critical** on the CVSS scale—and pairing that score with real-world network exposure tells you exactly what to patch first.'
        }
      ]
    }
  ]
};
