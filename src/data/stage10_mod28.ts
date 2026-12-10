import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_28_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'windows_triage_dump.txt': {
            name: 'windows_triage_dump.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== WINDOWS WORKSTATION TRIAGE DUMP (WIN-WS04) ===\nHost OS: Microsoft Windows 10 Enterprise LTSC\nSystem Root: C:\\Windows\\System32\nCurrent User: WORKGROUP\\svc_backup\n\n[PRIVILEGE INFORMATION - whoami /priv]\nPrivilege Name                Description                               State\n============================= ========================================= ========\nSeChangeNotifyPrivilege       Bypass traverse checking                  Enabled\nSeImpersonatePrivilege        Impersonate a client after authentication Enabled\n\n[BACKGROUND SERVICES - sc query]\nSERVICE_NAME: WinBackupAgent\nBINARY_PATH_NAME: C:\\Program Files\\BackupSuite\\agent.exe\nSERVICE_ACCOUNT: LocalSystem\nFLAG: FLAG{W1ND0WS_FUND4M3NT4LS_SYST3M32}'
          },
          'powershell_notes.txt': {
            name: 'powershell_notes.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== LINUX TO WINDOWS CLI CHEAT SHEET ===\n- pwd         -> cd (CMD) / Get-Location (PowerShell)\n- ls -la      -> dir /a (CMD) / Get-ChildItem -Force (PowerShell)\n- cat file    -> type file (CMD) / Get-Content file (PowerShell)\n- id / whoami -> whoami /all (shows user SID, groups, and token privileges)'
          }
        }
      }
    }
  }
};

