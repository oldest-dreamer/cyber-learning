import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Lock, Code2, Play, MousePointerClick } from 'lucide-react';

interface PermissionGroupBits {
  r: boolean;
  w: boolean;
  x: boolean;
}

interface PermissionDecoderProps {
  isTechnicalMode: boolean;
}

interface BashScriptLine {
  lineNum: number;
  code: string;
  title: string;
  simpleExplanation: string;
  technicalExplanation: string;
}

const BASH_PING_SWEEPER_LINES: BashScriptLine[] = [
  {
    lineNum: 1,
    code: '#!/bin/bash',
    title: 'The "Shebang" Line (Interpreter Choice)',
    simpleExplanation:
      'Always Line 1 of a Bash script! The "#!" (called a shebang) tells Linux: "Hand this recipe card to the /bin/bash shell translator to run."',
    technicalExplanation:
      'Kernel `execve()` magic bytes (`0x23 0x21`) instructing the program loader to invoke `/bin/bash` with the script path as argument.'
  },
  {
    lineNum: 2,
    code: '# Baby 10-Line Bash Ping-Sweeper Script',
    title: 'Human Comment Line',
    simpleExplanation:
      'Any line starting with a plain "#" is a human note. The computer completely ignores it—it is just there to remind you what the script does.',
    technicalExplanation:
      'Bash comment token (`#`); ignored by the lexer during parsing.'
  },
  {
    lineNum: 3,
    code: 'SUBNET="10.10.14"',
    title: 'Creating a Variable (Nickname Box)',
    simpleExplanation:
      'Stores the first three parts of our target network ("10.10.14") inside a box named SUBNET. Notice there are NO spaces around the "=" sign!',
    technicalExplanation:
      'Shell variable assignment in current execution scope. Bash syntax forbids whitespace around the assignment operator `=`.'
  },
  {
    lineNum: 4,
    code: 'echo "Scanning $SUBNET.1 to $SUBNET.5..."',
    title: 'Printing a Status Message with Variable Expansion',
    simpleExplanation:
      '`echo` prints text on your screen. Putting a dollar sign `$` in front of `SUBNET` tells Bash: "Swap `$SUBNET` with what is inside the box (`10.10.14`)!"',
    technicalExplanation:
      'Double quotes allow parameter expansion (`$SUBNET` -> `10.10.14`) before `echo` writes the string to `stdout`.'
  },
  {
    lineNum: 5,
    code: 'for host in 1 2 3 4 5; do',
    title: 'Starting a For-Loop (Repeat 5 Times)',
    simpleExplanation:
      'Instead of typing ping 5 times, this loop runs the inside commands 5 times in a row. On Round 1, `$host` is `1`. On Round 2, `$host` is `2`, all the way to `5`!',
    technicalExplanation:
      'Iterative `for` loop binding loop variable `host` sequentially to each whitespace-delimited word in the list `1 2 3 4 5`.'
  },
  {
    lineNum: 6,
    code: '  ping -c 1 -W 1 "$SUBNET.$host" >/dev/null 2>&1',
    title: 'Silent 1-Packet Ping Probe',
    simpleExplanation:
      'Sends 1 quick ping (`-c 1`) waiting at most 1 second (`-W 1`) to `10.10.14.1`. The `>/dev/null 2>&1` at the end mutes all normal ping text so your screen stays tidy!',
    technicalExplanation:
      'Transmits a single ICMP Echo Request with a 1s timeout, redirecting `stdout` (`fd 1`) to `/dev/null` and duplicating `stderr` (`fd 2`) onto `fd 1`.'
  },
  {
    lineNum: 7,
    code: '  if [ $? -eq 0 ]; then',
    title: 'Checking if the Target Answered ($? Exit Code)',
    simpleExplanation:
      'In Linux, every command leaves behind a secret score in `$?`: `0` means "Success! It answered!" and anything else means "Failed." This checks if `$?` equals (`-eq`) `0`.',
    technicalExplanation:
      'Evaluates special parameter `$?` (exit status of the last foreground pipeline). Exit code `0` indicates at least one ICMP Echo Reply was received.'
  },
  {
    lineNum: 8,
    code: '    echo "[+] Host $SUBNET.$host is ALIVE!"',
    title: 'Reporting Only Live Targets',
    simpleExplanation:
      'If the computer answered our ping, print a clean discovery message showing the exact IP address that is awake!',
    technicalExplanation:
      'Conditional branch body executed strictly when the `test` (`[`) command returns status `0`.'
  },
  {
    lineNum: 9,
    code: '  fi',
    title: 'Closing the If-Statement (if spelled backwards!)',
    simpleExplanation:
      'In Bash, you close an `if` block by spelling `if` backwards: `fi`! That tells Bash the if-check is finished.',
    technicalExplanation:
      'Terminates the conditional `if..then..fi` compound command block.'
  },
  {
    lineNum: 10,
    code: 'done',
    title: 'Closing the For-Loop',
    simpleExplanation:
      'Marks the bottom of the loop! Bash jumps back up to Line 5 for the next number until all 5 hosts have been tested.',
    technicalExplanation:
      'Terminates the `for..do..done` loop construct.'
  }
];

