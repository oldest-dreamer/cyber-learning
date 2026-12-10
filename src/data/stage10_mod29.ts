import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_29_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'dc_enum_notes.txt': {
            name: 'dc_enum_notes.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== ACTIVE DIRECTORY RECON NOTES (DC01.CORP.LOCAL) ===\nTarget IP: 10.10.10.30\nDomain Name: corp.local\nDomain Controller FQDN: dc01.corp.local\n\nSignature DC Open Ports:\n- 53/tcp  (DNS)\n- 88/tcp  (Kerberos - #1 Domain Controller Giveaway!)\n- 135/tcp (MSRPC)\n- 389/tcp (LDAP Directory Phonebook)\n- 445/tcp (SMB File Shares: SYSVOL & NETLOGON)\n\nVerification Flag:\nflag{active_directory_kerberos_dc_29}'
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
      hosts: {
        name: 'hosts',
        type: 'file',
        permissions: '-rw-r--r--',
        owner: 'root',
        content:
          '127.0.0.1\tlocalhost\n10.10.10.30\tdc01.corp.local\tcorp.local'
      }
    }
  }
};

export const STAGE10_MODULE_29: ModuleItem = {
  id: 'mod-29',
  stageId: 'stage-10',
  number: 29,
  title: 'Module 29: Active Directory Basics',
  summary:
    'Understand how corporate Windows networks work: Domains, Domain Controllers (DC), Users/Groups/OUs, Group Policy Objects (GPO), Kerberos TGT vs TGS tickets, spotting a DC on Nmap (Port 88/389/445), and core offensive/defensive AD security concepts.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-29-1',
      moduleId: 'mod-29',
      number: '29.1',
      title: 'Active Directory Basics',
      subtitle:
        'Map the corporate headquarters of Windows networks: Domain Controllers, Kerberos wristband tickets, Nmap DC signature ports, and securing Domain Admins.',
      estimatedMinutes: 24,
      xp: 300,
      analogy: {
        objectTitle: 'The Corporate Campus Headquarters: Guard Booth (DC), Badges (Groups), Drawer Folders (OUs) & Rulebooks (GPOs)',
        simpleStory:
          'Imagine a company with 500 Windows laptops. Without **Active Directory (AD)**, IT would have to walk to all 500 desks every time an employee joined or forgot a password! Active Directory turns the whole company into one organized **Domain** (`corp.local`). At the center sits the **Domain Controller (DC)**—the main security guard booth that holds the master list of every employee and hands out login badges. Inside the DC, **Users and Groups** organize people and department badges (`HR`, `IT`, `Domain Admins`), **OUs (Organizational Units)** are the filing-cabinet drawers that hold them, and **GPOs (Group Policy Objects)** are company-wide rulebooks automatically pushed to every computer.',
        technicalStory:
          'Microsoft Active Directory Domain Services (AD DS) provides centralized identity, authentication, and policy management across a Windows domain namespace (e.g., `corp.local`). The **Domain Controller (DC)** hosts the `NTDS.dit` directory database, authenticates principals via **Kerberos** (TCP/UDP 88) and **NTLM**, exposes directory objects over **LDAP** (TCP 389/636), and distributes **Group Policy Objects (GPOs)** through the `SYSVOL` SMB share (TCP 445).',
        mappings: [
          {
            realWorld: 'The Entire Corporate Campus (`corp.local`)',
            cyberTerm: 'Active Directory Domain',
            plainMeaning:
              'A single security boundary where all computers, servers, and user accounts share one central phonebook and login system.'
          },
          {
            realWorld: 'Main Security Guard Booth Holding the Master Roster',
            cyberTerm: 'Domain Controller (DC)',
            plainMeaning:
              'The boss Windows Server that checks every password, issues login tickets, and enforces security rules across the company.'
          },
          {
            realWorld: 'Employees, Department Badges & Filing-Cabinet Drawers',
            cyberTerm: 'Users, Security Groups & OUs (Organizational Units)',
            plainMeaning:
              'Users are accounts; Groups grant permissions (`Domain Admins` = keys to the kingdom); OUs are folders used to group departments.'
          },
          {
            realWorld: 'Company-Wide Rulebook Pushed to Every Laptop Automatically',
            cyberTerm: 'GPO (Group Policy Object)',
            plainMeaning:
              'Central settings (like password length, firewall rules, or blocked software) that every domain computer downloads and obeys.'
          },
          {
            realWorld: 'Theme Park Front-Gate Wristband + Ride Tickets',
            cyberTerm: 'Kerberos Authentication (TGT & TGS Tickets)',
            plainMeaning:
              'Log in once at the DC to get a main wristband (TGT), then trade it for individual ride tickets (TGS) to open file servers without re-typing your password.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Why Linux `/etc/hosts` Is Your Very First Step in Every Active Directory Lab',
        whyItMattersSimple:
          'Here is a surprise for beginners: even when you are testing an all-Windows Active Directory lab, you still run your reconnaissance from your **Linux attack box**! Because Active Directory’s **Kerberos** login system refuses to issue tickets if you connect using raw IP addresses (`10.10.10.30`), your very first move on Linux is opening `/etc/hosts` (Module 23 & 24!) and adding `10.10.10.30 dc01.corp.local corp.local`. Once Linux knows the domain name, all your tools can talk to the Windows Domain Controller cleanly!',
        whyItMattersTechnical:
          'Kerberos authentication relies on Service Principal Names (SPNs) tied to Fully Qualified Domain Names (FQDNs) rather than IPv4 addresses. Configuring `/etc/hosts` (or pointing `/etc/resolv.conf` to the DC’s DNS server on port 53) ensures Linux tools (`nmap`, `nslookup`, `impacket`, `netexec`) resolve `dc01.corp.local` and `corp.local` accurately.',
        topTargets: [
          {
            artifact: 'Linux Local Hostname Table (`/etc/hosts`)',
            locationExample: '10.10.10.30  dc01.corp.local  corp.local',
            hackerUse:
              'Maps the Domain Controller IP to its FQDN (`dc01.corp.local`) and domain (`corp.local`) so Kerberos ticket requests succeed from Linux.',
            defenderFix:
              'Monitor DNS and Kerberos logs (Event ID 4768 / 4769) on the Domain Controller for unusual ticket requests from non-domain Linux hosts.'
          },
          {
            artifact: 'Domain Controller Signature Ports (`53`, `88`, `389`, `445`)',
            locationExample: 'nmap -sC -sV -p 53,88,389,445 10.10.10.30',
            hackerUse:
              'Immediately identifies which Windows Server on the subnet is the Domain Controller (`88/tcp kerberos-sec` + `389/tcp ldap`) and extracts the domain name (`corp.local`).',
            defenderFix:
              'Restrict network access to Domain Controller management ports (`3389` RDP, `5985` WinRM) using jump hosts and host firewalls.'
          },
          {
            artifact: 'High-Privilege AD Groups (`Domain Admins`, `Backup Operators`)',
            locationExample: 'net group "Domain Admins" /domain',
            hackerUse:
              'Lists which accounts hold full domain takeover privileges or backup rights across all computers in the campus.',
            defenderFix:
              'Audit privileged group memberships continuously, enforce Least Privilege, and protect admin accounts with phishing-resistant MFA.'
          }
        ]
      },
      visualModel: {
        title: 'Kerberos Wristband Tickets, Spotting a DC on Nmap & The 3 Core AD Security Concepts',
        type: 'network-doors',
        subtitleSimple:
          'Click through the 3 visual cards below to see how Kerberos logins work in 30 seconds, how to spot a Domain Controller on Nmap by its ports, and the 3 core AD security concepts.',
        subtitleTechnical:
          'Architectural breakdown of Kerberos AS-REQ/TGS-REQ ticket exchange, Domain Controller TCP/UDP port signatures, and offensive/defensive Active Directory security posture.',
        steps: [
          {
            id: 'step-29-1',
            actor: 'Step 1 · How Logins Work in AD (Kerberos in 30 Seconds)',
            label: 'The Theme Park Wristband System: TGT Wristband -> TGS Ride Ticket',
            simpleDesc:
              '**Kerberos** is the default login protocol in Active Directory, and it works just like a theme park wristband! **1.** You show your ID (password proof) at the front gate (**Domain Controller on Port 88**) and receive a master wristband called a **TGT (Ticket Granting Ticket)**. **2.** When you want to open a shared folder on the File Server, you show your TGT wristband back to the DC and ask for a **TGS (Service Ticket)** for that specific ride. **3.** You hand the TGS Service Ticket to the File Server, and it lets you right in—without ever sending your password across the room! (You will also hear about **NTLM**, an older hash-based login fallback, and **LDAP**, the directory phonebook protocol used to look up users and groups).',
            technicalDesc:
              'Kerberos (TCP/UDP 88) uses symmetric key cryptography via the Key Distribution Center (KDC) on the DC. Step 1 (`AS-REQ`/`AS-REP`): user proves identity to obtain an encrypted **TGT (Ticket Granting Ticket)**. Step 2 (`TGS-REQ`/`TGS-REP`): user presents the TGT to request a **TGS (Service Ticket)** scoped to a target Service Principal Name (SPN). Step 3 (`AP-REQ`): user presents the TGS directly to the application server. Legacy **NTLM** challenge-response and **LDAP** (TCP 389/636) directory queries operate alongside Kerberos.',
            packetOrCommandPreview:
              '=== KERBEROS LOGIN FLOW (THE THEME PARK WRISTBAND SYSTEM) ===\n1. Front Gate Check-In : [You] -- Prove Password (Port 88) --> [Domain Controller]\n                         [You] <-- Receive Master Wristband: TGT (Ticket Granting Ticket)\n\n2. Ask for Ride Ticket : [You] -- Show TGT Wristband --------> [Domain Controller]\n                         [You] <-- Receive Ride Ticket: TGS (Service Ticket for FileServer)\n\n3. Enter the Ride      : [You] -- Hand TGS Ticket -----------> [File Server (Port 445)]\n                         [File Server] --> Access Granted! (Zero password re-typed!)\n\n• NTLM : Older Windows hash-based login protocol used when Kerberos/domain names aren\'t used.\n• LDAP : The directory phonebook protocol (Port 389) used to search users, groups, and computers.'
          },
          {
            id: 'step-29-2',
            actor: 'Step 2 · How to Spot a Domain Controller on Nmap',
            label: 'The Signature Domain Controller Ports Table (53, 88, 135, 389, 445, 3389, 5985)',
            simpleDesc:
              'How do you know within 5 seconds of running Nmap that a target IP is a Windows **Domain Controller** instead of an ordinary workstation? Look for **Port 88 (Kerberos)** paired with **Port 53 (DNS)** and **Port 389 (LDAP)**! Regular Windows laptops do not run a Kerberos ticket booth or an LDAP directory phonebook—only a Domain Controller opens those doors together.',
            technicalDesc:
              'A Domain Controller exposes a unmistakable network fingerprint: DNS (`53`), Kerberos KDC (`88`), MSRPC Endpoint Mapper (`135`), LDAP/LDAPS (`389`/`636`, plus Global Catalog `3268`/`3269`), and SMB (`445` hosting `SYSVOL` and `NETLOGON`), often accompanied by RDP (`3389`) or WinRM (`5985`).',
            packetOrCommandPreview:
              'PORT       SERVICE         WHY IT APPEARS ON AN ACTIVE DIRECTORY DOMAIN CONTROLLER\n-------------------------------------------------------------------------------------\n53/tcp     DNS             AD requires DNS so computers can find the Domain Controller!\n88/tcp     Kerberos        #1 GIVEAWAY! The Kerberos ticket booth (only open on a DC!).\n135/tcp    MSRPC           Microsoft Remote Procedure Call locator service.\n139,445    SMB             Windows File Shares (hosts SYSVOL & NETLOGON GPO rulebooks).\n389,636    LDAP / LDAPS    The Active Directory phonebook (389 plain, 636 TLS encrypted).\n3389/tcp   RDP             Remote Desktop Protocol (graphical Windows login screen).\n5985/tcp   WinRM           Windows Remote Management (PowerShell remote command shell).'
          },
          {
            id: 'step-29-3',
            actor: 'Step 3 · 3 Core AD Security Concepts (Offense & Defense)',
            label: 'Least Privilege Groups, Service Accounts (SPNs) & The BloodHound Graph Model',
            simpleDesc:
              'Both defenders and authorized pentesters focus on 3 core AD concepts: **1. Least Privilege & Powerful Groups:** Adding a regular user to built-in groups like `Backup Operators`, `Account Operators`, or `Domain Admins` can hand them the keys to every computer in the company. **2. Service Accounts & Weak Passwords:** Background apps (like SQL databases) use domain accounts registered with an **SPN (Service Principal Name)**. Because any domain user can ask Kerberos for a service ticket to an SPN, attackers test if that ticket was encrypted with a weak password (**Kerberoasting**—or **AS-REP Roasting** if pre-authentication is turned off). Defenders stop this cold by using 25+ character random passwords or automatic **gMSA (Group Managed Service Accounts)**! **3. BloodHound Mental Model:** Thinking of AD as a connected road map ("User A can reset User B’s password -> User B is in Domain Admins") helps defenders spot and close hidden shortcut paths.',
            technicalDesc:
              'AD security posture centers on three pillars: (1) **Tiered Privilege Hygiene**—restricting membership in `Domain Admins`, `Enterprise Admins`, and privileged operators (`Backup Operators`); (2) **Service Account Hardening**—mitigating offline TGS cracking (`Kerberoasting` against accounts with SPNs) and `AS-REP Roasting` (`UF_DONT_REQUIRE_PREAUTH`) via 25+ character passphrases or automated **gMSA** rotation; and (3) **Graph Path Analysis (BloodHound)**—auditing ACLs and group nesting to sever transitive attack paths to Tier-0 assets.',
            packetOrCommandPreview:
              '=== 3 CORE ACTIVE DIRECTORY SECURITY CONCEPTS (OFFENSE & DEFENSE) ===\n1. Least Privilege & Powerful Groups:\n   • Risk: Putting normal users in Domain Admins, Backup Operators, or Account Operators.\n   • Defense: Strict role separation; separate daily user accounts from admin accounts.\n\n2. Service Accounts, SPNs & Password Strength (Kerberoasting / AS-REP Concepts):\n   • Concept: Service accounts have SPNs (Service Principal Names) so Kerberos can issue TGS tickets.\n   • Risk: If a service account has a weak human password (like "Summer2026!"), its ticket can be cracked offline.\n   • Defense: Use 25+ character random passwords or gMSA (Group Managed Service Accounts that rotate 120-char passwords automatically!).\n\n3. BloodHound Graph Mental Model ("Attack Paths"):\n   • Concept: Maps AD permissions like a subway map: (User A) --[CanResetPassword]--> (User B) --[MemberOf]--> (Domain Admins).\n   • Defense: Audit and remove accidental permissions so no shortcut path leads to Domain Admins.'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Scan a Target IP for Signature Active Directory Domain Controller Ports (`nmap`)',
          fullCommand: 'nmap -sC -sV -p 53,88,389,445 10.10.10.30',
          summarySimple:
            'Checks the 4 signature Active Directory doors on `10.10.10.30`—Port 53 (DNS), Port 88 (Kerberos), Port 389 (LDAP), and Port 445 (SMB)—while grabbing service versions and domain name banners (`-sC -sV`).',
          summaryTechnical:
            'Executes a targeted TCP port scan against `10.10.10.30` on ports `53,88,389,445` with default NSE scripts (`-sC`) and service version detection (`-sV`) to confirm Domain Controller identity and extract the AD DNS domain name.',
          sampleOutput:
            'PORT    STATE SERVICE      VERSION\n53/tcp  open  domain       Simple DNS Plus\n88/tcp  open  kerberos-sec Microsoft Windows Kerberos\n389/tcp open  ldap         Microsoft Windows Active Directory LDAP (Domain: corp.local)\n445/tcp open  microsoft-ds Windows Server 2022 Standard 20348 microsoft-ds\nService Info: Host: DC01; OS: Windows',
          tokens: [
            {
              part: 'nmap',
              role: 'command',
              simpleMeaning:
                'Launches the Network Mapper port scanner from your Linux attack box.',
              technicalMeaning: 'Invokes the `nmap` network scanner.'
            },
            {
              part: '-sC -sV',
              role: 'flag',
              simpleMeaning:
                'Runs default safe scripts (`-sC`) and service version checks (`-sV`), which automatically reveal the Windows hostname (`DC01`) and AD Domain name (`corp.local`)!',
              technicalMeaning: 'Enables default NSE scripts and application banner interrogation.'
            },
            {
              part: '-p 53,88,389,445',
              role: 'flag',
              simpleMeaning:
                'Tests the 4 core Domain Controller signature doors: 53 (DNS), 88 (Kerberos ticket booth), 389 (LDAP phonebook), and 445 (SMB shares).',
              technicalMeaning: 'Restricts port scan to the primary Active Directory service sockets.'
            },
            {
              part: '10.10.10.30',
              role: 'argument',
              simpleMeaning:
                'The IP address of the target server we suspect is a Domain Controller.',
              technicalMeaning: 'Target IPv4 host address.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Inspect Your Current Domain Group Badges & List `Domain Admins` (Windows CLI)',
          fullCommand: 'whoami /groups && net group "Domain Admins" /domain',
          summarySimple:
            'Once you log into a domain-joined Windows machine, `whoami /groups` shows every security badge attached to your account, and `net group "Domain Admins" /domain` asks the Domain Controller which accounts hold the master keys!',
          summaryTechnical:
            'Enumerates the current access token’s security group SIDs (`whoami /groups`) and queries the Domain Controller via SAMR/RPC for members of the `Domain Admins` global group (`net group "Domain Admins" /domain`).',
          sampleOutput:
            'GROUP INFORMATION\n-----------------\nGroup Name                             Type             SID          Attributes\n====================================== ================ ============ ===========================\nCORP\\Domain Users                      Group            S-1-5-21-... Mandatory group, Enabled\nCORP\\IT Support                        Group            S-1-5-21-... Mandatory group, Enabled\n\nMembers of "Domain Admins":\n-------------------------------------------------------------------------------\nAdministrator            adm_sarah                svc_deploy\nThe command completed successfully.',
          tokens: [
            {
              part: 'whoami /groups',
              role: 'command',
              simpleMeaning:
                'Shows all the Windows and Active Directory group badges (like `Domain Users` or `Backup Operators`) that your current logged-in account belongs to.',
              technicalMeaning: 'Displays security group memberships and security identifiers (SIDs) in the current process token.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Runs the second command right after the first command finishes.',
              technicalMeaning: 'Command chaining operator.'
            },
            {
              part: 'net group',
              role: 'command',
              simpleMeaning:
                'Built-in Windows command that lists security groups or shows the members inside a specific group.',
              technicalMeaning: 'Windows `net.exe` subcommand for querying group objects.'
            },
            {
              part: '"Domain Admins"',
              role: 'argument',
              simpleMeaning:
                'The name of the top-tier super-admin group in Active Directory (wrapped in quotes because it has a space).',
              technicalMeaning: 'Target security group common name.'
            },
            {
              part: '/domain',
              role: 'flag',
              simpleMeaning:
                'Tells Windows to ask the central **Domain Controller** for the company-wide group list instead of checking only the local laptop!',
              technicalMeaning: 'Directs the query to the Active Directory Domain Controller rather than the local SAM database.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Ask DNS to Reveal the Domain Controller’s Exact Hostname (`nslookup -type=SRV`)',
          fullCommand: 'nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local',
          summarySimple:
            'Uses Linux `nslookup` to ask DNS a special question: "Which server is the official Active Directory Domain Controller (`_ldap._tcp.dc._msdcs`) for `corp.local`?"—instantly revealing `dc01.corp.local`!',
          summaryTechnical:
            'Queries DNS Service (`SRV`) locator records (`_ldap._tcp.dc._msdcs.<domain>`) used by Windows clients to dynamically locate Active Directory Domain Controllers.',
          sampleOutput:
            'Server:\t\t10.10.10.30\nAddress:\t10.10.10.30#53\n\n_ldap._tcp.dc._msdcs.corp.local\tservice = 0 100 389 dc01.corp.local.',
          tokens: [
            {
              part: 'nslookup',
              role: 'command',
              simpleMeaning:
                'The DNS phonebook lookup command on Linux and Windows.',
              technicalMeaning: 'Interactive/non-interactive DNS resolver client.'
            },
            {
              part: '-type=SRV',
              role: 'flag',
              simpleMeaning:
                'Asks DNS for a **Service (SRV) record**—a special phonebook entry that points to which server runs a specific service (like LDAP or Kerberos).',
              technicalMeaning: 'Filters DNS query for Service Location (`SRV`) resource records.'
            },
            {
              part: '_ldap._tcp.dc._msdcs.corp.local',
              role: 'argument',
              simpleMeaning:
                'The official Active Directory DNS address where Windows computers look up the Domain Controller (`dc`) for `corp.local`.',
              technicalMeaning: 'Standard Microsoft AD DNS SRV record name for locating LDAP services on a Domain Controller.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod29-out-nmap-dc',
          title: 'Annotated `nmap -sC -sV 10.10.10.30` Output (Spotting an Active Directory DC)',
          command: 'nmap -sC -sV 10.10.10.30',
          contextSimple:
            'When you run `nmap -sC -sV` against a mystery IP in a CTF, seeing these 4 ports (`53`, `88`, `389`, `445`) plus the `Service Info` line proves beyond a shadow of a doubt that you are looking at an Active Directory Domain Controller!',
          contextTechnical:
            'Dissecting Nmap service detection and NSE LDAP/Kerberos metadata from a Windows Server 2022 Domain Controller.',
          lines: [
            {
              line: '53/tcp   open  domain        Simple DNS Plus',
              annotationSimple:
                'Door 53 (DNS) is open! Active Directory relies on DNS so every computer in the company can locate the Domain Controller by name.',
              annotationTechnical:
                'Active Directory-integrated DNS service listening on TCP/53.'
            },
            {
              line: '88/tcp   open  kerberos-sec  Microsoft Windows Kerberos (server time: 2026-12-10 08:45:12Z)',
              annotationSimple:
                'THE #1 GIVEAWAY! Door 88 (`kerberos-sec`) is the Kerberos wristband ticket booth—it is ONLY open on an Active Directory Domain Controller!',
              annotationTechnical:
                'Kerberos Key Distribution Center (KDC) listening on TCP/88.'
            },
            {
              line: '389/tcp  open  ldap          Microsoft Windows Active Directory LDAP (Domain: corp.local0., Site: Default-First-Site-Name)',
              annotationSimple:
                'Door 389 (`ldap`) is the Active Directory phonebook—and look: Nmap automatically pulled the domain name (`corp.local`) right out of the banner!',
              annotationTechnical:
                'LDAP RootDSE probe disclosing the AD DNS domain name (`corp.local`) and site topology.'
            },
            {
              line: '445/tcp  open  microsoft-ds  Windows Server 2022 Standard 20348 microsoft-ds (workgroup: CORP)',
              annotationSimple:
                'Door 445 (`microsoft-ds` / SMB) hosts the domain’s shared folders (`SYSVOL` and `NETLOGON`) where GPO rulebooks live.',
              annotationTechnical:
                'SMB daemon hosting domain-wide `SYSVOL` and `NETLOGON` shares under NetBIOS workgroup `CORP`.'
            },
            {
              line: 'Service Info: Host: DC01; OS: Windows; CPE: cpe:/o:microsoft:windows_server_2022',
              annotationSimple:
                'Gives you the server’s exact computer name (`DC01`)! Now you can add `10.10.10.30 dc01.corp.local corp.local` into `/etc/hosts` on your Linux box.',
              annotationTechnical:
                'Aggregated service metadata confirming hostname `DC01` and Windows Server 2022 OS.'
            }
          ]
        },
        {
          id: 'mod29-out-net-domain',
          title: 'Annotated Windows `net user /domain` & `net group "Domain Admins" /domain` Output',
          command: 'net user /domain && net group "Domain Admins" /domain',
          contextSimple:
            'Once you have a foothold on any Windows machine in the domain, adding `/domain` to `net user` or `net group` queries the central Domain Controller phonebook.',
          contextTechnical:
            'Inspecting domain user principals and privileged group memberships via built-in Windows `net.exe` commands.',
          lines: [
            {
              line: 'C:\\> net user /domain\nUser accounts for \\\\DC01.corp.local',
              annotationSimple:
                'Confirms that Windows is asking the Domain Controller (`\\\\DC01.corp.local`) for the company-wide employee list.',
              annotationTechnical:
                'Queries the Primary Domain Controller (`DC01.corp.local`) for all domain user objects.'
            },
            {
              line: 'Administrator            adm_sarah                guest\nkrbtgt                   j.miller                 svc_sql',
              annotationSimple:
                'Notice `krbtgt` (the built-in account that signs Kerberos TGT tickets) and `svc_sql` (a database service account that defenders must protect with a 25+ char password or gMSA!).',
              annotationTechnical:
                'Enumerated domain principals including the KDC service account (`krbtgt`), standard users (`j.miller`), and service accounts (`svc_sql`).'
            },
            {
              line: 'C:\\> net group "Domain Admins" /domain\nMembers\n-------------------------------------------------------------------------------\nAdministrator            adm_sarah                svc_sql\nThe command completed successfully.',
              annotationSimple:
                'Look closely! Why is `svc_sql` (a database service account) inside `Domain Admins`?! That is a classic Least-Privilege misconfiguration that defenders and auditors immediately fix!',
              annotationTechnical:
                'Reveals an over-privileged service account (`svc_sql`) nested inside `Domain Admins`, creating a direct Tier-0 escalation path.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Identifying a Domain Controller on Nmap & Checking /etc/hosts',
        platform: 'TryHackMe',
        scenarioSimple:
          'You deploy an Active Directory target at `10.10.10.30`. Use the Linux terminal below to: (1) check your `/etc/hosts` mapping (`cat /etc/hosts`) or resolve `dc01.corp.local` (`nslookup dc01.corp.local`), (2) scan `10.10.10.30` with `nmap -sC -sV 10.10.10.30` to spot the signature AD ports (`53`, `88`, `389`, `445`), and (3) read `dc_enum_notes.txt` (`cat dc_enum_notes.txt`) to claim your flag before tackling the 4 "AD Architect & Defender" scenarios!',
        scenarioTechnical:
          'Verify `/etc/hosts` FQDN resolution (`cat /etc/hosts`, `nslookup dc01.corp.local`), enumerate Domain Controller TCP services (`nmap -sC -sV 10.10.10.30`), and retrieve the verification flag from `dc_enum_notes.txt`.',
        clueToLookFor:
          'Run `nmap -sC -sV 10.10.10.30` to see `88/tcp open kerberos-sec` and `389/tcp open ldap (Domain: corp.local)`, then run `cat dc_enum_notes.txt` for the flag!',
        numberOneMistake:
          'Trying to use Kerberos tools against a raw IP address (`10.10.10.30`) instead of adding `10.10.10.30 dc01.corp.local corp.local` into `/etc/hosts` and using the domain name (`dc01.corp.local`)!',
        proTip:
          'Whenever you see Port `88` (Kerberos) and Port `389` (LDAP) open together on Nmap, immediately write down the `Host:` name and `Domain:` name from the Nmap output and add them to `/etc/hosts`.'
      },
      lab: {
        id: 'lab-29-1',
        title: 'Micro-Lab 29: Scan the Domain Controller with Nmap, Verify DNS/Hosts & Claim the AD Flag',
        scenarioSimple:
          'Warm up in the Linux terminal below before solving the 4 "AD Architect & Defender" scenarios: (1) scan `10.10.10.30` with `nmap -sC -sV 10.10.10.30` to spot the giveaway Domain Controller ports (`53`, `88`, `389`, `445`), (2) check your Linux `/etc/hosts` file (`cat /etc/hosts`) or run `nslookup dc01.corp.local`, and (3) read your AD recon summary with `cat dc_enum_notes.txt` to capture the flag!',
        scenarioTechnical:
          'Execute `nmap -sC -sV 10.10.10.30` to identify Active Directory KDC/LDAP services, verify FQDN mapping (`cat /etc/hosts` or `nslookup dc01.corp.local`), and read `dc_enum_notes.txt`.',
        targetIp: '10.10.10.30',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-adlab',
        flagValue: 'flag{active_directory_kerberos_dc_29}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-29-1',
            label: 'Scan the Domain Controller to spot Port 88 Kerberos & Port 389 LDAP (`nmap -sC -sV 10.10.10.30`)',
            checkCommandOrOutput: 'nmap|88/tcp|kerberos'
          },
          {
            id: 'obj-29-2',
            label: 'Verify the domain mapping in `/etc/hosts` (`cat /etc/hosts`) or query DNS (`nslookup dc01.corp.local`)',
            checkCommandOrOutput: 'cat /etc/hosts|nslookup|dig|corp.local'
          },
          {
            id: 'obj-29-3',
            label: 'Read `dc_enum_notes.txt` (`cat dc_enum_notes.txt`) and submit the flag',
            checkCommandOrOutput: 'cat dc_enum_notes.txt|flag{active_directory_kerberos_dc_29}'
          }
        ],
        hints: [
          'Hint 1: Run `nmap -sC -sV 10.10.10.30` in the terminal and look at the open ports: `53/tcp` (DNS), `88/tcp` (Kerberos), `389/tcp` (LDAP), and `445/tcp` (SMB).',
          'Hint 2: Check how your Linux machine maps the Domain Controller’s name by running `cat /etc/hosts` or `nslookup dc01.corp.local`.',
          'Full Working Solution: Run `nmap -sC -sV 10.10.10.30`, then `cat /etc/hosts`, and finally `cat dc_enum_notes.txt`. Copy `flag{active_directory_kerberos_dc_29}` and submit it below!'
        ],
        filesystem: MODULE_29_FILESYSTEM,
        simulatedNetwork: {
          ports: [
            {
              port: 53,
              protocol: 'tcp',
              state: 'open',
              service: 'domain',
              version: 'Simple DNS Plus (Active Directory DNS)',
              beginnerNote: 'Door 53: AD DNS Phonebook'
            },
            {
              port: 88,
              protocol: 'tcp',
              state: 'open',
              service: 'kerberos-sec',
              version: 'Microsoft Windows Kerberos (DC01.corp.local)',
              beginnerNote: 'Door 88: #1 Giveaway! Kerberos Ticket Booth'
            },
            {
              port: 135,
              protocol: 'tcp',
              state: 'open',
              service: 'msrpc',
              version: 'Microsoft Windows RPC',
              beginnerNote: 'Door 135: Windows RPC Locator'
            },
            {
              port: 389,
              protocol: 'tcp',
              state: 'open',
              service: 'ldap',
              version: 'Microsoft Windows Active Directory LDAP (Domain: corp.local)',
              beginnerNote: 'Door 389: LDAP Directory Phonebook'
            },
            {
              port: 445,
              protocol: 'tcp',
              state: 'open',
              service: 'microsoft-ds',
              version: 'Windows Server 2022 Standard 20348 microsoft-ds (SYSVOL / NETLOGON)',
              beginnerNote: 'Door 445: SMB File Shares'
            }
          ]
        }
      },
      quizQuestion: {
        question:
          'When you scan a network with Nmap, which open port is the #1 giveaway that a Windows machine is an Active Directory **Domain Controller (DC)**?',
        options: [
          'Port 80 (HTTP)',
          'Port 88 (Kerberos authentication service — accompanied by Port 53 DNS and Port 389 LDAP)',
          'Port 21 (FTP)',
          'Port 22 (OpenSSH)'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Ordinary workstations do not run a Kerberos Key Distribution Center (Port 88) or an LDAP directory server (Port 389). Seeing Ports 53, 88, 389, and 445 open together immediately identifies a Domain Controller.'
      },
      quizQuestions: [
        {
          question:
            '[AD Architect & Defender 1 of 4] You scan 3 hosts on a corporate subnet:\n• Host A has Ports `22` and `80` open.\n• Host B has Ports `135` and `445` open.\n• Host C has Ports `53`, `88`, `135`, `389`, and `445` open.\nWhich host is the Active Directory **Domain Controller**, and why?',
          options: [
            'Host C, because it runs Port 88 (Kerberos), Port 389 (LDAP directory), and Port 53 (DNS) alongside SMB (Port 445)',
            'Host A, because Domain Controllers only run Port 22',
            'Host B, because every computer with Port 445 is a Domain Controller',
            'None of them are Domain Controllers'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! Host B is just a regular Windows workstation/file server (`135` + `445`), whereas Host C has the unmistakable Domain Controller trio: `53` (DNS), `88` (Kerberos), and `389` (LDAP).'
        },
        {
          question:
            '[AD Architect & Defender 2 of 4] Put the **Kerberos** login flow in the right order using our theme park wristband analogy:',
          options: [
            '1) Authenticate at the Domain Controller to get a **TGT (Ticket Granting Ticket)** wristband -> 2) Present the TGT to request a **TGS (Service Ticket)** for a specific server -> 3) Present the TGS to the target server to gain access',
            '1) Send your password directly to every file server -> 2) Ask the file server for a TGT -> 3) Reboot the Domain Controller',
            '1) Get a TGS first -> 2) Trade the TGS for a TGT -> 3) Delete your password',
            'Kerberos does not use tickets at all'
          ],
          correctIndex: 0,
          explanation:
            'Nailed it! First you prove your identity at the front gate (DC) to get your master wristband (**TGT**). Then you show your TGT to get a ride ticket (**TGS**) for a specific service like a file server or SQL server.'
        },
        {
          question:
            '[AD Architect & Defender 3 of 4] You are testing an Active Directory box from your Linux AttackBox. You try to authenticate with Kerberos using the raw IP `10.10.10.30`, and the tool fails with a Kerberos hostname error. Why did it fail, and how do you fix it on Linux?',
          options: [
            'Kerberos requires domain/host names (like `dc01.corp.local`) rather than raw IP addresses—so you add `10.10.10.30 dc01.corp.local corp.local` into `/etc/hosts` on your Linux machine!',
            'Linux cannot talk to Windows networks over TCP/IP',
            'You need to change Port 88 to Port 80',
            'You must delete `/etc/resolv.conf`'
          ],
          correctIndex: 0,
          explanation:
            '100% right! Kerberos tickets are addressed to hostnames/SPNs (`dc01.corp.local`), not raw IPs. Adding the DC’s IP and domain name to `/etc/hosts` on Linux is step #1 in every AD CTF room.'
        },
        {
          question:
            '[AD Architect & Defender 4 of 4] During an audit, you notice a SQL database service account (`svc_sql`) has a weak 8-character password AND was accidentally added to the `Domain Admins` group. How should the Blue Team fix both risks?',
          options: [
            'Remove `svc_sql` from `Domain Admins` (enforcing Least Privilege) and upgrade it to a 25+ character random password or an auto-rotating **gMSA (Group Managed Service Account)** so its Kerberos ticket cannot be cracked offline',
            'Turn off the Domain Controller firewall',
            'Rename `svc_sql` to `guest` and keep it in `Domain Admins`',
            'Disable DNS on Port 53'
          ],
          correctIndex: 0,
          explanation:
            'Textbook Blue Team defense! Removing service accounts from `Domain Admins` eliminates the direct takeover path, and using 25+ character passwords or gMSAs defeats offline Kerberoasting.'
        },
        {
          question:
            '[Quick Check 1 — What Is a Domain Controller?] In an Active Directory network, what is the role of the **Domain Controller (DC)**?',
          options: [
            'It is the central Windows Server that stores the master database of all domain users/computers, verifies logins (Kerberos/NTLM), and pushes Group Policy rulebooks (GPOs)',
            'It is a home Wi-Fi router that assigns MAC addresses',
            'It is a Linux text editor like `vim`',
            'It is a browser extension used only for HTTP proxy traffic'
          ],
          correctIndex: 0,
          explanation:
            'Correct! The Domain Controller is the central security headquarters of an Active Directory domain.'
        },
        {
          question:
            '[Quick Check 2 — Kerberos Port Number] Which TCP/UDP port number is used by **Kerberos** authentication?',
          options: [
            'Port `88`',
            'Port `21`',
            'Port `22`',
            'Port `3306`'
          ],
          correctIndex: 0,
          explanation:
            'Memorize Port `88` = Kerberos! Whenever `88/tcp` shows up as open on an Nmap scan, you have found a Domain Controller.'
        },
        {
          question:
            '[Quick Check 3 — What Does a GPO Do?] What is a **GPO (Group Policy Object)** in Active Directory?',
          options: [
            'A centralized policy rulebook (controlling password rules, firewall settings, or software restrictions) that is automatically applied to computers and users across the domain',
            'A type of hardware network cable',
            'A Linux hidden dot-file inside `/home`',
            'A temporary web server run with Python'
          ],
          correctIndex: 0,
          explanation:
            'Right! GPOs let administrators configure security and desktop rules once on the Domain Controller and push them automatically to hundreds of domain computers.'
        },
        {
          question:
            '[Quick Check 4 — TGT vs. TGS] In Kerberos, what is the difference between a **TGT** and a **TGS**?',
          options: [
            'A **TGT (Ticket Granting Ticket)** is your main login wristband proving who you are to the DC; a **TGS (Service Ticket)** is a ticket issued for accessing one specific service (like a file share or SQL server)',
            'A TGT is only for Linux, and a TGS is only for macOS',
            'A TGT is an IP address, and a TGS is a MAC address',
            'There is no difference; they are two names for `/etc/shadow`'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! You get your **TGT** at login, and your computer quietly trades the TGT for individual **TGS** service tickets whenever you access a server in the domain.'
        },
        {
          question:
            '[Quick Check 5 — What Is LDAP Used For?] What is **LDAP** (Port `389` / `636`) used for inside Active Directory?',
          options: [
            'It is the directory phonebook protocol used to query and search for users, groups, computers, and organizational units (OUs) inside the domain',
            'It is a remote desktop video streaming protocol',
            'It is used to format USB flash drives',
            'It replaces TCP with UDP on all web browsers'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! LDAP (Lightweight Directory Access Protocol) on Port `389` (and encrypted LDAPS on Port `636`) is how computers and tools look up information inside the Active Directory phonebook.'
        },
        {
          question:
            '[Quick Check 6 — Why Least Privilege Protects `Domain Admins`] Why do defenders use tools like **BloodHound** and enforce **Least Privilege** across Active Directory groups?',
          options: [
            'To find and remove accidental permission chains (like a normal user or service account sitting inside `Backup Operators` or `Domain Admins`) before an attacker can follow that path to take over the whole domain',
            'To make the Windows desktop wallpaper load faster',
            'To allow every employee to have `Domain Admin` rights on their daily laptop',
            'To disable all passwords across the company'
          ],
          correctIndex: 0,
          explanation:
            '100% right! Mapping permission paths and enforcing Least Privilege ensures that one compromised workstation or service account cannot snowball into a full `Domain Admins` takeover.'
        }
      ]
    }
  ]
};
