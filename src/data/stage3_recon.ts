import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_7_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'nmap_playbook.txt': {
            name: 'nmap_playbook.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== NMAP MASTERY PLAYBOOK ===\nTarget IP: 10.10.77.20\n1. Run a version & default script scan against the target:\n   nmap -sC -sV 10.10.77.20\n2. Or scan all 65,535 doors ignoring ping blocks:\n   nmap -Pn -p- -sV 10.10.77.20\n3. Check the banner on Port 31337 to capture the Module 7 flag!'
          },
          'initial_scan.nmap': {
            name: 'initial_scan.nmap',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '# Nmap 7.94SVN scan saved with -oN initial_scan.nmap\nHost: 10.10.77.20 (Up)\n22/tcp    open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp    open  http    nginx 1.18.0\n31337/tcp open  elite   CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})'
          }
        }
      }
    }
  }
};

const MODULE_8_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'web_recon_notes.txt': {
            name: 'web_recon_notes.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== WEB ENUMERATION CHECKLIST ===\nTarget Web Server: http://10.10.88.50\n1. Inspect HTTP headers & HTML comments:\n   curl -i http://10.10.88.50\n2. Check /robots.txt and /sitemap.xml:\n   curl http://10.10.88.50/sitemap.xml\n3. Run Gobuster with common.txt to find hidden folders:\n   gobuster dir -u http://10.10.88.50 -w common.txt\n4. Fetch the discovered /dev-backup folder with curl to grab the flag!'
          },
          'common.txt': {
            name: 'common.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: 'index.html\nrobots.txt\nsitemap.xml\nadmin\nuploads\ndev-backup'
          }
        }
      }
    }
  },
  usr: {
    name: 'usr',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      share: {
        name: 'share',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          wordlists: {
            name: 'wordlists',
            type: 'dir',
            permissions: 'drwxr-xr-x',
            owner: 'root',
            children: {
              'common.txt': {
                name: 'common.txt',
                type: 'file',
                permissions: '-rw-r--r--',
                owner: 'root',
                content: 'admin\nlogin\nuploads\nbackup\ndev-backup\nconfig.php.bak'
              }
            }
          }
        }
      }
    }
  }
};

