import { ModuleItem, VirtualFileNode } from '../types/academy';

const MODULE_24_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'notes.txt': {
            name: 'notes.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== CTF BOX WORKSPACE NOTES ===\nSession: tmux new -s box1\nPane 1: gobuster dir -u http://10.10.10.15 -w common.txt\nPane 2: nc -lvnp 4444\n\n[TODO] Append the target IP note using: echo "Target: 10.10.10.15" >> notes.txt'
          },
          'exploit.py': {
            name: 'exploit.py',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content:
              '#!/usr/bin/env python3\n# Edited in vim (Press i for Insert Mode -> Esc -> :wq to Save & Quit)\nTARGET_IP = "10.10.10.15"\nCALLBACK_PORT = 4444\nprint(f"[*] Connecting to {TARGET_IP}:{CALLBACK_PORT}...")'
          },
          '.tmux_survival_cheat.txt': {
            name: '.tmux_survival_cheat.txt',
            type: 'file',
            hidden: true,
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== TERMINAL SURVIVAL CHEAT CARD (nano / vim / tmux) ===\n1. nano shortcuts: Ctrl+O -> Enter (Save), Ctrl+W (Search), Ctrl+X (Exit). Remember: ^X = Ctrl+X!\n2. vim 4 survival keys: i (Insert Mode to type), Esc (Back to Normal Mode), :wq (Save & Quit), :q! (Emergency Quit WITHOUT saving).\n3. tmux prefix key: Ctrl+B then % (Split Left/Right), Ctrl+B then " (Split Top/Bottom), Ctrl+B then d (Detach safely).\n\nTerminal Survival Verification Flag:\nflag{terminal_survival_nano_vim_tmux_24}'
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
        content: '127.0.0.1\tlocalhost\n10.10.10.15\tthm-box.lab'
      }
    }
  }
};

