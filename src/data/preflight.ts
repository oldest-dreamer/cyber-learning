import { ModuleItem, StageItem, VirtualFileNode } from '../types/academy';

const PREFLIGHT_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'pledge.txt': {
            name: 'pledge.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=== THE ETHICAL HACKER PLEDGE (5 PROMISES) ===',
              '1. I will ONLY test systems where I have clear, explicit permission.',
              '2. I will stay strictly inside the agreed Scope and Rules of Engagement.',
              '3. I will never attack CTF infrastructure, disrupt other learners, or share active flags.',
              '4. If I ever encounter real private data accidentally, I will stop, not save or share it, and report it responsibly.',
              '5. I will use my Linux and cybersecurity skills to protect people and build safer systems.',
              '',
              'Pre-Flight Verification Token: flag{authorized_ethical_operator_00}'
            ].join('\n')
          },
          'first_day_checklist.txt': {
            name: 'first_day_checklist.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '=== FIRST-DAY LAB SETUP CHECKLIST ===',
              '[x] 1. Create a free TryHackMe account (tryhackme.com)',
              '[x] 2. Complete the "Tutorial" room using the in-browser AttackBox',
              '[x] 3. Optional VM Path: Install VirtualBox/VMware + Kali or Parrot OS and take a clean Snapshot',
              '[x] 4. Verify your lab connection with: ip a (look for tun0) and ping -c 4 10.10.10.15',
              '[x] 5. Read pledge.txt and submit your Pre-Flight token below!'
            ].join('\n')
          }
        }
      }
    }
  }
};