export const STAGE10_MODULE_28: ModuleItem = {
  id: 'mod-28',
  stageId: 'stage-10',
  number: 28,
  title: 'Module 28: Windows Fundamentals for Hackers',
  summary:
    'Translate your Linux survival skills to Windows targets: understand drive letters and C:\\Windows\\System32, compare Command Prompt (CMD) vs. PowerShell, inspect accounts and SeImpersonatePrivilege tokens with whoami /priv, and understand Windows Services and the Registry.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-28-1',
      moduleId: 'mod-28',
      number: '28.1',
      title: 'Windows Fundamentals for Hackers',
      subtitle:
        'Map every Linux concept you already know—folders, users, root, daemons, and bash—straight onto Windows drive trees, NT AUTHORITY\\SYSTEM, Services, and PowerShell.',
      estimatedMinutes: 20,
      xp: 300,
      analogy: {
        objectTitle: 'Same Office Building, Different Room Labels (Linux vs. Windows)',
        simpleStory:
          'If you already know how to navigate a Linux house, learning Windows is like visiting an identical office building down the street where the signs are written in a slightly different dialect. Instead of one big `/` root tree, Windows starts at drive letters like `C:\\`. Instead of the all-powerful `root` superuser, Windows has **`NT AUTHORITY\\SYSTEM`**. And instead of `bash`, Windows gives you two shells: the classic text-based **Command Prompt (`cmd.exe`)** and the modern object-powered **PowerShell**!',
        technicalStory:
          'Windows NT architectures organize storage per volume (`C:\\`), store core OS binaries and DLLs inside `C:\\Windows\\System32`, manage configuration through a hierarchical binary database called the Windows Registry (`HKLM`, `HKCU`), and enforce access control via Security Identifiers (SIDs) and access tokens (`whoami /priv`) rather than POSIX UID/GID bitmasks.',
        mappings: [
          {
            realWorld: 'Building Floor Plan Starting at C:\\',
            cyberTerm: '`C:\\Users`, `C:\\Program Files`, `C:\\Windows\\System32`',
            plainMeaning:
              'The core Windows folders corresponding to Linux `/home`, `/opt` or `/usr/bin`, and `/sbin` + `/lib`.'
          },
          {
            realWorld: 'Master Building Engineer Above Even the Manager',
            cyberTerm: '`NT AUTHORITY\\SYSTEM` (LocalSystem)',
            plainMeaning:
              'The highest built-in Windows operating system account—equivalent to Linux `root` (UID 0).'
          },
          {
            realWorld: 'Special Keycard Perks Printed on Your Badge',
            cyberTerm: 'Access Token Privileges (`whoami /priv`)',
            plainMeaning:
              'Granular OS capabilities attached to your login session, such as `SeImpersonatePrivilege` or `SeDebugPrivilege`.'
          },
          {
            realWorld: 'Central Building Control Binder',
            cyberTerm: 'Windows Registry (`HKLM` & `HKCU`)',
            plainMeaning:
              'A centralized tree of system and user settings that replaces hundreds of separate Linux `/etc/*.conf` text files.'
          }
        ]
      },
      visualModel: {
        title: 'Translating Linux Muscle Memory to Windows in 4 Steps',
        type: 'os-layers',
        subtitleSimple:
          'Whenever you land on a Windows shell in a CTF or TryHackMe room, mentally swap these four building blocks.',
        subtitleTechnical:
          'Mapping POSIX filesystems, UIDs, shells, and init daemons to Windows NT volumes, SIDs/Tokens, PowerShell cmdlets, and the Service Control Manager (SCM).',
        steps: [
          {
            id: 'step-28-1',
            label: '1. The Filesystem Tree',
            actor: 'C:\\ Volume',
            simpleDesc:
              'Windows uses backslashes (`\\`) and drive letters (`C:\\`). User desktops and downloads live in `C:\\Users\\<username>`, installed apps live in `C:\\Program Files`, and the OS engine lives in `C:\\Windows\\System32`.',
            technicalDesc:
              'NTFS volumes mount under drive letters. 64-bit system binaries and DLLs reside in `C:\\Windows\\System32`, while 32-bit binaries use `C:\\Windows\\SysWOW64`.',
            packetOrCommandPreview: 'C:\\Users\\Administrator\\Desktop\\root.txt'
          },
          {
            id: 'step-28-2',
            label: '2. Accounts & Privileges',
            actor: 'Access Token',
            simpleDesc:
              'Every account has a unique Security Identifier (SID) like `S-1-5-21-...-500` (built-in Administrator). Running `whoami /priv` shows special token powers—if you see `SeImpersonatePrivilege` enabled, you can often escalate straight to `SYSTEM`!',
            technicalDesc:
              'Upon authentication, LSASS issues an access token containing the user SID, group SIDs, and privilege array (`SeImpersonatePrivilege`, `SeDebugPrivilege`).',
            packetOrCommandPreview: 'whoami /priv -> SeImpersonatePrivilege (Enabled)'
          },
          {
            id: 'step-28-3',
            label: '3. The Two Windows Shells',
            actor: 'CMD vs. PowerShell',
            simpleDesc:
              'Command Prompt (`cmd.exe`) is the classic DOS-style shell (`dir`, `type`, `ipconfig`). PowerShell is a modern automation shell built on `Verb-Noun` commands called cmdlets (`Get-ChildItem`, `Get-Content`, `Get-Service`).',
            technicalDesc:
              'While `cmd.exe` streams raw text, PowerShell passes structured .NET objects across the pipeline and provides full access to WMI/CIM and the Win32 API.',
            packetOrCommandPreview: 'CMD: dir /a C:\\Users  <-->  PS: Get-ChildItem -Force C:\\Users'
          },
          {
            id: 'step-28-4',
            label: '4. Services & The Registry',
            actor: 'SCM & Registry',
            simpleDesc:
              'Windows Services are background programs (like Linux daemons) that often run as `LocalSystem`. Their startup paths and settings live inside the Windows Registry under `HKLM` (machine-wide) and `HKCU` (current user).',
            technicalDesc:
              'Service configurations are stored under `HKLM\\SYSTEM\\CurrentControlSet\\Services\\<ServiceName>`. Misconfigured service binary permissions or unquoted service paths are classic privilege escalation vectors.',
            packetOrCommandPreview: 'sc query / Get-Service -> Inspect running background services'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Inspect Collected Windows Triage Notes',
          fullCommand: 'cat powershell_notes.txt',
          summarySimple:
            'Read the quick-reference translation sheet mapping everyday Linux commands to Windows CMD and PowerShell.',
          summaryTechnical:
            'Outputs the local reference file comparing POSIX shell utilities (`pwd`, `ls -la`, `cat`, `id`) with `cmd.exe` and PowerShell equivalents.',
          sampleOutput: `=== LINUX TO WINDOWS CLI CHEAT SHEET ===
- pwd         -> cd (CMD) / Get-Location (PowerShell)
- ls -la      -> dir /a (CMD) / Get-ChildItem -Force (PowerShell)
- cat file    -> type file (CMD) / Get-Content file (PowerShell)
- id / whoami -> whoami /all (shows user SID, groups, and token privileges)`,
          tokens: [
            {
              part: 'cat',
              role: 'command',
              simpleMeaning: 'Read and print a text file in your terminal',
              technicalMeaning: 'Concatenate and print file contents to stdout (equivalent to `type` in CMD or `Get-Content` in PowerShell)'
            },
            {
              part: 'powershell_notes.txt',
              role: 'argument',
              simpleMeaning: 'Quick-reference file mapping Linux commands to Windows CMD and PowerShell',
              technicalMeaning: 'Target text file in `/home/cadet`'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Audit a Windows Host Triage Dump (`whoami /priv` & Services)',
          fullCommand: 'cat windows_triage_dump.txt',
          summarySimple:
            'Inspect the captured output of `whoami /priv` and `sc query` from Windows workstation `WIN-WS04`.',
          summaryTechnical:
            'Displays the enumerated Windows access token privileges (`SeImpersonatePrivilege`) and Service Control Manager entry running under `LocalSystem`.',
          sampleOutput: `=== WINDOWS WORKSTATION TRIAGE DUMP (WIN-WS04) ===
Host OS: Microsoft Windows 10 Enterprise LTSC
System Root: C:\\Windows\\System32
Current User: WORKGROUP\\svc_backup

[PRIVILEGE INFORMATION - whoami /priv]
Privilege Name                Description                               State
============================= ========================================= ========
SeChangeNotifyPrivilege       Bypass traverse checking                  Enabled
SeImpersonatePrivilege        Impersonate a client after authentication Enabled

[BACKGROUND SERVICES - sc query]
SERVICE_NAME: WinBackupAgent
BINARY_PATH_NAME: C:\\Program Files\\BackupSuite\\agent.exe
SERVICE_ACCOUNT: LocalSystem
FLAG: FLAG{W1ND0WS_FUND4M3NT4LS_SYST3M32}`,
          tokens: [
            {
              part: 'cat',
              role: 'command',
              simpleMeaning: 'Print the full contents of the file',
              technicalMeaning: 'Read file to standard output'
            },
            {
              part: 'windows_triage_dump.txt',
              role: 'argument',
              simpleMeaning: 'Captured Windows enumeration dump containing `whoami /priv` and service configuration',
              technicalMeaning: 'Triage artifact from host WIN-WS04'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Filter Windows Enumeration Output for Escalation Privileges & Flags',
          fullCommand: 'grep -i "SeImpersonate" windows_triage_dump.txt',
          summarySimple:
            'Quickly search a Windows triage dump for the high-value `SeImpersonatePrivilege` token.',
          summaryTechnical:
            'Case-insensitive regular expression filter targeting token impersonation privileges commonly abused via PrintSpoofer or GodPotato.',
          sampleOutput: `SeImpersonatePrivilege        Impersonate a client after authentication Enabled`,
          tokens: [
            {
              part: 'grep',
              role: 'command',
              simpleMeaning: 'Search text line by line for matching words',
              technicalMeaning: 'Pattern search utility'
            },
            {
              part: '-i',
              role: 'flag',
              simpleMeaning: 'Ignore uppercase vs. lowercase letters',
              technicalMeaning: 'Case-insensitive match'
            },
            {
              part: '"SeImpersonate"',
              role: 'argument',
              simpleMeaning: 'Look for the dangerous `SeImpersonatePrivilege` Windows token permission',
              technicalMeaning: 'Search pattern matching `SeImpersonatePrivilege`'
            },
            {
              part: 'windows_triage_dump.txt',
              role: 'argument',
              simpleMeaning: 'The Windows enumeration dump file to search',
              technicalMeaning: 'Input file path'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Windows Fundamentals 1',
        platform: 'TryHackMe',
        scenarioSimple:
          'In TryHackMe’s Windows Fundamentals series and beginner Windows boxes, you connect via Remote Desktop (RDP) or catch a `cmd.exe` / PowerShell shell. Your first 60 seconds always follow the same routine: check who you are (`whoami` and `whoami /priv`), inspect `C:\\Users`, and check running services (`sc query` or `Get-Service`).',
        scenarioTechnical:
          'Initial Windows post-exploitation triage centers on token enumeration (`whoami /all`), OS build/patch level verification (`systeminfo`), and service binary auditing (`sc qc`, `Get-CimInstance Win32_Service`).',
        clueToLookFor:
          'Look at the output of `whoami /priv` for `SeImpersonatePrivilege` (Enabled), check `C:\\Users\\` for user and administrator desktop flags (`user.txt` and `root.txt`), and look at custom background services in `C:\\Program Files` running as `LocalSystem`.',
        numberOneMistake:
          'Confusing `/` (forward slash) and `\\` (backslash) in Windows CMD! While PowerShell accepts both `/` and `\\` in file paths, classic `cmd.exe` treats `/a` or `/priv` as command flags and requires `\\` for folder paths like `C:\\Windows\\System32`.',
        proTip:
          'Whenever you land in a limited `cmd.exe` shell on Windows, type `powershell` and press Enter to upgrade right into an interactive PowerShell session with tab-completion and cmdlets!'
      },
      lab: {
        id: 'lab-28-1',
        title: 'Micro-Lab 28: Triage the Windows Workstation Dump',
        scenarioSimple:
          'Your team collected an enumeration snapshot (`windows_triage_dump.txt`) and a CLI translation sheet (`powershell_notes.txt`) from a target Windows workstation (`WIN-WS04`). Inspect the captured Windows triage dump, identify the enabled `SeImpersonatePrivilege` token and the `LocalSystem` backup service, and submit the flag!',
        scenarioTechnical:
          'Analyze the captured host triage output in `/home/cadet/windows_triage_dump.txt` to verify token privileges (`whoami /priv`), identify the `LocalSystem` service binary path, and extract the flag.',
        targetIp: '10.10.10.28',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge',
        flagValue: 'FLAG{W1ND0WS_FUND4M3NT4LS_SYST3M32}',
        xpReward: 300,
        filesystem: MODULE_28_FILESYSTEM,
        objectives: [
          {
            id: 'obj-28-1',
            label: 'List the files in your home directory (ls) or inspect powershell_notes.txt',
            checkCommandOrOutput: 'powershell_notes.txt'
          },
          {
            id: 'obj-28-2',
            label: 'Read windows_triage_dump.txt (cat windows_triage_dump.txt) to inspect whoami /priv and service paths',
            checkCommandOrOutput: 'SeImpersonatePrivilege'
          },
          {
            id: 'obj-28-3',
            label: 'Capture the Windows Fundamentals flag from the bottom of windows_triage_dump.txt',
            checkCommandOrOutput: 'FLAG{W1ND0WS_FUND4M3NT4LS_SYST3M32}'
          }
        ],
        hints: [
          'Run `ls` to see the files in your current directory.',
          'Run `cat windows_triage_dump.txt` to inspect the captured Windows `whoami /priv` and `sc query` output.',
          'Copy `FLAG{W1ND0WS_FUND4M3NT4LS_SYST3M32}` from the bottom of `windows_triage_dump.txt` and submit it in the flag box.'
        ]
      },
      quizQuestion: {
        question:
          'Which built-in Windows account is the highest operating-system superuser (equivalent to `root` on Linux), and which command reveals enabled token privileges like `SeImpersonatePrivilege`?',
        options: [
          '`NT AUTHORITY\\SYSTEM` (LocalSystem) is the highest Windows account, and `whoami /priv` lists your current token privileges',
          '`C:\\Guest` is the highest Windows account, and `ls -la` lists your token privileges',
          '`sudo_user` is the highest Windows account, and `chmod 777` lists your token privileges',
          'Windows does not have a superuser account or privileges'
        ],
        correctIndex: 0,
        explanation:
          'Correct! `NT AUTHORITY\\SYSTEM` (LocalSystem) is the ultimate Windows operating-system account above even local Administrators, and `whoami /priv` (or `whoami /all`) displays the special token privileges attached to your session.'
      }
    }
  ]
};
