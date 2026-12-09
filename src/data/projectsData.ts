export interface ProjectArchitectureStep {
  stepNumber: number;
  nodeTitle: string;
  roleBadge: string;
  simpleDesc: string;
  technicalDesc: string;
  keyArtifact: string;
}

export interface ProjectMilestone {
  id: string;
  stepNumber: number;
  title: string;
  instructionSimple: string;
  instructionTechnical: string;
  verificationCommand: string;
  xpReward: number;
}

export interface PortfolioProject {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  difficultyBadge: 'Beginner · Foundation Lab' | 'Intermediate · Blue Team & Bash' | 'Intermediate · Python & Forensics' | 'Capstone · AppSec & Reporting';
  estimatedTime: string;
  totalXp: number;
  portfolioValueSimple: string;
  portfolioValueTechnical: string;
  linuxSkills: string[];
  cyberSkills: string[];
  architectureTitle: string;
  architectureFlow: ProjectArchitectureStep[];
  starterFilename: string;
  starterLanguage: 'Bash' | 'Python' | 'Markdown + Bash';
  starterCode: string;
  howToRunLocally: string;
  milestones: ProjectMilestone[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-1-homelab',
    number: 1,
    title: 'Personal Linux Home Lab Setup',
    subtitle:
      'Build a 100% safe, isolated local virtual machine lab with instant rollback snapshots, private Host-Only networking, and hardened SSH key access.',
    difficultyBadge: 'Beginner · Foundation Lab',
    estimatedTime: '45–60 mins',
    totalXp: 250,
    portfolioValueSimple:
      'Before testing tools or practicing system administration, every security pro builds a private "sandbox" on their own laptop. If you break a setting inside your Virtual Machine (VM), you click one button ("Restore Snapshot") and rewind time in 3 seconds without ever touching your real laptop!',
    portfolioValueTechnical:
      'Demonstrates practical hypervisor provisioning (VirtualBox / VMware / UTM), virtual network segmentation (NAT vs. Host-Only adapters), baseline Golden Image snapshotting, and key-based OpenSSH administration.',
    linuxSkills: [
      'Ubuntu Server / Desktop VM Setup',
      'Network Interface Inspection (ip a)',
      'SSH Key Pair Provisioning (ssh-keygen)',
      'UFW Host Firewall Baseline'
    ],
    cyberSkills: [
      'Network Isolation (Host-Only Subnet)',
      'Golden Snapshot Rollback Hygiene',
      'Zero-Trust SSH Hardening',
      'Attack Surface Minimization'
    ],
    architectureTitle: 'Home Lab Virtual Network & Snapshot Architecture',
    architectureFlow: [
      {
        stepNumber: 1,
        nodeTitle: 'Your Host Computer',
        roleBadge: 'Hypervisor Host',
        simpleDesc:
          'Your everyday Windows, Mac, or Linux laptop running free virtualization software (VirtualBox or UTM).',
        technicalDesc:
          'Type-2 hypervisor allocating 2 vCPUs, 4 GB RAM, and a 25 GB virtual disk (.vdi/.qcow2) to the guest OS.',
        keyArtifact: 'VirtualBox / UTM'
      },
      {
        stepNumber: 2,
        nodeTitle: 'Isolated Host-Only Switch',
        roleBadge: 'Private Lab Subnet',
        simpleDesc:
          'A private virtual cable (`192.168.56.0/24`) that lets your laptop talk to your lab VM while blocking outside internet intruders.',
        technicalDesc:
          'Virtual Layer-2 bridge (`vboxnet0`) assigning RFC 1918 private addressing isolated from the physical LAN.',
        keyArtifact: '192.168.56.10/24'
      },
      {
        stepNumber: 3,
        nodeTitle: 'Hardened Ubuntu Lab VM',
        roleBadge: 'Practice Target & Admin Box',
        simpleDesc:
          'Your Linux virtual machine locked down with `ufw` firewall rules and Ed25519 SSH keys.',
        technicalDesc:
          'Ubuntu 22.04/24.04 LTS guest running `sshd` on Port 22 with key authentication and `ufw` default-deny incoming.',
        keyArtifact: '~/.ssh/authorized_keys'
      },
      {
        stepNumber: 4,
        nodeTitle: 'Golden Baseline Snapshot',
        roleBadge: '3-Second Time Machine',
        simpleDesc:
          'A saved freeze-frame of your clean VM so you can experiment freely and revert to a clean state anytime.',
        technicalDesc:
          'Copy-on-Write (CoW) disk state & RAM checkpoint taken immediately after baseline patching and SSH hardening.',
        keyArtifact: 'Snapshot: "01-Clean-Baseline"'
      }
    ],
    starterFilename: 'homelab_bootstrap.sh',
    starterLanguage: 'Bash',
    howToRunLocally: 'chmod +x homelab_bootstrap.sh && sudo ./homelab_bootstrap.sh',
    starterCode: [
      '#!/bin/bash',
      '# ==============================================================================',
      '# PROJECT 1: Personal Linux Home Lab Baseline Setup & Verification Script',
      '# Run inside your fresh Ubuntu Virtual Machine after installing the OS.',
      '# ==============================================================================',
      '',
      'echo "=== [1/4] Updating Package Index & Installing Core Lab Tools ==="',
      'sudo apt update && sudo apt install -y ufw openssh-server curl git htop net-tools',
      '',
      'echo "=== [2/4] Inspecting Lab Network Interfaces (Look for 192.168.56.x or 10.0.2.x) ==="',
      'ip -brief address show',
      '',
      'echo "=== [3/4] Configuring UFW Firewall (Default Deny Incoming, Allow SSH) ==="',
      'sudo ufw default deny incoming',
      'sudo ufw default allow outgoing',
      'sudo ufw allow 22/tcp',
      'sudo ufw --force enable',
      'sudo ufw status verbose',
      '',
      'echo "=== [4/4] Verifying ~/.ssh Directory Permissions (700) ==="',
      'mkdir -p ~/.ssh && chmod 700 ~/.ssh',
      'ls -ld ~/.ssh',
      'echo "[+] Lab baseline ready! Take your VM Snapshot named 01-Clean-Baseline now."'
    ].join('\n'),
    milestones: [
      {
        id: 'p1-m1',
        stepNumber: 1,
        title: 'Install Hypervisor & Create Ubuntu VM',
        instructionSimple:
          'Install VirtualBox (Windows/Linux/Intel Mac) or UTM (Apple Silicon Mac) and create an Ubuntu Linux VM with 2 CPUs and 4 GB RAM.',
        instructionTechnical:
          'Provision a 64-bit Ubuntu LTS guest VM with 4096 MB RAM, 2 vCPUs, and a 25 GB dynamically allocated virtual disk.',
        verificationCommand: 'uname -a && lsb_release -a',
        xpReward: 50
      },
      {
        id: 'p1-m2',
        stepNumber: 2,
        title: 'Configure Isolated Host-Only Networking',
        instructionSimple:
          'In your VM network settings, attach a "Host-Only Adapter" so your host computer and VM share a private network (`192.168.56.x`) invisible to the outside world.',
        instructionTechnical:
          'Bind Adapter 1 to NAT (for package updates) and Adapter 2 to Host-Only (`vboxnet0`), then verify IP assignment with `ip a`.',
        verificationCommand: 'ip -brief address show',
        xpReward: 50
      },
      {
        id: 'p1-m3',
        stepNumber: 3,
        title: 'Set Up Ed25519 SSH Key Login & Lock Permissions',
        instructionSimple:
          'Generate an Ed25519 SSH key pair on your host (`ssh-keygen -t ed25519`), copy the `.pub` key into your VM\'s `~/.ssh/authorized_keys`, and set `chmod 700 ~/.ssh` and `chmod 600 ~/.ssh/authorized_keys`.',
        instructionTechnical:
          'Generate an Ed25519 keypair, populate `~/.ssh/authorized_keys`, and enforce POSIX modes `0700` on `~/.ssh` and `0600` on `authorized_keys`.',
        verificationCommand: 'ssh-keygen -t ed25519 -C "homelab" && chmod 600 ~/.ssh/authorized_keys',
        xpReward: 50
      },
      {
        id: 'p1-m4',
        stepNumber: 4,
        title: 'Enable UFW Host Firewall (Default Deny Incoming)',
        instructionSimple:
          'Turn on the Uncomplicated Firewall (`ufw`) inside your VM so only Port 22 (SSH) is allowed in and every other door is locked.',
        instructionTechnical:
          'Configure `ufw default deny incoming`, `ufw allow 22/tcp`, and verify active netfilter rules with `sudo ufw status numbered`.',
        verificationCommand: 'sudo ufw status numbered',
        xpReward: 50
      },
      {
        id: 'p1-m5',
        stepNumber: 5,
        title: 'Take Your "01-Clean-Baseline" Golden VM Snapshot',
        instructionSimple:
          'Click "Take Snapshot" in VirtualBox/UTM and name it `01-Clean-Baseline`. Now you can practice any Linux command or script knowing you are 1 click away from a fresh restore!',
        instructionTechnical:
          'Create a hypervisor checkpoint (`01-Clean-Baseline`) and document the VM subnet, SSH config, and snapshot tree in your portfolio README.',
        verificationCommand: 'echo "Golden Snapshot 01-Clean-Baseline Verified!"',
        xpReward: 50
      }
    ]
  },
  {
    id: 'proj-2-hardening-script',
    number: 2,
    title: 'Linux Server Hardening Audit Script',
    subtitle:
      'Write a defensive Bash automation script that audits a Linux server for risky 777 files, SUID binaries, weak SSH settings, firewall status, and exposed services.',
    difficultyBadge: 'Intermediate · Blue Team & Bash',
    estimatedTime: '60–75 mins',
    totalXp: 300,
    portfolioValueSimple:
      'Remember all the misconfigurations you exploited in Stage 5 (Privilege Escalation)—like world-writable `777` cron scripts, extra SUID binaries, and root SSH logins? In this project, you build the exact defensive Bash scanner that catches those flaws BEFORE an attacker does!',
    portfolioValueTechnical:
      'Combines Bash conditionals (`if/else`), process exit codes (`$?`), filesystem permission queries (`find -perm`), and daemon configuration parsing (`grep` over `/etc/ssh/sshd_config`) into an automated CIS-style hardening auditor.',
    linuxSkills: [
      'Bash Variables, Functions & Exit Codes ($?)',
      'Permission & SUID Scanning (find / -perm)',
      'Service & Socket Auditing (systemctl / ss -tulnp)',
      'Automated Report Redirection (> report.txt)'
    ],
    cyberSkills: [
      'Privilege Escalation Surface Reduction',
      'SSH Daemon Hardening (/etc/ssh/sshd_config)',
      'World-Writable File Detection',
      'Defensive Compliance Reporting'
    ],
    architectureTitle: 'Automated Linux Hardening Scanner Pipeline',
    architectureFlow: [
      {
        stepNumber: 1,
        nodeTitle: '1. Identity & Environment Check',
        roleBadge: 'Pre-Flight Guard',
        simpleDesc:
          'Checks who is running the script (`id -u`), records the server hostname and date, and starts the audit log.',
        technicalDesc:
          'Validates effective UID (`EUID`), captures `$(hostname)` and `$(date +%F)`, and initializes counters for `[PASS]` vs. `[WARN]`.',
        keyArtifact: 'ID & Timestamp Header'
      },
      {
        stepNumber: 2,
        nodeTitle: '2. SSH & Firewall Gate Audit',
        roleBadge: 'Network Perimeter',
        simpleDesc:
          'Inspects `/etc/ssh/sshd_config` to ensure `PermitRootLogin no` is set and checks if `ufw` is active.',
        technicalDesc:
          'Greps `/etc/ssh/sshd_config` for `PermitRootLogin` and `PasswordAuthentication` directives and checks `ufw status`.',
        keyArtifact: '/etc/ssh/sshd_config + ufw'
      },
      {
        stepNumber: 3,
        nodeTitle: '3. Permission & SUID Sweep',
        roleBadge: 'PrivEsc Prevention',
        simpleDesc:
          'Hunts for dangerous world-writable files (`777`) in `/etc` and `/opt` and lists all SUID (`-perm -u=s`) binaries.',
        technicalDesc:
          'Executes `find /etc /opt -type f -perm -0002` (world-writable) and `find / -perm -u=s 2>/dev/null` to flag GTFOBins risks.',
        keyArtifact: 'find -perm -u=s / -0002'
      },
      {
        stepNumber: 4,
        nodeTitle: '4. Scored Remediation Report',
        roleBadge: 'Blue Team Output',
        simpleDesc:
          'Prints a clean summary of passed checks vs. warnings and saves the full report to `hardening_report.txt`.',
        technicalDesc:
          'Aggregates warning counts and outputs actionable remediation commands (`chmod`, `systemctl`, `ufw`) with exit status.',
        keyArtifact: 'hardening_report.txt'
      }
    ],
    starterFilename: 'server_hardening_audit.sh',
    starterLanguage: 'Bash',
    howToRunLocally: 'chmod +x server_hardening_audit.sh && ./server_hardening_audit.sh',
    starterCode: [
      '#!/bin/bash',
      '# ==============================================================================',
      '# PROJECT 2: Linux Server Hardening & PrivEsc Prevention Audit Script',
      '# Author: CyberForge Cadet | Usage: ./server_hardening_audit.sh',
      '# ==============================================================================',
      '',
      'WARN_COUNT=0',
      'echo "=========================================================="',
      'echo "  LINUX HARDENING AUDIT: $(hostname) ($(date +%F))"',
      'echo "=========================================================="',
      '',
      '# 1. Check UFW Firewall Status',
      'echo -e "\\n[*] Checking UFW Firewall Status..."',
      'if ufw status 2>/dev/null | grep -q "Status: active"; then',
      '  echo "  [PASS] UFW Firewall is ACTIVE."',
      'else',
      '  echo "  [WARN] UFW Firewall is INACTIVE! Fix: sudo ufw enable"',
      '  WARN_COUNT=$((WARN_COUNT + 1))',
      'fi',
      '',
      '# 2. Check /etc/passwd and /etc/shadow Permissions',
      'echo -e "\\n[*] Auditing Critical File Permissions..."',
      'if [ -w /etc/passwd ]; then',
      '  echo "  [CRITICAL] /etc/passwd is writable by current user! Fix: sudo chmod 644 /etc/passwd"',
      '  WARN_COUNT=$((WARN_COUNT + 1))',
      'else',
      '  echo "  [PASS] /etc/passwd is protected against non-root writes."',
      'fi',
      '',
      '# 3. Check for World-Writable Scripts in /opt and /etc',
      'echo -e "\\n[*] Scanning /opt and /etc for World-Writable (777) Files..."',
      'WW_FILES=$(find /opt /etc -type f -perm -0002 2>/dev/null)',
      'if [ -z "$WW_FILES" ]; then',
      '  echo "  [PASS] Zero world-writable files found in /opt or /etc."',
      'else',
      '  echo "  [WARN] World-writable files detected (Cron PrivEsc Risk!):"',
      '  echo "$WW_FILES"',
      '  WARN_COUNT=$((WARN_COUNT + 1))',
      'fi',
      '',
      '# 4. Enumerate SUID Binaries for GTFOBins Review',
      'echo -e "\\n[*] Listing SUID Binaries (Verify against GTFOBins)..."',
      'find /usr/bin -perm -u=s 2>/dev/null | head -n 10',
      '',
      'echo -e "\\n=========================================================="',
      'echo "  AUDIT COMPLETE: $WARN_COUNT Warning(s) Found"',
      'echo "=========================================================="',
      'exit 0'
    ].join('\n'),
    milestones: [
      {
        id: 'p2-m1',
        stepNumber: 1,
        title: 'Create Script Skeleton & Header Variables',
        instructionSimple:
          'Create `server_hardening_audit.sh` with `#!/bin/bash`, initialize `WARN_COUNT=0`, and print a clean header using `$(hostname)` and `$(date +%F)`.',
        instructionTechnical:
          'Initialize the Bash script with shebang, warning accumulator variable, and command-substituted system metadata banner.',
        verificationCommand: 'chmod +x server_hardening_audit.sh && head -n 10 server_hardening_audit.sh',
        xpReward: 60
      },
      {
        id: 'p2-m2',
        stepNumber: 2,
        title: 'Add UFW Firewall & SSH Root Login Checks',
        instructionSimple:
          'Add an `if/else` block that checks if `ufw status` contains `"Status: active"` and checks `/etc/ssh/sshd_config` for `PermitRootLogin no`.',
        instructionTechnical:
          'Implement pipeline predicates with `grep -q` to validate netfilter activation and OpenSSH daemon root login restrictions.',
        verificationCommand: 'grep -E "PermitRootLogin|PasswordAuthentication" /etc/ssh/sshd_config',
        xpReward: 60
      },
      {
        id: 'p2-m3',
        stepNumber: 3,
        title: 'Add World-Writable & /etc/passwd Permission Checks',
        instructionSimple:
          'Use `if [ -w /etc/passwd ]` and `find /opt /etc -type f -perm -0002 2>/dev/null` to catch dangerous writable files that could allow privilege escalation.',
        instructionTechnical:
          'Audit write-bit exposure on `/etc/passwd` and scan for world-writable (`o+w` / octal `-0002`) files in system directories.',
        verificationCommand: 'find /opt /etc -type f -perm -0002 2>/dev/null',
        xpReward: 60
      },
      {
        id: 'p2-m4',
        stepNumber: 4,
        title: 'Add SUID Binary & Open Listening Ports Audit',
        instructionSimple:
          'Add `find / -perm -u=s 2>/dev/null` to list SUID binaries and list active listening ports so admins can spot unexpected backdoors.',
        instructionTechnical:
          'Enumerate SUID bit executables (`-perm -u=s`) and active listening TCP/UDP sockets.',
        verificationCommand: 'find / -perm -u=s 2>/dev/null',
        xpReward: 60
      },
      {
        id: 'p2-m5',
        stepNumber: 5,
        title: 'Run Full Audit & Save Output Report',
        instructionSimple:
          'Run `./server_hardening_audit.sh > hardening_report.txt` on your lab VM and include a sample report in your GitHub portfolio repository.',
        instructionTechnical:
          'Execute the audit script, redirect stdout to `hardening_report.txt`, and verify exit code `0` (`echo $?`).',
        verificationCommand: './server_hardening_audit.sh > hardening_report.txt && cat hardening_report.txt',
        xpReward: 60
      }
    ]
  },
  {
    id: 'proj-3-python-fim',
    number: 3,
    title: 'Python File Integrity & Log Summary Monitor',
    subtitle:
      'Build a Python 3 defensive tool using hashlib and json that computes SHA-256 fingerprints of critical Linux files and summarizes SSH failures in /var/log/auth.log.',
    difficultyBadge: 'Intermediate · Python & Forensics',
    estimatedTime: '75–90 mins',
    totalXp: 350,
    portfolioValueSimple:
      'Enterprise security teams use File Integrity Monitoring (FIM) tools like Wazuh or Tripwire to alert them if an intruder modifies `/etc/passwd` or `/etc/ssh/sshd_config`. Building your own working Python SHA-256 File Integrity + Auth Log Monitor is an impressive Blue Team portfolio centerpiece!',
    portfolioValueTechnical:
      'Demonstrates Python 3 standard library mastery (`hashlib.sha256`, `json`, `pathlib`/`os`, context managers) applied to host-based intrusion detection (HIDS), cryptographic integrity verification, and syslog aggregation.',
    linuxSkills: [
      'Critical Config Paths (/etc/passwd, /etc/hosts)',
      'Linux Auth Log Structure (/var/log/auth.log)',
      'Binary File Streams ("rb")',
      'Executable Python Scripts (#!/usr/bin/env python3)'
    ],
    cyberSkills: [
      'SHA-256 File Integrity Monitoring (FIM)',
      'JSON Baseline Comparison',
      'SSH Brute-Force Log Summarization',
      'Host Intrusion Detection (HIDS) Logic'
    ],
    architectureTitle: 'Python SHA-256 FIM & Auth Log Monitor Architecture',
    architectureFlow: [
      {
        stepNumber: 1,
        nodeTitle: '1. Watchlist & Baseline JSON',
        roleBadge: 'Trusted Snapshot',
        simpleDesc:
          'Reads a list of critical Linux files (`/etc/passwd`, `/etc/hosts`) and records their trusted SHA-256 hashes in `baseline_hashes.json`.',
        technicalDesc:
          'Serializes path-to-SHA256 key-value mappings into `baseline_hashes.json` via `json.dump()`.',
        keyArtifact: 'baseline_hashes.json'
      },
      {
        stepNumber: 2,
        nodeTitle: '2. SHA-256 Binary Hasher',
        roleBadge: 'hashlib Engine',
        simpleDesc:
          'Opens each watched file in binary mode (`"rb"`) and computes its live 64-character SHA-256 digest.',
        technicalDesc:
          'Streams file bytes through `hashlib.sha256(f.read()).hexdigest()` to produce a deterministic 256-bit digest.',
        keyArtifact: 'hashlib.sha256().hexdigest()'
      },
      {
        stepNumber: 3,
        nodeTitle: '3. Drift & Tamper Detector',
        roleBadge: 'Integrity Diff',
        simpleDesc:
          'Compares each file\'s current SHA-256 hash against the saved baseline and prints `[OK]` or `[TAMPER ALERT]`.',
        technicalDesc:
          'Evaluates dictionary equality (`current_hash != baseline[path]`) to detect unauthorized file modification.',
        keyArtifact: '[OK] vs [TAMPER ALERT]'
      },
      {
        stepNumber: 4,
        nodeTitle: '4. Auth.log Threat Summarizer',
        roleBadge: 'Log Telemetry',
        simpleDesc:
          'Scans `/var/log/auth.log` for `"Failed password"` and `"sudo:"` lines and prints an instant threat summary.',
        technicalDesc:
          'Iterates over `/var/log/auth.log` lines to aggregate SSH authentication failures and privilege escalation events.',
        keyArtifact: 'Security Summary Report'
      }
    ],
    starterFilename: 'fim_log_monitor.py',
    starterLanguage: 'Python',
    howToRunLocally: 'python3 fim_log_monitor.py',
    starterCode: [
      '#!/usr/bin/env python3',
      '"""',
      'PROJECT 3: Python SHA-256 File Integrity & Auth Log Summary Monitor',
      'Computes SHA-256 hashes of critical Linux files and summarizes /var/log/auth.log.',
      '"""',
      'import hashlib',
      'import json',
      'import os',
      '',
      'WATCHED_FILES = ["/etc/passwd", "/etc/hosts"]',
      'BASELINE_FILE = "baseline_hashes.json"',
      'AUTH_LOG_PATH = "/var/log/auth.log"',
      '',
      'def compute_sha256(filepath: str) -> str:',
      '    """Open a file in binary mode ("rb") and return its 64-char SHA-256 hex digest."""',
      '    with open(filepath, "rb") as file:',
      '        return hashlib.sha256(file.read()).hexdigest()',
      '',
      'def verify_file_integrity():',
      '    print("=== [PART 1] SHA-256 FILE INTEGRITY MONITOR ===")',
      '    current_hashes = {}',
      '    for path in WATCHED_FILES:',
      '        if os.path.exists(path):',
      '            current_hashes[path] = compute_sha256(path)',
      '',
      '    if not os.path.exists(BASELINE_FILE):',
      '        with open(BASELINE_FILE, "w") as out:',
      '            json.dump(current_hashes, out, indent=2)',
      '        print(f"[+] Created initial trusted baseline in {BASELINE_FILE}")',
      '        return',
      '',
      '    with open(BASELINE_FILE, "r") as f:',
      '        baseline = json.load(f)',
      '',
      '    for path, live_hash in current_hashes.items():',
      '        expected = baseline.get(path)',
      '        if live_hash == expected:',
      '            print(f"  [OK] {path} matches baseline ({live_hash[:12]}...)")',
      '        else:',
      '            print(f"  [TAMPER ALERT] {path} hash changed!")',
      '            print(f"     Expected: {expected}")',
      '            print(f"     Found:    {live_hash}")',
      '',
      'def summarize_auth_log():',
      '    print("\\n=== [PART 2] /var/log/auth.log THREAT SUMMARY ===")',
      '    if not os.path.exists(AUTH_LOG_PATH):',
      '        print(f"  [i] {AUTH_LOG_PATH} not found (test with a sample auth.log file).")',
      '        return',
      '    failed_ssh = 0',
      '    sudo_commands = 0',
      '    with open(AUTH_LOG_PATH, "r") as log:',
      '        for line in log:',
      '            if "Failed password" in line:',
      '                failed_ssh += 1',
      '            if "sudo:" in line and "COMMAND=" in line:',
      '                sudo_commands += 1',
      '    print(f"  • Failed SSH Password Attempts: {failed_ssh}")',
      '    print(f"  • Sudo Commands Executed:       {sudo_commands}")',
      '    if failed_ssh > 5:',
      '        print("  [ALERT] High SSH failure rate detected — check source IPs!")',
      '',
      'if __name__ == "__main__":',
      '    verify_file_integrity()',
      '    summarize_auth_log()'
    ].join('\n'),
    milestones: [
      {
        id: 'p3-m1',
        stepNumber: 1,
        title: 'Write the Binary SHA-256 Hash Function (`compute_sha256`)',
        instructionSimple:
          'Write a Python function that opens any file in `"rb"` (Read Binary) mode and returns `hashlib.sha256(file.read()).hexdigest()`.',
        instructionTechnical:
          'Implement `compute_sha256(filepath)` using a binary context manager and `hashlib.sha256()`.',
        verificationCommand: 'python3 -c \'import hashlib; print(hashlib.sha256(b"cyberforge").hexdigest())\'',
        xpReward: 70
      },
      {
        id: 'p3-m2',
        stepNumber: 2,
        title: 'Save & Load the Trusted Baseline in JSON (`baseline_hashes.json`)',
        instructionSimple:
          'On the first run, save the dictionary of `{filepath: sha256_hash}` to `baseline_hashes.json` using `json.dump()`. On future runs, load it with `json.load()`.',
        instructionTechnical:
          'Persist and deserialize the baseline hash map using Python\'s `json` standard library module.',
        verificationCommand: 'python3 fim_log_monitor.py && cat baseline_hashes.json',
        xpReward: 70
      },
      {
        id: 'p3-m3',
        stepNumber: 3,
        title: 'Test Tamper Detection by Modifying a Watched Test File',
        instructionSimple:
          'Add a local test file `test_config.conf` to `WATCHED_FILES`, generate your baseline, change 1 letter inside `test_config.conf`, and re-run the script to watch `[TAMPER ALERT]` fire!',
        instructionTechnical:
          'Verify avalanche-effect digest mismatch detection by mutating a single byte in a watched target file.',
        verificationCommand: 'echo "modified=true" >> test_config.conf && python3 fim_log_monitor.py',
        xpReward: 70
      },
      {
        id: 'p3-m4',
        stepNumber: 4,
        title: 'Add `/var/log/auth.log` Failed SSH & Sudo Counter',
        instructionSimple:
          'Open `/var/log/auth.log` (or a sample log file), loop through each line, and count how many times `"Failed password"` and `"sudo:"` appear.',
        instructionTechnical:
          'Parse authentication log streams line-by-line to quantify brute-force attempts and `sudo` command invocations.',
        verificationCommand: 'python3 fim_log_monitor.py',
        xpReward: 70
      },
      {
        id: 'p3-m5',
        stepNumber: 5,
        title: 'Schedule Your Monitor with Cron & Document on GitHub',
        instructionSimple:
          'Show how a sysadmin schedules `python3 /opt/fim_log_monitor.py` in `/etc/crontab` and save your clean script and sample output in your portfolio!',
        instructionTechnical:
          'Document cron scheduling (`*/15 * * * * root /usr/bin/python3 /opt/fim_log_monitor.py`) and sample alert output.',
        verificationCommand: 'chmod 700 fim_log_monitor.py && ./fim_log_monitor.py',
        xpReward: 70
      }
    ]
  },
  {
    id: 'proj-4-webapp-review',
    number: 4,
    title: 'Authorized Web App Security Review Notebook',
    subtitle:
      'Conduct a structured defensive security review of an authorized local practice web app (OWASP Juice Shop or DVWA) and produce a professional remediation report.',
    difficultyBadge: 'Capstone · AppSec & Reporting',
    estimatedTime: '90 mins',
    totalXp: 400,
    portfolioValueSimple:
      'In real cybersecurity jobs, finding a bug is only half the job—the other half is writing a clear, helpful report explaining the risk to developers and showing the exact code fix! This project gives you a reusable, recruiter-ready defensive assessment template.',
    portfolioValueTechnical:
      'Synthesizes Stage 3 (Nmap/HTTP Header Recon), Stage 4 (OWASP Top 5 Defensive Remediation), and Stage 8 (Log Verification) into a structured Application Security (AppSec) assessment deliverable.',
    linuxSkills: [
      'HTTP Header Inspection (curl -i)',
      'Port & Service Verification (nmap -sV)',
      'Local Practice Container/VM Hosting',
      'Evidence & Log Correlation'
    ],
    cyberSkills: [
      'OWASP Top 5 Defensive Code Review',
      'Security Header Auditing (CSP, X-Frame-Options)',
      'Access Control (IDOR) & Input Validation Testing',
      'Executive & Developer Remediation Reporting'
    ],
    architectureTitle: '4-Phase Defensive Web Application Review Workflow',
    architectureFlow: [
      {
        stepNumber: 1,
        nodeTitle: '1. Authorized Local Target Setup',
        roleBadge: 'Rules of Engagement',
        simpleDesc:
          'Run an intentionally vulnerable training app (`OWASP Juice Shop` or `DVWA`) locally on `127.0.0.1` inside your own VM.',
        technicalDesc:
          'Deploy a local training instance bound strictly to loopback (`127.0.0.1:3000`) within your isolated Home Lab VM.',
        keyArtifact: 'http://127.0.0.1:3000'
      },
      {
        stepNumber: 2,
        nodeTitle: '2. Surface & HTTP Header Audit',
        roleBadge: 'nmap + curl -i',
        simpleDesc:
          'Check exposed ports with `nmap`, inspect HTTP response headers with `curl -i`, and check `robots.txt`.',
        technicalDesc:
          'Audit server banner disclosure (`Server:`, `X-Powered-By:`) and missing defensive headers (`Content-Security-Policy`).',
        keyArtifact: 'curl -i http://127.0.0.1:3000'
      },
      {
        stepNumber: 3,
        nodeTitle: '3. Input & Access Control Review',
        roleBadge: 'OWASP Top 5 Checklist',
        simpleDesc:
          'Test whether inputs are parameterized, file paths are allowlisted, and private records check `ownerId === session.userId`.',
        technicalDesc:
          'Verify defenses against SQLi, Command Injection, Path Traversal (LFI), IDOR, and unescaped XSS reflection.',
        keyArtifact: 'Vulnerable vs. Fixed Code'
      },
      {
        stepNumber: 4,
        nodeTitle: '4. Developer Remediation Report',
        roleBadge: 'Portfolio Deliverable',
        simpleDesc:
          'Write a clean Markdown report pairing each finding with its Linux/app impact and the exact hardened code fix.',
        technicalDesc:
          'Produce a structured Markdown assessment with Severity, Root Cause, Proof of Concept, and Parameterized/Allowlisted Fix.',
        keyArtifact: 'security_review_report.md'
      }
    ],
    starterFilename: 'security_review_report.md',
    starterLanguage: 'Markdown + Bash',
    howToRunLocally: 'curl -i http://127.0.0.1:3000 && cat security_review_report.md',
    starterCode: [
      '# Authorized Web Application Security Review Report',
      '**Target Environment:** Local Practice Lab (`http://127.0.0.1:3000` — Isolated VM)',
      '**Assessor:** CyberForge Academy Cadet',
      '**Methodology:** 5-Phase Reconnaissance, OWASP Top 5 Review & Linux Log Verification',
      '',
      '---',
      '',
      '## Phase 1: Service & HTTP Header Baseline (`nmap` & `curl -i`)',
      '```bash',
      '$ nmap -sV -p 80,443,3000 127.0.0.1',
      '$ curl -i http://127.0.0.1:3000',
      '$ curl http://127.0.0.1:3000/robots.txt',
      '```',
      '- **Header Finding:** Server exposes technology version in `X-Powered-By` and lacks `Content-Security-Policy`.',
      '- **Defensive Fix:** Disable version banners and add `Content-Security-Policy` and `X-Content-Type-Options: nosniff`.',
      '',
      '---',
      '',
      '## Phase 2: OWASP Top 5 Defensive Code Findings',
      '',
      '### Finding 01 — Missing Resource Ownership Check (IDOR / Access Control)',
      '- **Risk Rating:** High',
      '- **Root Cause:** Endpoint `/api/orders/:id` returns order records by ID without verifying `order.ownerId === req.session.userId`.',
      '- **Linux / App Impact:** Any authenticated user can enumerate sequential IDs to read other users\' records.',
      '- **Recommended Secure Code Fix:**',
      '```javascript',
      'if (!order || order.ownerId !== req.session.userId) {',
      '  return res.status(403).json({ error: "Access Denied" });',
      '}',
      '```',
      '',
      '### Finding 02 — Unparameterized Database Query (Input Validation)',
      '- **Risk Rating:** Critical',
      '- **Root Cause:** User input is concatenated directly into a SQL query string.',
      '- **Recommended Secure Code Fix:** Replace string concatenation with Prepared Statements (`?` placeholders).'
    ].join('\n'),
    milestones: [
      {
        id: 'p4-m1',
        stepNumber: 1,
        title: 'Launch an Authorized Local Practice Web App in Your Lab VM',
        instructionSimple:
          'Start a legal, local practice app (like OWASP Juice Shop or a local Python/Node test server) listening only on `127.0.0.1` inside your Home Lab VM.',
        instructionTechnical:
          'Bind an authorized training target (`juice-shop` or local test server) to `127.0.0.1` so all testing stays 100% local.',
        verificationCommand: 'nmap -sV -p 3000,8000 127.0.0.1',
        xpReward: 80
      },
      {
        id: 'p4-m2',
        stepNumber: 2,
        title: 'Audit HTTP Response Headers & robots.txt with curl',
        instructionSimple:
          'Run `curl -i` against your local target and document which security headers are present or missing (`Server`, `X-Powered-By`, `Content-Security-Policy`).',
        instructionTechnical:
          'Inspect raw HTTP response headers via `curl -i` and check `/robots.txt` and `/sitemap.xml` for unintended route disclosure.',
        verificationCommand: 'curl -i http://127.0.0.1:3000',
        xpReward: 80
      },
      {
        id: 'p4-m3',
        stepNumber: 3,
        title: 'Document 1 Input Validation Finding & Its Parameterized Fix',
        instructionSimple:
          'In your `security_review_report.md` notebook, document an Input Validation flaw (SQLi, LFI, or Command Injection) and write the exact parameterized or allowlisted code fix.',
        instructionTechnical:
          'Provide side-by-side vulnerable vs. remediated code demonstrating prepared statements or strict filename allowlisting.',
        verificationCommand: 'cat security_review_report.md',
        xpReward: 80
      },
      {
        id: 'p4-m4',
        stepNumber: 4,
        title: 'Document 1 Access Control (IDOR) or Credential Handling Finding',
        instructionSimple:
          'Document how missing ownership checks (`IDOR`) or hardcoded secrets put the app at risk, and provide the hardened server-side authorization check.',
        instructionTechnical:
          'Detail object-level authorization enforcement (`ownerId === session.userId`) and environment-variable secret isolation.',
        verificationCommand: 'grep -i "Finding" security_review_report.md',
        xpReward: 80
      },
      {
        id: 'p4-m5',
        stepNumber: 5,
        title: 'Correlate Your Review With Server Access Logs',
        instructionSimple:
          'Check the web server\'s access log after your test requests to show how your audit requests appeared in the logs (`Status 200`, `403`, `404`), completing the Red + Blue Team circle!',
        instructionTechnical:
          'Include a log-correlation section demonstrating the HTTP access log entries generated during the assessment.',
        verificationCommand: 'tail -n 20 /var/log/apache2/access.log',
        xpReward: 80
      }
    ]
  }
];
