import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_9_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'minibox_briefing.txt': {
            name: 'minibox_briefing.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=================================================================',
              'SIMULATED CTF MINI-BOX #1: "THE UNLOCKED OFFICE"',
              '=================================================================',
              'Target IP: 10.10.10.15',
              'Objective: Perform full service reconnaissance from zero knowledge',
              '           and capture the user.txt flag!',
              '',
              'Recommended 3-Step Attack Playbook:',
              '  1. Knock on doors:      nmap 10.10.10.15',
              '  2. Hunt hidden web URLs: gobuster dir -u http://10.10.10.15 -w common.txt',
              '  3. Read leaked note & grab user.txt with curl!',
              '================================================================='
            ].join('\n')
          },
          'common.txt': {
            name: 'common.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: 'index.html\nrobots.txt\nbackup_note.txt\nuser.txt\nadmin'
          },
          'user.txt': {
            name: 'user.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'officeadmin',
            content: [
              '=================================================================',
              'OFFICE SERVER USER FLAG (10.10.10.15 - /home/officeadmin/user.txt)',
              'Authenticated via leaked credentials: officeadmin : SummerOffice2026!',
              'Flag: flag{unlocked_office_minibox_conquered_09}',
              '================================================================='
            ].join('\n')
          }
        }
      }
    }
  }
};