export const STAGE3_MODULE_7: ModuleItem = {
  id: 'mod-7',
  stageId: 'stage-3',
  number: 7,
  title: 'Module 7: Nmap Mastery (Knocking on Doors)',
  summary:
    'Building-inspection analogy, decoding -sC, -sV, -p-, -p 80,443, -sU, -Pn, -oN, and reading real Nmap outputs without getting overwhelmed.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-7-1',
      moduleId: 'mod-7',
      number: '7.1',
      title: 'Nmap Mastery: Every Flag You Actually Need & How to Read Scan Output',
      subtitle:
        'Master -sC, -sV, -p-, -p 80,443, -sU, -Pn, and -oN—and learn which 3 lines of an Nmap report actually matter.',
      estimatedMinutes: 15,
      xp: 350,
      analogy: {
        objectTitle:
          'The Building Inspector’s Clipboard: Checking All 65,535 Doors, Asking Receptionists Their Name, & Writing the Report',
        simpleStory:
          'Imagine you are hired to inspect a mysterious 65,535-door hotel (`10.10.77.20`). By default, plain `nmap` is a lazy inspector who only checks the 1,000 most popular doors and leaves. To do a pro job, you hand Nmap specific instruction switches (flags): **`-p 80,443`** says "Only check Door 80 and Door 443 right now." **`-p-`** says "Check ALL 65,535 doors from top to bottom!" **`-sV`** says "When a door is open, ask the receptionist behind it what exact software and version number they are using." **`-sC`** says "Run a checklist of safe detective tests on each open door (like checking if the FTP vault allows anonymous guests)." What if the building owner turned off the front doorbell so the building pretends nobody is home? **`-Pn`** tells Nmap: "Skip the front doorbell (`ping`) and assume the building is open anyway!" Finally, **`-oN scan.txt`** writes the entire inspection report onto a saved clipboard file on your Linux hard drive!',
        technicalStory:
          'Nmap orchestrates host discovery, port scanning, service enumeration, and NSE (Nmap Scripting Engine) execution. By default, Nmap sends ICMP/ARP/TCP discovery probes and scans the top 1,000 TCP ports listed in `/usr/share/nmap/nmap-services`. Adding `-Pn` bypasses host discovery (crucial when firewalls drop ICMP Echo Requests). `-p 80,443` restricts scanning to explicit ports, whereas `-p-` expands the range to `1–65535`. `-sU` switches from TCP SYN/Connect probes to UDP datagram probes. `-sV` sends protocol-specific probes from `nmap-service-probes` to fingerprint daemon banners, `-sC` runs scripts in the `default` NSE category, and `-oN <file>` writes human-readable output to disk.',
        mappings: [
          {
            realWorld: 'Checking Only Specific Doors vs All 65,535 Doors',
            cyberTerm: '-p 80,443  vs  -p-',
            plainMeaning:
              '"-p 80,443" checks only Doors 80 and 443 in 1 second. "-p-" checks every single door from 1 to 65,535 so sneaky high ports (like 31337) cannot hide!'
          },
          {
            realWorld: 'Asking Who Works Behind the Door + Running Safe Checks',
            cyberTerm: '-sV (Service Version) & -sC (Default Scripts)',
            plainMeaning:
              '"-sV" grabs the exact software name and version (like Apache 2.4.49); "-sC" runs built-in safe detective scripts to spot easy wins.'
          },
          {
            realWorld: 'Ignoring a Broken Doorbell & Checking Doors Anyway',
            cyberTerm: '-Pn (No Ping / Treat Host as Online)',
            plainMeaning:
              'Windows servers and strict firewalls often ignore Nmap’s opening "Are you awake?" ping. "-Pn" forces Nmap to scan the ports anyway!'
          },
          {
            realWorld: 'Checking Postcard Drop-Slots Instead of Phone Lines',
            cyberTerm: '-sU (UDP Scan)',
            plainMeaning:
              'By default, Nmap only checks TCP doors. "-sU" checks UDP doors (like Door 53 DNS or Door 161 SNMP).'
          },
          {
            realWorld: 'Saving a Carbon Copy of the Inspection Report',
            cyberTerm: '-oN scan_results.txt (Output Normal)',
            plainMeaning:
              'Automatically saves your Nmap scan into a text file on Linux so you never have to waste 5 minutes re-scanning the target!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Pros Always Save Scans with `-oN` & Pipe Them in Linux',
        whyItMattersSimple:
          'Beginners run `nmap`, stare at the terminal screen, accidentally type `clear`, and lose their entire scan! Security professionals run Nmap from Linux with `-oN initial.nmap` so the results are permanently saved as a text file in their project folder. Once saved in a Linux file, you can use your Stage 2 skills (`cat`, `grep "open"`, `cut`) to search your scan results anytime without sending a single new packet to the target!',
        whyItMattersTechnical:
          'Persisting Nmap telemetry via `-oN` (normal), `-oG` (greppable), or `-oA` (all formats) decouples active network probing from local analysis. Operators store scan artifacts in structured per-target Linux directories (`~/ctf/htb-box/scans/`) and pipe them into `grep`, `cut`, or `searchsploit` to correlate daemon versions against known CVE exploits.',
        topTargets: [
          {
            artifact: 'Saved Scan Reports (-oN initial.nmap)',
            locationExample: 'nmap -sC -sV -oN initial.nmap 10.10.77.20',
            hackerUse: 'Lets you review open ports, SSH host keys, and HTTP titles offline with `cat initial.nmap` or `grep "open" initial.nmap`.',
            defenderFix: 'Blue teams run scheduled `nmap -oN` baseline scans and use Linux `diff` to alert if a new unexpected port opens overnight.'
          },
          {
            artifact: 'Firewall Ping-Blocked Hosts (-Pn)',
            locationExample: 'nmap -Pn -sV 10.10.77.20',
            hackerUse: 'Bypasses Windows Defender and CTF firewalls that drop ICMP ping packets and try to trick Nmap into saying "Host seems down."',
            defenderFix: 'Do not rely on blocking ICMP ping ("security by obscurity"); enforce strict port-level firewall rules (`ufw`/`iptables`).'
          },
          {
            artifact: 'High Uncommon Ports (-p-)',
            locationExample: 'nmap -p- --min-rate 5000 10.10.77.20',
            hackerUse: 'Finds secret web servers, backup SSH daemons, or custom CTF services hidden on ports like `8080`, `8443`, or `31337`.',
            defenderFix: 'Bind internal admin panels strictly to `127.0.0.1` (localhost) rather than `0.0.0.0` on a high port.'
          },
          {
            artifact: 'UDP Services (-sU -p 53,161)',
            locationExample: 'sudo nmap -sU -p 53,161 10.10.77.20',
            hackerUse: 'Uncovers forgotten UDP doors like SNMP (Port 161) or TFTP (Port 69) that leak full server configurations.',
            defenderFix: 'Disable unused UDP daemons and change default SNMP community strings (`public`/`private`).'
          }
        ]
      },
      visualModel: {
        title: 'The 2-Pass Nmap Strategy Every CTF Player Uses',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 4 steps below to learn how pros scan a box fast without waiting 20 minutes, how `-Pn` beats firewalls, and how UDP (`-sU`) differs from TCP.',
        subtitleTechnical:
          'Explore the two-stage reconnaissance workflow: fast all-port discovery (`-p-`) followed by targeted version/script interrogation (`-p <ports> -sC -sV -oN`).',
        steps: [
          {
            id: 'mod7-step-1',
            label: '1. Pass 1: Fast All-Doors Sweep (-p-)',
            actor: 'nmap -p- --min-rate 5000 10.10.77.20',
            simpleDesc:
              'Why is running `-sC -sV` on all 65,535 ports at once a bad idea? Because questioning 65,535 doors takes forever! Instead, Pass 1 just checks which doors are unlocked (`-p-`) at high speed (`--min-rate 5000`). In 10 seconds, it tells you: "Only Doors 22, 80, and 31337 are open!"',
            technicalDesc:
              'Decoupling port discovery from version interrogation prevents NSE/banner timeouts across 65,535 ports. Pass 1 rapidly identifies open TCP sockets.',
            packetOrCommandPreview:
              '$ nmap -p- --min-rate 5000 10.10.77.20\nPORT      STATE SERVICE\n22/tcp    open  ssh\n80/tcp    open  http\n31337/tcp open  elite'
          },
          {
            id: 'mod7-step-2',
            label: '2. Pass 2: Deep Interrogation on ONLY Open Doors (-p ... -sC -sV -oN)',
            actor: 'nmap -p 22,80,31337 -sC -sV -oN scan.txt 10.10.77.20',
            simpleDesc:
              'Now that we know ONLY Doors 22, 80, and 31337 are open, Pass 2 focuses 100% of Nmap’s detective power (`-sC -sV`) on just those 3 doors (`-p 22,80,31337`) and saves the report to a file (`-oN scan.txt`)!',
            technicalDesc:
              'Pass 2 restricts `-p` to the discovered open ports, running full service probes (`-sV`) and default NSE scripts (`-sC`) in seconds while logging to disk (`-oN`).',
            packetOrCommandPreview:
              '$ nmap -p 22,80,31337 -sC -sV -oN scan.txt 10.10.77.20\n31337/tcp open  elite  CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})'
          },
          {
            id: 'mod7-step-3',
            label: '3. When Nmap Says "Host Seems Down": The -Pn Rescue Flag',
            actor: 'nmap -Pn -sV 10.10.77.20',
            simpleDesc:
              'If you run Nmap and it stops immediately saying `Note: Host seems down. If it is really up, but blocking our ping probes, try -Pn`, do not panic! The target firewall is just ignoring Nmap’s opening ping. Add `-Pn` and Nmap will scan the doors directly!',
            technicalDesc:
              'The `-Pn` flag skips the host discovery phase altogether, treating all target IPs as online and proceeding directly to port scanning.',
            packetOrCommandPreview:
              'Without -Pn:  "Host seems down. 0 hosts up."\nWith -Pn:     $ nmap -Pn -sV 10.10.77.20  -->  Scans all ports successfully!'
          },
          {
            id: 'mod7-step-4',
            label: '4. Checking UDP Postcard Doors (-sU)',
            actor: 'sudo nmap -sU --top-ports 20 10.10.77.20',
            simpleDesc:
              'Remember TCP (phone call) vs UDP (postcard)? Normal Nmap only checks TCP doors. If a CTF box has no obvious way in on TCP, run `nmap -sU --top-ports 20` to check the top 20 UDP doors (like DNS 53, DHCP 67, TFTP 69, and SNMP 161).',
            technicalDesc:
              '`-sU` sends UDP packets to target ports. Because UDP lacks a `SYN-ACK` handshake, open ports often send no response (`open|filtered`), whereas closed ports return an ICMP Port Unreachable (Type 3, Code 3) packet.',
            packetOrCommandPreview:
              '$ sudo nmap -sU -p 53,161 10.10.77.20\nPORT    STATE SERVICE\n53/udp  open  domain\n161/udp open  snmp'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Scan Specific Web & SSH Doors + Check Versions',
          fullCommand: 'nmap -p 22,80,443 -sV 10.10.77.20',
          summarySimple:
            'Knocks ONLY on Doors 22 (SSH), 80 (HTTP), and 443 (HTTPS) and asks each open door what software version is running behind it.',
          summaryTechnical:
            'Executes a targeted TCP scan against ports 22, 80, and 443 (`-p 22,80,443`) with service version detection (`-sV`) enabled.',
          sampleOutput:
            'PORT    STATE  SERVICE VERSION\n22/tcp  open   ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp  open   http    nginx 1.18.0 (Ubuntu)\n443/tcp closed https',
          tokens: [
            {
              part: 'nmap',
              role: 'command',
              simpleMeaning: 'Launches the Network Mapper port scanner.',
              technicalMeaning: 'Invokes the `nmap` binary.'
            },
            {
              part: '-p 22,80,443',
              role: 'flag',
              simpleMeaning: 'Tells Nmap to ONLY check port numbers 22, 80, and 443 (separated by commas, no spaces) so the scan finishes in 1 second.',
              technicalMeaning: 'Restricts port specification list to TCP ports 22, 80, and 443.'
            },
            {
              part: '-sV',
              role: 'flag',
              simpleMeaning: 'Asks every open door to reveal its exact software name and version number.',
              technicalMeaning: 'Enables application-layer service/version banner probing.'
            },
            {
              part: '10.10.77.20',
              role: 'argument',
              simpleMeaning: 'The target machine IP address.',
              technicalMeaning: 'Destination IPv4 host.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'The Standard CTF Opening Scan (Scripts + Versions + Save to File)',
          fullCommand: 'nmap -sC -sV -oN initial_scan.nmap 10.10.77.20',
          summarySimple:
            'Runs default detective scripts (`-sC`), grabs software versions (`-sV`), and saves a clean copy of the entire report into `initial_scan.nmap` (`-oN`).',
          summaryTechnical:
            'Performs a top-1000 TCP scan with default NSE scripts (`-sC`) and service fingerprinting (`-sV`), writing normal output to `initial_scan.nmap` (`-oN`).',
          sampleOutput:
            'PORT      STATE SERVICE VERSION\n22/tcp    open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp    open  http    nginx 1.18.0\n|_http-title: CyberForge Staging Server\n31337/tcp open  elite   CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})',
          tokens: [
            {
              part: 'nmap',
              role: 'command',
              simpleMeaning: 'Runs the Nmap scanner.',
              technicalMeaning: 'Nmap executable.'
            },
            {
              part: '-sC',
              role: 'flag',
              simpleMeaning: 'Stands for "Script Default"—runs safe automated detective checks (like grabbing website titles, robots.txt entries, or anonymous FTP status).',
              technicalMeaning: 'Equivalent to `--script=default`; runs default-category NSE Lua scripts.'
            },
            {
              part: '-sV',
              role: 'flag',
              simpleMeaning: 'Stands for "Service Version"—identifies the exact software and version answering each open port.',
              technicalMeaning: 'Probes open ports to determine service protocol and version.'
            },
            {
              part: '-oN initial_scan.nmap',
              role: 'flag',
              simpleMeaning: 'Stands for "Output Normal"—saves the exact terminal report into a file named `initial_scan.nmap` so you can read it anytime with `cat`!',
              technicalMeaning: 'Writes standard human-readable Nmap output to the specified filename.'
            },
            {
              part: '10.10.77.20',
              role: 'argument',
              simpleMeaning: 'The target machine IP address.',
              technicalMeaning: 'Target IPv4 address.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Bypass Ping Blocks, Scan All 65,535 Doors, or Check UDP Doors',
          fullCommand: 'nmap -Pn -p- -sV 10.10.77.20 && nmap -sU -p 53,161 10.10.77.20',
          summarySimple:
            'Ignores firewall ping blocks (`-Pn`), checks all 65,535 TCP doors (`-p-`) with versions (`-sV`), and then checks UDP postcard Doors 53 and 161 (`-sU`).',
          summaryTechnical:
            'Executes a discovery-skipping (`-Pn`) full-range TCP scan (`-p-`) with version detection (`-sV`), chained with a targeted UDP scan (`-sU`) on ports 53 and 161.',
          sampleOutput:
            'PORT      STATE SERVICE VERSION\n31337/tcp open  elite   CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})\n53/udp    open  domain  ISC BIND 9.18',
          tokens: [
            {
              part: 'nmap',
              role: 'command',
              simpleMeaning: 'Starts the Nmap scanner.',
              technicalMeaning: 'Nmap command.'
            },
            {
              part: '-Pn',
              role: 'flag',
              simpleMeaning: 'Stands for "Ping No"—tells Nmap: "Do not check if the host answers a ping first; assume it is awake and scan its doors anyway!"',
              technicalMeaning: 'Disables host discovery probes (`-Pn`), scanning targets regardless of ICMP filtering.'
            },
            {
              part: '-p-',
              role: 'flag',
              simpleMeaning: 'Scans ALL 65,535 ports from 1 to 65535 instead of only the top 1,000.',
              technicalMeaning: 'Shorthand for `-p 1-65535`.'
            },
            {
              part: '-sV 10.10.77.20',
              role: 'argument',
              simpleMeaning: 'Checks versions on target IP 10.10.77.20.',
              technicalMeaning: 'Version detection flag and target host.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the UDP scan right after the TCP scan finishes.',
              technicalMeaning: 'Shell logical AND chaining operator.'
            },
            {
              part: 'nmap -sU -p 53,161 10.10.77.20',
              role: 'command',
              simpleMeaning: '"-sU" switches Nmap into UDP mode to test UDP Doors 53 (DNS) and 161 (SNMP).',
              technicalMeaning: 'Performs UDP port scanning (`-sU`) on specified ports.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod7-annot-1',
          title: 'Full Annotated Nmap Report: What Matters vs What to Ignore',
          command: 'nmap -sC -sV -Pn 10.10.77.20',
          contextSimple:
            'A real Nmap output can look intimidating! Read the line-by-line guide below to see which lines are just routine chatter (safe to ignore) and which lines are pure CTF gold.',
          contextTechnical:
            'Deconstructs a complete `-sC -sV` Nmap report into host metadata, closed-port summary, daemon version banners, and NSE script output.',
          lines: [
            {
              line: 'Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-08 09:30 UTC',
              annotationSimple: 'SAFE TO IGNORE: Just the Nmap startup timestamp banner.',
              annotationTechnical: 'Scanner version and UTC execution start header.'
            },
            {
              line: 'Host is up (0.014s latency). Not shown: 997 closed tcp ports (conn-refused)',
              annotationSimple: 'GOOD TO KNOW: Confirms the target is reachable and tells you 997 boring closed doors were hidden so your screen stays tidy.',
              annotationTechnical: 'Round-trip latency metric and aggregated count of ports returning TCP `RST`.'
            },
            {
              line: '22/tcp    open  ssh     OpenSSH 8.9p1 Ubuntu 3ubuntu0.6 (Ubuntu Linux; protocol 2.0)',
              annotationSimple: 'MATTERS (CLUE #1): Door 22 (SSH) is OPEN! Also leaks the exact OS ("Ubuntu Linux"). Wait until you find a username/password or SSH key to use this door.',
              annotationTechnical: 'OpenSSH banner disclosing Ubuntu package revision (useful for OS fingerprinting).'
            },
            {
              line: '80/tcp    open  http    nginx 1.18.0 (Ubuntu) | |_http-title: Portal | |_http-server-header: nginx/1.18.0',
              annotationSimple: 'MATTERS (CLUE #2): Door 80 (Website) is OPEN! The lines starting with "|_" are extra clues found by `-sC` scripts (the webpage title is "Portal").',
              annotationTechnical: 'HTTP daemon version and output from `http-title` and `http-server-header` NSE scripts.'
            },
            {
              line: '31337/tcp open  elite   CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})',
              annotationSimple: 'JACKPOT (CLUE #3): Any weird high-numbered port (like 8080, 9001, or 31337) is almost ALWAYS the custom vulnerable target or hidden flag!',
              annotationTechnical: 'Non-standard high TCP port returning custom service banner string.'
            },
            {
              line: 'Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel',
              annotationSimple: 'CONFIRMATION: Confirms the target is running Linux (not Windows), so Linux paths (`/var/www/html`, `/etc/passwd`) apply!',
              annotationTechnical: 'Common Platform Enumeration (CPE) string derived from service banners.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Further Nmap & HTB: Starting Point / Nibbles',
        platform: 'TryHackMe',
        scenarioSimple:
          'You start a CTF room and run plain `nmap 10.10.77.20`, or the target blocks pings. Nothing useful shows up! Then you run `nmap -Pn -p- -sV 10.10.77.20` (or inspect your saved `-oN` report) and discover a secret service running on Port `31337` whose version banner hands you the exact clue or flag!',
        scenarioTechnical:
          'Comprehensive port enumeration requires `-Pn` when ICMP is filtered and `-p-` + `-sV` to uncover services bound to non-default ports outside the top-1000 list.',
        clueToLookFor:
          'Always scan the VERSION column and the `|_` script lines underneath each open port—and never forget `-p-` when the standard top-1000 scan looks too quiet!',
        numberOneMistake:
          'Giving up when Nmap says `Host seems down` instead of immediately re-running the scan with `-Pn`, or forgetting `-sV` and missing a flag printed right inside a service banner!',
        proTip:
          'Get in the habit of adding `-oN initial_scan.nmap` to your scans so you can search your saved report anytime with `cat` or `grep`.'
      },
      lab: {
        id: 'lab-7-1',
        title: 'Micro-Lab 7: Knock on All Doors of 10.10.77.20 with Nmap & Read the Saved Report',
        scenarioSimple:
          'Your target IP is `10.10.77.20`. Step 1: Run `nmap -sC -sV 10.10.77.20` (or `nmap -Pn -p- -sV 10.10.77.20`) in the terminal to interrogate all open doors and read their version banners. Step 2: Check your saved scan file on disk using `cat initial_scan.nmap` or `grep "open" initial_scan.nmap`. Step 3: Submit the `flag{...}` revealed on Port 31337!',
        scenarioTechnical:
          'Perform service version enumeration (`nmap -sC -sV 10.10.77.20`) and inspect the saved `-oN` artifact (`initial_scan.nmap`) to extract the flag from the TCP/31337 banner.',
        targetIp: '10.10.77.20',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-recon07',
        flagValue: 'flag{nmap_door_inspector_07}',
        xpReward: 350,
        objectives: [
          {
            id: 'obj-7-1',
            label: 'Scan `10.10.77.20` with version detection (`nmap -sC -sV 10.10.77.20`)',
            checkCommandOrOutput: 'nmap'
          },
          {
            id: 'obj-7-2',
            label: 'Inspect or filter the saved report (`cat initial_scan.nmap` or `grep "open"`)',
            checkCommandOrOutput: 'initial_scan.nmap'
          },
          {
            id: 'obj-7-3',
            label: 'Submit the flag found in the Port 31337 service banner',
            checkCommandOrOutput: 'flag{nmap_door_inspector_07}'
          }
        ],
        hints: [
          'Type `nmap -sC -sV 10.10.77.20` and press Enter to scan the target doors and ask for their version banners.',
          'You can also read the saved `-oN` report in your home folder by typing `cat initial_scan.nmap`!',
          'Exact Solution: Run `nmap -sC -sV 10.10.77.20`. Look at the `31337/tcp open` line, copy `flag{nmap_door_inspector_07}`, and submit it below!'
        ],
        filesystem: MODULE_7_FILESYSTEM,
        simulatedNetwork: {
          ports: [
            {
              port: 22,
              protocol: 'tcp',
              state: 'open',
              service: 'ssh',
              version: 'OpenSSH 8.9p1 Ubuntu 3ubuntu0.6',
              beginnerNote: 'Door 22: SSH Remote Terminal'
            },
            {
              port: 80,
              protocol: 'tcp',
              state: 'open',
              service: 'http',
              version: 'nginx 1.18.0 (Ubuntu)',
              beginnerNote: 'Door 80: Main Web Server'
            },
            {
              port: 31337,
              protocol: 'tcp',
              state: 'open',
              service: 'elite',
              version: 'CyberForge Backdoor Service (Flag: flag{nmap_door_inspector_07})',
              beginnerNote: 'Door 31337: High Hidden Service Door!'
            }
          ]
        }
      },
      quizQuestion: {
        question:
          '1. What is the difference between running `nmap 10.10.77.20` (no port flag) and running `nmap -p- 10.10.77.20`?',
        options: [
          'Plain `nmap` only checks the top 1,000 most common ports, whereas `-p-` checks ALL 65,535 ports from 1 to 65,535',
          '`-p-` deletes all open ports on the target',
          'Plain `nmap` scans UDP ports only',
          'There is no difference'
        ],
        correctIndex: 0,
        explanation:
          'Spot on! Plain `nmap` only checks the top 1,000 ports—so if a CTF creator hides a service on Port `31337`, you need `-p-` to check all 65,535 doors!'
      },
      quizQuestions: [
        {
          question:
            '1. What is the difference between running `nmap 10.10.77.20` (no port flag) and running `nmap -p- 10.10.77.20`?',
          options: [
            'Plain `nmap` only checks the top 1,000 most common ports, whereas `-p-` checks ALL 65,535 ports from 1 to 65,535',
            '`-p-` deletes all open ports on the target',
            'Plain `nmap` scans UDP ports only',
            'There is no difference'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Plain `nmap` only checks the top 1,000 ports—so if a CTF creator hides a service on Port `31337`, you need `-p-` to check all 65,535 doors!'
        },
        {
          question:
            '2. If Nmap stops and tells you `"Note: Host seems down. If it is really up, but blocking our ping probes, try -Pn"`, what does adding `-Pn` do?',
          options: [
            'It turns off your own computer',
            'It skips the opening ping check and scans the target’s port doors directly, bypassing firewall ping blocks',
            'It hacks the password automatically',
            'It switches Nmap to light mode'
          ],
          correctIndex: 1,
          explanation:
            'Exactly right! Firewalls (especially on Windows servers) love to block pings. `-Pn` tells Nmap: "Assume the house is awake and knock on the doors anyway!"'
        },
        {
          question:
            '3. Why do experienced CTF players add `-oN initial_scan.nmap` to their Nmap command?',
          options: [
            'To make the target server reboot',
            'To automatically save a human-readable copy of the scan report into a file on Linux so they never lose it and can search it with `cat` or `grep`',
            'To scan 100 times faster',
            'To connect to OpenVPN'
          ],
          correctIndex: 1,
          explanation:
            'Nailed it! `-oN` ("Output Normal") saves your Nmap scan to a text file on disk so you always have a permanent record of open ports and versions.'
        },
        {
          question:
            '4. Which Nmap flag switches Nmap from checking TCP doors (phone calls) to checking UDP doors (postcards, like DNS Port 53 or SNMP Port 161)?',
          options: [
            '-sU',
            '-p 80',
            '-oN',
            '-la'
          ],
          correctIndex: 0,
          explanation:
            'Bravo! `-sU` stands for UDP Scan—essential when TCP doors look locked and a service like SNMP (`161/udp`) is waiting.'
        }
      ]
    }
  ]
};

export const STAGE3_MODULE_8: ModuleItem = {
  id: 'mod-8',
  stageId: 'stage-3',
  number: 8,
  title: 'Module 8: Web Enumeration (Finding Hidden Rooms)',
  summary:
    'HTML source comments, robots.txt & sitemap.xml, HTTP response headers, and brute-forcing hidden folders/files with gobuster & ffuf (-u, -w, -x).',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-8-1',
      moduleId: 'mod-8',
      number: '8.1',
      title: 'Web Enumeration: Uncovering Unlinked Folders & Backup Files with Gobuster & ffuf',
      subtitle:
        'Check HTML comments, robots.txt, sitemap.xml, and HTTP headers—then use Linux wordlists with gobuster and ffuf to find secret web directories.',
      estimatedMinutes: 16,
      xp: 400,
      analogy: {
        objectTitle:
          'The Hotel Floorplan Blueprint (sitemap.xml / robots.txt) & Trying Every Room Name from a Dictionary (Gobuster / ffuf)',
        simpleStory:
          'Suppose Nmap tells you Door 80 (Website) is open on `http://10.10.88.50`. When you visit the front lobby (`/`), you only see a polite "Welcome" desk with no doors or buttons. Does that mean the building only has one room? No! There could be a secret `/dev-backup` room or `/admin` office down the hall—the owner just didn’t put a sign on the wall! To find hidden rooms on a website, you do two things: First, check the public blueprints (**HTML source comments**, **`/robots.txt`**, **`/sitemap.xml`**, and **HTTP Headers**). Second, bring out a dictionary list of 5,000 common room names (called a **Wordlist**, like `common.txt`) and hand it to a high-speed robot (**`gobuster`** or **`ffuf`**). In 3 seconds, the robot tests `/admin`, `/backup`, `/uploads`, `/secret.bak` and tells you every single room that answers!',
        technicalStory:
          'Web application enumeration combines passive metadata inspection with active URI fuzzing. Passive checks inspect unrendered HTML comments (`<!-- -->`), HTTP response headers (`Server`, `X-Powered-By`, custom `X-*` headers), crawler exclusion lists (`/robots.txt`), and XML indexing trees (`/sitemap.xml`). Active enumeration uses directory/file brute-forcers (`gobuster dir` or `ffuf`) that iterate through a dictionary wordlist (`-w /usr/share/wordlists/dirb/common.txt`), appending candidate tokens and optional file extensions (`-x php,txt,bak`) to the target URL (`-u`) and filtering responses by HTTP status code (`200`, `301`, `403`).',
        mappings: [
          {
            realWorld: 'Penciled Notes Left Behind on the Wall Blueprint',
            cyberTerm: 'HTML Source Comments (<!-- TODO: ... -->)',
            plainMeaning:
              'Invisible notes developers type inside HTML code that normal browsers hide, but `curl` or Right-Click -> "View Page Source" reveals!'
          },
          {
            realWorld: '"Do Not Enter" List vs Full Building Directory Map',
            cyberTerm: '/robots.txt  &  /sitemap.xml',
            plainMeaning:
              'robots.txt lists folders the owner wants search engines to hide; sitemap.xml lists an XML map of pages on the site.'
          },
          {
            realWorld: 'A Dictionary List of 4,600 Common Secret Folder Names',
            cyberTerm: 'Wordlist (e.g., common.txt)',
            plainMeaning:
              'A plain Linux text file containing words like "admin", "backup", "uploads", and "config" that tools test one by one.'
          },
          {
            realWorld: 'High-Speed Robot Testing Every Word in the Dictionary',
            cyberTerm: 'gobuster & ffuf (Fuzz Faster U Fool)',
            plainMeaning:
              'Tools that rapidly fire HTTP requests for every word in your wordlist and report which URLs exist (Status 200, 301, or 403).'
          },
          {
            realWorld: 'Checking for File Endings (.php, .txt, .bak)',
            cyberTerm: '-x php,txt,bak (Extensions Flag)',
            plainMeaning:
              'Tells Gobuster or ffuf not just to look for folders (like /admin), but also files like /admin.php, /notes.txt, and /config.bak!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: How Website URLs Map Directly to Linux Folders (`/var/www/html`)',
        whyItMattersSimple:
          'Here is the #1 "Aha!" moment for beginners: a website is NOT a magical cloud floating in space—it is just a normal folder sitting on a Linux hard drive (usually `/var/www/html`)! When you visit `http://10.10.88.50/dev-backup/flag.txt` in your browser or with `curl`, the Linux server simply opens the file `/var/www/html/dev-backup/flag.txt` and sends it to you! And on your own Linux AttackBox, pre-made wordlists sit inside `/usr/share/wordlists/` waiting for you to pass them into `gobuster -w`.',
        whyItMattersTechnical:
          'Web servers (Apache, Nginx) map the HTTP URI path directly onto a local Linux DocumentRoot directory (commonly `/var/www/html` or `/usr/share/nginx/html`). Understanding this 1:1 mapping explains why world-readable backup files (`.env.bak`, `config.php.bak`) placed in `/var/www/html` become externally downloadable via HTTP GET requests, and why uploading a web shell into `/var/www/html/uploads/shell.php` allows triggering remote code execution via `curl http://target/uploads/shell.php`.',
        topTargets: [
          {
            artifact: 'URL-to-Linux Folder Mapping (/var/www/html)',
            locationExample: 'http://10.10.88.50/dev-backup  <-->  /var/www/html/dev-backup',
            hackerUse: 'Every folder `gobuster` discovers over HTTP corresponds to a real folder inside the target’s Linux web root!',
            defenderFix: 'Store sensitive configuration files outside the web root (e.g., `/etc/app/`) so they can never be requested via URL.'
          },
          {
            artifact: 'Linux Built-In Wordlist Library (/usr/share/wordlists/)',
            locationExample: '/usr/share/wordlists/dirb/common.txt & SecLists',
            hackerUse: 'Kali Linux and Parrot OS pre-install dozens of wordlists in `/usr/share/wordlists/` so you can run `gobuster` or `ffuf` immediately.',
            defenderFix: 'Use rate-limiting and Web Application Firewalls (WAF) to detect and throttle rapid 404 dictionary enumeration bursts.'
          },
          {
            artifact: 'Forgotten Backup Extensions (-x bak,old,txt,zip)',
            locationExample: 'gobuster dir -u http://target -w common.txt -x php,bak,txt',
            hackerUse: 'When a live `.php` file runs on the server, you cannot see its password code—but if the developer left `config.php.bak`, downloading the `.bak` file shows the raw cleartext password!',
            defenderFix: 'Configure Nginx/Apache to deny access (`403`) to all `*.bak`, `*.swp`, `*.old`, and `.git` extensions.'
          },
          {
            artifact: 'Leaky HTTP Headers & Sitemap Blueprints',
            locationExample: 'curl -i http://target & curl http://target/sitemap.xml',
            hackerUse: 'Headers like `X-Powered-By: PHP/8.1.0-dev` reveal exact vulnerable frameworks, while `sitemap.xml` lists hidden API routes.',
            defenderFix: 'Disable verbose server tokens (`server_tokens off;` in Nginx; `expose_php = Off` in `php.ini`).'
          }
        ]
      },
      visualModel: {
        title: 'The 4-Step Web Detective Checklist (Passive Clues → Wordlist Fuzzing)',
        type: 'ctf-vpn-bridge',
        subtitleSimple:
          'Click through the 4 stages below to see how you inspect a website before firing a single brute-force tool, and how `gobuster` and `ffuf` use wordlists to uncover hidden rooms.',
        subtitleTechnical:
          'Walk through passive HTTP header/DOM inspection, `/robots.txt` + `/sitemap.xml` parsing, and active wordlist fuzzing with `gobuster` and `ffuf`.',
        steps: [
          {
            id: 'mod8-step-1',
            label: '1. Passive Check A: HTTP Headers & HTML Source Comments',
            actor: 'curl -i http://10.10.88.50',
            simpleDesc:
              'Always start quietly! One single `curl -i` command shows you the server’s HTTP response headers (`Server:`, `X-Powered-By:`, `Set-Cookie:`) at the top AND the raw HTML code at the bottom—where developers often leave `<!-- comments -->` naming secret folders or usernames!',
            technicalDesc:
              '`curl -i` captures both HTTP response headers and the raw HTML DOM without executing client-side JavaScript redirects, exposing commented-out links and framework headers.',
            packetOrCommandPreview:
              '$ curl -i http://10.10.88.50\nHTTP/1.1 200 OK\nServer: nginx/1.18.0 (Ubuntu)\nX-Powered-By: PHP/8.1.2\n\n<html><!-- Note to Sarah: sitemap.xml and /dev-backup are still online --></html>'
          },
          {
            id: 'mod8-step-2',
            label: '2. Passive Check B: /robots.txt & /sitemap.xml',
            actor: 'curl http://10.10.88.50/sitemap.xml',
            simpleDesc:
              'Before running a scanner, always check two built-in public files: `/robots.txt` (what the site tells search engines NOT to index) and `/sitemap.xml` (an XML road map of pages on the website). Often a hidden portal is listed right inside `sitemap.xml`!',
            technicalDesc:
              '`/robots.txt` and `/sitemap.xml` provide zero-noise endpoint disclosure. Parsing `<loc>` tags inside `sitemap.xml` frequently reveals unlinked staging or API endpoints.',
            packetOrCommandPreview:
              '$ curl http://10.10.88.50/sitemap.xml\n<urlset>\n  <url><loc>http://10.10.88.50/index.html</loc></url>\n  <url><loc>http://10.10.88.50/dev-backup</loc></url>\n</urlset>'
          },
          {
            id: 'mod8-step-3',
            label: '3. Active Discovery: Gobuster Directory & File Mode (-u, -w, -x)',
            actor: 'gobuster dir -u http://10.10.88.50 -w common.txt -x php,bak,txt',
            simpleDesc:
              'Now bring out `gobuster`! You give it three simple pieces: `dir` (directory mode), `-u` (the target URL), and `-w` (the wordlist file of names to test). Adding `-x php,bak,txt` tells it to also test `.php`, `.bak`, and `.txt` at the end of every word!',
            technicalDesc:
              '`gobuster dir` spawns concurrent HTTP workers testing each line in `-w` (plus `-x` extensions) against `-u`, reporting non-404 status codes and response byte lengths.',
            packetOrCommandPreview:
              '$ gobuster dir -u http://10.10.88.50 -w common.txt -x php,bak,txt\n/index.html      (Status: 200) [Size: 380]\n/sitemap.xml     (Status: 200) [Size: 195]\n/admin           (Status: 403) [Size: 162]\n/dev-backup      (Status: 200) [Size: 290]'
          },
          {
            id: 'mod8-step-4',
            label: '4. Fast Fuzzing Alternative: ffuf (Replacing the Magic Word FUZZ)',
            actor: 'ffuf -u http://10.10.88.50/FUZZ -w common.txt',
            simpleDesc:
              'Another favorite tool is **`ffuf`** (Fuzz Faster U Fool). How does it work? You put the capital word **`FUZZ`** anywhere in the URL (`http://10.10.88.50/FUZZ`), and `ffuf` replaces `FUZZ` with every word from your `-w` wordlist at lightning speed!',
            technicalDesc:
              '`ffuf` substitutes the `FUZZ` keyword token at arbitrary positions in the URI, headers, or POST body with entries from `-w`, filtering output via `-mc` / `-fc` status code matchers.',
            packetOrCommandPreview:
              '$ ffuf -u http://10.10.88.50/FUZZ -w common.txt\nindex.html        [Status: 200, Size: 380]\ndev-backup        [Status: 200, Size: 290]'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Inspect HTTP Headers, HTML Comments & Sitemap Blueprints',
          fullCommand: 'curl -i http://10.10.88.50 && curl http://10.10.88.50/sitemap.xml',
          summarySimple:
            'Fetches the website front page (including hidden HTTP headers and HTML comments) and then fetches `/sitemap.xml` to see the site’s XML page directory.',
          summaryTechnical:
            'Issues sequential HTTP GET requests via `curl` to inspect response headers/DOM (`-i`) on `/` and parse endpoint `<loc>` entries in `/sitemap.xml`.',
          sampleOutput:
            'HTTP/1.1 200 OK\nServer: nginx/1.18.0\nX-Powered-By: PHP/8.1.2\n<!-- Dev Note: check sitemap.xml -->\n<url><loc>http://10.10.88.50/dev-backup</loc></url>',
          tokens: [
            {
              part: 'curl -i',
              role: 'command',
              simpleMeaning: 'Fetches a web URL in the terminal and includes (`-i`) the hidden HTTP response headers at the top.',
              technicalMeaning: 'Transfers URL payload to `stdout` including protocol headers.'
            },
            {
              part: 'http://10.10.88.50',
              role: 'argument',
              simpleMeaning: 'The target web server URL.',
              technicalMeaning: 'Target root HTTP URI.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the second `curl` command right after the first one finishes.',
              technicalMeaning: 'Logical AND operator.'
            },
            {
              part: 'curl http://10.10.88.50/sitemap.xml',
              role: 'command',
              simpleMeaning: 'Requests `/sitemap.xml`—a file websites use to list their pages for search engines, which often leaks hidden folders!',
              technicalMeaning: 'Fetches the XML sitemap specification from the web root.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Find Hidden Web Directories & Backup Files with Gobuster (-u, -w, -x)',
          fullCommand: 'gobuster dir -u http://10.10.88.50 -w common.txt -x php,bak,txt',
          summarySimple:
            'Uses Gobuster in directory mode (`dir`) against `http://10.10.88.50` (`-u`), testing every word in `common.txt` (`-w`) plus `.php`, `.bak`, and `.txt` file endings (`-x`).',
          summaryTechnical:
            'Executes Gobuster directory/file enumeration against target URI `-u` using dictionary `-w common.txt` expanded with suffix extensions `-x php,bak,txt`.',
          sampleOutput:
            '/index.html           (Status: 200) [Size: 380]\n/sitemap.xml          (Status: 200) [Size: 195]\n/admin                (Status: 403) [Size: 162]\n/dev-backup           (Status: 200) [Size: 290]',
          tokens: [
            {
              part: 'gobuster dir',
              role: 'command',
              simpleMeaning: 'Launches Gobuster in "Directory & File Mode" to hunt for hidden web paths.',
              technicalMeaning: 'Invokes Gobuster with the `dir` subcommand.'
            },
            {
              part: '-u http://10.10.88.50',
              role: 'flag',
              simpleMeaning: 'Stands for "URL"—tells Gobuster the web address of the target server.',
              technicalMeaning: 'Target base URL parameter.'
            },
            {
              part: '-w common.txt',
              role: 'flag',
              simpleMeaning: 'Stands for "Wordlist"—points to the dictionary text file (`common.txt`) full of folder names to test.',
              technicalMeaning: 'Path to the local Linux wordlist file.'
            },
            {
              part: '-x php,bak,txt',
              role: 'flag',
              simpleMeaning: 'Stands for "Extensions"—tells Gobuster to also try adding `.php`, `.bak`, and `.txt` to every word in the wordlist!',
              technicalMeaning: 'Comma-separated list of file extensions appended to each wordlist candidate.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Fuzz Hidden Paths with ffuf Using the FUZZ Keyword',
          fullCommand: 'ffuf -u http://10.10.88.50/FUZZ -w /usr/share/wordlists/common.txt',
          summarySimple:
            'Runs the ultra-fast `ffuf` fuzzer, replacing the word `FUZZ` at the end of the URL with every single word inside `/usr/share/wordlists/common.txt`!',
          summaryTechnical:
            'Executes `ffuf` substituting the `FUZZ` placeholder in `-u` with tokens from the system wordlist `/usr/share/wordlists/common.txt`.',
          sampleOutput:
            'index.html              [Status: 200, Size: 380, Words: 42]\nsitemap.xml             [Status: 200, Size: 195, Words: 18]\ndev-backup              [Status: 200, Size: 290, Words: 31]',
          tokens: [
            {
              part: 'ffuf',
              role: 'command',
              simpleMeaning: 'Stands for "Fuzz Faster U Fool"—a lightning-fast web fuzzer loved by CTF players.',
              technicalMeaning: 'Fast web fuzzer written in Go.'
            },
            {
              part: '-u http://10.10.88.50/FUZZ',
              role: 'flag',
              simpleMeaning: 'The target URL—notice the capital word `FUZZ`! That marks the exact spot where `ffuf` plugs in each word from the wordlist.',
              technicalMeaning: 'Target URL containing the `FUZZ` injection marker.'
            },
            {
              part: '-w /usr/share/wordlists/common.txt',
              role: 'flag',
              simpleMeaning: 'An Absolute Path to the Linux system wordlist inside `/usr/share/wordlists/`.',
              technicalMeaning: 'Wordlist file path argument.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod8-annot-1',
          title: 'Walkthrough 1: Spotting Clues Inside HTTP Headers & HTML Source',
          command: 'curl -i http://10.10.88.50',
          contextSimple:
            'Every line in `curl -i` tells a story about the Linux server behind the website. Here is how to read it like a pro.',
          contextTechnical:
            'Analyzes HTTP response headers and raw HTML body for technology stack disclosure and developer comments.',
          lines: [
            {
              line: 'Server: nginx/1.18.0 (Ubuntu)',
              annotationSimple: 'Tells us the web server software (`nginx 1.18.0`) AND the operating system (`Ubuntu Linux`).',
              annotationTechnical: 'HTTP `Server` response header banner.'
            },
            {
              line: 'X-Powered-By: PHP/8.1.2',
              annotationSimple: 'Crucial clue! Tells us the website uses `.php` files—so when we run `gobuster`, we should definitely add `-x php,bak`!',
              annotationTechnical: 'Application runtime header indicating PHP backend processing—informing `-x php` extension fuzzing.'
            },
            {
              line: '<!-- TODO: Remove /dev-backup and sitemap.xml before production -->',
              annotationSimple: 'HTML Comment (`<!-- -->`): Invisible in a normal browser view, but `curl` exposes the exact path `/dev-backup`!',
              annotationTechnical: 'Unstripped HTML developer comment disclosing internal URI paths.'
            }
          ]
        },
        {
          id: 'mod8-annot-2',
          title: 'Walkthrough 2: Reading Gobuster Results & Mapping URLs to `/var/www/html`',
          command: 'gobuster dir -u http://10.10.88.50 -w common.txt',
          contextSimple:
            'Look at the Status Code (`200`, `403`) and Size (`[Size: ...]`) next to each discovered path, and see where that file actually lives on the Linux server.',
          contextTechnical:
            'Interprets HTTP status codes and Content-Length metrics from directory brute-forcing and maps URIs to the Linux DocumentRoot.',
          lines: [
            {
              line: '/admin                (Status: 403) [Size: 162]',
              annotationSimple: 'Status 403 (Forbidden): Maps to `/var/www/html/admin`. It exists, it is just locked right now.',
              annotationTechnical: 'Directory exists on disk (`/var/www/html/admin`), but Nginx/Apache directory listing or ACL denies access.'
            },
            {
              line: '/sitemap.xml          (Status: 200) [Size: 195]',
              annotationSimple: 'Status 200 (OK): Maps to `/var/www/html/sitemap.xml`. Readable! Always fetch it with `curl`.',
              annotationTechnical: 'Publicly accessible XML sitemap file.'
            },
            {
              line: '/dev-backup           (Status: 200) [Size: 290]',
              annotationSimple: 'JACKPOT! Status 200 (OK): Maps to `/var/www/html/dev-backup`. Visit `http://10.10.88.50/dev-backup` immediately!',
              annotationTechnical: 'Accessible unlinked backup endpoint returning 290 bytes.'
            }
          ]
        },
        {
          id: 'mod8-annot-3',
          title: 'Walkthrough 3: How `/sitemap.xml` & `.bak` Backup Files Leak Secrets',
          command: 'curl http://10.10.88.50/dev-backup',
          contextSimple:
            'Once `gobuster` or `/sitemap.xml` reveals `/dev-backup`, fetching it with `curl` dumps the leaked developer backup note and flag!',
          contextTechnical:
            'Retrieves the cleartext response payload from the unlinked `/dev-backup` URI.',
          lines: [
            {
              line: '=== DEVELOPER STAGING BACKUP (/var/www/html/dev-backup) ===',
              annotationSimple: 'Confirms this URL is reading directly from the Linux `/var/www/html/dev-backup` folder!',
              annotationTechnical: 'DocumentRoot path confirmation.'
            },
            {
              line: 'Backup Flag: flag{web_room_hunter_gobuster_08}',
              annotationSimple: 'Captured flag inside the unlinked web directory!',
              annotationTechnical: 'Target flag artifact.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Gobuster / Vulnversity & HTB: SwagShop / Jerry',
        platform: 'TryHackMe',
        scenarioSimple:
          'In over 80% of beginner TryHackMe and Hack The Box rooms, Port 80 is open and the homepage looks completely useless. The moment you run `curl -i`, check `/robots.txt` and `/sitemap.xml`, and launch `gobuster dir -u http://<IP> -w common.txt -x php,bak,txt`, the hidden `/dev-backup` or `/uploads` room pops right out!',
        scenarioTechnical:
          'Web directory and extension fuzzing is the primary bridge between initial port discovery (`80/tcp`, `443/tcp`, `8080/tcp`) and vulnerability discovery (file upload forms, leaked `.bak` source code, exposed `/admin` panels).',
        clueToLookFor:
          'Always check `X-Powered-By` in `curl -i` first so you know which file extensions (`-x php`, `-x py`, `-x txt,bak`) to feed into `gobuster`!',
        numberOneMistake:
          'Only scanning for folder names without `-x php,bak,txt` and missing critical files like `config.php.bak` or `notes.txt`, or forgetting to check `/sitemap.xml` alongside `/robots.txt`.',
        proTip:
          'When `gobuster` finds a folder like `/dev-backup` (Status 200 or 301), you can even run a SECOND `gobuster` scan inside that folder: `gobuster dir -u http://10.10.88.50/dev-backup/ -w common.txt`!'
      },
      lab: {
        id: 'lab-8-1',
        title: 'Micro-Lab 8: Enumerate http://10.10.88.50 with curl & gobuster to Uncover /dev-backup',
        scenarioSimple:
          'Target web server `http://10.10.88.50` is live! Step 1: Inspect the homepage headers and HTML comments with `curl -i http://10.10.88.50` (or check `curl http://10.10.88.50/sitemap.xml`). Step 2: Run `gobuster dir -u http://10.10.88.50 -w common.txt` to brute-force hidden folders. Step 3: Fetch the discovered `/dev-backup` room using `curl http://10.10.88.50/dev-backup` and submit the `flag{...}`!',
        scenarioTechnical:
          'Perform passive and active web enumeration against `http://10.10.88.50` using `curl -i`, `/sitemap.xml`, and `gobuster dir -u http://10.10.88.50 -w common.txt`, then retrieve the flag from `/dev-backup`.',
        targetIp: '10.10.88.50',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-webrecon08',
        flagValue: 'flag{web_room_hunter_gobuster_08}',
        xpReward: 400,
        objectives: [
          {
            id: 'obj-8-1',
            label: 'Inspect headers/comments or sitemap (`curl -i http://10.10.88.50` or `/sitemap.xml`)',
            checkCommandOrOutput: 'curl'
          },
          {
            id: 'obj-8-2',
            label: 'Discover hidden paths with `gobuster dir -u http://10.10.88.50 -w common.txt`',
            checkCommandOrOutput: 'gobuster|sitemap.xml'
          },
          {
            id: 'obj-8-3',
            label: 'Fetch `/dev-backup` (`curl http://10.10.88.50/dev-backup`) & submit flag',
            checkCommandOrOutput: 'flag{web_room_hunter_gobuster_08}'
          }
        ],
        hints: [
          'Start by checking the homepage headers and comments: type `curl -i http://10.10.88.50` or check `curl http://10.10.88.50/sitemap.xml`.',
          'Now run Gobuster to test every word in `common.txt`: type `gobuster dir -u http://10.10.88.50 -w common.txt` and press Enter.',
          'Exact Solution: Type `curl http://10.10.88.50/dev-backup` to read the hidden backup page, then paste `flag{web_room_hunter_gobuster_08}` into the flag box!'
        ],
        filesystem: MODULE_8_FILESYSTEM,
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
              version: 'nginx 1.18.0 (Ubuntu)',
              beginnerNote: 'Door 80: Target Web Server'
            }
          ],
          httpRoutes: {
            '/': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)',
                'X-Powered-By': 'PHP/8.1.2',
                'Set-Cookie': 'cf_visitor=true; Path=/'
              },
              body: '<html>\n  <head><title>CyberForge Logistics</title></head>\n  <body>\n    <h1>CyberForge Logistics</h1>\n    <p>Under construction.</p>\n    <!-- TODO (Sarah): sitemap.xml is live, and remember to lock /dev-backup before Friday -->\n  </body>\n</html>'
            },
            '/index.html': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)'
              },
              body: '<html><body><h1>CyberForge Logistics</h1><!-- Check /sitemap.xml --></body></html>'
            },
            '/robots.txt': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)'
              },
              body: 'User-agent: *\nDisallow: /admin\nSitemap: http://10.10.88.50/sitemap.xml'
            },
            '/sitemap.xml': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)',
                'Content-Type': 'application/xml'
              },
              body: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset>\n  <url><loc>http://10.10.88.50/index.html</loc></url>\n  <url><loc>http://10.10.88.50/dev-backup</loc></url>\n</urlset>'
            },
            '/admin': {
              status: 403,
              statusText: 'Forbidden',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)'
              },
              body: '403 Forbidden: Admin panel locked.'
            },
            '/dev-backup': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'nginx/1.18.0 (Ubuntu)'
              },
              body: '=== DEVELOPER STAGING BACKUP (/var/www/html/dev-backup) ===\nNice web enumeration! You checked headers/sitemap and used Gobuster to uncover this hidden room.\n\nCaptured Flag:\nflag{web_room_hunter_gobuster_08}'
            }
          },
          hiddenDirs: [
            { path: '/index.html', status: 200, size: 380 },
            { path: '/robots.txt', status: 200, size: 88 },
            { path: '/sitemap.xml', status: 200, size: 195 },
            { path: '/admin', status: 403, size: 162 },
            { path: '/dev-backup', status: 200, size: 290 }
          ]
        }
      },
      quizQuestion: {
        question:
          '1. In a `gobuster` or `ffuf` command, what is a "wordlist" (`-w common.txt`)?',
        options: [
          'A list of Wi-Fi routers in your neighborhood',
          'A plain text file containing thousands of common folder and file names (like `admin`, `backup`, `uploads`) that the tool tests against the target website one by one',
          'A virus that deletes the website',
          'An encrypted password manager'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! A wordlist (`-w`) is simply a dictionary file of common names that `gobuster` or `ffuf` tries against the website to see which hidden rooms respond!'
      },
      quizQuestions: [
        {
          question:
            '1. In a `gobuster` or `ffuf` command, what is a "wordlist" (`-w common.txt`)?',
          options: [
            'A list of Wi-Fi routers in your neighborhood',
            'A plain text file containing thousands of common folder and file names (like `admin`, `backup`, `uploads`) that the tool tests against the target website one by one',
            'A virus that deletes the website',
            'An encrypted password manager'
          ],
          correctIndex: 1,
          explanation:
            'Spot on! A wordlist (`-w`) is simply a dictionary file of common names that `gobuster` or `ffuf` tries against the website to see which hidden rooms respond!'
        },
        {
          question:
            '2. What does adding `-x php,bak,txt` to `gobuster dir -u http://target -w common.txt -x php,bak,txt` do?',
          options: [
            'It blocks `.php`, `.bak`, and `.txt` files from loading',
            'It tells Gobuster to also test adding `.php`, `.bak`, and `.txt` file extensions onto the end of every word in the wordlist (catching files like `config.php.bak`!)',
            'It shuts down the server after 3 tries',
            'It exports the report as a PDF'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! Without `-x`, Gobuster only checks bare words like `/config`. With `-x php,bak,txt`, it also checks `/config.php`, `/config.bak`, and `/config.txt`!'
        },
        {
          question:
            '3. How does the URL `http://10.10.88.50/dev-backup/notes.txt` usually map to the target Linux server’s hard drive?',
          options: [
            'It maps directly to a file inside the Linux web root folder, such as `/var/www/html/dev-backup/notes.txt`',
            'It maps to the Windows Registry',
            'Websites are not stored in folders',
            'It maps to `/bin/bash`'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! Every web URL path maps straight into the Linux server’s web root folder (usually `/var/www/html/`).'
        },
        {
          question:
            '4. In `ffuf -u http://10.10.88.50/FUZZ -w common.txt`, why do you type the capital word `FUZZ` at the end of the URL?',
          options: [
            'Because every website has a folder named FUZZ',
            'Because `FUZZ` is the placeholder marker telling `ffuf` the exact spot where it should plug in each word from the wordlist',
            'To turn on encrypted HTTPS mode',
            'To slow down the scan'
          ],
          correctIndex: 1,
          explanation:
            'Bravo! Wherever you place the word `FUZZ`, `ffuf` swaps it out with every line from your `-w` wordlist at lightning speed.'
        }
      ]
    }
  ]
};