export const PermissionDecoder: React.FC<PermissionDecoderProps> = ({ isTechnicalMode }) => {
  const [isDirectory, setIsDirectory] = useState<boolean>(false);
  const [ownerBits, setOwnerBits] = useState<PermissionGroupBits>({ r: true, w: true, x: true }); // 7
  const [groupBits, setGroupBits] = useState<PermissionGroupBits>({ r: true, w: false, x: true }); // 5
  const [otherBits, setOtherBits] = useState<PermissionGroupBits>({ r: true, w: false, x: true }); // 5

  // Clickable Bash Script line state
  const [selectedLineIdx, setSelectedLineIdx] = useState<number>(0);
  const [scriptSimulatedOutput, setScriptSimulatedOutput] = useState<string[] | null>(null);

  const calcOctalDigit = (bits: PermissionGroupBits): number =>
    (bits.r ? 4 : 0) + (bits.w ? 2 : 0) + (bits.x ? 1 : 0);

  const formatSymbolicTriplet = (bits: PermissionGroupBits): string =>
    `${bits.r ? 'r' : '-'}${bits.w ? 'w' : '-'}${bits.x ? 'x' : '-'}`;

  const ownerScore = calcOctalDigit(ownerBits);
  const groupScore = calcOctalDigit(groupBits);
  const otherScore = calcOctalDigit(otherBits);
  const fullOctal = `${ownerScore}${groupScore}${otherScore}`;
  const fullSymbolic = `${isDirectory ? 'd' : '-'}${formatSymbolicTriplet(ownerBits)}${formatSymbolicTriplet(groupBits)}${formatSymbolicTriplet(otherBits)}`;

  const applyPreset = (octal: '777' | '755' | '600' | '644') => {
    const decodeDigit = (d: number): PermissionGroupBits => ({
      r: (d & 4) !== 0,
      w: (d & 2) !== 0,
      x: (d & 1) !== 0
    });
    setOwnerBits(decodeDigit(Number(octal[0])));
    setGroupBits(decodeDigit(Number(octal[1])));
    setOtherBits(decodeDigit(Number(octal[2])));
  };

  // Determine live security rating & plain-English warning
  const getSecurityAssessment = () => {
    if (otherBits.w) {
      return {
        level: 'danger' as const,
        headline: `CRITICAL SECURITY RISK (${fullOctal} / World-Writable!)`,
        simpleMessage:
          'Because "Everyone Else -> Write (w)" is checked, ANY low-level user or guest on this server can edit or replace this file! If root runs this file, an attacker can inject commands inside it and immediately take over the entire server.',
        technicalMessage:
          `World-writable bit (o+w, mode ${fullOctal}) violates DAC isolation. Any unprivileged local UID can modify the file payload, enabling trivial Local Privilege Escalation if executed by a privileged process or cron job.`
      };
    }
    if (fullOctal === '600') {
      return {
        level: 'locked' as const,
        headline: 'MAXIMUM OWNER PRIVACY (chmod 600 — SSH Private Key Standard)',
        simpleMessage:
          'Only the Owner can Read and Write (4+2=6), while Group (0) and Everyone Else (0) are completely locked out. This is the exact permission required for SSH private keys (id_rsa) and secret .env files!',
        technicalMessage:
          'Mode 0600 (-rw-------) restricts read/write file descriptors strictly to the owner UID, satisfying OpenSSH strict identity file checks.'
      };
    }
    if (groupBits.w) {
      return {
        level: 'caution' as const,
        headline: `GROUP-WRITABLE CAUTION (chmod ${fullOctal})`,
        simpleMessage:
          'Strangers cannot edit this file, but anyone in the file’s Group CAN edit it. In CTFs, if you compromise a user who belongs to that group, you can modify this file!',
        technicalMessage:
          `Group-write bit (g+w, mode ${fullOctal}) permits any user with matching supplementary GID to overwrite the file.`
      };
    }
    return {
      level: 'safe' as const,
      headline: `SAFE STANDARD PERMISSIONS (chmod ${fullOctal})`,
      simpleMessage:
        ownerBits.x
          ? 'The Owner can edit and run the file (7), while Group and Everyone Else can only read and run it without modifying it (5). Standard for Linux programs and scripts!'
          : 'The Owner can read and edit (6), while others can only read (4). Standard for public web pages and normal text files.',
      technicalMessage:
        `Mode 0${fullOctal} (${fullSymbolic}) enforces write-protection against non-owner UIDs while permitting controlled read/execute access.`
    };
  };

  const assessment = getSecurityAssessment();
  const activeScriptLine = BASH_PING_SWEEPER_LINES[selectedLineIdx] || BASH_PING_SWEEPER_LINES[0];

  return (
    <div className="space-y-6">
      {/* =====================================================================
          WIDGET 1: INTERACTIVE PERMISSION DECODER (-rwxr-xr-x & chmod 777/755/600)
      ===================================================================== */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-semibold text-emerald-400 mb-0.5">
              Interactive Permission Decoder & chmod Calculator
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-100">
              Toggle the Checkboxes or Presets (`777`, `755`, `600`) to Decode `-rwxr-xr-x` Live
            </h3>
          </div>

          {/* Quick Octal Preset Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 mr-1">Presets:</span>
            {(
              [
                { code: '755', label: '755 (Standard Script)' },
                { code: '600', label: '600 (SSH Key)' },
                { code: '644', label: '644 (Text File)' },
                { code: '777', label: '777 (Dangerous!)' }
              ] as const
            ).map((preset) => (
              <button
                key={preset.code}
                type="button"
                onClick={() => applyPreset(preset.code)}
                className={`px-2.5 py-1 text-xs font-mono font-semibold rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  fullOctal === preset.code
                    ? preset.code === '777'
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live 10-Character String & Octal Score Readout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400">Symbolic String (`ls -la`)</div>
              <div className="text-xl font-mono font-bold tracking-wider text-emerald-300 mt-0.5">
                {fullSymbolic}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsDirectory((d) => !d)}
              className="px-2.5 py-1 text-xs font-mono bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded cursor-pointer whitespace-nowrap shrink-0"
            >
              1st char: {isDirectory ? 'd (Folder)' : '- (File)'}
            </button>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400">3-Digit Octal Score (4+2+1)</div>
              <div className="text-xl font-mono font-bold text-cyan-300 mt-0.5">
                {fullOctal}{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({ownerScore} · {groupScore} · {otherScore})
                </span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400">Exact Linux Command</div>
              <div className="text-sm sm:text-base font-mono font-semibold text-amber-300 mt-1">
                $ chmod {fullOctal} target.sh
              </div>
            </div>
          </div>
        </div>

        {/* 3 Checkbox Columns: Owner (u), Group (g), Everyone Else (o) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(
            [
              {
                title: '1. Owner (User)',
                subtitle: 'The person who created/owns the file',
                bits: ownerBits,
                setBits: setOwnerBits,
                score: ownerScore,
                symbolic: formatSymbolicTriplet(ownerBits),
                accent: 'border-emerald-500/40'
              },
              {
                title: '2. Group (Team)',
                subtitle: 'Teammates in the same security group',
                bits: groupBits,
                setBits: setGroupBits,
                score: groupScore,
                symbolic: formatSymbolicTriplet(groupBits),
                accent: 'border-cyan-500/40'
              },
              {
                title: '3. Everyone Else (World)',
                subtitle: 'Any other user account on the server',
                bits: otherBits,
                setBits: setOtherBits,
                score: otherScore,
                symbolic: formatSymbolicTriplet(otherBits),
                accent: otherBits.w ? 'border-amber-500' : 'border-slate-800'
              }
            ] as const
          ).map((col) => (
            <div
              key={col.title}
              className={`p-4 rounded-xl bg-slate-900/70 border ${col.accent} space-y-3`}
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div>
                  <div className="text-sm font-semibold text-slate-100">{col.title}</div>
                  <div className="text-[11px] text-slate-400">{col.subtitle}</div>
                </div>
                <div className="text-right font-mono">
                  <span className="text-sm font-bold text-emerald-300">{col.symbolic}</span>
                  <span className="text-xs text-slate-400 ml-1.5">= {col.score}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <label className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700">
                  <span className="flex items-center gap-2 text-slate-200 font-medium">
                    <input
                      type="checkbox"
                      checked={col.bits.r}
                      onChange={(e) => col.setBits({ ...col.bits, r: e.target.checked })}
                      className="rounded accent-emerald-500 w-4 h-4"
                    />
                    Read (r) — Look inside
                  </span>
                  <span className="font-mono text-emerald-400">+4 pts</span>
                </label>

                <label className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700">
                  <span className="flex items-center gap-2 text-slate-200 font-medium">
                    <input
                      type="checkbox"
                      checked={col.bits.w}
                      onChange={(e) => col.setBits({ ...col.bits, w: e.target.checked })}
                      className="rounded accent-emerald-500 w-4 h-4"
                    />
                    Write (w) — Edit / Delete
                  </span>
                  <span className="font-mono text-cyan-400">+2 pts</span>
                </label>

                <label className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800/80 cursor-pointer hover:border-slate-700">
                  <span className="flex items-center gap-2 text-slate-200 font-medium">
                    <input
                      type="checkbox"
                      checked={col.bits.x}
                      onChange={(e) => col.setBits({ ...col.bits, x: e.target.checked })}
                      className="rounded accent-emerald-500 w-4 h-4"
                    />
                    Execute (x) — Run program
                  </span>
                  <span className="font-mono text-amber-400">+1 pt</span>
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Live Plain-English Security Warning / Assessment Banner */}
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            assessment.level === 'danger'
              ? 'bg-amber-950/50 border-amber-500/80 text-amber-100'
              : assessment.level === 'locked'
              ? 'bg-cyan-950/40 border-cyan-600/60 text-cyan-100'
              : 'bg-emerald-950/40 border-emerald-700/60 text-emerald-100'
          }`}
        >
          {assessment.level === 'danger' ? (
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          ) : assessment.level === 'locked' ? (
            <Lock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          ) : (
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="font-semibold">{assessment.headline}</div>
            <p className="leading-relaxed opacity-95">
              {isTechnicalMode ? assessment.technicalMessage : assessment.simpleMessage}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          WIDGET 2: CLICKABLE LINE-BY-LINE BASH PING-SWEEPER WALKTHROUGH
      ===================================================================== */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3.5">
          <div>
            <div className="text-xs font-semibold text-cyan-400 mb-0.5 inline-flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              Interactive 10-Line Baby Bash Script Explorer (`ping_sweep.sh`)
            </div>
            <h3 className="text-base font-semibold text-slate-100">
              Click Any Line of the Bash Script Below to See Exactly What It Does
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              setScriptSimulatedOutput([
                '$ chmod +x ./ping_sweep.sh && ./ping_sweep.sh',
                'Scanning 10.10.14.1 to 10.10.14.5...',
                '[+] Host 10.10.14.1 is ALIVE!',
                '[+] Host 10.10.14.5 is ALIVE!'
              ])
            }
            className="px-3.5 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            Test-Run Script Output
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Clickable 10-Line Script */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-1">
            {BASH_PING_SWEEPER_LINES.map((item, idx) => {
              const isSelected = idx === selectedLineIdx;
              return (
                <button
                  key={item.lineNum}
                  type="button"
                  onClick={() => setSelectedLineIdx(idx)}
                  className={`w-full text-left px-2.5 py-1.5 rounded flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950/80 border border-cyan-500/70 text-cyan-200'
                      : 'hover:bg-slate-800/70 text-slate-300 border border-transparent'
                  }`}
                >
                  <span className="text-slate-500 select-none w-5 text-right shrink-0">
                    {item.lineNum}
                  </span>
                  <span className="whitespace-pre overflow-x-auto">{item.code}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Line Decoder + Test Run Output */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/80 border border-slate-800 rounded-lg p-4 space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-cyan-400 font-semibold">
                  Line {activeScriptLine.lineNum} of 10
                </span>
                <span className="inline-flex items-center gap-1">
                  <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
                  Click any line on left
                </span>
              </div>

              <div className="text-sm font-semibold text-slate-100">
                {activeScriptLine.title}
              </div>

              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300">
                {activeScriptLine.code.trim()}
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {isTechnicalMode
                  ? activeScriptLine.technicalExplanation
                  : activeScriptLine.simpleExplanation}
              </p>
            </div>

            {scriptSimulatedOutput && (
              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-700/60 font-mono text-xs space-y-1">
                <div className="text-[11px] font-sans font-semibold text-emerald-400 mb-1">
                  Simulated Script Execution Output:
                </div>
                {scriptSimulatedOutput.map((line, i) => (
                  <div
                    key={i}
                    className={i === 0 ? 'text-slate-400' : 'text-emerald-300'}
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
