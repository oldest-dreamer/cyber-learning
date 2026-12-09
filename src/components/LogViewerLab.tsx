import React, { useState } from 'react';
import {
  Search,
  Filter,
  ShieldAlert,
  CheckCircle2,
  MousePointerClick,
  FileText,
  Activity,
  Lock,
  Sparkles,
  NotebookPen
} from 'lucide-react';

interface LogViewerLabProps {
  moduleId: string;
  isTechnicalMode: boolean;
  onSaveToScratchpad?: (note: string) => void;
}

interface DissectedField {
  id: string;
  label: string;
  token: string;
  colorClass: string;
  simpleMeaning: string;
  technicalMeaning: string;
}

interface SimulatedLogEntry {
  id: string;
  sourceFile: 'auth.log' | 'access.log' | 'packet.pcap';
  timestamp: string;
  sourceIp: string;
  statusCodeOrTag: '200' | '401' | '403' | '404' | '500' | 'SSH-FAIL' | 'SUDO-ALERT' | 'DNS-SPIKE';
  actionSummary: string;
  rawLine: string;
  patternCategory:
    | 'Normal Baseline'
    | 'Unauthorized Access Attempts'
    | 'Unusual Service Activity'
    | 'Data Exposure Patterns';
  isAnomaly: boolean;
  forensicExplanationSimple: string;
  forensicExplanationTechnical: string;
}

const AUTH_LOG_DISSECTION: DissectedField[] = [
  {
    id: 'auth-ts',
    label: '1. Timestamp',
    token: 'Dec 09 03:14:22',
    colorClass: 'text-emerald-300 border-emerald-500/50 bg-emerald-950/50',
    simpleMeaning:
      'Exact date and second the event happened on the Linux clock. Always look for 10+ events happening inside the same 2 seconds—humans can\'t type that fast!',
    technicalMeaning:
      'Syslog RFC 3164 timestamp (`Mmm dd hh:mm:ss`). High-frequency clustering indicates automated brute-force or credential-stuffing scripts.'
  },
  {
    id: 'auth-host',
    label: '2. Host & Daemon [PID]',
    token: 'forge-srv sshd[4192]:',
    colorClass: 'text-cyan-300 border-cyan-500/50 bg-cyan-950/50',
    simpleMeaning:
      'Tells you which server (`forge-srv`) and which background daemon (`sshd` on Port 22, Process ID `4192`) wrote this log line.',
    technicalMeaning:
      'Hostname followed by the syslog tag (`sshd`) and kernel Process ID (`[4192]`) handling that specific connection fork.'
  },
  {
    id: 'auth-action',
    label: '3. Event Action & Target User',
    token: 'Failed password for invalid user admin',
    colorClass: 'text-amber-300 border-amber-500/50 bg-amber-950/50',
    simpleMeaning:
      'What happened! Someone tried to log in with a wrong password for an account named `admin` that doesn\'t even exist on this server.',
    technicalMeaning:
      'PAM authentication failure message indicating an invalid username enumeration attempt over SSH.'
  },
  {
    id: 'auth-ip',
    label: '4. Source IP & Port',
    token: 'from 10.10.99.77 port 54321 ssh2',
    colorClass: 'text-purple-300 border-purple-500/50 bg-purple-950/50',
    simpleMeaning:
      'The caller ID (`10.10.99.77`) of the machine knocking on our door! This is the exact IP address a defender blocks with `ufw deny from 10.10.99.77`.',
    technicalMeaning:
      'Remote client IPv4 address (`10.10.99.77`), ephemeral source TCP port (`54321`), and protocol version (`ssh2`).'
  }
];

