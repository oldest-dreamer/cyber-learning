import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Play, Lock, Unlock, Server, Terminal, ArrowRight } from 'lucide-react';

interface WebFlawPlaygroundProps {
  isTechnicalMode: boolean;
}

type ScenarioId = 'idor' | 'input-validation';
type CodeMode = 'vulnerable' | 'patched';

interface SimulationPreset {
  id: string;
  label: string;
  inputValue: string;
  badge: 'Normal User' | 'CTF Attack Payload';
}

export const WebFlawPlayground: React.FC<WebFlawPlaygroundProps> = ({ isTechnicalMode }) => {
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('idor');
  const [codeMode, setCodeMode] = useState<CodeMode>('vulnerable');

  // Selected inputs for each scenario
  const [idorInputId, setIdorInputId] = useState<string>('1');
  const [validationInput, setValidationInput] = useState<string>('127.0.0.1; cat /etc/passwd');

  const idorPresets: SimulationPreset[] = [
    {
      id: 'idor-self',
      label: 'Your Own Profile (?id=104)',
      inputValue: '104',
      badge: 'Normal User'
    },
    {
      id: 'idor-admin',
      label: 'Tamper to Admin ID (?id=1)',
      inputValue: '1',
      badge: 'CTF Attack Payload'
    },
    {
      id: 'idor-root',
      label: 'Tamper to System Root (?id=0)',
      inputValue: '0',
      badge: 'CTF Attack Payload'
    }
  ];

  const validationPresets: SimulationPreset[] = [
    {
      id: 'val-normal',
      label: 'Normal IP (127.0.0.1)',
      inputValue: '127.0.0.1',
      badge: 'Normal User'
    },
    {
      id: 'val-cmdi',
      label: 'Command Injection (127.0.0.1; cat /etc/passwd)',
      inputValue: '127.0.0.1; cat /etc/passwd',
      badge: 'CTF Attack Payload'
    },
    {
      id: 'val-lfi',
      label: 'Path Traversal (../../../../etc/passwd)',
      inputValue: '../../../../etc/passwd',
      badge: 'CTF Attack Payload'
    }
  ];

  // Compute live outcome for IDOR scenario
  const getIdorResult = () => {
    const cleanId = idorInputId.trim() || '104';
    const isOwnAccount = cleanId === '104';

    if (isOwnAccount) {
      return {
        status: '200 OK (Authorized)',
        isExploited: false,
        isBlocked: false,
        serverStepSimple:
          'You are logged in as Cadet (#104) and asked for Profile #104. Both Vulnerable and Patched code happily show you your own profile!',
        serverStepTechnical:
          'Authenticated session `user_id=104` matches requested resource `id=104`. Object-level authorization check passes.',
        linuxFileAccessed: '/var/www/app/profiles/user_104.json',
        httpOutput: [
          'HTTP/1.1 200 OK',
          'Content-Type: application/json',
          '',
          '{',
          '  "id": 104,',
          '  "username": "cadet",',
          '  "role": "student",',
          '  "notes": "Welcome to your personal CyberForge profile!"',
          '}'
        ].join('\n')
      };
    }

    if (codeMode === 'vulnerable') {
      const targetName = cleanId === '1' ? 'webadmin' : cleanId === '0' ? 'root_service' : `staff_${cleanId}`;
      return {
        status: '200 OK — IDOR EXPLOIT SUCCEEDED!',
        isExploited: true,
        isBlocked: false,
        serverStepSimple: `DANGER! You are logged in as #104, but you asked for Profile #${cleanId}. Because the Vulnerable Code NEVER checks if #104 is allowed to open #${cleanId}, the server blindly hands you ${targetName}'s secret file!`,
        serverStepTechnical: `Broken Object Level Authorization (BOLA/IDOR): backend queried \`db.get_profile(${cleanId})\` directly from \`request.args['id']\` without comparing against \`session['user_id'] == 104\`.`,
        linuxFileAccessed: `/var/www/app/profiles/user_${cleanId}.json`,
        httpOutput: [
          'HTTP/1.1 200 OK',
          'Content-Type: application/json',
          '',
          '{',
          `  "id": ${cleanId},`,
          `  "username": "${targetName}",`,
          '  "role": "administrator",',
          '  "leaked_password_hash": "e99a18c428cb38d5f260853678922e03",',
          '  "flag_hint": "Admin config backup is stored in /var/www/config.bak"',
          '}'
        ].join('\n')
      };
    }

    // Patched mode + non-104 ID
    return {
      status: '403 Forbidden — BLOCKED BY PATCH!',
      isExploited: false,
      isBlocked: true,
      serverStepSimple: `PATCH WORKED! The server checked your session wristband (#104) against the URL you asked for (#${cleanId}). Because 104 does not equal ${cleanId}, the server slammed the door shut with 403 Forbidden!`,
      serverStepTechnical: `Server-side authorization guard \`if int(req_id) != session['user_id']\` evaluated to True (` +
        `${cleanId} != 104) and aborted request with HTTP 403 Forbidden before querying the database.`,
      linuxFileAccessed: '(Blocked before touching Linux disk)',
      httpOutput: [
        'HTTP/1.1 403 Forbidden',
        'Content-Type: application/json',
        '',
        '{',
        '  "error": "403 Forbidden",',
        `  "message": "Access Denied: Logged-in user #104 cannot view profile #${cleanId}."`,
        '}'
      ].join('\n')
    };
  };

  // Compute live outcome for Input Validation scenario
  const getValidationResult = () => {
    const raw = validationInput.trim() || '127.0.0.1';
    const isValidIpOnly = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(raw);

    if (isValidIpOnly) {
      return {
        status: '200 OK (Clean IP Input)',
        isExploited: false,
        isBlocked: false,
        serverStepSimple: `You entered a normal IP address (${raw}) with no semicolons or '../' tricks. Both Vulnerable and Patched servers safely run ping and return the result.`,
        serverStepTechnical: `Input "${raw}" conforms to strict IPv4 format. Safe execution via \`subprocess.run(["ping", "-c", "1", "${raw}"], shell=False)\`.`,
        linuxCommandExecuted: `/bin/ping -c 1 ${raw}`,
        httpOutput: [
          'HTTP/1.1 200 OK',
          '',
          `PING ${raw} (${raw}) 56(84) bytes of data.`,
          `64 bytes from ${raw}: icmp_seq=1 ttl=64 time=0.04 ms`,
          '1 packets transmitted, 1 received, 0% packet loss'
        ].join('\n')
      };
    }

    if (codeMode === 'vulnerable') {
      const isLfiStyle = raw.includes('../') || raw.includes('/etc/passwd');
      return {
        status: '200 OK — INPUT VALIDATION BYPASSED (LINUX COMPROMISED!)',
        isExploited: true,
        isBlocked: false,
        serverStepSimple: `DANGER! The Vulnerable Code glued your raw input ("${raw}") straight into a Linux /bin/sh command string with ZERO validation! Linux saw the semicolon / path and obeyed your second command, spilling /etc/passwd onto the webpage!`,
        serverStepTechnical: `Unsanitized string interpolation into \`os.popen(f"ping -c 1 {ip}")\` spawned \`/bin/sh -c\`, interpreting shell metacharacters (\`;\`, \`../\`) under UID 33 (\`www-data\`).`,
        linuxCommandExecuted: `/bin/sh -c "ping -c 1 ${raw}"`,
        httpOutput: [
          'HTTP/1.1 200 OK',
          '',
          isLfiStyle && !raw.includes(';')
            ? '--- Linux /etc/passwd Exposed ---'
            : 'PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.04 ms\n--- Injected Linux Command Output (/bin/sh) ---',
          'root:x:0:0:root:/root:/bin/bash',
          'www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin',
          'devadmin:x:1001:1001:Developer Admin:/home/devadmin:/bin/bash'
        ].join('\n')
      };
    }

    // Patched mode + malicious input
    return {
      status: '400 Bad Request — BLOCKED BY INPUT VALIDATION & SHELL=FALSE!',
      isExploited: false,
      isBlocked: true,
      serverStepSimple: `PATCH WORKED! Two defenses stopped the attack cold: First, strict IP validation rejected "${raw}" because it contains non-IP characters (; or ../). Second, using shell=False means Linux never opens /bin/sh to run extra commands!`,
      serverStepTechnical: `Strict allowlist validator \`ipaddress.ip_address("${raw}")\` raised \`ValueError\`, returning HTTP 400 Bad Request. Additionally, \`shell=False\` prevents \`/bin/sh\` metacharacter expansion.`,
      linuxCommandExecuted: '(Rejected by Input Validator — /bin/sh never spawned!)',
      httpOutput: [
        'HTTP/1.1 400 Bad Request',
        'Content-Type: application/json',
        '',
        '{',
        '  "error": "400 Bad Request — Invalid IPv4 Format",',
        `  "rejected_input": ${JSON.stringify(raw)},`,
        '  "security_note": "Semicolons (;), pipes (|), and path traversal (../) are blocked."'
      ].join('\n')
    };
  };

  const idorRes = getIdorResult();
  const valRes = getValidationResult();
  const activeRes = activeScenario === 'idor' ? idorRes : valRes;

  return (
    <div className="border border-cyan-500/40 bg-slate-950 rounded-xl overflow-hidden space-y-0">
      {/* Top Bar: Title + Scenario Switcher + Vulnerable/Patched Toggle */}
      <div className="p-5 bg-slate-900 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-cyan-400 mb-1">
            Interactive Browser Sandbox · Safe Web Vulnerability Simulator
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            Web Flaw Playground: Toggle Vulnerable vs. Patched Code Live
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Pick a scenario, test an attack payload, and flip the switch between{' '}
            <strong className="text-amber-300">Vulnerable Code</strong> and{' '}
            <strong className="text-emerald-300">Patched Code</strong> to watch how the Linux backend reacts.
          </p>
        </div>

        {/* Scenario Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 bg-slate-950 border border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveScenario('idor')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeScenario === 'idor'
                  ? 'bg-cyan-600 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Scenario 1: IDOR (?id=1)
            </button>
            <button
              type="button"
              onClick={() => setActiveScenario('input-validation')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeScenario === 'input-validation'
                  ? 'bg-cyan-600 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Scenario 2: Input Validation (; & ../ )
            </button>
          </div>
        </div>
      </div>

      {/* Main Control Row: Preset Payload Buttons + Server Code Mode Toggle */}
      <div className="p-5 bg-slate-900/50 border-b border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Input & Presets */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">
              {activeScenario === 'idor'
                ? '1. Choose or Type a URL Profile ID (You are logged in as Cadet #104):'
                : '1. Choose or Type Input Sent to the Server’s Ping / File Tool:'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(activeScenario === 'idor' ? idorPresets : validationPresets).map((preset) => {
              const isSelected =
                activeScenario === 'idor'
                  ? idorInputId === preset.inputValue
                  : validationInput === preset.inputValue;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    activeScenario === 'idor'
                      ? setIdorInputId(preset.inputValue)
                      : setValidationInput(preset.inputValue)
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-cyan-950/80 border-cyan-500 text-cyan-200'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <Play className="w-3 h-3 text-cyan-400" />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 font-mono text-xs">
            <span className="text-slate-400 select-none shrink-0">
              {activeScenario === 'idor'
                ? 'GET http://10.10.110.25/profile?id='
                : 'GET http://10.10.110.25/ping?ip='}
            </span>
            <input
              type="text"
              value={activeScenario === 'idor' ? idorInputId : validationInput}
              onChange={(e) =>
                activeScenario === 'idor'
                  ? setIdorInputId(e.target.value)
                  : setValidationInput(e.target.value)
              }
              className="w-full bg-transparent text-amber-300 font-semibold focus:outline-none"
              aria-label="Simulated HTTP parameter input"
            />
          </div>
        </div>

        {/* Right: Vulnerable vs. Patched Code Switch */}
        <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>2. Server Backend Code Mode:</span>
            <span
              className={`font-mono text-xs ${
                codeMode === 'vulnerable' ? 'text-amber-400' : 'text-emerald-400'
              }`}
            >
              {codeMode === 'vulnerable' ? 'UNPROTECTED' : 'SECURED'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCodeMode('vulnerable')}
              className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                codeMode === 'vulnerable'
                  ? 'bg-amber-950/70 border-amber-500 text-amber-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Unlock className="w-3.5 h-3.5 text-amber-400" />
              Vulnerable Code
            </button>
            <button
              type="button"
              onClick={() => setCodeMode('patched')}
              className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                codeMode === 'patched'
                  ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              Patched Code
            </button>
          </div>
        </div>
      </div>

      {/* Live Visual Explanation: Active Server Code + Linux Action + HTTP Response */}
      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Active Backend Code Execution Trace */}
        <div className="lg:col-span-6 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5">
                <Server className="w-4 h-4 text-cyan-400" />
                Live Backend Python Code Trace ({codeMode === 'vulnerable' ? 'Vulnerable' : 'Patched'})
              </span>
              <span className="text-xs font-mono text-slate-400">
                Session: user_id=104 (cadet)
              </span>
            </div>

            {activeScenario === 'idor' ? (
              codeMode === 'vulnerable' ? (
                <div className="font-mono text-xs space-y-1.5 bg-slate-950 p-3 rounded-lg border border-amber-700/50">
                  <div className="text-slate-400">def view_profile(request):</div>
                  <div className="text-slate-300 pl-4">
                    req_id = &quot;{idorInputId.trim() || '104'}&quot;
                  </div>
                  <div className="bg-amber-950/80 border border-amber-500/60 text-amber-200 px-2 py-1 rounded pl-4 font-semibold">
                    # MISSING OWNERSHIP CHECK!
                  </div>
                  <div className="text-amber-300 pl-4">
                    return db.get_user_by_id({idorInputId.trim() || '104'})
                  </div>
                </div>
              ) : (
                <div className="font-mono text-xs space-y-1.5 bg-slate-950 p-3 rounded-lg border border-emerald-700/50">
                  <div className="text-slate-400">def view_profile(request):</div>
                  <div className="text-slate-300 pl-4">
                    req_id = int(&quot;{idorInputId.trim() || '104'}&quot;)
                  </div>
                  <div className="bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 px-2 py-1 rounded pl-4 font-semibold">
                    if req_id != session[&quot;user_id&quot;] (104):
                  </div>
                  <div className="text-emerald-300 pl-8">
                    return abort(403, &quot;Not your account!&quot;)
                  </div>
                  <div className="text-slate-400 pl-4">return db.get_user_by_id(req_id)</div>
                </div>
              )
            ) : codeMode === 'vulnerable' ? (
              <div className="font-mono text-xs space-y-1.5 bg-slate-950 p-3 rounded-lg border border-amber-700/50">
                <div className="text-slate-400">def run_ping(request):</div>
                <div className="text-slate-300 pl-4">
                  ip = &quot;{validationInput.trim() || '127.0.0.1'}&quot;
                </div>
                <div className="bg-amber-950/80 border border-amber-500/60 text-amber-200 px-2 py-1 rounded pl-4 font-semibold">
                  # DANGER: Raw string sent to /bin/sh!
                </div>
                <div className="text-amber-300 pl-4">
                  return os.popen(f&quot;ping -c 1 &#123;ip&#125;&quot;).read()
                </div>
              </div>
            ) : (
              <div className="font-mono text-xs space-y-1.5 bg-slate-950 p-3 rounded-lg border border-emerald-700/50">
                <div className="text-slate-400">def run_ping(request):</div>
                <div className="text-slate-300 pl-4">
                  ip = &quot;{validationInput.trim() || '127.0.0.1'}&quot;
                </div>
                <div className="bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 px-2 py-1 rounded pl-4 font-semibold">
                  ipaddress.ip_address(ip) # Strict IP Validator
                </div>
                <div className="text-emerald-300 pl-4">
                  return subprocess.run([&quot;ping&quot;, &quot;-c&quot;, &quot;1&quot;, ip], shell=False)
                </div>
              </div>
            )}

            {/* What the Server Just Did Explanation */}
            <div
              className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                activeRes.isExploited
                  ? 'bg-amber-950/40 border-amber-600/60 text-amber-200'
                  : activeRes.isBlocked
                  ? 'bg-emerald-950/40 border-emerald-600/60 text-emerald-200'
                  : 'bg-slate-950 border-slate-800 text-slate-300'
              }`}
            >
              <div className="font-semibold mb-1 flex items-center gap-1.5">
                {activeRes.isExploited ? (
                  <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                )}
                <span>What the Server Just Did:</span>
              </div>
              {isTechnicalMode ? activeRes.serverStepTechnical : activeRes.serverStepSimple}
            </div>
          </div>

          <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between gap-2">
            <span className="text-slate-400">Linux Kernel Action:</span>
            <span className="truncate">
              {'linuxFileAccessed' in activeRes
                ? activeRes.linuxFileAccessed
                : activeRes.linuxCommandExecuted}
            </span>
          </div>
        </div>

        {/* Right Column: Live Simulated HTTP Response */}
        <div className="lg:col-span-6 bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Simulated Server Response
            </span>
            <span
              className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${
                activeRes.isExploited
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : activeRes.isBlocked
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              {activeRes.status}
            </span>
          </div>

          <pre className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-3.5 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
            {activeRes.httpOutput}
          </pre>

          <div className="text-xs text-slate-400 flex items-center justify-between pt-1">
            <span>
              {codeMode === 'vulnerable'
                ? 'Now click "Patched Code" above to see how the defender fix stops this exact payload!'
                : 'Click "Vulnerable Code" above to compare how the unpatched server responds.'}
            </span>
            <button
              type="button"
              onClick={() => setCodeMode((m) => (m === 'vulnerable' ? 'patched' : 'vulnerable'))}
              className="text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ml-2"
            >
              Flip to {codeMode === 'vulnerable' ? 'Patched' : 'Vulnerable'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