export const PREFLIGHT_MODULE_0: ModuleItem = {
  id: 'mod-0',
  stageId: 'preflight',
  number: 0,
  title: 'Module 0: Pre-Flight Briefing — Ethics, Authorization & Your Lab Setup',
  summary:
    'The Locksmith analogy, Authorization & Scope, where practice is OK vs NEVER OK, the Ethical Hacker Pledge, 3-path Lab Setup (AttackBox, VM + OpenVPN, HTB), and decoding ip a & ping.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-0-1',
      moduleId: 'mod-0',
      number: '0.1',
      title: 'Pre-Flight Briefing: Ethics, Authorization & Your Lab Setup',
      subtitle:
        'Why permission is the single line between a professional security tester and a crime—plus how to set up a safe practice lab today.',
      estimatedMinutes: 10,
      xp: 100,
      analogy: {
        objectTitle:
          'The Locksmith Hired by the Homeowner vs. Breaking Into the Neighbor’s House',
        simpleStory:
          'Imagine two people using the exact same lockpicking tools. The first is a licensed locksmith hired by the homeowner in writing to test the front door lock. The second person walks across the street and picks the neighbor’s lock uninvited. They use the exact same tools and skills, but only one has permission—and computer misuse laws in almost every country treat uninvited testing as a serious crime ("I was just learning" does not protect you).',
        technicalStory:
          'Offensive and defensive security practitioners utilize identical reconnaissance, enumeration, and exploitation tooling. The legal and ethical boundary is defined by explicit written Authorization, a clearly bounded Scope (allowed IPs, domains, and time windows), and signed Rules of Engagement (RoE) under frameworks such as the Computer Fraud and Abuse Act (CFAA) or UK Computer Misuse Act.',
        mappings: [
          {
            realWorld: 'Written work order signed by the building owner',
            cyberTerm: 'Authorization',
            plainMeaning:
              'Clear, written permission from the actual owner of a computer or website before you touch it.'
          },
          {
            realWorld: '"Test ONLY the front door and garage door, not the tenant apartment"',
            cyberTerm: 'Scope',
            plainMeaning:
              'The exact list of IP addresses, websites, or features you are allowed to test—everything else is off-limits.'
          },
          {
            realWorld: '"Test between 9 AM and 5 PM, and do not break the glass"',
            cyberTerm: 'Rules of Engagement (RoE)',
            plainMeaning:
              'The ground rules of how you may test (for example: no crashing servers or denial-of-service).'
          },
          {
            realWorld: 'Privately warning a shop owner their back latch is broken',
            cyberTerm: 'Responsible Disclosure & Bug Bounty',
            plainMeaning:
              'Reporting a flaw privately to an organization that invited testing so they can fix it before anyone gets hurt.'
          },
          {
            realWorld: 'Signing a safety waiver before entering a training gym',
            cyberTerm: 'The Ethical Hacker Pledge',
            plainMeaning:
              'Five promises: test only with permission, stay in scope, respect CTF players/platforms, never keep/share leaked data, and protect others.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: Why Safe Practice Labs & VPN Tunnels Matter',
        whyItMattersSimple:
          'When you practice on TryHackMe or Hack The Box, your Linux terminal connects through a private encrypted tunnel called "tun0" (short for network tunnel 0) using a tool named OpenVPN. That tunnel drops you onto an isolated practice street (like 10.10.10.15) where every target machine is 100% legal and waiting for you to test it.',
        whyItMattersTechnical:
          'OpenVPN creates a Layer-3 virtual point-to-point interface (`tun0`) on your Linux host and updates the kernel routing table so traffic destined for lab subnets (e.g., `10.10.0.0/16`) routes safely through the encrypted lab gateway rather than the public internet.',
        topTargets: [
          {
            artifact: 'Where Practice Is ALWAYS OK',
            locationExample: 'TryHackMe, Hack The Box, Local VMs, Official CTFs, Invited Bug Bounties',
            hackerUse:
              'Deliberately vulnerable lab machines and programs that grant explicit authorization inside their rules.',
            defenderFix:
              'Always read the scope page first and confirm your target IP belongs to the lab subnet (e.g., 10.10.x.x).'
          },
          {
            artifact: 'Where Testing Is NEVER OK',
            locationExample: 'Random IPs, School/Work/ISP Wi-Fi, Friends’ Accounts, Uninvited Websites',
            hackerUse:
              'Never run Nmap, Gobuster, or exploit scripts against systems you do not own or lack written permission to test.',
            defenderFix:
              'Computer misuse laws exist in nearly every country; "I was just curious" is never a valid legal defense.'
          },
          {
            artifact: 'Virtual Machine Snapshots & Isolation',
            locationExample: 'VirtualBox / VMware Snapshot Manager (NAT vs. Host-Only)',
            hackerUse:
              'A VM snapshot saves a freeze-frame of your Linux system so if you misconfigure a file, you can rewind in 5 seconds.',
            defenderFix:
              'Use NAT networking when connecting out to TryHackMe via OpenVPN, and Host-Only networking when testing two local VMs privately.'
          }
        ]
      },
      visualModel: {
        title: 'Pre-Flight Visual Guide: Safe Targets, 3-Path Lab Setup & First-Day Checklist',
        type: 'ctf-vpn-bridge',
        subtitleSimple:
          'Click through the 4 cards below to learn where practice is allowed, how to set up your lab (even on a low-RAM laptop), and the 5-point Ethical Hacker Pledge.',
        subtitleTechnical:
          'Review legal authorization boundaries, responsible disclosure protocols, virtualization networking modes, and OpenVPN (`tun0`) verification.',
        steps: [
          {
            id: 'pf-step-1',
            label: '1. Green Light vs. Red Light (Where to Practice)',
            actor: 'Authorization & Scope',
            simpleDesc:
              'GREEN LIGHT (OK): TryHackMe rooms, Hack The Box machines, your own local Virtual Machine, official CTF events, and Bug Bounty programs that explicitly invite you (when you follow their scope). RED LIGHT (NEVER OK): Random IP addresses, school/work/ISP networks, a friend’s account without permission, or any real website that did not authorize you.',
            technicalDesc:
              'Authorized environments provide explicit consent via terms of service or a formal Statement of Work (SOW). Scanning or probing unauthorized external assets violates computer misuse statutes and ISP acceptable use policies.',
            packetOrCommandPreview:
              '✅ OK TO TEST:\n- TryHackMe & Hack The Box lab IPs (10.10.x.x)\n- Your own local VirtualBox / VMware VMs\n- Official CTF competitions & in-scope Bug Bounties\n\n🚫 NEVER OK TO TEST:\n- School, workplace, or public coffee-shop networks\n- Random websites, random IPs, or friends’ accounts'
          },
          {
            id: 'pf-step-2',
            label: '2. CTF Conduct, Bug Bounties & Leaked Data Rules',
            actor: 'Responsible Disclosure',
            simpleDesc:
              'In CTFs, attack ONLY the target machine—never attack the CTF platform itself, never run Denial-of-Service (DoS) floods that ruin the box for other learners, and never post active flags publicly. In bug bounties, if you ever stumble onto real personal data, stop immediately: do not download, keep, or share it, and report the issue privately.',
            technicalDesc:
              'Responsible disclosure requires minimizing impact: halt exploitation upon proof-of-concept, never exfiltrate PII/credentials, avoid destructive payloads or DoS scans, and report findings exclusively through designated security contacts.',
            packetOrCommandPreview:
              '=== ETHICAL HACKER PLEDGE (5 PROMISES) ===\n1. Get clear permission before testing.\n2. Stay strictly inside the allowed Scope.\n3. Never disrupt CTF platforms or other players, and never share flags.\n4. Never keep or share real private data if encountered.\n5. Use your skills to defend and improve security.'
          },
          {
            id: 'pf-step-3',
            label: '3. Three-Path Lab Setup (Plus Low-RAM Tip)',
            actor: 'Lab Environment',
            simpleDesc:
              'PATH A (Easiest & Low-RAM Friendly): Create a free TryHackMe account and use their in-browser "AttackBox"—a full Linux computer running inside your web browser with zero installation! PATH B (Your Own Linux VM): Install VirtualBox or VMware, import a pre-built Kali or Parrot OS VM, take a "Snapshot" (a rewind save-point), and connect with OpenVPN. PATH C (Later): Join Hack The Box "Starting Point" once you finish Stages 0–3.',
            technicalDesc:
              'Low-RAM Tip (4GB–8GB hosts): Use the browser-based TryHackMe AttackBox or run a lightweight XFCE/i3 Linux VM allocated 2GB RAM. In VirtualBox, use NAT mode for internet/OpenVPN access, or Host-Only mode when running isolated local target VMs.',
            packetOrCommandPreview:
              'PATH A: TryHackMe + In-Browser AttackBox (Best for 4GB/8GB laptops)\nPATH B: VirtualBox/VMware + Kali/Parrot VM + Clean Snapshot + OpenVPN\nPATH C: Hack The Box "Starting Point" labs (Great after Stage 3)'
          },
          {
            id: 'pf-step-4',
            label: '4. Your First-Day Action Checklist',
            actor: 'Pre-Flight Checklist',
            simpleDesc:
              'Follow this 5-step first-day checklist: (1) Sign up at tryhackme.com, (2) Search and launch the free "Tutorial" room, (3) Open the AttackBox or connect OpenVPN, (4) Run "ip a" to spot your "tun0" lab address, and (5) Run "ping -c 4 <target-ip>" to confirm you can reach the target box.',
            technicalDesc:
              'Before launching any enumeration tool, always validate interface binding (`ip a` showing `tun0` with a `10.8.x.x` or `10.9.x.x` address) and ICMP reachability (`ping -c 4`) to prevent scanning the wrong network.',
            packetOrCommandPreview:
              'FIRST-DAY CHECKLIST:\n[1] Create TryHackMe account -> start "Tutorial" room\n[2] Open in-browser AttackBox (or run: sudo openvpn file.ovpn)\n[3] Check lab tunnel IP:  ip a   (look for tun0)\n[4] Test target reachability:  ping -c 4 10.10.10.15'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Check Your Network Cards & Lab VPN Tunnel (ip a)',
          fullCommand: 'ip a',
          summarySimple:
            'Lists all network connections on your Linux computer so you can verify your "tun0" lab VPN tunnel is active and see your lab IP address.',
          summaryTechnical:
            'Invokes the iproute2 network utility (`ip address show`) to display Layer-2/Layer-3 interface states, MAC addresses, and IPv4/IPv6 CIDR assignments.',
          sampleOutput:
            '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n3: tun0: <POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP> mtu 1500\n    inet 10.9.1.23/17 scope global tun0',
          tokens: [
            {
              part: 'ip',
              role: 'command',
              simpleMeaning: 'The Linux networking command that inspects or changes network connections.',
              technicalMeaning: 'iproute2 binary for managing routing, network devices, and tunnels.'
            },
            {
              part: 'a',
              role: 'argument',
              simpleMeaning: 'Short for "address"—tells ip to show all your IP addresses (like lo and tun0).',
              technicalMeaning: 'Subcommand alias for `address show` listing all protocol addresses on interfaces.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Send 4 Test Packets to Confirm the Target Box Is Awake (ping)',
          fullCommand: 'ping -c 4 10.10.10.15',
          summarySimple:
            'Sends 4 quick "Are you there?" messages across the lab tunnel to target IP 10.10.10.15 and measures how fast it replies.',
          summaryTechnical:
            'Transmits 4 ICMP Echo Request packets (`-c 4`) to `10.10.10.15` and reports round-trip time (RTT) and packet loss percentage.',
          sampleOutput:
            'PING 10.10.10.15 (10.10.10.15) 56(84) bytes of data.\n64 bytes from 10.10.10.15: icmp_seq=1 ttl=63 time=45.2 ms\n--- 10.10.10.15 ping statistics ---\n4 packets transmitted, 4 received, 0% packet loss, time 3005ms',
          tokens: [
            {
              part: 'ping',
              role: 'command',
              simpleMeaning: 'Sends a sonar-style test message to another computer to see if it replies.',
              technicalMeaning: 'ICMP Echo Request diagnostic utility.'
            },
            {
              part: '-c 4',
              role: 'flag',
              simpleMeaning: 'Count 4: stop automatically after sending 4 test packets (without -c, Linux ping runs forever!).',
              technicalMeaning: 'Limits the number of ICMP Echo Requests transmitted to 4.'
            },
            {
              part: '10.10.10.15',
              role: 'argument',
              simpleMeaning: 'The private IP address of the practice target machine inside the lab.',
              technicalMeaning: 'Destination IPv4 host address on the CTF lab subnet.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Connect Your Own Linux VM to the Practice Lab (OpenVPN)',
          fullCommand: 'sudo openvpn file.ovpn',
          summarySimple:
            'Uses administrator rights (sudo) to start the OpenVPN tunnel program using your personal lab configuration file (file.ovpn).',
          summaryTechnical:
            'Executes the OpenVPN client with root privileges (`sudo`) so it has permission to create the virtual `tun0` interface and modify kernel network routes.',
          sampleOutput:
            'TUN/TAP device tun0 opened\nInitialization Sequence Completed',
          tokens: [
            {
              part: 'sudo',
              role: 'command',
              simpleMeaning: 'Run as Superuser (Admin)—creating a new network tunnel requires admin permission.',
              technicalMeaning: 'Elevates privileges to root (UID 0), required for opening `/dev/net/tun`.'
            },
            {
              part: 'openvpn',
              role: 'command',
              simpleMeaning: 'The program that builds an encrypted tunnel between your VM and the practice lab.',
              technicalMeaning: 'Open-source TLS/SSL VPN daemon/client.'
            },
            {
              part: 'file.ovpn',
              role: 'argument',
              simpleMeaning: 'The configuration file you download from TryHackMe or Hack The Box containing your lab key and server address.',
              technicalMeaning: 'OpenVPN profile containing certificates, cipher settings, and remote gateway endpoints.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'preflight-ip-a-output',
          title: 'Real Output #1: Reading `ip a` (Spotting `lo` vs. Your `tun0` Lab Tunnel)',
          command: 'ip a',
          contextSimple:
            'Click each line of this real `ip a` output (trimmed to `lo` and `tun0`) to see how to find your own lab VPN IP address before starting a challenge.',
          contextTechnical:
            'Inspect the loopback (`lo`) and point-to-point OpenVPN tunnel (`tun0`) interfaces returned by `ip a`.',
          lines: [
            {
              line: '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000',
              annotationSimple:
                'Interface #1 is "lo" (Loopback)—your computer’s private mirror used to talk to itself. UP means it is turned on.',
              annotationTechnical:
                'Virtual loopback device (`lo`) with 65536-byte MTU; traffic sent here never leaves the local kernel network stack.'
            },
            {
              line: '    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00',
              annotationSimple:
                'Loopback does not use a physical network card, so its hardware MAC address is all zeros.',
              annotationTechnical:
                'Layer-2 loopback link header showing null hardware MAC address.'
            },
            {
              line: '    inet 127.0.0.1/8 scope host lo',
              annotationSimple:
                '127.0.0.1 (also called "localhost") always means "this very computer I am typing on right now."',
              annotationTechnical:
                'IPv4 host-scoped loopback address `127.0.0.1/8`.'
            },
            {
              line: '       valid_lft forever preferred_lft forever',
              annotationSimple:
                'This local address never expires.',
              annotationTechnical:
                'Address lease lifetime parameters (permanent for static/loopback interfaces).'
            },
            {
              line: '3: tun0: <POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UNKNOWN group default qlen 500',
              annotationSimple:
                'tun0 = the VPN tunnel to the lab! If you see "tun0" with "UP", your OpenVPN connection to TryHackMe or Hack The Box is live.',
              annotationTechnical:
                'Layer-3 point-to-point virtual tunnel interface (`tun0`) created by OpenVPN with 1500-byte MTU.'
            },
            {
              line: '    link/none',
              annotationSimple:
                'Because tun0 is a pure IP tunnel, it has no physical Ethernet wire attached.',
              annotationTechnical:
                'Indicates a Layer-3 TUN device (encapsulates raw IP packets without Layer-2 Ethernet frames).'
            },
            {
              line: '    inet 10.9.1.23/17 scope global tun0',
              annotationSimple:
                '10.9.1.23 = your address inside the lab! Whenever a future lesson asks for "your attack box IP", this is the exact number you use.',
              annotationTechnical:
                'Assigned lab VPN IPv4 address (`10.9.1.23`) inside the `/17` lab client subnet.'
            },
            {
              line: '       valid_lft forever preferred_lft forever',
              annotationSimple:
                'Your lab IP stays valid for as long as your OpenVPN terminal stays open.',
              annotationTechnical:
                'Tunnel address remains active until the OpenVPN process terminates.'
            }
          ]
        },
        {
          id: 'preflight-ping-output',
          title: 'Real Output #2: Reading `ping -c 4 10.10.10.15` (Verifying Lab Reachability)',
          command: 'ping -c 4 10.10.10.15',
          contextSimple:
            'Click each line below to understand what a healthy 0% packet loss ping reply from a lab target machine looks like.',
          contextTechnical:
            'Analyze ICMP Echo Reply sequence numbers, TTL hop counts, and round-trip latency statistics.',
          lines: [
            {
              line: 'PING 10.10.10.15 (10.10.10.15) 56(84) bytes of data.',
              annotationSimple:
                'Ping announces it is sending test packets (56 bytes of payload, 84 bytes total with headers) to target 10.10.10.15.',
              annotationTechnical:
                '56-byte ICMP payload plus 8-byte ICMP header and 20-byte IPv4 header = 84 bytes total per packet.'
            },
            {
              line: '64 bytes from 10.10.10.15: icmp_seq=1 ttl=63 time=45.2 ms',
              annotationSimple:
                'Success! The target replied to packet #1 (icmp_seq=1) in 45.2 milliseconds (time=45.2 ms). ttl=63 hints that the target is a Linux box (Linux starts at 64, minus 1 router hop = 63).',
              annotationTechnical:
                'ICMP Echo Reply received; `ttl=63` indicates a default Linux initial TTL of 64 decremented by 1 hop across the VPN gateway.'
            },
            {
              line: '--- 10.10.10.15 ping statistics ---',
              annotationSimple:
                'Summary header printed after all 4 packets finish.',
              annotationTechnical:
                'Aggregate ICMP session telemetry.'
            },
            {
              line: '4 packets transmitted, 4 received, 0% packet loss, time 3005ms',
              annotationSimple:
                '4 sent, 4 came back (0% packet loss). This proves your VPN tunnel works and the target machine is booted up and reachable!',
              annotationTechnical:
                'Zero packet loss confirms bidirectional Layer-3 routing between your host and the target VM.'
            },
            {
              line: 'rtt min/avg/max/mdev = 44.812/45.390/46.021/0.489 ms',
              annotationSimple:
                'Shows your fastest (min), average (avg), and slowest (max) reply times in milliseconds.',
              annotationTechnical:
                'Round-Trip Time (RTT) minimum, average, maximum, and mean deviation (jitter).'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'First Day in an Authorized Lab: VPN & Scope Verification',
        platform: 'TryHackMe',
        scenarioSimple:
          'Whenever you start a new practice box, your first 60 seconds should always follow a strict Pre-Flight routine: confirm the target IP is inside your authorized lab network, verify your VPN tunnel (`tun0`) or browser AttackBox is connected, and test connectivity before running any tools.',
        scenarioTechnical:
          'Validate lab network reachability by confirming `tun0` interface assignment (`10.x.x.x`) via `ip a` and testing target availability prior to enumeration.',
        clueToLookFor:
          'After clicking "Start Machine" on TryHackMe, wait 60 seconds for the target IP address (like 10.10.10.15) to appear at the top of the page, then verify `tun0` in `ip a`.',
        numberOneMistake:
          'Trying to ping or scan a TryHackMe target IP from your regular home computer without opening the AttackBox or running `sudo openvpn` first—your home router has no idea where 10.10.x.x lives without the VPN tunnel!',
        proTip:
          'When you run `sudo openvpn file.ovpn`, leave that terminal tab open in the background—closing it hangs up your VPN tunnel! Open a second terminal tab to run your actual commands.'
      },
      lab: {
        id: 'lab-0-1',
        title: 'Pre-Flight Micro-Lab: Verify Your Identity, Read the Pledge & Ping the Lab Target',
        scenarioSimple:
          'Before you begin Stage 0, complete your Pre-Flight check in the simulated terminal below using only standard commands: (1) check your username with `whoami` and current folder with `pwd`, (2) list files with `ls` and read the Ethical Hacker Pledge with `cat pledge.txt`, (3) test the lab connection with `ping -c 4 10.10.10.15`, and (4) paste the Pre-Flight flag below!',
        scenarioTechnical:
          'Execute basic shell verification (`whoami`, `pwd`, `ls`, `cat pledge.txt`) and validate ICMP reachability (`ping -c 4 10.10.10.15`) to retrieve your Pre-Flight authorization token.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-preflight',
        flagValue: 'flag{authorized_ethical_operator_00}',
        xpReward: 100,
        objectives: [
          {
            id: 'obj-pf-1',
            label: '1. Check your current username (`whoami`) or folder (`pwd`)',
            checkCommandOrOutput: 'whoami'
          },
          {
            id: 'obj-pf-2',
            label: '2. List files (`ls`) and read the Ethical Hacker Pledge (`cat pledge.txt`)',
            checkCommandOrOutput: 'flag{authorized_ethical_operator_00}'
          },
          {
            id: 'obj-pf-3',
            label: '3. Test reachability to the lab target (`ping -c 4 10.10.10.15`)',
            checkCommandOrOutput: '0% packet loss'
          }
        ],
        hints: [
          'Hint 1: Type `whoami` and press Enter, then type `ls` and press Enter to see the files in your home folder.',
          'Hint 2: Type `cat pledge.txt` to read the 5 promises and reveal your Pre-Flight flag, then type `ping -c 4 10.10.10.15`.',
          'Full Solution: Run `whoami`, then `cat pledge.txt`, then `ping -c 4 10.10.10.15`, and submit `flag{authorized_ethical_operator_00}`.'
        ],
        filesystem: PREFLIGHT_FILESYSTEM
      },
      quizQuestion: {
        question:
          'Scenario 1 (Is This Allowed?): You just learned how to use Nmap and decide to scan your school’s Wi-Fi network and your friend’s personal website to "help them find bugs" without asking first. Is this allowed?',
        options: [
          'No — scanning or testing any network or website without explicit advance permission from the owner is unauthorized and illegal, even if your intentions are friendly',
          'Yes — as long as you tell them afterward',
          'Yes — Nmap is always legal on any public website',
          'Yes — if you only scan the top 1,000 ports'
        ],
        correctIndex: 0,
        explanation:
          'Good intentions do not replace authorization. Testing without explicit prior permission from the system owner violates computer misuse laws. Always stick to authorized labs or written scopes.'
      },
      quizQuestions: [
        {
          question:
            'Scenario 1 (Is This Allowed?): You just learned how to use Nmap and decide to scan your school’s Wi-Fi network and your friend’s personal website to "help them find bugs" without asking first. Is this allowed?',
          options: [
            'No — scanning or testing any network or website without explicit advance permission from the owner is unauthorized and illegal, even if your intentions are friendly',
            'Yes — as long as you tell them afterward',
            'Yes — Nmap is always legal on any public website',
            'Yes — if you only scan the top 1,000 ports'
          ],
          correctIndex: 0,
          explanation:
            'Right! Testing without explicit prior permission is never allowed. Even well-meaning scans can trigger security alarms and violate computer misuse laws.'
        },
        {
          question:
            'Scenario 2 (Is This Allowed?): You start a TryHackMe room, deploy the practice machine, and run Nmap and Gobuster against the `10.10.10.15` IP address shown inside that room. Is this allowed?',
          options: [
            'Yes — TryHackMe explicitly authorizes you to test the target machine IP deployed inside your active lab room',
            'No — port scanning is never allowed anywhere',
            'Only if you also attack the main tryhackme.com login server',
            'Only if you post the room’s flags on social media afterward'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Practice lab platforms like TryHackMe and Hack The Box exist specifically to give you safe, legal target IPs (`10.10.x.x`) with full permission to test.'
        },
        {
          question:
            'Scenario 3 (Is This Allowed?): A company runs a public Bug Bounty program inviting security researchers to test `app.example.com`, but their scope page explicitly says `payments.example.com` is OUT OF SCOPE. Can you test `payments.example.com` anyway?',
          options: [
            'No — anything outside the written Scope is unauthorized and off-limits, even if it belongs to the same company',
            'Yes — if a company has a bug bounty, every server they own is fair game',
            'Yes — if you test it late at night',
            'Yes — as long as you use a VPN'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Authorization applies strictly to the systems listed in Scope. Testing out-of-scope subdomains or running prohibited tests (like Denial-of-Service) breaches the Rules of Engagement.'
        },
        {
          question:
            'Scenario 4 (Is This Allowed?): While testing an authorized target, you accidentally uncover a file containing real customer names and emails. What is the ONLY ethical and legal way to handle that data?',
          options: [
            'Stop immediately, do NOT download, keep, or share the private data, and report the exposure privately through the authorized disclosure channel',
            'Download the entire database to prove how serious the bug is',
            'Post a screenshot of the customer emails online to warn people',
            'Email the customers directly from your personal account'
          ],
          correctIndex: 0,
          explanation:
            'Exactly right. You should never save, exfiltrate, or share real personal data—stop as soon as you can see the exposure exists and report it privately to the security team.'
        },
        {
          question:
            'Setup Question 5: When you run `ip a` on your Linux machine after connecting to TryHackMe or Hack The Box with OpenVPN, which interface name and IP represent your connection inside the practice lab?',
          options: [
            '`tun0` (for example `inet 10.9.1.23/17 scope global tun0`)',
            '`lo` (`127.0.0.1`)',
            'The MAC address `00:00:00:00:00:00`',
            '`mtu 65536`'
          ],
          correctIndex: 0,
          explanation:
            'Correct! `lo` (`127.0.0.1`) is your computer talking to itself (loopback), while `tun0` is your encrypted OpenVPN tunnel into the lab network and shows your lab IP address.'
        },
        {
          question:
            'Setup Question 6: If you are learning on a laptop with limited RAM (4GB or 8GB) and cannot run a heavy VirtualBox VM smoothly, what is the easiest way to practice every Linux and CTF command?',
          options: [
            'Use Path A: TryHackMe’s in-browser AttackBox (or CyberForge’s built-in simulated terminal), which runs a full Linux environment directly inside your web browser',
            'You cannot learn cybersecurity without a 64GB RAM desktop',
            'Run commands directly against random public websites instead',
            'Disable your operating system firewall and antivirus'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Browser-based labs like the TryHackMe AttackBox offload the heavy lifting to cloud servers so any laptop can run full Linux tools smoothly.'
        }
      ]
    }
  ]
};

export const PREFLIGHT_STAGE: StageItem = {
  id: 'preflight',
  number: 0,
  title: 'Pre-Flight: Ethics, Authorization & Lab Setup',
  tagline:
    'Start here before Stage 0: Locksmith ethics, authorization & scope, where practice is OK vs NEVER OK, and your 3-path lab setup.',
  status: 'active',
  modules: [PREFLIGHT_MODULE_0]
};