const WEB_LOG_DISSECTION: DissectedField[] = [
  {
    id: 'web-ip',
    label: '1. Source IP Address',
    token: '10.10.99.77',
    colorClass: 'text-purple-300 border-purple-500/50 bg-purple-950/50',
    simpleMeaning:
      'The IP address of the browser or scanner (`gobuster`, `curl`, `sqlmap`) that requested the web page.',
    technicalMeaning:
      'Client IPv4 address recorded in the Apache/Nginx Combined Log Format (`$remote_addr`).'
  },
  {
    id: 'web-ts',
    label: '2. Timestamp',
    token: '[09/Dec/2026:03:15:04 +0000]',
    colorClass: 'text-emerald-300 border-emerald-500/50 bg-emerald-950/50',
    simpleMeaning:
      'When the web server received the HTTP request, including the UTC timezone offset (`+0000`).',
    technicalMeaning:
      'HTTP request reception time in `[day/month/year:hour:minute:second zone]` format.'
  },
  {
    id: 'web-req',
    label: '3. HTTP Action & URL Path',
    token: '"GET /view.php?file=../../../../etc/passwd HTTP/1.1"',
    colorClass: 'text-amber-300 border-amber-500/50 bg-amber-950/50',
    simpleMeaning:
      'The exact verb (`GET` or `POST`) and URL path requested. Notice the `../../../../etc/passwd` directory traversal trying to steal Linux user records!',
    technicalMeaning:
      'HTTP Request Line containing method (`GET`), URI with query string (`?file=...`), and protocol (`HTTP/1.1`).'
  },
  {
    id: 'web-status',
    label: '4. Status Code & Response Size',
    token: '200 1842 "Mozilla/5.0"',
    colorClass: 'text-cyan-300 border-cyan-500/50 bg-cyan-950/50',
    simpleMeaning:
      'CRITICAL CLUE: Status `200` means the attack WORKED and the server sent back `1,842 bytes` of data! (If it said `403` or `404`, the attempt was blocked or failed).',
    technicalMeaning:
      'HTTP status code (`200 OK`), response payload size in bytes (`1842`), and `User-Agent` header.'
  }
];