export const STAGE9_MODULE_24: ModuleItem = {
  id: 'mod-24',
  stageId: 'stage-9',
  number: 24,
  title: 'Module 24: Terminal Survival: nano, vim, and tmux',
  summary:
    'Never get trapped inside a Linux text editor again: master nano shortcuts (^O, ^W, ^X), vim Normal vs Insert mode (:wq and :q!), and tmux multi-pane sessions (Ctrl+B, split panes, detach & reattach).',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-24-1',
      moduleId: 'mod-24',
      number: '24.1',
      title: 'Terminal Survival: nano, vim, and tmux',
      subtitle:
        'Edit files safely in nano, escape or save cleanly in vim without panicking, and run 3 hacking tools side-by-side in one terminal window with tmux.',
      estimatedMinutes: 20,
      xp: 300,
      analogy: {
        objectTitle: 'Notepad with Stickers (nano), a Two-Gear Race Car (vim), and a Multi-Screen Command Desk (tmux)',
        simpleStory:
          'When you connect to a remote Linux server over SSH, there is no mouse and no desktop Notepad app—you must edit files and manage windows using only your keyboard. Think of `nano` as a friendly Notepad with keyboard shortcut stickers printed right at the bottom of the screen. Think of `vim` as a pro race car that starts in "Command Gear" (Normal Mode) instead of "Typing Gear" (Insert Mode)—which is why beginners press keys, hear beeps, and feel trapped until they learn how to shift gears! And think of `tmux` as a super-powered mission control desk that splits ONE terminal window into multiple side-by-side screens—and keeps all your scans running even if your Wi-Fi or SSH connection drops.',
        technicalStory:
          'Headless Linux administration and post-exploitation shells require terminal-native text editors (`nano`, `vim`) and terminal multiplexers (`tmux`). `nano` is a modeless curses editor displaying control-key bindings (`^` = `Ctrl`) in a persistent footer. `vim` is a modal editor separating command navigation (`Normal Mode`) from text entry (`Insert Mode`) and `ex` colon commands (`:wq`, `:q!`). `tmux` runs a persistent background server managing pseudo-terminal (`pty`) sessions, windows, and split panes across SSH disconnects.',
        mappings: [
          {
            realWorld: 'Friendly Notepad with Shortcut Stickers at the Bottom',
            cyberTerm: 'nano (Beginner-Safe Terminal Editor)',
            plainMeaning:
              'You can start typing right away, and the bottom bar reminds you that `^O` (`Ctrl+O`) saves and `^X` (`Ctrl+X`) exits.'
          },
          {
            realWorld: 'The Caret Symbol (^X) on the Bottom Bar',
            cyberTerm: 'Ctrl Key Shortcut (`^X` = Hold `Ctrl` + Press `X`)',
            plainMeaning:
              'In Linux terminals, the `^` symbol NEVER means press Shift+6—it literally means hold down the `Ctrl` key!'
          },
          {
            realWorld: 'Pro Race Car with Two Gears: Command Gear vs. Typing Gear',
            cyberTerm: 'vim (Normal Mode vs. Insert Mode)',
            plainMeaning:
              '`vim` opens in Normal Mode where keys act as commands; press `i` to shift into Insert Mode (type text) and `Esc` to shift back.'
          },
          {
            realWorld: 'Eject Button vs. Save-and-Park Lever',
            cyberTerm: '`:q!` (Quit Without Saving) vs. `:wq` (Write & Quit)',
            plainMeaning:
              'In `vim`, press `Esc` then type `:q!` + Enter to escape without saving mistakes, or `:wq` + Enter to save and exit.'
          },
          {
            realWorld: 'Multi-Monitor Desk That Never Turns Off When You Leave the Room',
            cyberTerm: 'tmux (Terminal Multiplexer)',
            plainMeaning:
              'Splits one terminal into side-by-side panes and keeps your tools running in the background even if your SSH window closes.'
          },
          {
            realWorld: 'Walkie-Talkie "Wake-Up Button" Before Speaking a Command',
            cyberTerm: 'tmux Prefix Key (`Ctrl + B`)',
            plainMeaning:
              'You press `Ctrl+B`, let go, and then press a command key (`%` to split left/right, `"` to split top/bottom, `d` to detach).'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Why nano, vim, and tmux Are Daily Survival Tools on Every TryHackMe & HTB Box',
        whyItMattersSimple:
          'During a real TryHackMe or Hack The Box room, you constantly have to edit `/etc/hosts` to add a target domain, tweak a target IP address inside a downloaded `exploit.py` script, or fix a config file on a remote Linux server that only has `vim` installed. Meanwhile, instead of juggling 5 messy terminal windows, `tmux` lets you run a `gobuster` scan in Pane 1, keep your Netcat reverse-shell listener waiting in Pane 2, and edit notes or run `nmap` in Pane 3—all inside one organized screen!',
        whyItMattersTechnical:
          'Minimal container and server targets often ship only with `vi`/`vim`, making modal editing essential for modifying cron jobs, `/etc/passwd`, or exploit payloads on-target. Locally on your AttackBox, running long enumeration tasks (`nmap -p-`, `gobuster`) inside a named `tmux` session prevents process termination (`SIGHUP`) if your browser tab or SSH session disconnects.',
        topTargets: [
          {
            artifact: ' downloaded Exploit Scripts (`exploit.py` / `shell.sh`)',
            locationExample: 'nano exploit.py  or  vim exploit.py',
            hackerUse:
              'Quickly replace hardcoded `LHOST` / `RHOST` IP addresses and callback ports right inside the terminal before running an exploit.',
            defenderFix:
              'Restrict write permissions on production scripts and monitor shell history for unauthorized file edits.'
          },
          {
            artifact: 'Local Virtual Host Table (`/etc/hosts`)',
            locationExample: 'sudo nano /etc/hosts',
            hackerUse:
              'Add `10.10.10.15 academy.lab` with `Ctrl+O` -> Enter and `Ctrl+X` so web tools resolve virtual hosts properly.',
            defenderFix:
              'Ensure `/etc/hosts` is owned by `root:root` (`-rw-r--r--`) so unprivileged users cannot hijack domain resolution.'
          },
          {
            artifact: 'Forced Editor Traps (`crontab -e`, `git commit`, `sudoedit`)',
            locationExample: 'Esc -> :q!  or  Esc -> :wq',
            hackerUse:
              'Many Linux commands automatically drop you inside `vim` or `vi`; knowing `i`, `Esc`, `:wq`, and `:q!` keeps you from getting stuck.',
            defenderFix:
              'Never grant `sudo vim` or `sudo nano` to untrusted users—both editors allow immediate root shell escape via GTFOBins (`:!bash`)!'
          },
          {
            artifact: 'Multi-Tool CTF Workspace (`tmux new -s box1`)',
            locationExample: 'Pane 1: gobuster | Pane 2: nc -lvnp 4444 | Pane 3: notes',
            hackerUse:
              'Watch your directory scan and reverse-shell listener simultaneously in split panes, and reattach with `tmux attach -t box1` if disconnected.',
            defenderFix:
              'Audit lingering `tmux` or `screen` sockets in `/tmp` on shared servers, as hijacked sessions grant full user access.'
          }
        ]
      },
      visualModel: {
        title: 'Mastering nano, Escaping vim, Splitting Panes in tmux & The Survival Table',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 4 steps below to master `nano` (`^O`, `^W`, `^X`), `vim` (Normal vs Insert mode + the 4 survival keys), `tmux` (`Ctrl+B` split panes & detach/reattach), and the side-by-side shortcut table.',
        subtitleTechnical:
          'Interactive reference covering modeless curses editing (`nano`), modal `vi`/`vim` state transitions, `tmux` session/pane multiplexing, and cross-tool keybinding comparison.',
        steps: [
          {
            id: 'step-24-1',
            actor: 'Step 1 · nano (Your First Safe Editor)',
            label: 'Opening, Typing, Saving (^O), Searching (^W) & Exiting (^X)',
            simpleDesc:
              '`nano` is the friendliest terminal text editor because it works just like Notepad: the moment you run `nano notes.txt`, you can type and use arrow keys immediately. Look at the bottom two lines of `nano` and you will see shortcuts like `^O Write Out`, `^W Where Is`, and `^X Exit`. The `^` symbol literally means the **Ctrl** key! To save your work, press `Ctrl + O` ("Write Out") and press `Enter` to confirm the filename. To search for a word inside a big file, press `Ctrl + W` ("Where Is"). To close `nano`, press `Ctrl + X`.',
            technicalDesc:
              '`nano` operates in a single modeless buffer. Control sequences are denoted with carets (`^` = `Ctrl`): `^O` flushes the buffer to disk upon `Enter` confirmation, `^W` performs forward string search, and `^X` terminates the editor (prompting `Save modified buffer? Y/N` if unsaved changes exist).',
            packetOrCommandPreview:
              '=== INSIDE NANO (nano notes.txt) ===\n  GNU nano 7.2                       notes.txt\nTarget IP: 10.10.10.15\nOpen Ports: 22 (SSH), 80 (HTTP)\n\n^G Help      ^O Write Out  ^W Where Is   ^K Cut\n^X Exit      ^R Read File  ^\\ Replace    ^U Paste\n\nDECODING THE BOTTOM BAR (^ = Ctrl Key!):\n• Save File   -> Press Ctrl + O, then press Enter to confirm the filename\n• Search Word -> Press Ctrl + W, type your search word, and press Enter\n• Exit nano   -> Press Ctrl + X (if you forgot to save, press Y then Enter!)'
          },
          {
            id: 'step-24-2',
            actor: 'Step 2 · vim (How Not to Panic When You Land Inside It)',
            label: 'Normal Mode vs. Insert Mode & The 4 Survival Commands',
            simpleDesc:
              'Why do beginners get trapped inside `vim`? Because `vim` has TWO modes! When you open `vim exploit.py`, it starts in **Normal Mode** (Command Gear)—where every letter key on your keyboard is a shortcut command, NOT typing! To actually type text, press `i` to switch into **Insert Mode** (you will see `-- INSERT --` appear at the bottom). When you finish typing, press `Esc` to return to **Normal Mode**. From Normal Mode, type `:wq` and press Enter to **Write (save) and Quit**, or type `:q!` and press Enter to **Quit immediately WITHOUT saving** if you messed up the file!',
            technicalDesc:
              '`vim` separates editing into distinct state machines: **Normal Mode** (default entry state for navigation and operator commands; reachable anytime via `Esc`) and **Insert Mode** (triggered via `i`, appending raw characters into the buffer). Colon (`ex`) commands executed from Normal Mode control persistence: `:wq` writes buffer and exits; `:q!` discards dirty buffer state and forces termination.',
            packetOrCommandPreview:
              '=== THE 2 VIM MODES & 4 SURVIVAL COMMANDS ===\n[1. NORMAL MODE (Starts Here!)]  -- Press "i" -->  [2. INSERT MODE ("-- INSERT --" at bottom)]\n (Keys are commands; you CANNOT                     (Type & edit text normally with\n  type normal words here!)                           your keyboard & Backspace)\n         ^                                                      |\n         +-------------------- Press "Esc" Key -----------------+ \n\nTHE 4 VIM SURVIVAL COMMANDS EVERY BEGINNER MUST MEMORIZE:\n1. i    -> Enter INSERT Mode so you can type text normally\n2. Esc  -> Exit Insert Mode and return safely to NORMAL Mode anytime\n3. :wq  -> (From Normal Mode) Write (save) your changes and Quit vim\n4. :q!  -> (From Normal Mode) Emergency Eject! Quit WITHOUT saving changes'
          },
          {
            id: 'step-24-3',
            actor: 'Step 3 · tmux (Running 3 Tools at Once in One Window)',
            label: 'Named Sessions, Prefix Key (Ctrl+B), Split Panes & Detach/Reattach',
            simpleDesc:
              'Instead of opening 5 noisy terminal tabs, start a named `tmux` workspace with `tmux new -s box1`. Inside `tmux`, every shortcut starts with the **Prefix Key: `Ctrl + B`** (press `Ctrl+B` together, let go of both keys, and then press the next key). Want to split your screen left and right? Press `Ctrl+B` then `%`. Want to split top and bottom? Press `Ctrl+B` then `"`. Move between panes with `Ctrl+B` then an Arrow Key. Best of all, press `Ctrl+B` then `d` to **Detach**—your scans keep running in the background! List your running workspaces anytime with `tmux ls` and jump right back in with `tmux attach -t box1`.',
            technicalDesc:
              '`tmux` spawns a background server daemon that persists across SSH drops. Client keybindings are prefixed by `C-b` (`Ctrl+B`), followed by command keys: `%` (horizontal layout / vertical divider), `"` (vertical layout / horizontal divider), arrow keys (focus transfer), and `d` (detach client while background processes continue executing).',
            packetOrCommandPreview:
              '+-----------------------------------+-----------------------------------+\n| Pane 1: Directory Scan            | Pane 2: Reverse Shell Listener    |\n| $ gobuster dir -u http://10.10... | $ nc -lvnp 4444                   |\n| /admin (Status: 301)              | Listening on 0.0.0.0 4444 ...     |\n|                                   +-----------------------------------+\n| (Split Left/Right: Ctrl+B then %) | Pane 3: Notes / Quick Commands    |\n|                                   | $ vim exploit.py                  |\n|                                   | (Split Top/Bottom: Ctrl+B then ") |\n+-----------------------------------+-----------------------------------+\n[box1] 0:bash*                                      "cyberforge" 09:30\n\n• Move between panes: Ctrl+B then Arrow Key (Left / Right / Up / Down)\n• Detach safely (leave running): Ctrl+B then d\n• List & Reattach later: tmux ls   -->   tmux attach -t box1'
          },
          {
            id: 'step-24-4',
            actor: 'Step 4 · Quick Shortcut Survival Table',
            label: 'Side-by-Side Comparison: nano vs. vim vs. tmux',
            simpleDesc:
              'Keep this side-by-side table in your mental toolkit (or copy it into your CTF Scratchpad!). Whenever you are inside `nano`, `vim`, or `tmux`, you only need these core shortcuts to stay in total control.',
            technicalDesc:
              'Consolidated quick-reference matrix comparing file lifecycle, mode switching, search, and pane management across `nano`, `vim`, and `tmux`.',
            packetOrCommandPreview:
              '=== QUICK SHORTCUT SURVIVAL TABLE (nano vs. vim vs. tmux) ===\nACTION                  NANO ( Friendly )        VIM ( Modal Pro )          TMUX ( Multi-Pane Desk )\n-----------------------------------------------------------------------------------------------------\nOpen / Start            nano notes.txt           vim exploit.py             tmux new -s box1\nStart Typing Text       Type immediately!        Press i (Insert Mode)      Type commands in active pane\nReturn to Command Mode  (Always ready)           Press Esc (Normal Mode)    Press Ctrl+B (Prefix Key)\nSave File / Split Pane  Ctrl+O then Enter        Esc then :w + Enter        Ctrl+B then % (or ")\nSearch / Switch Panes   Ctrl+W (Where Is)        Esc then /word + Enter     Ctrl+B then Arrow Keys\nSave & Exit Cleanly     Ctrl+X (then Y, Enter)   Esc then :wq + Enter       Ctrl+B then d (Detach safely)\nEmergency Exit (NoSave) Ctrl+X then N            Esc then :q! + Enter       tmux attach -t box1 (Rejoin)'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Open or Create a CTF Notes File Safely in `nano`',
          fullCommand: 'nano scan_notes.txt',
          summarySimple:
            'Opens `scan_notes.txt` inside the beginner-friendly `nano` editor (creating the file automatically if it does not exist yet) so you can type immediately, save with `Ctrl+O` -> Enter, and exit with `Ctrl+X`.',
          summaryTechnical:
            'Launches the GNU `nano` terminal editor initialized with buffer target `scan_notes.txt`.',
          sampleOutput:
            '  GNU nano 7.2                     scan_notes.txt\nTarget IP: 10.10.10.15\n22/tcp open ssh\n80/tcp open http\n\n[ Wrote 3 lines ]\n^G Help       ^O Write Out   ^W Where Is    ^K Cut\n^X Exit       ^R Read File   ^\\ Replace     ^U Paste',
          tokens: [
            {
              part: 'nano',
              role: 'command',
              simpleMeaning:
                'Launches the friendly terminal text editor where shortcut hints (`^O` Save, `^W` Search, `^X` Exit) stay visible at the bottom.',
              technicalMeaning: 'Invokes the GNU nano curses-based text editor.'
            },
            {
              part: 'scan_notes.txt',
              role: 'argument',
              simpleMeaning:
                'The name of the file you want to edit (if it does not exist yet, `nano` creates it for you when you save with `Ctrl+O`).',
              technicalMeaning: 'Target file path loaded into the editing buffer.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Edit an Exploit Script in `vim` (`i` -> Edit -> `Esc` -> `:wq`)',
          fullCommand: 'vim exploit.py',
          summarySimple:
            'Opens `exploit.py` inside `vim` (starting in Normal Mode). Press `i` to enter Insert Mode and edit the target IP, press `Esc` to return to Normal Mode, and type `:wq` + Enter to save and exit (or `:q!` to quit without saving).',
          summaryTechnical:
            'Opens `exploit.py` in `vim` Normal Mode (`Esc`), transitioning to Insert Mode (`i`) for modification before writing the buffer to disk and exiting (`:wq`).',
          sampleOutput:
            '#!/usr/bin/env python3\nTARGET_IP = "10.10.10.15"\nCALLBACK_PORT = 4444\n~\n~\n:wq\n"exploit.py" 3L, 74B written',
          tokens: [
            {
              part: 'vim',
              role: 'command',
              simpleMeaning:
                'Launches the powerful modal text editor pre-installed on almost every Linux server in the world. Starts in Normal Mode!',
              technicalMeaning: 'Invokes Vi IMproved modal terminal editor.'
            },
            {
              part: 'exploit.py',
              role: 'argument',
              simpleMeaning:
                'The Python script file you are opening to tweak the target IP or port (remember: `i` to type, `Esc` to stop typing, `:wq` to save & quit, `:q!` to quit without saving).',
              technicalMeaning: 'File path argument opened in the primary vim buffer.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Create, List, and Reattach a Named Multi-Pane `tmux` Workspace',
          fullCommand: 'tmux new -s thm-box && tmux ls && tmux attach -t thm-box',
          summarySimple:
            'Creates a new named `tmux` workspace called `thm-box` (`tmux new -s thm-box`), lists all running background workspaces (`tmux ls`), and reattaches right back into `thm-box` (`tmux attach -t thm-box`) after detaching with `Ctrl+B` then `d`.',
          summaryTechnical:
            'Initializes a persistent named `tmux` session (`new -s thm-box`), enumerates active background server sessions (`tmux ls`), and rebinds the terminal client to the target session (`attach -t thm-box`).',
          sampleOutput:
            '$ tmux ls\nthm-box: 1 windows (created Thu Dec 10 09:30:00 2026) (detached)\n\n$ tmux attach -t thm-box\n[reattached to session thm-box — Pane 1 (gobuster) & Pane 2 (nc listener) still running!]',
          tokens: [
            {
              part: 'tmux',
              role: 'command',
              simpleMeaning:
                'Starts the Terminal Multiplexer—your multi-pane desk that splits one window into several panes and survives SSH disconnects.',
              technicalMeaning: 'Invokes the `tmux` client/server multiplexer binary.'
            },
            {
              part: 'new -s thm-box',
              role: 'flag',
              simpleMeaning:
                'Creates a `new` session and gives it the friendly session name (`-s`) `thm-box` so you can easily find it later.',
              technicalMeaning: '`new-session` subcommand with `-s <session-name>` identifier.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Chains the next command in our lifecycle workflow example (after detaching from `tmux` with `Ctrl+B` then `d`).',
              technicalMeaning: 'Logical AND shell operator.'
            },
            {
              part: 'tmux ls',
              role: 'command',
              simpleMeaning:
                'Lists all `tmux` sessions currently running in the background so you can see their exact names.',
              technicalMeaning: 'Alias for `tmux list-sessions` querying active server sockets.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning:
                'Chains the reattach command after checking the session list.',
              technicalMeaning: 'Logical AND shell operator.'
            },
            {
              part: 'tmux attach -t thm-box',
              role: 'command',
              simpleMeaning:
                'Reconnects (`attach`) your screen to the target session (`-t`) named `thm-box` right where you left off!',
              technicalMeaning: 'Executes `attach-session` targeting (`-t`) session `thm-box`.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod24-out-nano',
          title: 'Inside `nano scan_notes.txt` (Decoding the Bottom Shortcut Bar)',
          command: 'nano scan_notes.txt',
          contextSimple:
            'When you open a file in `nano`, look straight at the bottom two rows. Every `^` caret symbol means "hold down the `Ctrl` key".',
          contextTechnical:
            'Interpreting GNU nano status messages and control-key footer bindings.',
          lines: [
            {
              line: '  GNU nano 7.2                     scan_notes.txt *',
              annotationSimple:
                'The top bar shows the filename (`scan_notes.txt`). The `*` star means you have unsaved edits waiting to be saved!',
              annotationTechnical:
                'Title bar indicating GNU nano version, active buffer filename, and dirty-buffer indicator (`*`).'
            },
            {
              line: 'Target IP: 10.10.10.15\nOpen Ports: 22/tcp (SSH), 80/tcp (HTTP)',
              annotationSimple:
                'The main text area—just type normally and move around with your keyboard Arrow Keys (the mouse click won’t move the cursor!).',
              annotationTechnical:
                'Editable text viewport controlled via standard terminal cursor key sequences.'
            },
            {
              line: '^G Help       ^O Write Out   ^W Where Is    ^K Cut\n^X Exit       ^R Read File   ^\\ Replace     ^U Paste',
              annotationSimple:
                '`^O Write Out` = `Ctrl+O` then Enter to SAVE. `^W Where Is` = `Ctrl+W` to SEARCH. `^X Exit` = `Ctrl+X` to EXIT `nano`.',
              annotationTechnical:
                'Footer cheat sheet mapping `Ctrl` key combinations (`^O`, `^W`, `^X`, `^K`, `^U`) to editor actions.'
            }
          ]
        },
        {
          id: 'mod24-out-vim',
          title: 'Inside `vim exploit.py` (Shifting Between Normal Mode and Insert Mode)',
          command: 'vim exploit.py',
          contextSimple:
            'Look at the very bottom-left corner of `vim`: it either says `-- INSERT --` (you can type text) or shows a colon command like `:wq` or `:q!` (Normal Mode).',
          contextTechnical:
            'Tracking `vim` modal state indicators and `ex` command-line buffer prompts in the bottom status line.',
          lines: [
            {
              line: '#!/usr/bin/env python3\nTARGET_IP = "10.10.10.15"\n~',
              annotationSimple:
                'The blue `~` tilde lines simply mean "empty lines below the end of the file"—they are not actually part of your file!',
              annotationTechnical:
                'End-of-buffer placeholder lines (`~`) rendered by `vi`/`vim` below the last line of file content.'
            },
            {
              line: '-- INSERT --',
              annotationSimple:
                'When you press `i`, `-- INSERT --` appears at the bottom left. Now your keyboard types letters normally! Press `Esc` to leave this mode.',
              annotationTechnical:
                'Status indicator confirming active Insert Mode state.'
            },
            {
              line: ':wq   (or :q! to discard changes)',
              annotationSimple:
                'After pressing `Esc` to return to Normal Mode, typing `:wq` + Enter saves and quits, while `:q!` + Enter quits immediately WITHOUT saving!',
              annotationTechnical:
                '`ex` command-line execution from Normal Mode: `:wq` (write & quit) vs `:q!` (force quit discarding buffer modifications).'
            }
          ]
        },
        {
          id: 'mod24-out-tmux',
          title: 'Using `tmux new -s thm-box`, `tmux ls`, and `tmux attach -t thm-box`',
          command: 'tmux ls && tmux attach -t thm-box',
          contextSimple:
            'Notice the green status bar at the bottom of a `tmux` window—that bar proves you are inside a `tmux` session where `Ctrl+B` works!',
          contextTechnical:
            'Inspecting `tmux list-sessions` output and status-line window indicators.',
          lines: [
            {
              line: '$ tmux new -s thm-box\n[thm-box] 0:bash*                                 "cyberforge" 09:30 10-Dec-26',
              annotationSimple:
                'The bottom bar `[thm-box] 0:bash*` confirms you are inside `tmux` session `thm-box`. Press `Ctrl+B` then `%` or `"` to split panes, or `Ctrl+B` then `d` to detach!',
              annotationTechnical:
                '`tmux` status line displaying session name `[thm-box]`, active window `0:bash*`, hostname, and timestamp.'
            },
            {
              line: '$ tmux ls\nthm-box: 1 windows (created Thu Dec 10 09:30:00 2026)',
              annotationSimple:
                'After detaching (`Ctrl+B` then `d`), running `tmux ls` proves `thm-box` is still alive in the background with all your scans running.',
              annotationTechnical:
                'Enumerates active sessions managed by the local `tmux` server socket.'
            },
            {
              line: '$ tmux attach -t thm-box',
              annotationSimple:
                'Teleports you straight back inside your `thm-box` multi-pane desk without losing a single line of scan output!',
              annotationTechnical:
                'Reattaches the terminal client to the persistent `thm-box` session.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Surviving Remote Shells & Multi-Pane Recon Workspaces',
        platform: 'TryHackMe',
        scenarioSimple:
          'You connect to a Linux box to check its workspace files (`ls -la`), read the hidden `.tmux_survival_cheat.txt` guide, inspect `exploit.py`, and append a quick target note into `notes.txt` (`echo "Target: 10.10.10.15" >> notes.txt`) before answering 4 real-world "Terminal Emergency!" drills below.',
        scenarioTechnical:
          'Inspect workspace dotfiles (`ls -la`), review script configs (`cat exploit.py`), append structured recon notes (`echo ... >> notes.txt`), and drill modal editor and multiplexer recovery sequences.',
        clueToLookFor:
          'Run `ls -la` in `/home/cadet` to spot the hidden `.tmux_survival_cheat.txt` file containing the verification flag, and use `>>` to append a line to `notes.txt`.',
        numberOneMistake:
          'Panicking inside `vim` and closing the entire terminal window (which leaves broken `.swp` swap files behind) instead of calmly pressing `Esc`, typing `:q!`, and pressing `Enter`!',
        proTip:
          'In `tmux`, remember that `Ctrl+B` is a two-step move: press `Ctrl+B` together, release both keys completely, and THEN press `%` (split left/right), `"` (split top/bottom), or `d` (detach).'
      },
      lab: {
        id: 'lab-24-1',
        title: 'Micro-Lab 24: Inspect Your Workspace Files, Append to notes.txt & Conquer the Terminal Emergencies',
        scenarioSimple:
          'Before tackling the 4 "Terminal Emergency!" drills in the quiz section below, warm up in your Linux terminal: (1) list all files including hidden dot-files with `ls -la`, (2) inspect your Python exploit script or notes with `cat exploit.py` or `cat notes.txt`, (3) append a target note into `notes.txt` using `echo "Target: 10.10.10.15" >> notes.txt`, and (4) read `.tmux_survival_cheat.txt` with `cat .tmux_survival_cheat.txt` to claim your flag!',
        scenarioTechnical:
          'Enumerate directory entries (`ls -la`), inspect `exploit.py` and `notes.txt`, append text via `>>` redirection (`echo "Target: 10.10.10.15" >> notes.txt`), and retrieve the flag from `.tmux_survival_cheat.txt`.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-tmuxbox',
        flagValue: 'flag{terminal_survival_nano_vim_tmux_24}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-24-1',
            label: 'List all workspace files including hidden dot-files (`ls -la`)',
            checkCommandOrOutput: 'ls -la|.tmux_survival_cheat.txt'
          },
          {
            id: 'obj-24-2',
            label: 'Append a note to `notes.txt` (`echo "Target: 10.10.10.15" >> notes.txt`) or inspect `exploit.py`',
            checkCommandOrOutput: '>> notes.txt|cat exploit.py|cat notes.txt'
          },
          {
            id: 'obj-24-3',
            label: 'Read `.tmux_survival_cheat.txt` (`cat .tmux_survival_cheat.txt`) and submit the flag',
            checkCommandOrOutput: 'cat .tmux_survival_cheat.txt|flag{terminal_survival_nano_vim_tmux_24}'
          }
        ],
        hints: [
          'Hint 1: Type `ls -la` and press Enter to see `notes.txt`, `exploit.py`, and the hidden `.tmux_survival_cheat.txt` file.',
          'Hint 2: Append a line to `notes.txt` by running `echo "Target: 10.10.10.15" >> notes.txt` (or inspect `cat exploit.py`).',
          'Full Working Solution: Run `ls -la`, then `echo "Target: 10.10.10.15" >> notes.txt`, and finally `cat .tmux_survival_cheat.txt`. Copy `flag{terminal_survival_nano_vim_tmux_24}` and submit it below!'
        ],
        filesystem: MODULE_24_FILESYSTEM
      },
      quizQuestion: {
        question:
          'You accidentally opened `/etc/hosts` in `vim` and typed random garbage characters. How do you safely exit `vim` WITHOUT saving your mistakes?',
        options: [
          'Unplug your computer or close the entire SSH window',
          'Press `Esc` to return to Normal Mode, type `:q!`, and press `Enter`',
          'Press `Ctrl + O` and then `Ctrl + W`',
          'Type `exit` directly into Insert Mode'
        ],
        correctIndex: 1,
        explanation:
          'Spot on! Pressing `Esc` guarantees you are back in `vim` Normal Mode, and `:q!` tells `vim` to quit immediately and throw away any unsaved edits.'
      },
      quizQuestions: [
        {
          question:
            '[Terminal Emergency! Drill 1 of 4] You accidentally opened `/etc/hosts` in `vim`, bumped your keyboard, and typed random junk characters. How do you exit `vim` immediately WITHOUT saving those broken changes?',
          options: [
            'Press `Esc` to ensure you are in Normal Mode, type `:q!`, and press `Enter`',
            'Type `:wq` and press `Enter` so the junk characters are written to disk',
            'Keep pressing `i` until the window closes',
            'Press `Ctrl + O` followed by `Enter`'
          ],
          correctIndex: 0,
          explanation:
            'Emergency averted! Pressing `Esc` exits Insert Mode back to Normal Mode, and `:q!` means "Quit (`:q`) and force-discard (`!`) all unsaved changes."'
        },
        {
          question:
            '[Terminal Emergency! Drill 2 of 4] Your long `nmap -p-` scan is running in Pane 1 of a `tmux` session, and you want to open a second pane right beside it (split left/right) to start `gobuster`. What exact keys do you press?',
          options: [
            'Press `Ctrl + C` to kill Nmap first, then type `split`',
            'Press `Ctrl + B`, release both keys, and then press `%` (or `"` to split top/bottom)',
            'Press `Esc` and type `:split`',
            'Press `Ctrl + X` to close the terminal'
          ],
          correctIndex: 1,
          explanation:
            'Bingo! In `tmux`, you press the Prefix Key `Ctrl + B`, let go, and press `%` for a vertical left/right split (or `"` for a horizontal top/bottom split)—while your `nmap` scan keeps running untouched in Pane 1!'
        },
        {
          question:
            '[Terminal Emergency! Drill 3 of 4] You edited `scan_notes.txt` inside `nano` and see `^O Write Out` and `^X Exit` at the bottom of the screen. What does `^O` mean, and how do you save and exit cleanly?',
          options: [
            '`^O` means press `Shift + 6` (`^`) and the capital letter `O`',
            '`^O` means `Ctrl + O`! Press `Ctrl + O` then `Enter` to save the file, and press `Ctrl + X` to exit `nano`',
            'Press `Esc` and type `:wq` inside `nano`',
            'Press `Ctrl + B` then `d`'
          ],
          correctIndex: 1,
          explanation:
            'Exactly! In `nano`’s bottom shortcut bar, the caret `^` always means the `Ctrl` key. `Ctrl + O` ("Write Out") followed by `Enter` saves your file, and `Ctrl + X` exits `nano`.'
        },
        {
          question:
            '[Terminal Emergency! Drill 4 of 4] Your Wi-Fi briefly glitched and closed your SSH terminal while you were working inside a `tmux` session named `thm-box`. When you SSH back in, how do you check if your session survived and jump right back into it?',
          options: [
            'Everything is lost forever; you must restart all your scans from scratch',
            'Run `tmux ls` to verify `thm-box` is still running, then run `tmux attach -t thm-box` to reconnect to all your open panes',
            'Run `nano thm-box` to recover your terminal',
            'Run `vim -r` to reattach the network'
          ],
          correctIndex: 1,
          explanation:
            'That is the superpower of `tmux`! Because the `tmux` server stays alive in the background, `tmux ls` shows your active session and `tmux attach -t thm-box` restores every pane and running tool intact.'
        },
        {
          question:
            '[Quick Check 1 — `nano` Save & Exit] In `nano`, which shortcut searches for a word inside a file, and which shortcut exits the editor?',
          options: [
            '`Ctrl + W` ("Where Is") searches for a word; `Ctrl + X` ("Exit") closes `nano`',
            '`Ctrl + S` searches; `Ctrl + Q` closes `nano`',
            '`:w` searches; `:q` closes `nano`',
            '`Ctrl + B` searches; `%` closes `nano`'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Right on the bottom bar of `nano`, `^W Where Is` (`Ctrl + W`) searches for text, `^O Write Out` (`Ctrl + O`) saves, and `^X Exit` (`Ctrl + X`) exits.'
        },
        {
          question:
            '[Quick Check 2 — `vim` Normal Mode vs. Insert Mode] When you first open a file with `vim exploit.py`, why don’t letter keys type words onto the screen right away?',
          options: [
            'Because `vim` requires a paid license key before typing',
            'Because `vim` starts in **Normal Mode** (where keys act as commands); you must press `i` to switch into **Insert Mode** before typing text',
            'Because `vim` can only read files and never edit them',
            'Because you must hold down `Ctrl + B` while typing every letter'
          ],
          correctIndex: 1,
          explanation:
            'Spot on! `vim` opens in Normal Mode (Command Gear). Pressing `i` shifts into Insert Mode (`-- INSERT --`) so you can type normally, and pressing `Esc` shifts back to Normal Mode.'
        },
        {
          question:
            '[Quick Check 3 — `:wq` vs. `:q!` in `vim`] After pressing `Esc` to return to Normal Mode in `vim`, what is the difference between typing `:wq` and typing `:q!`?',
          options: [
            '`:wq` deletes the file; `:q!` prints the file to a printer',
            '`:wq` **Writes (saves) and Quits**; `:q!` **Quits immediately WITHOUT saving** any changes',
            '`:wq` quits without saving; `:q!` saves and quits',
            'Both commands do the exact same thing'
          ],
          correctIndex: 1,
          explanation:
            'Memorize this pair for life: `:wq` = Write & Quit (save your work and leave); `:q!` = Quit with force (`!`) and discard unsaved edits.'
        },
        {
          question:
            '[Quick Check 4 — `tmux` Prefix Key] What is the default Prefix Key in `tmux` that you press before pane commands like `%`, `"`, arrow keys, or `d`?',
          options: [
            '`Ctrl + B`',
            '`Ctrl + X`',
            '`Esc`',
            '`Alt + F4`'
          ],
          correctIndex: 0,
          explanation:
            'Correct! `Ctrl + B` is the default `tmux` Prefix Key—press `Ctrl + B`, release it, and then press your command key (`%`, `"`, Arrow key, or `d`).'
        },
        {
          question:
            '[Quick Check 5 — `tmux` Detach & Reattach] Which key sequence safely detaches you from a running `tmux` session without stopping your programs, and which command reattaches you to a session named `box1`?',
          options: [
            'Detach with `Ctrl + B` then `d`; reattach with `tmux attach -t box1`',
            'Detach with `Ctrl + C`; reattach with `tmux new -s box1`',
            'Detach with `:wq`; reattach with `nano box1`',
            'Detach with `Ctrl + X`; reattach with `tmux kill-session`'
          ],
          correctIndex: 0,
          explanation:
            'Right! `Ctrl + B` then `d` detaches your screen while leaving `box1` running in the background, and `tmux attach -t box1` reconnects you to it.'
        },
        {
          question:
            '[Quick Check 6 — Why `tmux` Beats 6 Terminal Tabs] Why do penetration testers and Linux sysadmins prefer one `tmux` session over opening 6 separate terminal windows?',
          options: [
            'Because Linux only allows one terminal window to be installed per computer',
            'Because `tmux` shows your scanner, listener, and notes side-by-side over a single SSH connection AND keeps your processes alive if your connection drops',
            'Because `tmux` automatically hacks target websites without Nmap',
            'Because `tmux` replaces the Linux kernel'
          ],
          correctIndex: 1,
          explanation:
            '100% right! `tmux` keeps your `gobuster` scan, `nc` listener, and notes visible side-by-side in one window over a single SSH session, and protects long-running scans from dying if your connection drops.'
        }
      ]
    }
  ]
};
