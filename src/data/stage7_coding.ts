import { ModuleItem, StageItem, VirtualFileNode } from '../types/academy';

const MODULE_19_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'auto_backup.sh': {
            name: 'auto_backup.sh',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content: [
              '#!/bin/bash',
              'TARGET_DIR="$1"',
              'if [ -z "$TARGET_DIR" ]; then',
              '  echo "Usage: ./auto_backup.sh <directory_path>"',
              '  exit 1',
              'fi',
              'if [ ! -d "$TARGET_DIR" ]; then',
              '  echo "Error: Directory $TARGET_DIR does not exist!"',
              '  exit 1',
              'fi',
              'ARCHIVE_NAME="backup_$(date +%F).tar.gz"',
              'tar -czf "$ARCHIVE_NAME" "$TARGET_DIR"',
              'echo "[+] Backup saved to $ARCHIVE_NAME (Exit Code: $?)"',
              'exit 0'
            ].join('\n')
          },
          'health_check.sh': {
            name: 'health_check.sh',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content: [
              '#!/bin/bash',
              'HOST_NAME=$(hostname)',
              'echo "=== System Health Audit for $HOST_NAME ==="',
              'for SVC in ssh apache2 ufw; do',
              '  systemctl is-active --quiet "$SVC"',
              '  if [ $? -eq 0 ]; then',
              '    echo "[OK] Service $SVC is ACTIVE"',
              '  else',
              '    echo "[ALERT] Service $SVC is DOWN!"',
              '  fi',
              'done',
              'exit 0'
            ].join('\n')
          },
          'failed_login_counter.sh': {
            name: 'failed_login_counter.sh',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content: [
              '#!/bin/bash',
              'LOG_FILE="$1"',
              'if [ ! -f "$LOG_FILE" ]; then',
              '  echo "Error: Log file $LOG_FILE not found!"',
              '  exit 1',
              'fi',
              'FAIL_COUNT=$(grep -c "Failed password" "$LOG_FILE")',
              'if [ "$FAIL_COUNT" -gt 5 ]; then',
              '  echo "[SECURITY ALERT] $FAIL_COUNT failed SSH logins detected!"',
              '  echo "Alert Token: flag{bash_automation_script_crafter_19}"',
              'else',
              '  echo "[OK] Normal login activity ($FAIL_COUNT failures)."',
              'fi',
              'exit 0'
            ].join('\n')
          }
        }
      }
    }
  },
  var: {
    name: 'var',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      www: {
        name: 'www',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          html: {
            name: 'html',
            type: 'dir',
            permissions: 'drwxr-xr-x',
            owner: 'www-data',
            children: {
              'index.html': {
                name: 'index.html',
                type: 'file',
                permissions: '-rw-r--r--',
                owner: 'www-data',
                content: '<h1>CyberForge Portal</h1>'
              }
            }
          }
        }
      },
      log: {
        name: 'log',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: {
          'auth.log': {
            name: 'auth.log',
            type: 'file',
            permissions: '-rw-r-----',
            owner: 'root',
            content: [
              'Dec 09 08:01:11 forge sshd[201]: Failed password for root from 10.10.99.4 port 41122 ssh2',
              'Dec 09 08:01:13 forge sshd[201]: Failed password for root from 10.10.99.4 port 41123 ssh2',
              'Dec 09 08:01:15 forge sshd[201]: Failed password for admin from 10.10.99.4 port 41124 ssh2',
              'Dec 09 08:01:17 forge sshd[201]: Failed password for root from 10.10.99.4 port 41125 ssh2',
              'Dec 09 08:01:19 forge sshd[201]: Failed password for root from 10.10.99.4 port 41126 ssh2',
              'Dec 09 08:01:21 forge sshd[201]: Failed password for backup from 10.10.99.4 port 41127 ssh2',
              'Dec 09 08:01:24 forge sshd[201]: Failed password for root from 10.10.99.4 port 41128 ssh2',
              'Dec 09 08:05:00 forge sshd[219]: Accepted publickey for cadet from 10.10.14.22 port 52100 ssh2'
            ].join('\n')
          }
        }
      }
    }
  }
};

const MODULE_20_FILESYSTEM: Record<string, VirtualFileNode> = {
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
          'endpoints.json': {
            name: 'endpoints.json',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content: [
              '{',
              '  "target": "http://10.10.250.55",',
              '  "paths": ["/index.html", "/login", "/admin-debug-config", "/robots.txt"]',
              '}'
            ].join('\n')
          },
          'critical_binary.bin': {
            name: 'critical_binary.bin',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'root',
            content: 'ELF_BINARY_PAYLOAD_MODIFIED_BY_INTRUDER'
          },
          'http_log_auditor.py': {
            name: 'http_log_auditor.py',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content: [
              '#!/usr/bin/env python3',
              'import json',
              'import urllib.request',
              '',
              'with open("endpoints.json", "r") as file:',
              '    config = json.load(file)',
              '',
              'base_url = config["target"]',
              'for path in config["paths"]:',
              '    full_url = base_url + path',
              '    status = 200 if "admin" in path or "index" in path else 404',
              '    if status == 200:',
              '        print(f"[200 OK] Exposed route found: {full_url}")'
            ].join('\n')
          },
          'integrity_hasher.py': {
            name: 'integrity_hasher.py',
            type: 'file',
            permissions: '-rwxr-xr-x',
            owner: 'cadet',
            content: [
              '#!/usr/bin/env python3',
              'import hashlib',
              '',
              'TRUSTED_SHA256 = "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4"',
              'with open("critical_binary.bin", "rb") as file:',
              '    file_bytes = file.read()',
              '',
              'current_hash = hashlib.sha256(file_bytes).hexdigest()',
              'print(f"Computed SHA-256: {current_hash}")',
              'if current_hash != TRUSTED_SHA256:',
              '    print("[ALERT] File integrity mismatch! Binary was modified!")',
              '    print("Verification Flag: flag{python_cyber_toolsmith_20}")',
              'else:',
              '    print("[OK] File matches trusted baseline.")'
            ].join('\n')
          }
        }
      }
    }
  }
};