const SIMULATED_LOG_STREAM: SimulatedLogEntry[] = [
  {
    id: 'log-1',
    sourceFile: 'access.log',
    timestamp: '03:12:01',
    sourceIp: '10.10.14.5',
    statusCodeOrTag: '200',
    actionSummary: 'GET /index.html',
    rawLine:
      '10.10.14.5 - - [09/Dec/2026:03:12:01 +0000] "GET /index.html HTTP/1.1" 200 4120 "Mozilla/5.0"',
    patternCategory: 'Normal Baseline',
    isAnomaly: false,
    forensicExplanationSimple:
      'Normal visitor loading the public homepage (`/index.html`). Status 200 with standard size (4120 bytes).',
    forensicExplanationTechnical:
      'Baseline benign HTTP GET request for the document root index.'
  },
  {
    id: 'log-2',
    sourceFile: 'auth.log',
    timestamp: '03:14:19',
    sourceIp: '10.10.99.77',
    statusCodeOrTag: 'SSH-FAIL',
    actionSummary: 'Failed SSH password for root (Attempt #1)',
    rawLine:
      'Dec 09 03:14:19 forge-srv sshd[4188]: Failed password for root from 10.10.99.77 port 54318 ssh2',
    patternCategory: 'Unauthorized Access Attempts',
    isAnomaly: true,
    forensicExplanationSimple:
      'Suspicious Pattern #1 (Unauthorized Access): External IP `10.10.99.77` is trying to guess the `root` password over SSH.',
    forensicExplanationTechnical:
      'SSH brute-force burst against `root` originating from `10.10.99.77`.'
  },
  {
    id: 'log-3',
    sourceFile: 'auth.log',
    timestamp: '03:14:20',
    sourceIp: '10.10.99.77',
    statusCodeOrTag: 'SSH-FAIL',
    actionSummary: 'Failed SSH password for admin (Attempt #2)',
    rawLine:
      'Dec 09 03:14:20 forge-srv sshd[4190]: Failed password for invalid user admin from 10.10.99.77 port 54319 ssh2',
    patternCategory: 'Unauthorized Access Attempts',
    isAnomaly: true,
    forensicExplanationSimple:
      'Only 1 second after Attempt #1, `10.10.99.77` tests `admin`. Rapid-fire failed logins prove an automated password-guessing tool is running.',
    forensicExplanationTechnical:
      'Sub-second interval between failed PAM authentication events confirms automated credential spraying.'
  },
  {
    id: 'log-4',
    sourceFile: 'access.log',
    timestamp: '03:14:40',
    sourceIp: '10.10.99.77',
    statusCodeOrTag: '404',
    actionSummary: 'GET /admin-backup.zip (Gobuster scan)',
    rawLine:
      '10.10.99.77 - - [09/Dec/2026:03:14:40 +0000] "GET /admin-backup.zip HTTP/1.1" 404 162 "gobuster/3.6"',
    patternCategory: 'Unauthorized Access Attempts',
    isAnomaly: true,
    forensicExplanationSimple:
      'Look at the end of the line: `"gobuster/3.6"`! A burst of `404 Not Found` errors from `10.10.99.77` shows a directory scanner hunting for hidden files.',
    forensicExplanationTechnical:
      'High-rate HTTP 404 responses paired with the `gobuster/3.6` User-Agent signature indicate forced-browsing enumeration.'
  },
  {
    id: 'log-5',
    sourceFile: 'access.log',
    timestamp: '03:15:04',
    sourceIp: '10.10.99.77',
    statusCodeOrTag: '200',
    actionSummary: 'GET /view.php?file=../../../../etc/passwd (LFI Data Exposure!)',
    rawLine:
      '10.10.99.77 - - [09/Dec/2026:03:15:04 +0000] "GET /view.php?file=../../../../etc/passwd HTTP/1.1" 200 1842 "curl/8.5.0"',
    patternCategory: 'Data Exposure Patterns',
    isAnomaly: true,
    forensicExplanationSimple:
      'CRITICAL DATA EXPOSURE: `10.10.99.77` used `../../../../etc/passwd` AND the server answered `200` with `1842` bytes! That means the attacker successfully read `/etc/passwd`!',
    forensicExplanationTechnical:
      'Successful Local File Inclusion (LFI) attack confirmed by HTTP status `200 OK` and a 1,842-byte response payload matching `/etc/passwd`.'
  },
  {
    id: 'log-6',
    sourceFile: 'access.log',
    timestamp: '03:15:18',
    sourceIp: '10.10.99.77',
    statusCodeOrTag: '200',
    actionSummary: 'GET /backups/db_dump_2026.sql.gz (Large File Exfiltration)',
    rawLine:
      '10.10.99.77 - - [09/Dec/2026:03:15:18 +0000] "GET /backups/db_dump_2026.sql.gz HTTP/1.1" 200 9482100 "curl/8.5.0"',
    patternCategory: 'Data Exposure Patterns',
    isAnomaly: true,
    forensicExplanationSimple:
      'Notice the huge response size (`9482100` bytes = ~9.4 MB) and Status `200` on `/backups/db_dump_2026.sql.gz`. An exposed database backup was downloaded!',
    forensicExplanationTechnical:
      'Unauthenticated bulk data exfiltration of an exposed `.sql.gz` archive evidenced by a 9.48 MB HTTP 200 transfer.'
  },
  {
    id: 'log-7',
    sourceFile: 'auth.log',
    timestamp: '03:16:02',
    sourceIp: '127.0.0.1',
    statusCodeOrTag: 'SUDO-ALERT',
    actionSummary: 'www-data executed sudo /usr/bin/find -> /bin/sh as root!',
    rawLine:
      'Dec 09 03:16:02 forge-srv sudo: www-data : TTY=pts/0 ; PWD=/var/www/html ; USER=root ; COMMAND=/usr/bin/find . -exec /bin/sh ; -quit',
    patternCategory: 'Unusual Service Activity',
    isAnomaly: true,
    forensicExplanationSimple:
      'UNUSUAL SERVICE ACTIVITY: The web server user (`www-data`) should NEVER run interactive `sudo` commands to spawn `/bin/sh` as `root`! This proves a GTFOBins privilege escalation happened.',
    forensicExplanationTechnical:
      'Post-exploitation privilege escalation detected: service account `www-data` invoked `sudo /usr/bin/find` with `-exec /bin/sh` to obtain `USER=root`.'
  },
  {
    id: 'log-8',
    sourceFile: 'packet.pcap',
    timestamp: '03:16:45',
    sourceIp: '10.10.250.12',
    statusCodeOrTag: 'DNS-SPIKE',
    actionSummary: 'Outbound TCP 4444 Reverse Shell Beaconing + DNS Spike',
    rawLine:
      'Packet #402 [TCP SYN] 10.10.250.12:51892 -> 10.10.99.77:4444 [Repeated 60x/min + DNS lookup c2-beacon.bad.local]',
    patternCategory: 'Unusual Service Activity',
    isAnomaly: true,
    forensicExplanationSimple:
      'Remember Module 11? Port `4444` outbound from our server (`10.10.250.12`) to `10.10.99.77` is a classic Reverse Shell connection calling home every second!',
    forensicExplanationTechnical:
      'Egress TCP session to destination port 4444 accompanied by high-frequency periodic DNS queries indicates an active reverse shell / C2 beacon.'
  },
  {
    id: 'log-9',
    sourceFile: 'access.log',
    timestamp: '03:17:10',
    sourceIp: '10.10.14.8',
    statusCodeOrTag: '200',
    actionSummary: 'GET /static/style.css',
    rawLine:
      '10.10.14.8 - - [09/Dec/2026:03:17:10 +0000] "GET /static/style.css HTTP/1.1" 200 1240 "Mozilla/5.0"',
    patternCategory: 'Normal Baseline',
    isAnomaly: false,
    forensicExplanationSimple:
      'Normal browser loading the website\'s CSS stylesheet.',
    forensicExplanationTechnical:
      'Benign static asset request.'
  }
];

interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const LOG_LAB_QUESTIONS: ComprehensionQuestion[] = [
  {
    id: 'lq-1',
    question:
      '1. Filter the logs above by `10.10.99.77` or status `200`. Which URL proves that `10.10.99.77` actually succeeded in stealing a sensitive Linux file (Data Exposure)?',
    options: [
      'GET /admin-backup.zip (Status 404)',
      'GET /view.php?file=../../../../etc/passwd (Status 200, 1842 bytes)',
      'GET /index.html (Status 200)',
      'GET /static/style.css (Status 200)'
    ],
    correctIndex: 1,
    explanation:
      'A `404` means the file wasn\'t found, whereas Status `200` with `1,842 bytes` on `/view.php?file=../../../../etc/passwd` proves the server actually sent `/etc/passwd` back to the attacker!'
  },
  {
    id: 'lq-2',
    question:
      '2. Look at the `auth.log` entry at `03:16:02` (Status `SUDO-ALERT`). Why is this an immediate Red Alert for Unusual Service Activity?',
    options: [
      'Because the low-privilege web server account (`www-data`) ran `sudo /usr/bin/find . -exec /bin/sh` to become `USER=root`!',
      'Because someone logged out of SSH.',
      'Because Apache restarted at midnight.',
      'Because the hard drive is 29% full.'
    ],
    correctIndex: 0,
    explanation:
      '`www-data` is only supposed to serve web pages. Seeing `www-data` run `sudo /usr/bin/find` to spawn `/bin/sh` as `USER=root` is a textbook GTFOBins privilege escalation footprint!'
  },
  {
    id: 'lq-3',
    question:
      '3. What is the difference between seeing fifty `404 Not Found` requests from `gobuster/3.6` vs. a single `200 OK` request on `/backups/db_dump_2026.sql.gz`?',
    options: [
      'The `404` requests are noisy reconnaissance knocks that missed, while the `200 OK` (9.4 MB) means the attacker found a real backup archive and downloaded it.',
      '`404` means the server crashed, and `200` means the file was blocked.',
      'They both mean the exact same thing.',
      '`gobuster` is a Linux firewall.'
    ],
    correctIndex: 0,
    explanation:
      'Blue Team detectives always filter by `200 OK` after spotting a `404` scanner burst to see which hidden files the attacker actually discovered and downloaded!'
  },
  {
    id: 'lq-4',
    question:
      '4. In the network packet log (`03:16:45`), why is an outbound connection from our server (`10.10.250.12`) to `10.10.99.77:4444` so suspicious?',
    options: [
      'Web servers normally only answer incoming requests on Port 80/443; an outbound connection to Port 4444 is the classic signature of a Reverse Shell calling back to an attacker listener!',
      'Port 4444 is the official port for Google DNS.',
      'Outbound connections are faster than inbound connections.',
      'Port 4444 is used by `tar` to compress files.'
    ],
    correctIndex: 0,
    explanation:
      'Connect Stage 4 (Reverse Shells) to Stage 8 (Blue Team): when an attacker runs `nc -lvnp 4444` and triggers a reverse shell, the defender sees an unusual outbound TCP connection to Port 4444!'
  }
];