export const STAGE3_MODULE_9: ModuleItem = {
  id: 'mod-9',
  stageId: 'stage-3',
  number: 9,
  title: 'Module 9: Service Enumeration (FTP, SSH, HTTP, SMB) & Mini-Box #1',
  summary:
    'Understand what Ports 21 (FTP), 22 (SSH), 80/443 (HTTP/S), and 139/445 (SMB) do on a Linux server, spot beginner traps, and conquer Simulated CTF Mini-Box #1 ("The Unlocked Office").',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-9-1',
      moduleId: 'mod-9',
      number: '9.1',
      title: 'Service Enumeration (FTP, SSH, HTTP, SMB) & CTF Mini-Box #1 ("The Unlocked Office")',
      subtitle:
        'How to safely inspect the 4 most famous doors in cybersecurity—and combine Nmap, Gobuster, and Curl to solve your first multi-step CTF box.',
      estimatedMinutes: 20,
      xp: 400,
      analogy: {
        objectTitle:
          'The 4 Service Doors of an Office Building: Mail Drop (21), Staff Terminal (22), Storefront (80), & Shared File Room (445)',
        simpleStory:
          'When Nmap finishes scanning a target server, you will see the same 4 door numbers again and again. Think of them as 4 rooms in an office building: **Door 21 (FTP)** is the Lobby Mail Drop Box where staff upload and download files—and sometimes forget to lock it, leaving "Anonymous" visitor login wide open! **Door 22 (SSH)** is the Armored Staff Entrance that gives a full Linux terminal—you almost NEVER break this door down by guessing passwords; instead, you find a leaked key or password inside another room and unlock Door 22 politely. **Door 80/443 (HTTP/HTTPS)** is the Public Storefront Website where developers accidentally leave hidden backup notes (`/backup_note.txt`). **Door 139/445 (SMB)** is the Office Shared Filing Cabinet where computers share folders over the network—often allowing "Guest" visitors to browse files with zero password!',
        technicalStory:
          'Post-port-discovery service enumeration targets protocol-specific misconfigurations across the four dominant CTF daemons: **FTP (TCP/21)** running `vsftpd` or `ProFTPD`, frequently misconfigured with `anonymous_enable=YES`; **SSH (TCP/22)** running OpenSSH `sshd`, which resists brute-forcing when properly configured and requires credential harvesting or private key (`id_rsa`) extraction from adjacent services; **HTTP/HTTPS (TCP/80, 443)** running Apache/Nginx, exposing unindexed backup artifacts via directory brute-forcing (`gobuster`/`ffuf`); and **SMB (TCP/139, 445)** running Samba (`smbd`) on Linux, where guest/null sessions (`map to guest = Bad User`) expose sensitive network shares to `smbclient -N`.',
        mappings: [
          {
            realWorld: 'Lobby File Drop Box (Often Left Unlocked for "Anonymous" Visitors)',
            cyberTerm: 'Port 21 — FTP (File Transfer Protocol)',
            plainMeaning:
              'A lightweight service made strictly for uploading and downloading files. Always test if the username "anonymous" (with a blank password) lets you in!'
          },
          {
            realWorld: 'Armored Staff Entrance (Needs a Stolen Password or Keycard)',
            cyberTerm: 'Port 22 — SSH (Secure Shell)',
            plainMeaning:
              'The encrypted remote terminal door. Beginners waste hours trying to guess passwords here—smart hackers hunt FTP, Web, or SMB for a leaked password first, then log into SSH.'
          },
          {
            realWorld: 'Public Storefront with Unlisted Back-Office Rooms',
            cyberTerm: 'Port 80 & 443 — HTTP / HTTPS (Web Server)',
            plainMeaning:
              'Serves web pages to browsers. Even if the front page looks boring, running `gobuster` and `curl` often uncovers hidden `.txt` or `.bak` notes left by developers.'
          },
          {
            realWorld: 'Shared Office Filing Cabinet on the Local Network',
            cyberTerm: 'Port 139 & 445 — SMB (Server Message Block / Samba)',
            plainMeaning:
              'Lets Windows and Linux computers share folders across an office network. Using `smbclient -L //IP -N` checks if any shared folder is open to guests without a password.'
          },
          {
            realWorld: 'Logging In as a Visitor Without Any Password',
            cyberTerm: 'Anonymous Login (FTP) / Null Session (SMB)',
            plainMeaning:
              'When an administrator configures a file server so anyone on the network can list and download files without typing a real password.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'How Ports 21, 22, 80, and 445 Map Directly to Linux Server Folders & Configs',
        whyItMattersSimple:
          'Beginners often think "FTP", "Web", and "SMB" live in magical separate worlds. In reality, they are just 4 background programs running on the exact same Linux computer! Even better, each service reads files from a specific Linux folder. Sometimes a file uploaded to FTP (Port 21) or SMB (Port 445) shows up right inside the website folder `/var/www/html` (Port 80)!',
        whyItMattersTechnical:
          'Every listening network socket is bound to a user-space Linux daemon configured in `/etc` and backed by a local VFS directory. Cross-service chaining—such as uploading a payload via anonymous FTP/SMB into a directory served by Apache `/var/www/html`, or retrieving an `/etc/shadow` or `id_rsa` backup from a web directory to authenticate to `sshd` on TCP/22—is a foundational TryHackMe and Hack The Box pattern.',
        topTargets: [
          {
            artifact: 'Port 21: FTP Daemon (vsftpd)',
            locationExample: '/etc/vsftpd.conf & /var/ftp/',
            hackerUse:
              'Check if `anonymous` login is enabled (`ftp anonymous@IP`). Download every file in `/var/ftp/`—admins love hiding backup notes, todo lists, and passwords here.',
            defenderFix:
              'Set `anonymous_enable=NO` in `/etc/vsftpd.conf` and replace unencrypted FTP with SFTP over Port 22.'
          },
          {
            artifact: 'Port 22: OpenSSH Daemon (sshd)',
            locationExample: '/etc/ssh/sshd_config & ~/.ssh/id_rsa',
            hackerUse:
              'Never start here unless you already found credentials or an SSH private key (`id_rsa`) from Port 21, 80, or 445. Once you find credentials, run `ssh user@IP`.',
            defenderFix:
              'Disable password logins (`PasswordAuthentication no`) and restrict root login (`PermitRootLogin no`) in `/etc/ssh/sshd_config`.'
          },
          {
            artifact: 'Port 80/443: Web Server (Apache / Nginx)',
            locationExample: '/var/www/html/ & /etc/apache2/',
            hackerUse:
              'Inspect HTML source, check `/robots.txt`, and run `gobuster` with `-x txt,bak,php` to find forgotten IT notes like `/backup_note.txt` inside `/var/www/html/`.',
            defenderFix:
              'Remove temporary notes, `.bak` files, and credential files from `/var/www/html/` before deploying to production.'
          },
          {
            artifact: 'Port 139/445: Samba File Share (smbd)',
            locationExample: '/etc/samba/smb.conf & /srv/samba/',
            hackerUse:
              'Run `smbclient -L //IP -N` (`-N` = No password) to list all shared folders, then connect with `smbclient //IP/ShareName -N` to download leaked office documents.',
            defenderFix:
              'Set `guest ok = no` in `/etc/samba/smb.conf` and require authenticated domain/local user accounts.'
          }
        ]
      },
      visualModel: {
        title: 'The Service Enumeration Playbook & Mini-Box #1 ("The Unlocked Office") Attack Chain',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 4 stages below to see how an ethical hacker inspects each open port door—and how they chain together to solve "The Unlocked Office" (`10.10.10.15`).',
        subtitleTechnical:
          'Trace multi-service reconnaissance from port discovery (`21`, `22`, `80`, `445`) to HTTP directory enumeration and credential pivoting.',
        steps: [
          {
            id: 'svc-step-1',
            label: '1. Port 21 (FTP) & Port 445 (SMB): The "Free Visitor Pass" Check',
            actor: 'FTP & SMB Enumeration',
            simpleDesc:
              'Whenever Nmap shows Port 21 (FTP) or Port 139/445 (SMB) open, your #1 question is: "Can I walk in without a password?" On FTP, test username `anonymous`. On SMB, run `smbclient -L //IP -N` (where `-N` means No Password).',
            technicalDesc:
              'Test unauthenticated file access first: Nmap’s `ftp-anon` NSE script (`-sC`) automatically checks if `USER anonymous` succeeds on TCP/21, while `smbclient -L //<IP> -N` enumerates SMB shares over an unauthenticated null session on TCP/445.',
            packetOrCommandPreview:
              '# Checking Port 21 (FTP) & Port 445 (SMB) for Guest Access:\n21/tcp   open  ftp      vsftpd 3.0.5 (Anonymous FTP login allowed)\n445/tcp  open  microsoft-ds Samba smbd 4.15.13\n\n$ smbclient -L //10.10.10.15 -N\nSharename       Type      Comment\n---------       ----      -------\nOfficeDocs      Disk      Internal IT & Staff Notes\nIPC$            IPC       IPC Service (Ignore this system channel)'
          },
          {
            id: 'svc-step-2',
            label: '2. Port 22 (SSH): Why Beginners Get Stuck Here (And How Pros Use It)',
            actor: 'SSH Strategy (TCP/22)',
            simpleDesc:
              'Beginners see `22/tcp open ssh` and immediately try to hack it directly. Stop! SSH is like a heavy bank vault door—it rarely has a magic bug. Instead, treat Port 22 as your REWARD door: you find a username and password on Port 80 or Port 21 first, then use them on Port 22!',
            technicalDesc:
              'Modern OpenSSH daemons (`OpenSSH 8.x/9.x`) have virtually zero unauthenticated remote code execution vulnerabilities. In 99% of CTFs, TCP/22 is the target for credential reuse after extracting plaintext passwords or SSH keys from HTTP, FTP, or SMB.',
            packetOrCommandPreview:
              'BEGINNER TRAP:\n  Sees Port 22 open -> Spends 2 hours guessing random passwords -> Fails.\n\nPRO CTF WORKFLOW:\n  Sees Port 22 + Port 80 open -> Enumerates Port 80 with gobuster\n  -> Finds /backup_note.txt with "officeadmin : SummerOffice2026!"\n  -> Logs in cleanly and captures user.txt!'
          },
          {
            id: 'svc-step-3',
            label: '3. Port 80 (HTTP): Hunting Hidden Notes with Gobuster & Curl',
            actor: 'Web Directory Recon (TCP/80)',
            simpleDesc:
              'On our Mini-Box target `10.10.10.15`, Nmap reveals FTP (21), SSH (22), and HTTP (80). When you run `gobuster dir -u http://10.10.10.15 -w common.txt`, Gobuster uncovers a hidden file called `/backup_note.txt` sitting right on the web server!',
            technicalDesc:
              'Running dictionary enumeration against `http://10.10.10.15` reveals HTTP 200 responses for `/backup_note.txt` and `/user.txt` that are not linked from the main `/index.html` landing page.',
            packetOrCommandPreview:
              '$ gobuster dir -u http://10.10.10.15 -w common.txt\n/index.html           (Status: 200) [Size: 380]\n/robots.txt           (Status: 200) [Size: 112]\n/backup_note.txt      (Status: 200) [Size: 294]  <-- HIDDEN IT NOTE!\n/user.txt             (Status: 200) [Size: 215]  <-- TARGET FLAG FILE!'
          },
          {
            id: 'svc-step-4',
            label: '4. Capturing user.txt on Mini-Box #1 ("The Unlocked Office")',
            actor: 'Flag Capture Chain',
            simpleDesc:
              'By fetching `curl http://10.10.10.15/backup_note.txt`, you read the IT admin’s forgotten sticky note containing the office credentials (`officeadmin : SummerOffice2026!`) and confirm the location of `user.txt`. A quick `curl http://10.10.10.15/user.txt` prints your trophy flag!',
            technicalDesc:
              'Retrieving `/backup_note.txt` via `curl` exposes plaintext credentials (`officeadmin:SummerOffice2026!`) and the `/user.txt` path, completing the full reconnaissance-to-flag chain on `10.10.10.15`.',
            packetOrCommandPreview:
              '$ curl http://10.10.10.15/backup_note.txt\n[IT Memo] Temporary FTP/Web migration credentials:\nUser: officeadmin | Pass: SummerOffice2026!\nNote: user.txt has been placed in the web root for verification.\n\n$ curl http://10.10.10.15/user.txt\nflag{unlocked_office_minibox_conquered_09}'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Scan the Target Box & Test Anonymous FTP Login (Port 21)',
          fullCommand: 'ftp anonymous@10.10.10.15',
          summarySimple:
            'Connects to Door 21 (FTP File Server) on 10.10.10.15 using the special visitor username "anonymous" to check if the admin left files unlocked.',
          summaryTechnical:
            'Initiates an interactive FTP client session to `10.10.10.15:21` authenticating as the `anonymous` user account.',
          sampleOutput:
            'Connected to 10.10.10.15.\n220 (vsFTPd 3.0.5)\n331 Please specify the password.\n230 Login successful. (Anonymous access granted!)\nftp> ls\n-rw-r--r--    1 ftp      ftp           294 Dec 08 09:00 backup_note.txt',
          tokens: [
            {
              part: 'ftp',
              role: 'command',
              simpleMeaning:
                'Launches the File Transfer Protocol client program so you can browse, download (`get`), or upload (`put`) files on Port 21.',
              technicalMeaning: 'Standard command-line client for RFC 959 File Transfer Protocol servers.'
            },
            {
              part: 'anonymous@10.10.10.15',
              role: 'argument',
              simpleMeaning:
                'Tells FTP to log in with the visitor username "anonymous" at the target building address `10.10.10.15`.',
              technicalMeaning:
                'Specifies username `anonymous` and target IPv4 host `10.10.10.15` on default TCP port 21.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'List Shared Office Folders on SMB (Port 445) Without a Password',
          fullCommand: 'smbclient -L //10.10.10.15 -N',
          summarySimple:
            'Asks Door 445 (SMB Shared Drives) on 10.10.10.15 to show a list (`-L`) of all shared office folders using No Password (`-N`).',
          summaryTechnical:
            'Queries the remote SMB/CIFS daemon on `10.10.10.15:445` for available network shares (`-L`) over an unauthenticated null session (`-N`).',
          sampleOutput:
            'Sharename       Type      Comment\n---------       ----      -------\nOfficeShare     Disk      Public Staff Documents (READABLE!)\nIPC$            IPC       IPC Service (Samba 4.15.13-Ubuntu)',
          tokens: [
            {
              part: 'smbclient',
              role: 'command',
              simpleMeaning:
                'An FTP-like Linux tool made specifically for talking to Windows and Linux SMB shared network folders.',
              technicalMeaning: 'Samba command-line client utility for accessing SMB/CIFS resources.'
            },
            {
              part: '-L //10.10.10.15',
              role: 'flag',
              simpleMeaning:
                'Stands for "List"—asks the server at `//10.10.10.15` to print out the names of every shared folder it is hosting.',
              technicalMeaning:
                'Enumerates available SMB share names exported by the target host.'
            },
            {
              part: '-N',
              role: 'flag',
              simpleMeaning:
                'Stands for "No Password"—skips the password prompt and immediately tests if Guest / Null access is allowed!',
              technicalMeaning:
                'Suppresses the password prompt and attempts an anonymous/null SMB authentication bind.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Full Multi-Service Recon Chain on Mini-Box #1 ("The Unlocked Office")',
          fullCommand: 'nmap -sC -sV 10.10.10.15 && gobuster dir -u http://10.10.10.15 -w common.txt',
          summarySimple:
            'First scans all open doors and checks for anonymous logins with Nmap (`-sC -sV`), then immediately unleashes Gobuster on Port 80 to uncover hidden backup notes and `user.txt`!',
          summaryTechnical:
            'Chains NSE default script/version scanning (`nmap -sC -sV`) with HTTP directory brute-forcing (`gobuster dir`) via the logical AND operator `&&`.',
          sampleOutput:
            'PORT   STATE SERVICE VERSION\n21/tcp open  ftp     vsftpd 3.0.5 (Anonymous FTP login allowed)\n22/tcp open  ssh     OpenSSH 8.9p1 Ubuntu\n80/tcp open  http    Apache httpd 2.4.52\n---\n[+] Gobuster Found:\n/backup_note.txt      (Status: 200) [Size: 294]\n/user.txt             (Status: 200) [Size: 215]',
          tokens: [
            {
              part: 'nmap -sC -sV 10.10.10.15',
              role: 'command',
              simpleMeaning:
                'Scans `10.10.10.15`, reads service version badges (`-sV`), and automatically checks if FTP allows anonymous login (`-sC`).',
              technicalMeaning:
                'Executes Nmap version detection and default NSE scripts against `10.10.10.15`.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the second command automatically as soon as the Nmap scan finishes.',
              technicalMeaning: 'Shell logical AND operator chaining sequential commands.'
            },
            {
              part: 'gobuster dir -u http://10.10.10.15 -w common.txt',
              role: 'command',
              simpleMeaning:
                'Rapidly tests every word in `common.txt` against the website on Port 80 to discover hidden files like `/backup_note.txt` and `/user.txt`.',
              technicalMeaning:
                'Runs Gobuster in directory enumeration mode against `http://10.10.10.15` using wordlist `common.txt`.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod9-out-1',
          title: 'Example 1: Spotting the 4 Classic CTF Doors in Nmap Output',
          command: 'nmap -sC -sV 10.10.10.15',
          contextSimple:
            'Look at how Nmap’s `-sC` and `-sV` flags give you an instant battle plan across Port 21 (FTP), Port 22 (SSH), and Port 80 (HTTP).',
          contextTechnical:
            'Annotated `nmap -sC -sV` output highlighting actionable service banners and NSE script findings.',
          lines: [
            {
              line: '21/tcp   open  ftp     vsftpd 3.0.5',
              annotationSimple:
                'Door 21 (FTP File Server) is OPEN! It is running vsftpd 3.0.5. Always check the next line to see if anonymous login works.',
              annotationTechnical:
                'TCP port 21 is open running `vsftpd 3.0.5`.'
            },
            {
              line: '| ftp-anon: Anonymous FTP login allowed (FTP code 230)',
              annotationSimple:
                'HUGE CLUE! Nmap’s `-sC` script automatically tested username `anonymous` for you and got code 230 ("Login successful")!',
              annotationTechnical:
                'NSE script `ftp-anon.nse` confirmed unauthenticated FTP access (`230 Login successful`) and lists root directory files.'
            },
            {
              line: '22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu 3ubuntu0.6',
              annotationSimple:
                'Door 22 (SSH Remote Terminal) is OPEN. Do NOT try to guess passwords here first—save this door for AFTER you find leaked credentials on Port 21 or Port 80!',
              annotationTechnical:
                'OpenSSH 8.9p1 on Ubuntu; save for post-credential-harvesting login.'
            },
            {
              line: '80/tcp   open  http    Apache httpd 2.4.52 ((Ubuntu))',
              annotationSimple:
                'Door 80 (HTTP Website) is OPEN! Your immediate next move is running `gobuster` or `curl` against `http://10.10.10.15` to hunt for hidden files.',
              annotationTechnical:
                'Apache 2.4.52 HTTP server listening on TCP/80; prime target for `gobuster` directory discovery.'
            }
          ]
        },
        {
          id: 'mod9-out-2',
          title: 'Example 2: Reading SMB Shared Folders (`smbclient -L //IP -N`)',
          command: 'smbclient -L //10.10.10.15 -N',
          contextSimple:
            'When Port 139 or 445 is open, `smbclient -L` lists the shared office folders. Beginners often get confused by `IPC$`—here is what to ignore vs what to open!',
          contextTechnical:
            'Interpreting Samba share enumeration table columns (`Sharename`, `Type`, `Comment`).',
          lines: [
            {
              line: 'Sharename       Type      Comment',
              annotationSimple:
                'Table header showing the name of each shared folder (`Sharename`) and what kind of share it is (`Disk` = real folder with files!).',
              annotationTechnical:
                'SMB share enumeration output headers returned via NetShareEnum.'
            },
            {
              line: 'print$          Disk      Printer Drivers',
              annotationSimple:
                'SKIP THIS: `print$` is just the default printer driver folder and almost never holds CTF flags.',
              annotationTechnical:
                'Default administrative printer driver share (`print$`); rarely actionable in CTFs.'
            },
            {
              line: 'OfficeBackups   Disk      IT Department Shared Drive',
              annotationSimple:
                'JACKPOT! Any custom `Disk` share name like `OfficeBackups`, `anonymous`, or `milesdyson` is where CTF creators hide passwords and SSH keys! Connect with: `smbclient //10.10.10.15/OfficeBackups -N`.',
              annotationTechnical:
                'Custom user-defined `Disk` share; mount or connect via `smbclient //<IP>/OfficeBackups -N` and download files with `get`.'
            },
            {
              line: 'IPC$            IPC       IPC Service (Samba 4.15.13-Ubuntu)',
              annotationSimple:
                'SKIP THIS: `IPC$` stands for Inter-Process Communication—it is just an internal computer chat channel, NOT a folder full of files.',
              annotationTechnical:
                'Named pipe share (`IPC$`) used for RPC inter-process communication rather than filesystem storage.'
            }
          ]
        },
        {
          id: 'mod9-out-3',
          title: 'Example 3: Solving Mini-Box #1 ("The Unlocked Office") End-to-End',
          command: 'gobuster dir -u http://10.10.10.15 -w common.txt && curl http://10.10.10.15/backup_note.txt',
          contextSimple:
            'Watch how discovering `/backup_note.txt` with Gobuster and reading it with Curl hands you the credentials and the `user.txt` flag!',
          contextTechnical:
            'Chaining HTTP directory discovery with `curl` content retrieval to extract leaked credentials and `user.txt`.',
          lines: [
            {
              line: '/backup_note.txt      (Status: 200) [Size: 294]',
              annotationSimple:
                'Gobuster found a hidden file named `/backup_note.txt` returning Status 200 OK (readable by anyone)!',
              annotationTechnical:
                'Unlinked plaintext memo discovered in the web root via dictionary fuzzing.'
            },
            {
              line: '[IT Memo] Temporary Office Migration Credentials: officeadmin / SummerOffice2026!',
              annotationSimple:
                'Inside `/backup_note.txt`, the admin left the exact username (`officeadmin`) and password (`SummerOffice2026!`) plus a note pointing to `/user.txt`!',
              annotationTechnical:
                'Credential disclosure inside `/backup_note.txt` enabling authenticated access or direct flag retrieval.'
            },
            {
              line: 'Flag: flag{unlocked_office_minibox_conquered_09}',
              annotationSimple:
                'Running `curl http://10.10.10.15/user.txt` (or logging in via SSH/FTP) reveals the final Mini-Box #1 trophy flag!',
              annotationTechnical:
                'Captured `user.txt` flag confirming full enumeration of Target `10.10.10.15`.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Basic Pentesting / Anonymous / Kenobi & Mini-Box #1',
        platform: 'TryHackMe',
        scenarioSimple:
          'In classic rooms like *Basic Pentesting* and *Anonymous*, you scan the box and see Ports 21, 22, 80, and 445 open at the same time. Beginners freeze up because they don’t know which door to try first! Follow the Golden Order: 1) Check Anonymous FTP (21) & Guest SMB (445) -> 2) Run Gobuster on HTTP (80) -> 3) Take the leaked password/key you found and log into SSH (22)!',
        scenarioTechnical:
          'Multi-service CTF boxes require prioritized enumeration from lowest-friction unauthenticated protocols (`FTP` TCP/21 anonymous bind, `SMB` TCP/445 null session, `HTTP` TCP/80 directory fuzzing) toward authenticated remote shell access (`SSH` TCP/22).',
        clueToLookFor:
          'Always check Nmap `-sC` output for `Anonymous FTP login allowed` on Port 21, custom `Disk` shares on Port 445 (`smbclient -L //IP -N`), and `.txt` or `.bak` files found by `gobuster` on Port 80.',
        numberOneMistake:
          'Seeing Port 22 (SSH) open and immediately trying to guess passwords on it, or seeing `IPC$` in `smbclient` output and wasting 20 minutes trying to download files from `IPC$` instead of the custom `Disk` share right above it!',
        proTip:
          'Inside an `ftp` or `smbclient` prompt, the two commands you need 99% of the time are `ls` (to see the files) and `get filename.txt` (to download that file onto your own Linux AttackBox so you can read it with `cat`).'
      },
      lab: {
        id: 'lab-9-1',
        title: 'Simulated CTF Mini-Box #1: "The Unlocked Office" (Target: 10.10.10.15)',
        scenarioSimple:
          'Welcome to your first complete CTF Mini-Box! Your target is "The Unlocked Office" at IP `10.10.10.15`. Step 1: Run `nmap 10.10.10.15` to discover which service doors are open (you will see FTP & HTTP). Step 2: Run `gobuster dir -u http://10.10.10.15 -w common.txt` to find hidden files on the web server. Step 3: Use `curl` to read the hidden backup note (`/backup_note.txt`) with leaked credentials and capture the `user.txt` flag (`curl http://10.10.10.15/user.txt`)!',
        scenarioTechnical:
          'Execute an end-to-end reconnaissance chain against `10.10.10.15`: perform port enumeration via `nmap 10.10.10.15`, enumerate unindexed HTTP resources using `gobuster` or `curl`, extract credentials from `/backup_note.txt`, and retrieve the `user.txt` flag.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-attackbox',
        flagValue: 'flag{unlocked_office_minibox_conquered_09}',
        xpReward: 400,
        objectives: [
          {
            id: 'obj-9-1',
            label: 'Step 1: Run `nmap 10.10.10.15` to see open FTP (21) & HTTP (80) doors',
            checkCommandOrOutput: 'nmap'
          },
          {
            id: 'obj-9-2',
            label: 'Step 2: Run `gobuster` or `curl` to find `/backup_note.txt` with credentials',
            checkCommandOrOutput: 'gobuster|backup_note.txt'
          },
          {
            id: 'obj-9-3',
            label: 'Step 3: Capture and submit the `user.txt` flag (`flag{unlocked_office_minibox_conquered_09}`)',
            checkCommandOrOutput: 'flag{unlocked_office_minibox_conquered_09}'
          }
        ],
        hints: [
          'Hint 1: Start by scanning the target machine to see which doors are open! Type `nmap 10.10.10.15` (or `nmap -sC -sV 10.10.10.15`) and press Enter. You will see FTP (Port 21), SSH (Port 22), and HTTP (Port 80) open.',
          'Hint 2: Now inspect the HTTP web server on Port 80! Type `gobuster dir -u http://10.10.10.15 -w common.txt` (or check `curl http://10.10.10.15/robots.txt`) to discover the hidden `/backup_note.txt` and `/user.txt` files.',
          'Reveal Step: Read the hidden backup note with `curl http://10.10.10.15/backup_note.txt` to uncover the leaked credentials (`officeadmin : SummerOffice2026!`), then run `curl http://10.10.10.15/user.txt` (or `ssh officeadmin@10.10.10.15`) and submit `flag{unlocked_office_minibox_conquered_09}`!'
        ],
        filesystem: MODULE_9_FILESYSTEM,
        simulatedNetwork: {
          ports: [
            {
              port: 21,
              protocol: 'tcp',
              state: 'open',
              service: 'ftp',
              version: 'vsftpd 3.0.5 (Anonymous FTP login allowed: backup_note.txt)',
              beginnerNote: 'Door 21: FTP File Server (Anonymous login open!)'
            },
            {
              port: 22,
              protocol: 'tcp',
              state: 'open',
              service: 'ssh',
              version: 'OpenSSH 8.9p1 Ubuntu 3ubuntu0.6',
              beginnerNote: 'Door 22: SSH Remote Terminal (Use leaked credentials from backup_note.txt)'
            },
            {
              port: 80,
              protocol: 'tcp',
              state: 'open',
              service: 'http',
              version: 'Apache httpd 2.4.52 ((Ubuntu) - Unlocked Office Portal)',
              beginnerNote: 'Door 80: HTTP Web Server (Enumerate with gobuster or curl!)'
            },
            {
              port: 445,
              protocol: 'tcp',
              state: 'open',
              service: 'microsoft-ds',
              version: 'Samba smbd 4.15.13-Ubuntu (Share: OfficeDocs)',
              beginnerNote: 'Door 445: SMB Network File Share'
            }
          ],
          httpRoutes: {
            '/': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.52 (Ubuntu)',
                'Content-Type': 'text/html; charset=UTF-8'
              },
              body: [
                '<!DOCTYPE html>',
                '<html>',
                '  <head><title>The Unlocked Office — Internal Staff Portal</title></head>',
                '  <body>',
                '    <h1>Welcome to The Unlocked Office Intranet (10.10.10.15)</h1>',
                '    <p>Staff Notice: Please remove any temporary backup notes from the web server before Friday.</p>',
                '    <!-- TODO: Delete /backup_note.txt once officeadmin finishes testing FTP & Web sync -->',
                '  </body>',
                '</html>'
              ].join('\n')
            },
            '/robots.txt': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.52 (Ubuntu)',
                'Content-Type': 'text/plain'
              },
              body: [
                'User-agent: *',
                'Disallow: /backup_note.txt',
                'Disallow: /user.txt'
              ].join('\n')
            },
            '/backup_note.txt': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.52 (Ubuntu)',
                'Content-Type': 'text/plain'
              },
              body: [
                '=================================================================',
                'INTERNAL IT BACKUP NOTE — DO NOT LEAVE ON PUBLIC WEB SERVER!',
                '=================================================================',
                'Server IP:       10.10.10.15 ("The Unlocked Office")',
                'Admin Account:   officeadmin',
                'Temp Password:   SummerOffice2026!',
                '',
                'Migration Checklist:',
                ' [x] Anonymous FTP enabled on Port 21 for quick file transfers',
                ' [x] Placed user.txt flag at http://10.10.10.15/user.txt',
                '     (Also accessible via ssh officeadmin@10.10.10.15 or cat user.txt)',
                '=================================================================',
                '[Next Step: Run "curl http://10.10.10.15/user.txt" to capture user.txt!]'
              ].join('\n')
            },
            '/user.txt': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.52 (Ubuntu)',
                'Content-Type': 'text/plain'
              },
              body: [
                '=================================================================',
                'CONGRATULATIONS! YOU CONQUERED CTF MINI-BOX #1 ("THE UNLOCKED OFFICE")!',
                '=================================================================',
                'Target IP: 10.10.10.15',
                'Captured User Flag: flag{unlocked_office_minibox_conquered_09}',
                '================================================================='
              ].join('\n')
            }
          },
          hiddenDirs: [
            { path: '/index.html', status: 200, size: 380 },
            { path: '/robots.txt', status: 200, size: 112 },
            { path: '/backup_note.txt', status: 200, size: 294 },
            { path: '/user.txt', status: 200, size: 215 },
            { path: '/admin', status: 403, size: 199 }
          ]
        }
      },
      quizQuestion: {
        question:
          'When you scan a TryHackMe target and see Port 21 (FTP), Port 22 (SSH), and Port 80 (HTTP) open, why is trying to guess passwords on Port 22 (SSH) almost always a beginner mistake?',
        options: [
          'Because Port 22 is only used for printing paper documents',
          'Because SSH is heavily armored against random guessing; in CTFs you almost always find leaked credentials or an SSH key inside FTP (21), HTTP (80), or SMB (445) first, and then log into Port 22 cleanly',
          'Because Linux servers cannot run SSH and HTTP at the same time',
          'Because Port 22 only works on Windows XP'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Port 22 (SSH) is your reward door, not your starting point. Always check softer doors like FTP (anonymous login), HTTP (`gobuster` hidden notes), and SMB (`smbclient -N` guest shares) first to find the key or password!'
      },
      quizQuestions: [
        {
          question:
            'Question 1 of 4: What is the #1 beginner check you should test immediately whenever Nmap shows Port 21 (FTP) is open?',
          options: [
            'Check if the server allows "Anonymous" login (username: anonymous) so you can list and download files without a password',
            'Delete your own `/etc/passwd` file',
            'Restart your web browser three times',
            'Unplug your network cable'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Anonymous FTP (`ftp anonymous@<IP>` or checking Nmap’s `-sC` `ftp-anon` script output) is one of the most common footholds in beginner TryHackMe and Hack The Box rooms.'
        },
        {
          question:
            'Question 2 of 4: When you see Port 22 (SSH), Port 80 (HTTP), and Port 445 (SMB) open on a CTF box, why should you inspect Port 80 and Port 445 BEFORE trying to log into Port 22 (SSH)?',
          options: [
            'Because Port 22 automatically deletes flags if you touch it first',
            'Because SSH (Port 22) requires valid credentials or an `id_rsa` key, which CTF creators almost always hide inside a web backup note (Port 80) or open SMB share (Port 445)',
            'Because Port 22 is a UDP postcard port that never replies',
            'Because Nmap cannot scan Port 22'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! Instead of wasting hours trying to brute-force SSH, enumerate HTTP (`gobuster`/`curl`) and SMB (`smbclient -N`) first—you will almost always find the exact username and password waiting for you.'
        },
        {
          question:
            'Question 3 of 4: What does the command `smbclient -L //10.10.10.15 -N` do when Port 139/445 (SMB) is open?',
          options: [
            'It formats the target hard drive',
            'It asks the SMB server to List (-L) all shared office folders while using No Password (-N) to test for guest/null access',
            'It changes your terminal font color to green',
            'It blocks Port 445 with a firewall'
          ],
          correctIndex: 1,
          explanation:
            'Spot on! `-L` lists all exported SMB shares on the server, and `-N` skips the password prompt to test whether guest/anonymous access is enabled.'
        },
        {
          question:
            'Question 4 of 4: When `smbclient -L //10.10.10.15 -N` prints a list of shares including `print$`, `IPC$`, and `OfficeDocs (Disk)`, which share should you connect to and inspect for flags or passwords?',
          options: [
            '`IPC$` because IPC stands for Important Password Container',
            '`print$` because flags are always stored inside printer cables',
            'The custom Disk share (`OfficeDocs`), because `IPC$` and `print$` are just built-in system/printer channels',
            'None of them—SMB shares cannot hold files'
          ],
          correctIndex: 2,
          explanation:
            'Nailed it! Beginners often get stuck trying to browse `IPC$` (which is just an internal Inter-Process Communication pipe). Always look for custom `Disk` shares like `OfficeDocs`, `backups`, or `anonymous`!'
        }
      ]
    }
  ]
};