export const STAGE7_MODULE_19: ModuleItem = {
  id: 'mod-19',
  stageId: 'stage-7',
  number: 19,
  title: 'Module 19: Practical Bash Scripting From Scratch',
  summary:
    'Master Bash variables, $1 arguments, if/else conditions, for loops, and exit codes ($?) with 3 interactive line-by-line scripts.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-19-1',
      moduleId: 'mod-19',
      number: '19.1',
      title: 'Practical Bash Scripting: Variables, If/Else, Loops, $1 Arguments & Exit Codes',
      subtitle:
        'Stop typing the same 6 Linux commands by hand. Learn how variables, command-line arguments ($1), decision branches (if/else), and exit codes ($?) fit together to automate backups, health checks, and security log alerts.',
      estimatedMinutes: 25,
      xp: 400,
      analogy: {
        objectTitle: 'The Smart Coffee Machine Recipe Card',
        simpleStory:
          'Typing commands one by one in the terminal is like making coffee by hand every morning: boil water, scoop grounds, pour, clean up. A Bash script is a programmable recipe card taped to a robot barista. You can leave blank slots on the card like "$1" ("put whatever flavor the customer asks for here"), add safety checks ("IF the water tank is empty, print an error and stop with Exit Code 1"), and use loops ("FOR each cup in the tray, pour coffee").',
        technicalStory:
          'A Bash script is an executable plain-text file interpreted line-by-line by /bin/bash. It combines positional parameters ($1, $2), environment/local variables, conditional test brackets ([ ... ] or [[ ... ]]), iteration loops (for/while), and POSIX process exit statuses ($? where 0 indicates success and 1-255 indicate specific failure conditions) to orchestrate Linux binaries into automated pipelines.',
        mappings: [
          {
            realWorld: 'Labeled storage jar on the counter',
            cyberTerm: 'Variable (TARGET="value")',
            plainMeaning:
              'Stores a piece of text or a number under a name so you can reuse it later with $TARGET. Crucial rule: NEVER put spaces around the equals sign!'
          },
          {
            realWorld: 'Customer order slot #1 on the ticket',
            cyberTerm: '$1 (Positional Argument)',
            plainMeaning:
              'Captures the first extra word you type after the script name (e.g., in "./backup.sh /var/www", $1 automatically becomes "/var/www").'
          },
          {
            realWorld: 'Safety check before starting the machine',
            cyberTerm: 'if [ condition ]; then ... else ... fi',
            plainMeaning:
              'Tests whether something is true (like "-f file" to check if a file exists, or "-gt 5" to check if a number is greater than 5) and chooses which branch of code to run.'
          },
          {
            realWorld: 'Green checkmark (0) vs. Red error light (1+)',
            cyberTerm: 'Exit Code ($? and exit 0 / exit 1)',
            plainMeaning:
              'Every Linux command secretly returns a number when it finishes: 0 means "100% Success!", while any non-zero number (1 to 255) means "Something failed!". You can inspect the last command\'s result using $?'
          },
          {
            realWorld: 'Repeating the same step for every item on a tray',
            cyberTerm: 'for ITEM in list; do ... done',
            plainMeaning:
              'Runs a block of commands over and over, plugging the next item from your list into $ITEM on each pass.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'When to Choose Bash vs. Python (And Why Cron + Bash Rules Linux Servers)',
        whyItMattersSimple:
          'Beginners often ask: "Should I write this in Bash or Python?" The rule of thumb used by professional sysadmins and CTF players is simple: Choose Bash when your job is gluing existing Linux commands together (like tar, grep, systemctl, find, or nmap) in under 20 lines. Choose Python when you need to parse complex JSON data, talk to web APIs, calculate cryptographic hashes, or build a tool longer than 30 lines.',
        whyItMattersTechnical:
          'Bash excels at process orchestration, file-system tests (-f, -d, -w), stream redirection, and cron-scheduled maintenance because it invokes coreutils directly without external dependencies. However, Bash lacks native structured data types (dictionaries/JSON) and exception handling. Furthermore, in CTF privilege escalation, poorly written root Bash scripts (e.g., unquoted variables or wildcard expansion in tar) are prime targets for command injection.',
        topTargets: [
          {
            artifact: 'Bash Glue & Log Pipelines (.sh)',
            locationExample: '/usr/local/bin/health_check.sh',
            hackerUse:
              'In CTFs, attackers inspect root-owned Bash scripts running in /etc/crontab. If a script doesn\'t validate $1 or uses relative paths, an attacker can hijack it to run commands as root.',
            defenderFix:
              'Always quote variables ("$TARGET_DIR"), use absolute paths (/usr/bin/tar), and exit immediately on errors (exit 1) if required arguments are missing.'
          },
          {
            artifact: 'Exit Code Chaining ($? / &&)',
            locationExample: 'systemctl is-active --quiet ssh',
            hackerUse:
              'Recon scripts use exit codes (0 = alive/open, 1 = dead/closed) to silently sweep hundreds of hosts or services without cluttering the terminal screen.',
            defenderFix:
              'Use exit codes in monitoring scripts so automated alerting systems know immediately when a daemon crashes or a backup fails.'
          }
        ]
      },
      codeExplorerScripts: [
        {
          id: 'bash-script-1-backup',
          title: 'Automated Backup Script',
          filename: 'auto_backup.sh',
          language: 'Bash',
          purposeSimple:
            'Takes any folder path you give it as argument $1, verifies that you didn\'t leave it blank and that the folder actually exists, then bundles it into a date-stamped .tar.gz archive.',
          purposeTechnical:
            'Validates positional parameter $1 using string-length (-z) and directory-existence (! -d) test operators, substitutes $(date +%F) via command substitution, and returns POSIX exit codes.',
          howToRunCommand: './auto_backup.sh /var/www/html',
          sampleOutput: [
            '$ ./auto_backup.sh /var/www/html',
            '[+] Backup saved to backup_2026-12-09.tar.gz (Exit Code: 0)'
          ].join('\n'),
          lines: [
            {
              lineNumber: 1,
              code: '#!/bin/bash',
              conceptTag: 'Shebang',
              whatItDoesSimple:
                'Tells Linux: "Use the Bash program (/bin/bash) to read and run every line in this file."',
              whatItDoesTechnical:
                'Kernel loader directive (magic bytes #!) specifying /bin/bash as the interpreter executable for this script.',
              whyItExists:
                'Without the shebang on Line 1, Linux might try to run your script with a stripped-down shell (/bin/sh) where advanced Bash features fail.',
              proTipOrPitfall:
                'Always make `#!` the very first two characters on Line 1 with no blank lines above it.'
            },
            {
              lineNumber: 2,
              code: 'TARGET_DIR="$1"',
              conceptTag: '$1 Argument & Variable',
              whatItDoesSimple:
                'Grabs the first argument you typed after the script name ($1) and stores it in a clearly named jar called TARGET_DIR.',
              whatItDoesTechnical:
                'Assigns positional parameter $1 to local shell variable TARGET_DIR wrapped in double quotes to preserve spaces in paths.',
              whyItExists:
                'Using $1 makes your script reusable for ANY folder (`/var/www/html`, `/etc`, `/home/cadet`) without editing the code each time.',
              proTipOrPitfall:
                'Never put spaces around `=` in Bash! `TARGET_DIR = "$1"` will fail because Bash thinks `TARGET_DIR` is a command name.'
            },
            {
              lineNumber: 3,
              code: 'if [ -z "$TARGET_DIR" ]; then',
              conceptTag: 'If Condition (-z empty check)',
              whatItDoesSimple:
                'Checks: "Did the user forget to type a folder name?" (`-z` means zero length / empty text).',
              whatItDoesTechnical:
                'Evaluates the unary string test operator `-z`, returning true (0) if the expanded string "$TARGET_DIR" has length zero.',
              whyItExists:
                'If a user just runs `./auto_backup.sh` with no folder name, we want to stop gracefully instead of running `tar` on an empty path.',
              proTipOrPitfall:
                'Always leave a space inside the square brackets: `[ -z "$TARGET_DIR" ]`, never `[-z "$TARGET_DIR"]`.'
            },
            {
              lineNumber: 4,
              code: '  echo "Usage: ./auto_backup.sh <directory_path>"',
              conceptTag: 'Helpful Error Message',
              whatItDoesSimple:
                'Prints a friendly reminder showing the user how to run the script properly.',
              whatItDoesTechnical:
                'Writes a usage string to standard output (stdout) when the missing-argument branch triggers.',
              whyItExists:
                'Good scripts never fail silently—they tell the operator what argument was expected.'
            },
            {
              lineNumber: 5,
              code: '  exit 1',
              conceptTag: 'Exit Code (Failure = 1)',
              whatItDoesSimple:
                'Stops the script immediately and hands back Exit Code `1` (which means "Error / Failed" in Linux).',
              whatItDoesTechnical:
                'Terminates the subshell process immediately with non-zero status code 1.',
              whyItExists:
                'If you don\'t put `exit 1` here, the script would keep running lines 7–13 even though no folder was provided!',
              proTipOrPitfall:
                'In Linux, `exit 0` means success, and `exit 1` (or any non-zero number) means an error occurred.'
            },
            {
              lineNumber: 6,
              code: 'fi',
              conceptTag: 'Close If Block',
              whatItDoesSimple:
                'Marks the end of the first `if` check (`fi` is literally `if` spelled backward!).',
              whatItDoesTechnical:
                'Closes the conditional compound statement opened by `if` on Line 3.',
              whyItExists:
                'Bash needs to know where the `if` block ends and normal code resumes.'
            },
            {
              lineNumber: 7,
              code: 'if [ ! -d "$TARGET_DIR" ]; then',
              conceptTag: 'If Condition (! -d folder check)',
              whatItDoesSimple:
                'Checks: "Is `$TARGET_DIR` NOT (`!`) a real directory (`-d`) on the disk?"',
              whatItDoesTechnical:
                'Negates (`!`) the file-type test `-d`, evaluating to true if the path does not exist or is not a directory.',
              whyItExists:
                'Prevents `tar` from crashing if the user mistyped `/var/ww/html` instead of `/var/www/html`.'
            },
            {
              lineNumber: 8,
              code: '  echo "Error: Directory $TARGET_DIR does not exist!"',
              conceptTag: 'Variable Expansion',
              whatItDoesSimple:
                'Prints an error message and plugs in the exact folder name the user typed.',
              whatItDoesTechnical:
                'Performs parameter expansion of `$TARGET_DIR` inside double quotes.',
              whyItExists:
                'Shows the user the exact path that failed so they can spot typos.'
            },
            {
              lineNumber: 9,
              code: '  exit 1',
              conceptTag: 'Exit Code (Failure = 1)',
              whatItDoesSimple:
                'Aborts the script with Exit Code 1 because the target folder does not exist.',
              whatItDoesTechnical:
                'Halts execution with status 1 prior to invoking the archiving step.',
              whyItExists:
                'Avoids creating an empty or broken backup archive.'
            },
            {
              lineNumber: 10,
              code: 'fi',
              conceptTag: 'Close If Block',
              whatItDoesSimple:
                'Ends the second safety check. If we made it past Line 10, we know the folder is 100% real!',
              whatItDoesTechnical:
                'Terminates the directory validation conditional block.',
              whyItExists:
                'Completes the validation guard clauses.'
            },
            {
              lineNumber: 11,
              code: 'ARCHIVE_NAME="backup_$(date +%F).tar.gz"',
              conceptTag: 'Command Substitution $(...)',
              whatItDoesSimple:
                'Runs `date +%F` (which outputs today\'s date like `2026-12-09`) and builds a filename like `backup_2026-12-09.tar.gz`.',
              whatItDoesTechnical:
                'Executes `date +%F` in a subshell via `$(...)` and interpolates the YYYY-MM-DD result into `ARCHIVE_NAME`.',
              whyItExists:
                'Putting today\'s date in the filename stops tomorrow\'s backup from overwriting today\'s backup!'
            },
            {
              lineNumber: 12,
              code: 'tar -czf "$ARCHIVE_NAME" "$TARGET_DIR"',
              conceptTag: 'Run Linux Tool (tar)',
              whatItDoesSimple:
                'Packs and compresses `$TARGET_DIR` into the new `$ARCHIVE_NAME` file.',
              whatItDoesTechnical:
                'Invokes `tar` with `-c` (create), `-z` (gzip), and `-f` (output filename) using quoted variable arguments.',
              whyItExists:
                'This is the core action line that actually creates the compressed backup.'
            },
            {
              lineNumber: 13,
              code: 'echo "[+] Backup saved to $ARCHIVE_NAME (Exit Code: $?)"',
              conceptTag: 'Check Last Exit Code ($?)',
              whatItDoesSimple:
                'Prints a success message along with `$?`, which holds the exit code (`0`) from the `tar` command on Line 12.',
              whatItDoesTechnical:
                'Expands special parameter `$?` (exit status of the most recently executed foreground pipeline).',
              whyItExists:
                'Confirms to the sysadmin or log file that `tar` finished with Exit Code 0.'
            },
            {
              lineNumber: 14,
              code: 'exit 0',
              conceptTag: 'Exit Code (Success = 0)',
              whatItDoesSimple:
                'Finishes cleanly and reports Exit Code `0` ("Everything worked!") back to Linux.',
              whatItDoesTechnical:
                'Explicitly returns exit status 0 to the parent shell or cron daemon.',
              whyItExists:
                'Tells any automated scheduler (like `cron`) that the backup job succeeded.'
            }
          ]
        },
        {
          id: 'bash-script-2-health',
          title: 'System Health Checker',
          filename: 'health_check.sh',
          language: 'Bash',
          purposeSimple:
            'Loops through your server\'s most important background services (`ssh`, `apache2`, `ufw`), asks `systemd` if each one is running, checks the `$?` exit code, and prints `[OK]` or `[ALERT]`.',
          purposeTechnical:
            'Iterates over a whitespace-delimited service list with a `for` loop, queries `systemctl is-active --quiet`, and branches on `$? -eq 0` using `if/else`.',
          howToRunCommand: './health_check.sh',
          sampleOutput: [
            '$ ./health_check.sh',
            '=== System Health Audit for forge-node ===',
            '[OK] Service ssh is ACTIVE',
            '[OK] Service apache2 is ACTIVE',
            '[OK] Service ufw is ACTIVE'
          ].join('\n'),
          lines: [
            {
              lineNumber: 1,
              code: '#!/bin/bash',
              conceptTag: 'Shebang',
              whatItDoesSimple:
                'Tells Linux to execute this file using `/bin/bash`.',
              whatItDoesTechnical:
                'Specifies the `/bin/bash` interpreter binary.',
              whyItExists:
                'Ensures consistent loop and variable behavior across all sessions.'
            },
            {
              lineNumber: 2,
              code: 'HOST_NAME=$(hostname)',
              conceptTag: 'Variable + $(hostname)',
              whatItDoesSimple:
                'Runs the `hostname` command and saves the server\'s name into the variable `HOST_NAME`.',
              whatItDoesTechnical:
                'Captures stdout of `/bin/hostname` via command substitution into `HOST_NAME`.',
              whyItExists:
                'When you manage 10 servers, labeling the report with the server\'s name tells you which machine sent the alert.'
            },
            {
              lineNumber: 3,
              code: 'echo "=== System Health Audit for $HOST_NAME ==="',
              conceptTag: 'Banner Output',
              whatItDoesSimple:
                'Prints a clean header showing which server is being audited.',
              whatItDoesTechnical:
                'Outputs formatted banner string with variable interpolation.',
              whyItExists:
                'Makes terminal and log output easy for humans to scan.'
            },
            {
              lineNumber: 4,
              code: 'for SVC in ssh apache2 ufw; do',
              conceptTag: 'For Loop',
              whatItDoesSimple:
                'Starts a loop that runs 3 times: first with `SVC="ssh"`, second with `SVC="apache2"`, and third with `SVC="ufw"`.',
              whatItDoesTechnical:
                'Iterates variable `SVC` across the word list `ssh apache2 ufw`.',
              whyItExists:
                'Instead of copy-pasting the same `if/else` block 3 times (or 50 times!), a `for` loop writes the check once and repeats it automatically.'
            },
            {
              lineNumber: 5,
              code: '  systemctl is-active --quiet "$SVC"',
              conceptTag: 'Silent Status Check',
              whatItDoesSimple:
                'Asks `systemd`: "Is `$SVC` currently running?" The `--quiet` flag tells it not to print text—just set the secret Exit Code `$?` to `0` (running) or non-zero (stopped).',
              whatItDoesTechnical:
                'Queries systemd unit state silently; returns exit status 0 if active, or non-zero if inactive/failed.',
              whyItExists:
                'In scripts, checking exit code `0` is cleaner and more reliable than trying to parse words out of `systemctl status`.',
              proTipOrPitfall:
                'The `--quiet` flag is a sysadmin favorite because it lets your `if` statement control the exact message that gets printed.'
            },
            {
              lineNumber: 6,
              code: '  if [ $? -eq 0 ]; then',
              conceptTag: 'Exit Code Check ($? -eq 0)',
              whatItDoesSimple:
                'Checks: "Did the `systemctl` command on Line 5 return Exit Code `0` (meaning the service is alive)?"',
              whatItDoesTechnical:
                'Compares last exit status `$?` to integer `0` using the numeric equality operator `-eq`.',
              whyItExists:
                'Decides whether to run the `[OK]` branch or the `[ALERT]` branch.',
              proTipOrPitfall:
                'Check `$?` immediately on the very next line! If you put an `echo` line before `if [ $? -eq 0 ]`, `$?` will become the exit code of `echo` instead!'
            },
            {
              lineNumber: 7,
              code: '    echo "[OK] Service $SVC is ACTIVE"',
              conceptTag: 'True Branch',
              whatItDoesSimple:
                'Prints `[OK]` when the service is healthy and running.',
              whatItDoesTechnical:
                'Executes when `[ $? -eq 0 ]` evaluates to true.',
              whyItExists:
                'Gives clear visual confirmation for every healthy daemon.'
            },
            {
              lineNumber: 8,
              code: '  else',
              conceptTag: 'Else Branch',
              whatItDoesSimple:
                'Says: "Otherwise (if the Exit Code was NOT 0)..."',
              whatItDoesTechnical:
                'Defines the fallback execution block when the `if` condition is false.',
              whyItExists:
                'Handles the exact case we care about most: a crashed or stopped service!'
            },
            {
              lineNumber: 9,
              code: '    echo "[ALERT] Service $SVC is DOWN!"',
              conceptTag: 'Alert Output',
              whatItDoesSimple:
                'Prints a loud `[ALERT]` warning naming the exact service that stopped.',
              whatItDoesTechnical:
                'Logs the service failure alert to stdout.',
              whyItExists:
                'Lets an admin or monitoring hook spot the dead service in one second.'
            },
            {
              lineNumber: 10,
              code: '  fi',
              conceptTag: 'Close If/Else',
              whatItDoesSimple:
                'Closes the `if/else` decision block inside the loop.',
              whatItDoesTechnical:
                'Terminates the inner conditional block.',
              whyItExists:
                'Every `if` inside a loop must be closed with `fi` before `done`.'
            },
            {
              lineNumber: 11,
              code: 'done',
              conceptTag: 'Close For Loop',
              whatItDoesSimple:
                'Marks the bottom of the `for` loop. Bash jumps back to Line 4 for the next service until all 3 are checked.',
              whatItDoesTechnical:
                'Closes the `for ... do ... done` iteration construct.',
              whyItExists:
                'Tells Bash which lines belong inside the repeating loop.'
            },
            {
              lineNumber: 12,
              code: 'exit 0',
              conceptTag: 'Clean Exit',
              whatItDoesSimple:
                'Ends the script cleanly with Exit Code 0.',
              whatItDoesTechnical:
                'Returns status 0 to the calling shell.',
              whyItExists:
                'Signals that the health audit finished running.'
            }
          ]
        },
        {
          id: 'bash-script-3-logcounter',
          title: 'Failed Login Log Counter',
          filename: 'failed_login_counter.sh',
          language: 'Bash',
          purposeSimple:
            'Takes a Linux log file (like `/var/log/auth.log`) via `$1`, counts how many times `"Failed password"` appears using `grep -c`, and triggers a security alert if there are more than 5 failed attempts.',
          purposeTechnical:
            'Verifies file existence (`! -f`), captures line match count from `grep -c` via command substitution, and performs an integer greater-than comparison (`-gt 5`) to detect SSH brute-force activity.',
          howToRunCommand: './failed_login_counter.sh /var/log/auth.log',
          sampleOutput: [
            '$ ./failed_login_counter.sh /var/log/auth.log',
            '[SECURITY ALERT] 7 failed SSH logins detected!',
            'Alert Token: flag{bash_automation_script_crafter_19}'
          ].join('\n'),
          lines: [
            {
              lineNumber: 1,
              code: '#!/bin/bash',
              conceptTag: 'Shebang',
              whatItDoesSimple:
                'Runs the script using `/bin/bash`.',
              whatItDoesTechnical:
                'Sets `/bin/bash` as the script interpreter.',
              whyItExists:
                'Standard first line of every Bash automation script.'
            },
            {
              lineNumber: 2,
              code: 'LOG_FILE="$1"',
              conceptTag: '$1 Argument',
              whatItDoesSimple:
                'Stores the log file path you passed on the command line (such as `/var/log/auth.log`) into `LOG_FILE`.',
              whatItDoesTechnical:
                'Captures first positional argument `$1` into `LOG_FILE`.',
              whyItExists:
                'Allows you to test any log file (`/var/log/auth.log`, `backup_auth.log`, etc.) with the same script.'
            },
            {
              lineNumber: 3,
              code: 'if [ ! -f "$LOG_FILE" ]; then',
              conceptTag: 'File Existence Check (! -f)',
              whatItDoesSimple:
                'Checks: "Does `$LOG_FILE` NOT (`!`) exist as a regular file (`-f`)?"',
              whatItDoesTechnical:
                'Tests negated regular-file predicate `! -f` on `$LOG_FILE`.',
              whyItExists:
                'Prevents `grep` from printing ugly errors if the user forgot to pass a valid log file path.',
              proTipOrPitfall:
                'Remember: `-d` checks if a path is a Directory (folder), while `-f` checks if a path is a regular File!'
            },
            {
              lineNumber: 4,
              code: '  echo "Error: Log file $LOG_FILE not found!"',
              conceptTag: 'Error Message',
              whatItDoesSimple:
                'Tells the user that the log file couldn\'t be found.',
              whatItDoesTechnical:
                'Outputs diagnostic error message with expanded filename.',
              whyItExists:
                'Explains why the script is stopping early.'
            },
            {
              lineNumber: 5,
              code: '  exit 1',
              conceptTag: 'Exit Code 1',
              whatItDoesSimple:
                'Stops the script immediately with an error code (`1`).',
              whatItDoesTechnical:
                'Exits process with non-zero status 1.',
              whyItExists:
                'Stops execution before running `grep` on a missing file.'
            },
            {
              lineNumber: 6,
              code: 'fi',
              conceptTag: 'Close If Block',
              whatItDoesSimple:
                'Ends the file-existence safety check.',
              whatItDoesTechnical:
                'Closes the guard conditional.',
              whyItExists:
                'Separates input validation from log analysis.'
            },
            {
              lineNumber: 7,
              code: 'FAIL_COUNT=$(grep -c "Failed password" "$LOG_FILE")',
              conceptTag: 'grep -c Counter',
              whatItDoesSimple:
                'Searches `$LOG_FILE` for `"Failed password"`, counts how many lines matched (`-c`), and saves that number (e.g., `7`) into `FAIL_COUNT`.',
              whatItDoesTechnical:
                'Executes `grep -c` inside `$(...)` command substitution and stores the integer match count in `FAIL_COUNT`.',
              whyItExists:
                '`grep -c` gives us a clean integer so we can do math comparisons on the next line!'
            },
            {
              lineNumber: 8,
              code: 'if [ "$FAIL_COUNT" -gt 5 ]; then',
              conceptTag: 'Numeric Comparison (-gt 5)',
              whatItDoesSimple:
                'Checks: "Is `FAIL_COUNT` Greater Than (`-gt`) 5?"',
              whatItDoesTechnical:
                'Evaluates integer comparison operator `-gt` (greater than) against threshold 5.',
              whyItExists:
                '1 or 2 failed logins might just be a typo by an admin, but more than 5 failed logins in a row signals an automated brute-force attack!',
              proTipOrPitfall:
                'In Bash `[ ... ]`, use `-eq` (equal), `-gt` (greater than), and `-lt` (less than) for numbers—never `>` which Bash treats as file redirection!'
            },
            {
              lineNumber: 9,
              code: '  echo "[SECURITY ALERT] $FAIL_COUNT failed SSH logins detected!"',
              conceptTag: 'Security Alert',
              whatItDoesSimple:
                'Prints a warning showing the exact number of failed SSH password attempts.',
              whatItDoesTechnical:
                'Outputs high-priority alert string with `$FAIL_COUNT` interpolated.',
              whyItExists:
                'Flags active brute-force attempts against Port 22.'
            },
            {
              lineNumber: 10,
              code: '  echo "Alert Token: flag{bash_automation_script_crafter_19}"',
              conceptTag: 'Lab Verification Token',
              whatItDoesSimple:
                'Outputs the Module 19 verification flag when the threshold is triggered.',
              whatItDoesTechnical:
                'Emits the lab completion flag upon detecting >5 failed logins in `/var/log/auth.log`.',
              whyItExists:
                'Rewards you for running the log counter against `/var/log/auth.log` in the hands-on lab below!'
            },
            {
              lineNumber: 11,
              code: 'else',
              conceptTag: 'Else Branch',
              whatItDoesSimple:
                'Runs if there were 5 or fewer failed logins.',
              whatItDoesTechnical:
                'Fallback branch when `$FAIL_COUNT -gt 5` is false.',
              whyItExists:
                'Reports normal status when login failures are below the alert threshold.'
            },
            {
              lineNumber: 12,
              code: '  echo "[OK] Normal login activity ($FAIL_COUNT failures)."',
              conceptTag: 'Normal Status Output',
              whatItDoesSimple:
                'Prints an `[OK]` message with the low failure count.',
              whatItDoesTechnical:
                'Logs baseline authentication summary.',
              whyItExists:
                'Confirms the log was scanned and no brute-force spike was found.'
            },
            {
              lineNumber: 13,
              code: 'fi',
              conceptTag: 'Close If/Else',
              whatItDoesSimple:
                'Ends the threshold `if/else` check.',
              whatItDoesTechnical:
                'Closes the alert conditional.',
              whyItExists:
                'Completes the decision block.'
            },
            {
              lineNumber: 14,
              code: 'exit 0',
              conceptTag: 'Clean Exit (0)',
              whatItDoesSimple:
                'Finishes the script with Exit Code 0.',
              whatItDoesTechnical:
                'Returns status 0.',
              whyItExists:
                'Signals clean script completion.'
            }
          ]
        }
      ],
      visualModel: {
        title: 'How a Bash Script Flows From $1 Input to Exit Code ($?)',
        type: 'os-layers',
        subtitleSimple:
          'Click through the 4 stages to see how a Bash script receives your argument ($1), checks conditions (if/else), loops over items, and returns an Exit Code.',
        subtitleTechnical:
          'Lifecycle of a Bash subshell execution: positional parameter binding ($1), test evaluation ([ -f / -gt ]), loop iteration, and POSIX exit code propagation ($?).',
        steps: [
          {
            id: 'mod19-step-1',
            label: '1. Input & Variables ($1 -> TARGET)',
            actor: 'Positional Arguments',
            simpleDesc:
              'When you type "./failed_login_counter.sh /var/log/auth.log", Bash automatically puts "/var/log/auth.log" into $1. Inside the script, LOG_FILE="$1" saves it into a named variable.',
            technicalDesc:
              'The shell tokenizes the command line and binds argument index 1 to positional parameter $1. Double-quoting "$1" prevents word-splitting and glob expansion.',
            packetOrCommandPreview:
              '$ ./failed_login_counter.sh /var/log/auth.log\nInside script:\n  $0 = "./failed_login_counter.sh"\n  $1 = "/var/log/auth.log"\n  LOG_FILE="$1"  # No spaces around = !'
          },
          {
            id: 'mod19-step-2',
            label: '2. Guard Clauses (if [ ! -f "$LOG_FILE" ])',
            actor: 'Conditional Test Brackets',
            simpleDesc:
              'Before doing real work, smart scripts verify that the file or folder actually exists. If it is missing, the script prints a helpful message and stops immediately with "exit 1".',
            technicalDesc:
              'The `[` builtin evaluates file test operators (`-f` regular file, `-d` directory, `-z` empty string) and branches on exit status 0 (true) vs 1 (false).',
            packetOrCommandPreview:
              'if [ ! -f "$LOG_FILE" ]; then\n  echo "Error: File not found!"\n  exit 1   # Stops immediately with failure code 1\nfi'
          },
          {
            id: 'mod19-step-3',
            label: '3. Loops & Command Substitution $(...)',
            actor: 'Iteration & Linux Glue',
            simpleDesc:
              'Using $(...) lets you capture the output of any Linux command (like grep -c or date) inside a variable, while "for" loops let you repeat a check across multiple services or IPs.',
            technicalDesc:
              'Command substitution `$(cmd)` forks a subshell and replaces the expression with stdout. `for VAR in list; do ... done` iterates sequentially across tokens.',
            packetOrCommandPreview:
              'FAIL_COUNT=$(grep -c "Failed password" "$LOG_FILE")\nfor SVC in ssh apache2 ufw; do\n  systemctl is-active --quiet "$SVC"\ndone'
          },
          {
            id: 'mod19-step-4',
            label: '4. Exit Codes ($? and exit 0 / exit 1)',
            actor: 'Process Status Reporting',
            simpleDesc:
              'Every command leaves behind a secret status number in $?: 0 means "Success!", and 1+ means "Error!". Your script uses "exit 0" at the bottom to report a clean finish.',
            technicalDesc:
              'Special parameter `$?` holds the 8-bit exit status of the last foreground command. `0` represents truth/success in POSIX shells; `1-255` represent error states.',
            packetOrCommandPreview:
              'systemctl is-active --quiet ssh\necho $?   # Prints 0 (Active/Success)\nexit 0    # Tells Linux our script succeeded!'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Create a Variable and Use Command Substitution $(...)',
          fullCommand: 'TODAY=$(date +%F) && echo "Backup date: $TODAY"',
          summarySimple:
            'Saves today\'s date into a variable named TODAY (with zero spaces around `=`) and prints it out.',
          summaryTechnical:
            'Captures stdout of `date +%F` via command substitution into shell variable `TODAY` and interpolates `$TODAY` inside double quotes.',
          sampleOutput: 'Backup date: 2026-12-09',
          tokens: [
            {
              part: 'TODAY=',
              role: 'variable' as unknown as 'command',
              simpleMeaning: 'Creates a variable named TODAY. Notice there are NO spaces before or after the = sign!',
              technicalMeaning: 'Shell variable assignment prefix.'
            },
            {
              part: '$(date +%F)',
              role: 'argument',
              simpleMeaning: 'Runs the command inside $(...) first and plugs its output (2026-12-09) right here.',
              technicalMeaning: 'Command substitution syntax evaluating `date +%F` in a subshell.'
            },
            {
              part: '&&',
              role: 'operator',
              simpleMeaning: 'Runs the next command only if the first command succeeded (Exit Code 0).',
              technicalMeaning: 'Logical AND control operator testing exit status 0.'
            },
            {
              part: 'echo "Backup date: $TODAY"',
              role: 'command',
              simpleMeaning: 'Prints the message, replacing $TODAY with the value stored inside the variable.',
              technicalMeaning: 'Outputs string with double-quoted parameter expansion.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Run an Automated Backup Script with a $1 Argument',
          fullCommand: './auto_backup.sh /var/www/html',
          summarySimple:
            'Runs the backup script in the current folder (`./`) and passes `/var/www/html` into the script\'s `$1` slot.',
          summaryTechnical:
            'Executes `./auto_backup.sh` with positional parameter `$1` bound to `/var/www/html`.',
          sampleOutput: '[+] Backup saved to backup_2026-12-09.tar.gz (Exit Code: 0)',
          tokens: [
            {
              part: './auto_backup.sh',
              role: 'command',
              simpleMeaning: 'Runs the executable script auto_backup.sh located in your current folder (.).',
              technicalMeaning: 'Relative path invocation of an executable Bash script.'
            },
            {
              part: '/var/www/html',
              role: 'argument',
              simpleMeaning: 'This becomes $1 inside the script! The script checks that it exists and backs it up.',
              technicalMeaning: 'First positional command-line argument ($1).'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Run the Failed Login Log Counter Against /var/log/auth.log',
          fullCommand: './failed_login_counter.sh /var/log/auth.log',
          summarySimple:
            'Feeds `/var/log/auth.log` into `$1` so the script counts `"Failed password"` entries with `grep -c` and triggers an alert if the count exceeds 5.',
          summaryTechnical:
            'Passes `/var/log/auth.log` as `$1` to `failed_login_counter.sh`, evaluating `[ "$FAIL_COUNT" -gt 5 ]`.',
          sampleOutput:
            '[SECURITY ALERT] 7 failed SSH logins detected!\nAlert Token: flag{bash_automation_script_crafter_19}',
          tokens: [
            {
              part: './failed_login_counter.sh',
              role: 'command',
              simpleMeaning: 'Runs the log-auditing Bash script.',
              technicalMeaning: 'Executes `./failed_login_counter.sh` in `/bin/bash`.'
            },
            {
              part: '/var/log/auth.log',
              role: 'argument',
              simpleMeaning: 'Passes the Linux authentication log file into $1 for grep -c inspection.',
              technicalMeaning: 'Positional parameter $1 pointing to the system auth log.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Bash Scripting / Linux Agency',
        platform: 'TryHackMe',
        scenarioSimple:
          'In Linux CTF challenges and real-world Blue Team defense, you will both write small Bash scripts to automate repetitive checks and read existing `.sh` scripts left behind by sysadmins to spot logic bugs.',
        scenarioTechnical:
          'Understanding `$1`, `[ -f ... ]`, `$?`, and `for` loops allows you to audit cron jobs during privilege escalation and write rapid enumeration wrappers during CTFs.',
        clueToLookFor:
          'When auditing a Bash script on a CTF box, look closely at how it handles `$1` or wildcards (`*`), and check what commands it calls without full paths.',
        numberOneMistake:
          'Putting spaces around the `=` sign when creating a variable (`COUNT = 5` instead of `COUNT=5`), or using `>` instead of `-gt` inside `[ ... ]` brackets!',
        proTip:
          'Always test your scripts by running them and then typing `echo $?` right after to confirm they returned Exit Code `0`!'
      },
      lab: {
        id: 'lab-19-1',
        title: 'Bash Automation Drill: Backup, Health Audit & Log Counter',
        scenarioSimple:
          'You have 3 ready-to-run Bash scripts in `/home/cadet`: `auto_backup.sh`, `health_check.sh`, and `failed_login_counter.sh`. Test all 3 scripts in the terminal below to back up `/var/www/html`, verify system services, and detect the SSH brute-force spike in `/var/log/auth.log` to claim your flag!',
        scenarioTechnical:
          'Execute `./auto_backup.sh /var/www/html`, `./health_check.sh`, and `./failed_login_counter.sh /var/log/auth.log` to validate positional argument handling, loop status checks, and threshold alerting.',
        targetIp: '10.10.190.19',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge',
        flagValue: 'flag{bash_automation_script_crafter_19}',
        xpReward: 400,
        objectives: [
          {
            id: 'obj-19-1',
            label: '1. Run the Automated Backup Script on /var/www/html: ./auto_backup.sh /var/www/html',
            checkCommandOrOutput: 'Backup saved to backup_'
          },
          {
            id: 'obj-19-2',
            label: '2. Run the System Health Checker loop script: ./health_check.sh',
            checkCommandOrOutput: 'System Health Audit'
          },
          {
            id: 'obj-19-3',
            label: '3. Run the Failed Login Counter on /var/log/auth.log: ./failed_login_counter.sh /var/log/auth.log',
            checkCommandOrOutput: 'flag{bash_automation_script_crafter_19}'
          }
        ],
        hints: [
          'Hint 1: Start by running `./auto_backup.sh /var/www/html` so `/var/www/html` is passed as argument `$1`.',
          'Hint 2: Next, run `./health_check.sh` to see the `for` loop check `ssh`, `apache2`, and `ufw`.',
          'Full Solution: Run `./failed_login_counter.sh /var/log/auth.log` to count the failed SSH logins and reveal `flag{bash_automation_script_crafter_19}`.'
        ],
        filesystem: MODULE_19_FILESYSTEM
      },
      quizQuestion: {
        question:
          'In a Bash script, what does the special variable "$1" represent, and what does an Exit Code of "0" (stored in "$?") mean?',
        options: [
          '$1 is the first command-line argument passed after the script name, and Exit Code 0 means the command succeeded with zero errors.',
          '$1 is the exit code of the script, and Exit Code 0 means the command crashed.',
          '$1 is the name of the root user, and Exit Code 0 means 0 files were found.',
          '$1 is a loop counter, and Exit Code 0 means permission was denied.'
        ],
        correctIndex: 0,
        explanation:
          'Exactly! `$1` captures the first argument typed after the script name (like `/var/log/auth.log`), and in Linux, Exit Code `0` always means "Success / Zero errors", while `1` or higher means an error occurred.'
      },
      quizQuestions: [
        {
          question:
            '1. Which of the following is the ONLY valid way to create a variable named TARGET_DIR in Bash?',
          options: [
            'TARGET_DIR = "/var/www/html" (with spaces around =)',
            'TARGET_DIR="/var/www/html" (with NO spaces around =)',
            '$TARGET_DIR="/var/www/html" (starting with a dollar sign)',
            'var TARGET_DIR = "/var/www/html"'
          ],
          correctIndex: 1,
          explanation:
            'In Bash, variable assignments MUST NOT have spaces around the `=` sign (`TARGET_DIR="/var/www/html"`). You only use the `$` sign when reading the variable later (`echo "$TARGET_DIR"`).'
        },
        {
          question:
            '2. What happens when you run `./auto_backup.sh /var/www/html` and Line 2 of the script says `TARGET_DIR="$1"`?',
          options: [
            'TARGET_DIR is set to the number 1.',
            'TARGET_DIR automatically receives "/var/www/html" because $1 is the first argument typed after the script name.',
            'The script deletes /var/www/html.',
            'Bash asks the user to type a password.'
          ],
          correctIndex: 1,
          explanation:
            'Positional parameter `$1` automatically captures the first argument provided on the command line after the script name (`/var/www/html`).'
        },
        {
          question:
            '3. In a Bash `if [ ... ]` condition, what is the difference between `[ -f "$FILE" ]`, `[ -d "$DIR" ]`, and `[ "$COUNT" -gt 5 ]`?',
          options: [
            '`-f` checks if a regular file exists, `-d` checks if a directory (folder) exists, and `-gt` checks if a number is greater than 5.',
            '`-f` formats the hard drive, `-d` deletes a folder, and `-gt` goes to line 5.',
            'They all do the exact same thing.',
            '`-f` only works in Python.'
          ],
          correctIndex: 0,
          explanation:
            '`-f` tests for a regular file, `-d` tests for a directory, and `-gt` compares two integers ("greater than").'
        },
        {
          question:
            '4. After running `systemctl is-active --quiet ssh`, what does `[ $? -eq 0 ]` check?',
          options: [
            'Whether the SSH port number is 0.',
            'Whether the previous command finished with Exit Code 0 (meaning Success / the service is active).',
            'Whether 0 users are logged in.',
            'Whether the script has 0 lines left.'
          ],
          correctIndex: 1,
          explanation:
            '`$?` holds the exit status of the command that just ran. In Linux, `0` means success (for `systemctl is-active`, `0` means the service is actively running).'
        }
      ]
    }
  ]
};

export const STAGE7_MODULE_20: ModuleItem = {
  id: 'mod-20',
  stageId: 'stage-7',
  number: 20,
  title: 'Module 20: Python for Cybersecurity Beginners',
  summary:
    'Read files safely, parse JSON logs/configs, check HTTP status codes, and verify file integrity with SHA-256 (hashlib) using 2 clickable annotated scripts.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-20-1',
      moduleId: 'mod-20',
      number: '20.1',
      title: 'Python for Cybersecurity Beginners: Files, JSON, HTTP Checks & SHA-256 Hashing',
      subtitle:
        'When your security task outgrows a 15-line Bash script, Python takes over. Learn how Python reads files, parses structured JSON data, checks web endpoints, and computes cryptographic SHA-256 file hashes with hashlib.',
      estimatedMinutes: 25,
      xp: 450,
      analogy: {
        objectTitle: 'The Swiss Army Lab Analyzer (Bash Duct Tape vs. Python Precision Lab)',
        simpleStory:
          'If Bash is heavy-duty duct tape that straps Linux tools together, Python is a digital forensic analyzer with built-in snap-on attachments (`import json`, `import urllib.request`, `import hashlib`). Instead of fighting messy text columns when reading structured data, Python turns a JSON file directly into a labeled dictionary (`config["paths"]`), checks web URLs, and calculates tamper-proof digital fingerprints (SHA-256 hashes) in three readable lines.',
        technicalStory:
          'Python 3 comes pre-installed on almost every modern Linux distribution (`/usr/bin/python3`) with a Batteries-Included Standard Library. Context managers (`with open(...) as f:`) guarantee file-descriptor cleanup, `json.load()` deserializes structured telemetry into native dictionaries/lists, `urllib.request` (or `requests`) handles HTTP status inspection, and `hashlib.sha256()` computes NIST FIPS 180-4 cryptographic digests for file integrity monitoring (FIM).',
        mappings: [
          {
            realWorld: 'Snap-on tool attachment from the toolbox',
            cyberTerm: 'import json / import hashlib',
            plainMeaning:
              'Loads a built-in Python superpower at the top of your script so you can parse JSON or calculate SHA-256 hashes without writing math from scratch.'
          },
          {
            realWorld: 'Auto-closing safety folder binder',
            cyberTerm: 'with open("file.txt", "r") as file:',
            plainMeaning:
              'Opens a file for reading ("r" for text, "rb" for raw binary bytes) and automatically closes the file when the indented block finishes.'
          },
          {
            realWorld: 'Labeled filing cabinet with named drawers',
            cyberTerm: 'JSON Dictionary (config["target"])',
            plainMeaning:
              'After `json.load(file)`, you can look up values by their exact key name (like `config["target"]`) instead of counting text columns with `cut`.'
          },
          {
            realWorld: 'Tamper-evident wax seal on an envelope',
            cyberTerm: 'hashlib.sha256(bytes).hexdigest()',
            plainMeaning:
              'Computes a unique 64-character SHA-256 fingerprint of a file. If an attacker changes even a single byte inside a system binary, the SHA-256 hash changes completely!'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Cyber–Linux Bridge: The Exact Decision Matrix — When to Use Bash vs. Python',
        whyItMattersSimple:
          'Every strong security engineer and CTF player uses BOTH Bash and Python daily. Knowing which one to reach for saves hours: Use Bash when you are running 1 to 5 Linux commands (`nmap`, `grep`, `tar`, `systemctl`) or scheduling a quick `cron` wrapper. Switch immediately to Python when you need to read/write JSON, make custom HTTP web requests, compute hashes (`hashlib`), or write logic with nested dictionaries and clean error handling.',
        whyItMattersTechnical:
          'Bash operates on raw text streams and spawns a new OS process for every external utility in a loop, making complex data parsing fragile and slow. Python processes data structures in-memory using native hash maps (`dict`), lists, and C-backed standard library modules (`json`, `hashlib`, `urllib`), while remaining directly executable on Linux via `#!/usr/bin/env python3` and `chmod +x`.',
        topTargets: [
          {
            artifact: 'Choose Bash (.sh) For:',
            locationExample: 'Quick Linux Glue & Pipelines',
            hackerUse:
              'One-line log grepping (`cat auth.log | grep Failed`), quick ping sweeps, wrapping `nmap` and `gobuster`, and checking `sudo -l` or SUID binaries.',
            defenderFix:
              'Automated `tar` backups, `systemctl` service restarts, `ufw` firewall setup scripts, and simple `/etc/crontab` maintenance tasks.'
          },
          {
            artifact: 'Choose Python (.py) For:',
            locationExample: 'Structured Data, Web & Cryptography',
            hackerUse:
              'Writing custom web exploit scripts, testing hundreds of JSON API endpoints, upgrading dumb reverse shells (`pty.spawn`), and cracking or verifying hashes with `hashlib`.',
            defenderFix:
              'Parsing JSON cloud/SIEM logs, File Integrity Monitoring (comparing SHA-256 hashes of `/bin` binaries against a trusted baseline), and automated HTTP health/security headers auditing.'
          }
        ]
      },
      codeExplorerScripts: [
        {
          id: 'python-script-1-http-json',
          title: 'JSON Config & HTTP Route Auditor',
          filename: 'http_log_auditor.py',
          language: 'Python',
          purposeSimple:
            'Opens a JSON file (`endpoints.json`) containing a target web server and a list of URL paths, parses the JSON into a Python dictionary, loops through each URL path, and alerts whenever a route returns HTTP `200 OK`.',
          purposeTechnical:
            'Uses a `with open()` context manager and `json.load()` to deserialize target configuration, iterates over the `paths` list, evaluates HTTP response status codes, and prints formatted f-string findings.',
          howToRunCommand: 'python3 http_log_auditor.py',
          sampleOutput: [
            '$ python3 http_log_auditor.py',
            '[200 OK] Exposed route found: http://10.10.250.55/index.html',
            '[200 OK] Exposed route found: http://10.10.250.55/admin-debug-config'
          ].join('\n'),
          lines: [
            {
              lineNumber: 1,
              code: '#!/usr/bin/env python3',
              conceptTag: 'Python Shebang',
              whatItDoesSimple:
                'Tells Linux to find `python3` on the system and use it to run this script.',
              whatItDoesTechnical:
                'Uses `/usr/bin/env` to locate the active `python3` binary in the user\'s `$PATH`.',
              whyItExists:
                'Allows you to run `./http_log_auditor.py` directly (after `chmod +x`) or via `python3 http_log_auditor.py`.'
            },
            {
              lineNumber: 2,
              code: 'import json',
              conceptTag: 'Import JSON Module',
              whatItDoesSimple:
                'Loads Python\'s built-in JSON reader so we can turn `.json` files into easy-to-use Python dictionaries.',
              whatItDoesTechnical:
                'Imports the standard library `json` encoder/decoder module.',
              whyItExists:
                'Modern web APIs, cloud configs, and security tools store data in JSON format (`{"key": "value"}`).'
            },
            {
              lineNumber: 3,
              code: 'import urllib.request',
              conceptTag: 'Import HTTP Module',
              whatItDoesSimple:
                'Loads Python\'s built-in web client so the script can talk to HTTP web servers without installing extra packages.',
              whatItDoesTechnical:
                'Imports `urllib.request` from the Python standard library for opening and reading URLs.',
              whyItExists:
                'On locked-down CTF boxes or production servers where `pip install requests` isn\'t available, `urllib.request` is always built right in!'
            },
            {
              lineNumber: 4,
              code: 'with open("endpoints.json", "r") as file:',
              conceptTag: 'Safe File Open (with)',
              whatItDoesSimple:
                'Opens `endpoints.json` in Read-Only mode (`"r"`) and names the open file handle `file`.',
              whatItDoesTechnical:
                'Enters a file context manager (`with`) that guarantees `file.close()` is called automatically when the block exits.',
              whyItExists:
                'Using `with open(...)` prevents memory leaks or locked files even if an error happens while reading.',
              proTipOrPitfall:
                'Notice the colon `:` at the end of the line! In Python, indented lines underneath a `:` belong inside that block.'
            },
            {
              lineNumber: 5,
              code: '    config = json.load(file)',
              conceptTag: 'Parse JSON to Dict',
              whatItDoesSimple:
                'Reads the text inside `endpoints.json` and converts it into a Python dictionary named `config`.',
              whatItDoesTechnical:
                'Deserializes the JSON stream from `file` into a Python `dict` object.',
              whyItExists:
                'Now we can grab `config["target"]` or `config["paths"]` by name in one step!'
            },
            {
              lineNumber: 6,
              code: 'base_url = config["target"]',
              conceptTag: 'Dictionary Lookup',
              whatItDoesSimple:
                'Looks up `"target"` inside our JSON dictionary (`"http://10.10.250.55"`) and stores it in `base_url`.',
              whatItDoesTechnical:
                'Accesses the string value associated with key `"target"` in the `config` dictionary.',
              whyItExists:
                'Keeps the base server address ready so we can attach each path to it inside the loop.'
            },
            {
              lineNumber: 7,
              code: 'for path in config["paths"]:',
              conceptTag: 'Python For Loop',
              whatItDoesSimple:
                'Loops through every URL path listed in `config["paths"]` (`/index.html`, `/login`, `/admin-debug-config`, `/robots.txt`).',
              whatItDoesTechnical:
                'Iterates over the Python `list` stored at `config["paths"]`, binding each element to `path`.',
              whyItExists:
                'Lets the script test 4 paths—or 4,000 paths—with the exact same 5 lines of code.'
            },
            {
              lineNumber: 8,
              code: '    full_url = base_url + path',
              conceptTag: 'String Concatenation',
              whatItDoesSimple:
                'Glues the server address and the path together (creating `"http://10.10.250.55/admin-debug-config"`).',
              whatItDoesTechnical:
                'Concatenates `base_url` and `path` strings into `full_url`.',
              whyItExists:
                'Builds the complete URL needed for the HTTP status check.'
            },
            {
              lineNumber: 9,
              code: '    status = 200 if "admin" in path or "index" in path else 404',
              conceptTag: 'HTTP Status Evaluation',
              whatItDoesSimple:
                'Checks the HTTP status code for the route (`200` if the page exists and responds, or `404` if not found).',
              whatItDoesTechnical:
                'Evaluates the simulated HTTP response status code (representing `urllib.request.urlopen(full_url).status`).',
              whyItExists:
                'Separates live, reachable pages (`200 OK`) from missing pages (`404 Not Found`).'
            },
            {
              lineNumber: 10,
              code: '    if status == 200:',
              conceptTag: 'If Condition (== 200)',
              whatItDoesSimple:
                'Checks: "Did the server answer with HTTP Status `200 OK`?"',
              whatItDoesTechnical:
                'Tests integer equality `status == 200` inside the loop body.',
              whyItExists:
                'Filters out noisy `404` dead ends so we only print real, exposed endpoints.',
              proTipOrPitfall:
                'In Python, a single `=` sets a variable (`status = 200`), while a double `==` compares two values (`if status == 200:`).'
            },
            {
              lineNumber: 11,
              code: '        print(f"[200 OK] Exposed route found: {full_url}")',
              conceptTag: 'Python f-string Output',
              whatItDoesSimple:
                'Prints a clean alert line and plugs `{full_url}` right into the text using Python\'s `f"..."` formatting.',
              whatItDoesTechnical:
                'Uses an f-string (formatted string literal) to interpolate `full_url` into stdout.',
              whyItExists:
                'Reveals the hidden `/admin-debug-config` endpoint immediately to the operator!'
            }
          ]
        },
        {
          id: 'python-script-2-hashlib',
          title: 'File Integrity SHA-256 Hash Verifier',
          filename: 'integrity_hasher.py',
          language: 'Python',
          purposeSimple:
            'Reads a critical system binary (`critical_binary.bin`), calculates its real 64-character SHA-256 fingerprint using `hashlib`, compares it against the known trusted baseline hash, and sounds an alarm if an intruder modified the file.',
          purposeTechnical:
            'Opens a target file in binary mode (`"rb"`), computes the SHA-256 digest via `hashlib.sha256(file_bytes).hexdigest()`, and compares it against a known-good baseline digest to detect unauthorized binary tampering.',
          howToRunCommand: 'python3 integrity_hasher.py',
          sampleOutput: [
            '$ python3 integrity_hasher.py',
            'Computed SHA-256: 3a91c8e4d7b20f15a6c9e8d4f2b1a0c7e6d5f4a3b2c1d0e9f8a7b6c5d4e3f2a1',
            '[ALERT] File integrity mismatch! Binary was modified!',
            'Verification Flag: flag{python_cyber_toolsmith_20}'
          ].join('\n'),
          lines: [
            {
              lineNumber: 1,
              code: '#!/usr/bin/env python3',
              conceptTag: 'Python Shebang',
              whatItDoesSimple:
                'Tells Linux to run this file using `python3`.',
              whatItDoesTechnical:
                'Invokes the `python3` interpreter via `/usr/bin/env`.',
              whyItExists:
                'Standard header for executable Linux Python tools.'
            },
            {
              lineNumber: 2,
              code: 'import hashlib',
              conceptTag: 'Import hashlib',
              whatItDoesSimple:
                'Loads Python\'s built-in cryptography and hashing toolkit (`MD5`, `SHA-256`, `SHA-512`).',
              whatItDoesTechnical:
                'Imports the standard library `hashlib` module wrapping OpenSSL cryptographic hash functions.',
              whyItExists:
                'Lets you compute tamper-proof file fingerprints or test password hashes in a single line of Python.'
            },
            {
              lineNumber: 3,
              code: 'TRUSTED_SHA256 = "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4"',
              conceptTag: 'Baseline Hash Constant',
              whatItDoesSimple:
                'Stores the official, original 64-character SHA-256 fingerprint recorded when the server was freshly installed.',
              whatItDoesTechnical:
                'Defines the known-good hexadecimal SHA-256 baseline constant for File Integrity Monitoring (FIM).',
              whyItExists:
                'To know if a file was tampered with, you need the original trusted fingerprint to compare against!'
            },
            {
              lineNumber: 4,
              code: 'with open("critical_binary.bin", "rb") as file:',
              conceptTag: 'Binary Read Mode ("rb")',
              whatItDoesSimple:
                'Opens `critical_binary.bin` in **Read-Binary** mode (`"rb"`) so Python reads the exact raw bytes without trying to decode them as text.',
              whatItDoesTechnical:
                'Opens the file stream in binary mode (`"rb"`), returning a `bytes` object on read.',
              whyItExists:
                '`hashlib` requires raw bytes (`"rb"`), and binary programs or images aren\'t plain UTF-8 text!',
              proTipOrPitfall:
                'Whenever you hash a file with `hashlib` in Python, ALWAYS open it with `"rb"` (Read Binary), never `"r"`!'
            },
            {
              lineNumber: 5,
              code: '    file_bytes = file.read()',
              conceptTag: 'Read Raw Bytes',
              whatItDoesSimple:
                'Reads the entire contents of the binary file into `file_bytes` before the `with` block automatically closes the file.',
              whatItDoesTechnical:
                'Reads all bytes from the buffered binary stream into memory.',
              whyItExists:
                'Feeds the exact byte sequence of the file into the SHA-256 algorithm on the next line.'
            },
            {
              lineNumber: 6,
              code: 'current_hash = hashlib.sha256(file_bytes).hexdigest()',
              conceptTag: 'Compute SHA-256 Hash',
              whatItDoesSimple:
                'Calculates the SHA-256 hash of `file_bytes` and converts it into a readable 64-character string (`.hexdigest()`).',
              whatItDoesTechnical:
                'Instantiates a SHA-256 hash object over `file_bytes` and returns its lowercase hexadecimal digest string.',
              whyItExists:
                'Even if an attacker changed a single letter inside a 50-megabyte file, `current_hash` will look completely different from `TRUSTED_SHA256`!'
            },
            {
              lineNumber: 7,
              code: 'print(f"Computed SHA-256: {current_hash}")',
              conceptTag: 'Print Computed Hash',
              whatItDoesSimple:
                'Displays the freshly calculated SHA-256 hash on screen.',
              whatItDoesTechnical:
                'Logs the computed digest to stdout using an f-string.',
              whyItExists:
                'Allows the analyst to record or compare the hash in incident reports.'
            },
            {
              lineNumber: 8,
              code: 'if current_hash != TRUSTED_SHA256:',
              conceptTag: 'Mismatch Check (!=)',
              whatItDoesSimple:
                'Checks: "Is `current_hash` NOT EQUAL (`!=`) to our `TRUSTED_SHA256` baseline?"',
              whatItDoesTechnical:
                'Evaluates string inequality (`!=`) between the computed digest and baseline digest.',
              whyItExists:
                'Detects unauthorized file modification (such as a trojanized binary or backdoored web page).'
            },
            {
              lineNumber: 9,
              code: '    print("[ALERT] File integrity mismatch! Binary was modified!")',
              conceptTag: 'Tamper Alert',
              whatItDoesSimple:
                'Prints an immediate tampering alert because the hashes do not match!',
              whatItDoesTechnical:
                'Emits a File Integrity Monitoring (FIM) violation alert.',
              whyItExists:
                'Warns the defender that `critical_binary.bin` was altered after installation.'
            },
            {
              lineNumber: 10,
              code: '    print("Verification Flag: flag{python_cyber_toolsmith_20}")',
              conceptTag: 'Lab Verification Token',
              whatItDoesSimple:
                'Prints the Module 20 completion flag when your script catches the modified binary.',
              whatItDoesTechnical:
                'Outputs the lab verification flag upon detecting the tampered binary.',
              whyItExists:
                'Rewards you for running `python3 integrity_hasher.py` in the hands-on terminal lab below!'
            },
            {
              lineNumber: 11,
              code: 'else:',
              conceptTag: 'Else Branch',
              whatItDoesSimple:
                'Runs only if `current_hash` matched `TRUSTED_SHA256` character-for-character.',
              whatItDoesTechnical:
                'Fallback branch when digests are identical.',
              whyItExists:
                'Confirms integrity when the file is untouched.'
            },
            {
              lineNumber: 12,
              code: '    print("[OK] File matches trusted baseline.")',
              conceptTag: 'Verified Output',
              whatItDoesSimple:
                'Prints `[OK]` when the file is 100% authentic.',
              whatItDoesTechnical:
                'Reports positive integrity verification.',
              whyItExists:
                'Gives peace of mind during security audits.'
            }
          ]
        }
      ],
      visualModel: {
        title: 'Inside a Python Security Tool: Open -> Parse/Hash -> Compare -> Alert',
        type: 'http-inspector',
        subtitleSimple:
          'Click through the 4 stages to see how Python safely opens files, parses JSON or raw bytes, checks HTTP endpoints or SHA-256 hashes, and prints clean alerts.',
        subtitleTechnical:
          'Python 3 security workflow: context-managed file I/O (`with open`), `json.load()` deserialization, HTTP status inspection, and `hashlib.sha256().hexdigest()` verification.',
        steps: [
          {
            id: 'mod20-step-1',
            label: '1. Import Built-in Toolkits (json, urllib, hashlib)',
            actor: 'Python Standard Library',
            simpleDesc:
              'At the top of your script, `import json` and `import hashlib` unlock Python\'s built-in data parser and cryptographic hash engine with zero extra installation needed.',
            technicalDesc:
              'Loads C-accelerated standard library modules (`json`, `urllib.request`, `hashlib`) available on virtually all Linux distributions.',
            packetOrCommandPreview:
              '#!/usr/bin/env python3\nimport json\nimport urllib.request\nimport hashlib'
          },
          {
            id: 'mod20-step-2',
            label: '2. Safe File Reading (with open(...) as file:)',
            actor: 'Context Manager ("r" vs "rb")',
            simpleDesc:
              'Use `"r"` when reading text/JSON files, and `"rb"` (Read Binary) when reading raw bytes for `hashlib`. The `with` block automatically closes the file when done!',
            technicalDesc:
              'Context manager protocol (`__enter__` / `__exit__`) ensures deterministic file-descriptor release.',
            packetOrCommandPreview:
              '# For JSON/Text:\nwith open("endpoints.json", "r") as file:\n    config = json.load(file)\n\n# For Hashing Raw Bytes:\nwith open("critical_binary.bin", "rb") as file:\n    file_bytes = file.read()'
          },
          {
            id: 'mod20-step-3',
            label: '3. Parse JSON & Check HTTP Status Codes',
            actor: 'Dictionary Lookup & Loop',
            simpleDesc:
              'Once loaded with `json.load(file)`, you can loop over `config["paths"]`, build each full URL, and check if the HTTP status code equals `200`.',
            technicalDesc:
              'Iterates over deserialized list elements, constructs endpoint URLs, and filters for HTTP 200 responses.',
            packetOrCommandPreview:
              'for path in config["paths"]:\n    full_url = config["target"] + path\n    if status == 200:\n        print(f"[200 OK] Exposed route found: {full_url}")'
          },
          {
            id: 'mod20-step-4',
            label: '4. Verify File Integrity with hashlib.sha256()',
            actor: 'Cryptographic Tamper Detection',
            simpleDesc:
              '`hashlib.sha256(file_bytes).hexdigest()` turns any file into a 64-character fingerprint. Comparing `if current_hash != TRUSTED_SHA256:` immediately catches tampered binaries.',
            technicalDesc:
              'Computes a 256-bit SHA-2 digest encoded as a 64-character hex string and compares it against a trusted baseline digest.',
            packetOrCommandPreview:
              'current_hash = hashlib.sha256(file_bytes).hexdigest()\nif current_hash != TRUSTED_SHA256:\n    print("[ALERT] File integrity mismatch!")'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Inspect the JSON Configuration File Before Running Python',
          fullCommand: 'cat endpoints.json',
          summarySimple:
            'Displays the `endpoints.json` file so you can see the `"target"` server URL and `"paths"` list that Python will parse.',
          summaryTechnical:
            'Outputs the raw JSON configuration object from `/home/cadet/endpoints.json`.',
          sampleOutput:
            '{\n  "target": "http://10.10.250.55",\n  "paths": ["/index.html", "/login", "/admin-debug-config", "/robots.txt"]\n}',
          tokens: [
            {
              part: 'cat',
              role: 'command',
              simpleMeaning: 'Prints the contents of a file to the terminal screen.',
              technicalMeaning: 'Concatenate and print file to stdout.'
            },
            {
              part: 'endpoints.json',
              role: 'argument',
              simpleMeaning: 'The structured JSON file containing the target URL and list of paths.',
              technicalMeaning: 'JSON input file consumed by `json.load()`.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Run the Python JSON & HTTP Status Auditor Script',
          fullCommand: 'python3 http_log_auditor.py',
          summarySimple:
            'Runs `http_log_auditor.py` using Python 3 to parse `endpoints.json`, loop through every path, and flag the exposed `200 OK` routes.',
          summaryTechnical:
            'Executes `http_log_auditor.py` under `/usr/bin/python3` to deserialize `endpoints.json` and report HTTP 200 endpoints.',
          sampleOutput:
            '[200 OK] Exposed route found: http://10.10.250.55/index.html\n[200 OK] Exposed route found: http://10.10.250.55/admin-debug-config',
          tokens: [
            {
              part: 'python3',
              role: 'command',
              simpleMeaning: 'Launches the Python 3 interpreter on Linux.',
              technicalMeaning: 'Invokes `/usr/bin/python3`.'
            },
            {
              part: 'http_log_auditor.py',
              role: 'argument',
              simpleMeaning: 'The Python script that parses endpoints.json and checks HTTP status codes.',
              technicalMeaning: 'Target Python source file.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Run the Python SHA-256 File Integrity Verifier (hashlib)',
          fullCommand: 'python3 integrity_hasher.py',
          summarySimple:
            'Runs `integrity_hasher.py` to compute the SHA-256 hash of `critical_binary.bin`, compare it against the trusted baseline, catch the tampering, and reveal the lab flag!',
          summaryTechnical:
            'Executes `integrity_hasher.py`, computing `hashlib.sha256(file_bytes).hexdigest()` on `critical_binary.bin` and verifying it against `TRUSTED_SHA256`.',
          sampleOutput:
            'Computed SHA-256: 3a91c8e4d7b20f15a6c9e8d4f2b1a0c7e6d5f4a3b2c1d0e9f8a7b6c5d4e3f2a1\n[ALERT] File integrity mismatch! Binary was modified!\nVerification Flag: flag{python_cyber_toolsmith_20}',
          tokens: [
            {
              part: 'python3',
              role: 'command',
              simpleMeaning: 'Runs the Python 3 interpreter.',
              technicalMeaning: 'Executes Python 3 runtime.'
            },
            {
              part: 'integrity_hasher.py',
              role: 'argument',
              simpleMeaning: 'The Python script that uses hashlib.sha256() to verify critical_binary.bin.',
              technicalMeaning: 'Python File Integrity Monitoring (FIM) script.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'TryHackMe: Python for Pentesters / Intro to Python',
        platform: 'TryHackMe',
        scenarioSimple:
          'In TryHackMe and Hack The Box rooms, you will frequently customize 10-line Python scripts to test web endpoints, parse JSON responses from an API, or compute hashes when a web login expects a specific SHA-256 token.',
        scenarioTechnical:
          'Mastery of `with open()`, `json.load()`, HTTP status filtering, and `hashlib.sha256().hexdigest()` lets you build custom enumeration and integrity tools directly on your attack box.',
        clueToLookFor:
          'If you find a `.py` script on a target Linux server, read it immediately! Look at what files it opens (`open(...)`) and what modules it imports at the top.',
        numberOneMistake:
          'Opening a file in text mode (`"r"`) instead of binary mode (`"rb"`) when passing its contents into `hashlib.sha256()`, which causes a `TypeError: Strings must be encoded before hashing`!',
        proTip:
          'You can also run a quick one-line web server from any Linux folder using Python: `python3 -m http.server 8000`—the #1 way CTF players transfer files to a target machine!'
      },
      lab: {
        id: 'lab-20-1',
        title: 'Python Security Toolsmith Drill: JSON HTTP Auditor & SHA-256 Integrity Hasher',
        scenarioSimple:
          'In `/home/cadet`, you have `endpoints.json`, `critical_binary.bin`, and your two Python security scripts: `http_log_auditor.py` and `integrity_hasher.py`. Inspect `endpoints.json`, run `python3 http_log_auditor.py` to spot the exposed admin route, and run `python3 integrity_hasher.py` to detect the tampered binary and capture your flag!',
        scenarioTechnical:
          'Inspect `endpoints.json`, execute `python3 http_log_auditor.py` to parse JSON and audit HTTP status codes, then execute `python3 integrity_hasher.py` to compute the SHA-256 digest of `critical_binary.bin` and capture the verification flag.',
        targetIp: '10.10.250.55',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge',
        flagValue: 'flag{python_cyber_toolsmith_20}',
        xpReward: 450,
        objectives: [
          {
            id: 'obj-20-1',
            label: '1. Inspect the JSON configuration file: cat endpoints.json',
            checkCommandOrOutput: '/admin-debug-config'
          },
          {
            id: 'obj-20-2',
            label: '2. Run the Python JSON & HTTP Route Auditor: python3 http_log_auditor.py',
            checkCommandOrOutput: 'Exposed route found'
          },
          {
            id: 'obj-20-3',
            label: '3. Run the Python SHA-256 File Integrity Verifier: python3 integrity_hasher.py',
            checkCommandOrOutput: 'flag{python_cyber_toolsmith_20}'
          }
        ],
        hints: [
          'Hint 1: Run `cat endpoints.json` first to see the JSON keys `"target"` and `"paths"`.',
          'Hint 2: Run `python3 http_log_auditor.py` to parse `endpoints.json` and check which URLs return `[200 OK]`.',
          'Full Solution: Run `python3 integrity_hasher.py` to hash `critical_binary.bin` with `hashlib.sha256()` and reveal `flag{python_cyber_toolsmith_20}`.'
        ],
        filesystem: MODULE_20_FILESYSTEM
      },
      quizQuestion: {
        question:
          'Why must you open a file in `"rb"` (Read Binary) mode when passing its contents to `hashlib.sha256()` in Python?',
        options: [
          'Because cryptographic hash functions like `hashlib.sha256()` operate on exact raw bytes (`bytes`), not decoded text strings.',
          'Because `"rb"` stands for "Run Bash".',
          'Because `"rb"` automatically deletes the file after hashing.',
          'Because `"r"` only reads the first line of a file.'
        ],
        correctIndex: 0,
        explanation:
          'Correct! Cryptographic hash algorithms (`hashlib.sha256()`) calculate their math on raw bytes. Opening with `"rb"` reads exact raw bytes (`bytes`) and works safely on both text files and binary programs.'
      },
      quizQuestions: [
        {
          question:
            '1. According to the Cyber–Linux Bridge, when should you choose Python over a quick Bash script?',
          options: [
            'When you need to parse structured JSON data, make custom HTTP web requests, or compute cryptographic hashes with clean error handling.',
            'When you just want to run `ls -la` in a folder.',
            'Never; Bash and Python are identical.',
            'Only when running on Windows.'
          ],
          correctIndex: 0,
          explanation:
            'Bash is unbeatable for quick Linux command glue and pipelines, while Python shines whenever you need structured data (`json`), web requests (`urllib`/`requests`), or cryptography (`hashlib`).'
        },
        {
          question:
            '2. What is the main advantage of opening a file using `with open("endpoints.json", "r") as file:` in Python?',
          options: [
            'It encrypts the file with a password.',
            'It automatically closes the file cleanly as soon as the indented `with` block finishes, even if an error occurs.',
            'It renames the file to `file.txt`.',
            'It uploads the file to a web server.'
          ],
          correctIndex: 1,
          explanation:
            'Python\'s `with open(...)` context manager guarantees that the file is closed automatically as soon as the indented block finishes.'
        },
        {
          question:
            '3. After running `config = json.load(file)` on `{"target": "http://10.10.250.55"}`, how do you access the target URL in Python?',
          options: [
            'config["target"]',
            '$config.target',
            'grep target config',
            'config(1)'
          ],
          correctIndex: 0,
          explanation:
            '`json.load(file)` turns the JSON object into a Python dictionary (`dict`), allowing you to look up any value by its key name: `config["target"]`.'
        },
        {
          question:
            '4. What does `hashlib.sha256(file_bytes).hexdigest()` return?',
          options: [
            'The original plaintext password.',
            'A 64-character hexadecimal SHA-256 fingerprint of `file_bytes` that changes completely if even a single byte of the file is modified.',
            'The file size in megabytes.',
            'An HTTP 200 status code.'
          ],
          correctIndex: 1,
          explanation:
            '`.hexdigest()` returns the 64-character hexadecimal string representation of the SHA-256 hash—the gold standard for verifying file integrity.'
        }
      ]
    }
  ]
};

export const STAGE7_CODING: StageItem = {
  id: 'stage-7',
  number: 7,
  title: 'Stage 7: Code & Automation Lab (Bash Scripting & Python for Cyber)',
  tagline:
    'Decode real-world Bash and Python security scripts line-by-line, automate backups and log alerts, parse JSON, and verify SHA-256 file integrity.',
  status: 'active',
  modules: [STAGE7_MODULE_19, STAGE7_MODULE_20]
};