export const LogViewerLab: React.FC<LogViewerLabProps> = ({
  moduleId,
  isTechnicalMode,
  onSaveToScratchpad
}) => {
  const [dissectType, setDissectType] = useState<'auth' | 'web'>('auth');
  const [selectedFieldIdx, setSelectedFieldIdx] = useState<number>(0);

  const [keywordFilter, setKeywordFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [selectedLogId, setSelectedLogId] = useState<string>('log-5');
  const [flaggedAnomalies, setFlaggedAnomalies] = useState<Record<string, boolean>>({
    'log-5': true
  });
  const [labAnswers, setLabAnswers] = useState<Record<string, number>>({});
  const [copiedNote, setCopiedNote] = useState<boolean>(false);

  const activeFields = dissectType === 'auth' ? AUTH_LOG_DISSECTION : WEB_LOG_DISSECTION;
  const activeField = activeFields[selectedFieldIdx] || activeFields[0];

  const filteredLogs = SIMULATED_LOG_STREAM.filter((entry) => {
    const matchesKeyword =
      !keywordFilter.trim() ||
      entry.rawLine.toLowerCase().includes(keywordFilter.toLowerCase()) ||
      entry.actionSummary.toLowerCase().includes(keywordFilter.toLowerCase()) ||
      entry.sourceIp.toLowerCase().includes(keywordFilter.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' || entry.statusCodeOrTag === statusFilter;

    const matchesCategory =
      categoryFilter === 'ALL' || entry.patternCategory === categoryFilter;

    return matchesKeyword && matchesStatus && matchesCategory;
  });

  const activeLog =
    SIMULATED_LOG_STREAM.find((l) => l.id === selectedLogId) ||
    filteredLogs[0] ||
    SIMULATED_LOG_STREAM[0];

  const correctQuizCount = LOG_LAB_QUESTIONS.filter(
    (q) => labAnswers[q.id] === q.correctIndex
  ).length;

  const statusBadgeStyle = (code: SimulatedLogEntry['statusCodeOrTag']) => {
    switch (code) {
      case '200':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60';
      case '404':
      case '401':
      case '403':
        return 'bg-amber-950/80 text-amber-300 border-amber-600/60';
      case '500':
      case 'SSH-FAIL':
      case 'SUDO-ALERT':
      case 'DNS-SPIKE':
        return 'bg-rose-950/80 text-rose-300 border-rose-600/60';
    }
  };

  return (
    <div className="border border-cyan-500/40 bg-slate-900/70 rounded-xl p-6 space-y-8">
      {/* ===================================================================
          SECTION A: FIELD-BY-FIELD VISUAL LOG DISSECTOR
      =================================================================== */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-semibold text-cyan-400 mb-0.5 inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Interactive Log Anatomy Dissector · Click Any Highlighted Field
            </div>
            <h3 className="text-lg font-bold text-slate-100">
              How to Read a Raw Linux or Web Log Line Without Getting Overwhelmed
            </h3>
          </div>

          <div className="inline-flex p-1 bg-slate-950 border border-slate-800 rounded-lg self-start">
            <button
              type="button"
              onClick={() => {
                setDissectType('auth');
                setSelectedFieldIdx(0);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                dissectType === 'auth'
                  ? 'bg-emerald-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              1. Linux /var/log/auth.log
            </button>
            <button
              type="button"
              onClick={() => {
                setDissectType('web');
                setSelectedFieldIdx(0);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                dissectType === 'web'
                  ? 'bg-cyan-600 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              2. Web /var/log/apache2/access.log
            </button>
          </div>
        </div>

        {/* Clickable Field Tokens */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-slate-300">
              {dissectType === 'auth'
                ? 'Sample Linux SSH Authentication Log Line:'
                : 'Sample Web Server HTTP Access Log Line:'}
            </span>
            <span className="text-cyan-400 inline-flex items-center gap-1">
              <MousePointerClick className="w-3.5 h-3.5" />
              Click any colored segment below
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
            {activeFields.map((f, idx) => {
              const isSelected = idx === selectedFieldIdx;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFieldIdx(idx)}
                  className={`px-3 py-2 rounded-lg border transition-all cursor-pointer text-left ${
                    f.colorClass
                  } ${isSelected ? 'ring-2 ring-white/80 font-bold' : 'opacity-85 hover:opacity-100'}`}
                >
                  <div className="text-[10px] font-sans uppercase tracking-wider opacity-80 mb-0.5">
                    {f.label}
                  </div>
                  <div>{f.token}</div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5">
            <div className="text-xs font-mono text-emerald-400 font-semibold">
              FIELD DECODED: {activeField.label} → {activeField.token}
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {isTechnicalMode ? activeField.technicalMeaning : activeField.simpleMeaning}
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================================
          SECTION B: 3 SUSPICIOUS PATTERN CATEGORIES (1-CLICK FILTERS)
      =================================================================== */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-amber-400">
          The 3 Suspicious Pattern Categories Every Defender Hunts For (Click Any Card to Filter the Log Viewer Below):
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(
            [
              {
                category: 'Unauthorized Access Attempts',
                icon: Lock,
                badge: 'Brute-Force & Scanners',
                desc: 'Rapid bursts of "Failed password" in auth.log or dozens of HTTP 401/403/404 errors in a few seconds from one IP (like gobuster or hydra).'
              },
              {
                category: 'Unusual Service Activity',
                icon: Activity,
                badge: 'PrivEsc & Reverse Shells',
                desc: 'Web service accounts (www-data) running sudo or /bin/sh, unexpected cron jobs, or outbound connections to weird ports like TCP 4444.'
              },
              {
                category: 'Data Exposure Patterns',
                icon: ShieldAlert,
                badge: 'LFI & 200 OK Leaks',
                desc: 'URLs containing "../../etc/passwd" or "/backups/db.sql.gz" that return HTTP Status 200 OK with a large byte count—proving data actually left the server!'
              }
            ] as const
          ).map((card) => {
            const Icon = card.icon;
            const isSelected = categoryFilter === card.category;
            return (
              <button
                key={card.category}
                type="button"
                onClick={() =>
                  setCategoryFilter((prev) =>
                    prev === card.category ? 'ALL' : card.category
                  )
                }
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-amber-950/40 border-amber-500 text-slate-100'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-amber-400 font-semibold">
                    {card.badge}
                  </span>
                  <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                </div>
                <div className="text-sm font-bold text-slate-100">
                  {card.category}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
                <div className="text-[11px] font-mono text-emerald-400 pt-1">
                  {isSelected ? '✓ Active Filter (Click to Show All)' : 'Click to filter logs by this pattern →'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===================================================================
          SECTION C: INTERACTIVE SIMULATED LOG VIEWER & FILTER ENGINE
      =================================================================== */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-semibold text-emerald-400">
              Interactive Simulated Log Viewer · Filter by Keyword, IP, or Status Code
            </div>
            <h3 className="text-base font-bold text-slate-100">
              Inspect Live Incident Logs ({filteredLogs.length} of {SIMULATED_LOG_STREAM.length} Entries Shown)
            </h3>
          </div>

          {onSaveToScratchpad && (
            <button
              type="button"
              onClick={() => {
                onSaveToScratchpad(
                  [
                    `=== [Stage 8 Blue Team Incident Report] ===`,
                    `Attacker IP: 10.10.99.77`,
                    `1. Brute-Force & Gobuster: SSH failures + HTTP 404 burst`,
                    `2. Data Exposure (HTTP 200): /view.php?file=../../../../etc/passwd (1842 bytes) & /backups/db_dump_2026.sql.gz`,
                    `3. PrivEsc & Egress: www-data ran sudo /usr/bin/find -> /bin/sh + outbound TCP 4444 beacon`,
                    `Forensic Token: ${
                      moduleId === 'mod-22'
                        ? 'flag{packet_traffic_analyst_22}'
                        : 'flag{blue_team_log_detective_21}'
                    }`
                  ].join('\n')
                );
                setCopiedNote(true);
                setTimeout(() => setCopiedNote(false), 2000);
              }}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-700/50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <NotebookPen className="w-3.5 h-3.5 text-emerald-400" />
              {copiedNote ? 'Saved Incident Report!' : 'Send Incident Report to Scratchpad'}
            </button>
          )}
        </div>

        {/* Search Input + Quick Keyword Pills + Status Code Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keywordFilter}
              onChange={(e) => setKeywordFilter(e.target.value)}
              placeholder="Filter logs by keyword (e.g. passwd, 10.10.99.77, sudo, 4444)..."
              aria-label="Filter logs by keyword"
              className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-slate-900 border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* 1-Click Quick Keyword Presets */}
          <div className="lg:col-span-7 flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 inline-flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              Quick Filters:
            </span>
            {(
              [
                { label: 'All Logs', kw: '', st: 'ALL', cat: 'ALL' },
                { label: 'Status 200 OK', kw: '', st: '200', cat: 'ALL' },
                { label: 'Status 404', kw: '', st: '404', cat: 'ALL' },
                { label: 'Failed SSH', kw: 'Failed password', st: 'ALL', cat: 'ALL' },
                { label: 'etc/passwd', kw: 'passwd', st: 'ALL', cat: 'ALL' },
                { label: 'sudo / root', kw: 'sudo', st: 'ALL', cat: 'ALL' },
                { label: 'Port 4444', kw: '4444', st: 'ALL', cat: 'ALL' }
              ] as const
            ).map((preset) => {
              const isActive =
                keywordFilter === preset.kw &&
                statusFilter === preset.st &&
                (preset.label !== 'All Logs' || categoryFilter === 'ALL');
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setKeywordFilter(preset.kw);
                    setStatusFilter(preset.st);
                    setCategoryFilter(preset.cat);
                  }}
                  className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-600 text-slate-950 border-emerald-400 font-semibold'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Log Table + Forensic Inspector Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Filtered Log Rows */}
          <div className="lg:col-span-7 border border-slate-800 rounded-xl overflow-hidden bg-slate-900/40 flex flex-col justify-between">
            <div className="max-h-88 overflow-y-auto divide-y divide-slate-800/80">
              {filteredLogs.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  No log lines matched your current filter. Click &ldquo;All Logs&rdquo; above to reset.
                </div>
              ) : (
                filteredLogs.map((item) => {
                  const isSelected = item.id === activeLog.id;
                  const isFlagged = !!flaggedAnomalies[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedLogId(item.id);
                        if (item.isAnomaly) {
                          setFlaggedAnomalies((prev) => ({
                            ...prev,
                            [item.id]: true
                          }));
                        }
                      }}
                      className={`w-full p-3 text-left transition-colors cursor-pointer space-y-1.5 ${
                        isSelected
                          ? 'bg-slate-900 border-l-4 border-l-emerald-400'
                          : 'hover:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400">
                            {item.timestamp}
                          </span>
                          <span className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-950 border border-slate-800 rounded text-cyan-300">
                            {item.sourceFile}
                          </span>
                          <span className="text-xs font-mono text-purple-300">
                            IP: {item.sourceIp}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-mono font-semibold rounded border ${statusBadgeStyle(
                              item.statusCodeOrTag
                            )}`}
                          >
                            {item.statusCodeOrTag}
                          </span>
                          {isFlagged && item.isAnomaly && (
                            <span className="text-[10px] font-mono text-amber-300 bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-700/60">
                              Anomaly Spotted
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-slate-200">
                        {item.actionSummary}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 truncate">
                        {item.rawLine}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Forensic Deep-Dive on Selected Log Entry */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  FORENSIC INSPECTOR · {activeLog.sourceFile.toUpperCase()}
                </span>
                <span
                  className={`px-2 py-0.5 text-xs font-mono font-semibold rounded border ${
                    activeLog.isAnomaly
                      ? 'bg-amber-950/80 text-amber-300 border-amber-600/60'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  {activeLog.patternCategory}
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-200 break-all leading-relaxed">
                {activeLog.rawLine}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-emerald-400 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isTechnicalMode
                    ? 'Technical SOC Analyst Interpretation'
                    : 'Plain-English Detective Breakdown'}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {isTechnicalMode
                    ? activeLog.forensicExplanationTechnical
                    : activeLog.forensicExplanationSimple}
                </p>
              </div>
            </div>

            {activeLog.isAnomaly && (
              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-700/60 text-xs text-emerald-200 font-mono">
                [+] Anomaly Logged! Verification Token:{' '}
                <strong className="text-emerald-300">
                  {moduleId === 'mod-22'
                    ? 'flag{packet_traffic_analyst_22}'
                    : 'flag{blue_team_log_detective_21}'}
                </strong>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===================================================================
          SECTION D: 4 INTERACTIVE LOG INVESTIGATION COMPREHENSION QUESTIONS
      =================================================================== */}
      <div className="border-t border-slate-800 pt-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-emerald-400">
              Log Investigation Check · 4 Hands-On Comprehension Questions
            </div>
            <h3 className="text-base font-bold text-slate-100">
              Use the Log Viewer Above to Answer These 4 Incident Questions ({correctQuizCount}/4 Solved)
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LOG_LAB_QUESTIONS.map((q) => {
            const chosenIdx = labAnswers[q.id];
            const isAnswered = chosenIdx !== undefined;
            const isCorrect = chosenIdx === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                    {q.question}
                  </div>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isThisChosen = chosenIdx === optIdx;
                      const isThisRight = optIdx === q.correctIndex;
                      let btnClass =
                        'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700';
                      if (isAnswered) {
                        if (isThisRight) {
                          btnClass =
                            'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-semibold';
                        } else if (isThisChosen) {
                          btnClass =
                            'bg-rose-950/70 border-rose-500 text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setLabAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx
                            }))
                          }
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${btnClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && (
                  <div
                    className={`p-2.5 rounded-lg text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-950/40 border border-emerald-700/60 text-emerald-200'
                        : 'bg-amber-950/40 border border-amber-700/60 text-amber-200'
                    }`}
                  >
                    <strong className="mr-1">
                      {isCorrect ? '✓ Spot On:' : 'Hint:'}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
