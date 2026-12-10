// Realistic Kali Linux security reconnaissance tool output formatters
// Supports nmap (7.95), gobuster (v3.6), and curl with full Mini-Box & lab compatibility.

export interface SimPortEntry {
  port: number;
  protocol: string;
  state: string;
  service: string;
  version: string;
}

export interface SimHttpRouteEntry {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export interface NmapFormatResult {
  output: string;
  outFile?: string;
}

/**
 * Formats realistic Nmap 7.95 output with support for:
 * -sV (service/version column), -sC / -A (NSE scripts under open ports),
 * -p- (all 65535 ports), -p <list> (specific ports), and -oN <filename>.
 */
export function formatNmap(
  targetIp: string,
  ports: SimPortEntry[],
  args: string[]
): NmapFormatResult {
  const hasSV = args.some(
    a => a === '-sV' || a === '-A' || a === '-sCV' || a === '-sVC'
  );
  const hasSC = args.some(
    a => a === '-sC' || a === '-A' || a === '-sCV' || a === '-sVC'
  );
  const hasAllPorts = args.includes('-p-');

  // Check for -oN <filename>
  let outFile: string | undefined;
  const oNIndex = args.indexOf('-oN');
  if (oNIndex !== -1 && args[oNIndex + 1] && !args[oNIndex + 1].startsWith('-')) {
    outFile = args[oNIndex + 1];
  }

  // Check for -p <portList> (excluding -p-)
  let filteredPorts = ports;
  let totalScanned = hasAllPorts ? 65535 : 1000;
  const pIndex = args.findIndex(a => a === '-p' || (a.startsWith('-p') && a !== '-p-' && a !== '-Pn'));
  if (pIndex !== -1) {
    const pArg = args[pIndex];
    const rawSpec = pArg === '-p' ? args[pIndex + 1] : pArg.slice(2);
    if (rawSpec && !rawSpec.startsWith('-')) {
      const requestedPorts = new Set<number>();
      for (const part of rawSpec.split(',')) {
        if (part.includes('-')) {
          const [startStr, endStr] = part.split('-');
          const start = parseInt(startStr, 10);
          const end = parseInt(endStr, 10);
          if (!isNaN(start) && !isNaN(end) && end >= start && end - start <= 65535) {
            for (let p = start; p <= end; p++) requestedPorts.add(p);
          }
        } else {
          const p = parseInt(part, 10);
          if (!isNaN(p)) requestedPorts.add(p);
        }
      }
      if (requestedPorts.size > 0) {
        const matches = ports.filter(p => requestedPorts.has(p.port));
        // Only narrow down if at least one port matched so learners aren't blocked
        if (matches.length > 0) {
          filteredPorts = matches;
          totalScanned = Math.max(requestedPorts.size, matches.length);
        }
      }
    }
  }

  const closedCount = Math.max(0, totalScanned - filteredPorts.length);
  const lines: string[] = [
    `Starting Nmap 7.95 ( https://nmap.org ) at 2026-12-10 09:30 UTC`,
    `Nmap scan report for ${targetIp}`,
    `Host is up (0.042s latency).`,
  ];

  if (closedCount > 0) {
    lines.push(`Not shown: ${closedCount} closed tcp ports (conn-refused)`);
  }

  lines.push(hasSV ? `PORT      STATE SERVICE VERSION` : `PORT      STATE SERVICE`);

  for (const p of filteredPorts) {
    const portProto = `${p.port}/${p.protocol}`.padEnd(9, ' ');
    const state = p.state.padEnd(5, ' ');
    if (hasSV) {
      const service = p.service.padEnd(7, ' ');
      lines.push(`${portProto} ${state} ${service} ${p.version}`);
    } else {
      lines.push(`${portProto} ${state} ${p.service}`);
    }

    // Append realistic NSE script output when -sC or -A is active
    if (hasSC && p.state === 'open') {
      const scriptLines = buildNseScriptLines(p);
      lines.push(...scriptLines);
    }
  }

  if (hasSV && filteredPorts.some(p => p.version.toLowerCase().includes('ubuntu'))) {
    lines.push(`Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel`);
  }

  const elapsed = hasAllPorts ? '4.62' : hasSC || hasSV ? '1.84' : '0.48';
  lines.push('');
  lines.push(`Nmap done: 1 IP address (1 host up) scanned in ${elapsed} seconds`);

  return {
    output: lines.join('\n'),
    outFile,
  };
}

function buildNseScriptLines(p: SimPortEntry): string[] {
  const svc = p.service.toLowerCase();
  const ver = p.version;

  if (p.port === 21 || svc === 'ftp') {
    if (ver.toLowerCase().includes('anonymous')) {
      const fileMatch = ver.match(/allowed:\s*([a-zA-Z0-9_.-]+)/i);
      const fileName = fileMatch ? fileMatch[1] : 'backup_note.txt';
      return [
        `| ftp-anon: Anonymous FTP login allowed (FTP code 230)`,
        `|_-rw-r--r--    1 ftp      ftp           294 Dec 08 09:00 ${fileName}`,
        `| ftp-syst: `,
        `|   STAT: `,
        `|_  vsFTPd 3.0.5 - secure, fast, stable`,
      ];
    }
    return [
      `| ftp-syst: `,
      `|_  vsFTPd 3.0.5`,
    ];
  }

  if (p.port === 22 || svc === 'ssh') {
    return [
      `| ssh-hostkey: `,
      `|   256 9x:K4:bL:m2:vP:q8:Tz:W1 (ECDSA)`,
      `|_  256 d4:f1:a9:08:7c:3e:5b:12 (ED25519)`,
    ];
  }

  if (p.port === 80 || p.port === 8080 || svc === 'http') {
    let title = 'CyberForge Target Web Portal';
    const parenMatch = ver.match(/\(\(Ubuntu\)\s*-\s*([^)]+)\)/i);
    if (parenMatch && parenMatch[1]) {
      title = parenMatch[1].trim();
    }
    const serverHeader = ver.toLowerCase().includes('nginx')
      ? 'nginx/1.18.0 (Ubuntu)'
      : 'Apache/2.4.52 (Ubuntu)';
    return [
      `|_http-server-header: ${serverHeader}`,
      `|_http-title: ${title}`,
    ];
  }

  if (p.port === 445 || p.port === 139 || svc.includes('microsoft-ds') || svc.includes('smb') || svc.includes('netbios')) {
    return [
      `| smb-os-discovery: `,
      `|   OS: Windows 6.1 (Samba 4.15.13-Ubuntu)`,
      `|_  System time: 2026-12-10T09:30:00+00:00`,
    ];
  }

  if (p.port === 53 || svc === 'domain') {
    return [
      `| dns-nsid: `,
      `|_  bind.version: dnsmasq-2.86`,
    ];
  }

  return [];
}

export interface SimHiddenDirEntry {
  path: string;
  status: number;
  size: number;
}

/**
 * Formats realistic Gobuster v3.6 directory enumeration output.
 * Parses -u <url>, -w <wordlist>, and -x <extensions>.
 */
export function formatGobuster(
  args: string[],
  defaultTargetIp: string,
  hiddenDirs: SimHiddenDirEntry[],
  httpRoutes: Record<string, SimHttpRouteEntry>
): string {
  // Check if user ran `gobuster` with no target at all
  const uIdx = args.indexOf('-u');
  const urlFromFlag =
    uIdx !== -1 && args[uIdx + 1] && !args[uIdx + 1].startsWith('-')
      ? args[uIdx + 1]
      : undefined;
  const positionalUrl = args.find(
    a =>
      a.startsWith('http://') ||
      a.startsWith('https://') ||
      /^\d+\.\d+\.\d+\.\d+/.test(a)
  );
  const rawTargetUrl = urlFromFlag || positionalUrl;

  if (!rawTargetUrl) {
    return [
      `Error: required flag(s) "url" not set`,
      `Usage:`,
      `  gobuster dir -u <url> -w <wordlist> [flags]`,
      ``,
      `Flags:`,
      `  -u, --url string         The target URL (e.g. http://${defaultTargetIp})`,
      `  -w, --wordlist string    Path to the wordlist (e.g. /usr/share/wordlists/dirb/common.txt)`,
      `  -x, --extensions string  File extension(s) to search for (e.g. txt,php,bak)`,
    ].join('\n');
  }

  // Normalize URL (add http:// if bare IP, strip trailing /FUZZ or trailing slash)
  const withProto =
    rawTargetUrl.startsWith('http://') || rawTargetUrl.startsWith('https://')
      ? rawTargetUrl
      : `http://${rawTargetUrl}`;
  const cleanBaseUrl = withProto.replace(/\/FUZZ\/?$/i, '').replace(/\/+$/, '');

  // Parse wordlist (-w) or default cleanly so beginners don't get stuck on long paths
  const wIdx = args.indexOf('-w');
  const wordlist =
    wIdx !== -1 && args[wIdx + 1] && !args[wIdx + 1].startsWith('-')
      ? args[wIdx + 1]
      : '/usr/share/wordlists/dirb/common.txt';

  // Parse extensions (-x)
  const xIdx = args.indexOf('-x');
  const extensions =
    xIdx !== -1 && args[xIdx + 1] && !args[xIdx + 1].startsWith('-')
      ? args[xIdx + 1]
      : undefined;

  // Build unified discovered entries map from hiddenDirs + non-root httpRoutes
  const entriesMap = new Map<string, { path: string; status: number; size: number }>();

  for (const d of hiddenDirs) {
    if (!d || !d.path || d.path === '/') continue;
    const normPath = d.path.startsWith('/') ? d.path : `/${d.path}`;
    entriesMap.set(normPath, {
      path: normPath,
      status: d.status,
      size: d.size,
    });
  }

  for (const [routePath, routeObj] of Object.entries(httpRoutes)) {
    if (!routePath || routePath === '/' || routePath.includes('?')) continue;
    const normPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
    if (!entriesMap.has(normPath)) {
      entriesMap.set(normPath, {
        path: normPath,
        status: routeObj.status,
        size: routeObj.body.length,
      });
    }
  }

  const discoveredLines: string[] = [];
  for (const item of entriesMap.values()) {
    const paddedPath = item.path.padEnd(21, ' ');
    if (item.status === 301 || item.status === 302) {
      discoveredLines.push(
        `${paddedPath} (Status: ${item.status}) [Size: ${item.size}] [--> ${cleanBaseUrl}${item.path}/]`
      );
    } else {
      discoveredLines.push(
        `${paddedPath} (Status: ${item.status}) [Size: ${item.size}]`
      );
    }
  }

  const lines: string[] = [
    `===============================================================`,
    `Gobuster v3.6`,
    `by OJ Reeves (@TheColonial) & Christian Mehlmauer (@firefart)`,
    `===============================================================`,
    `[+] Url:                     ${cleanBaseUrl}`,
    `[+] Method:                  GET`,
    `[+] Threads:                 10`,
    `[+] Wordlist:                ${wordlist}`,
    `[+] Negative Status codes:   404`,
    `[+] User Agent:              gobuster/3.6`,
  ];

  if (extensions) {
    lines.push(`[+] Extensions:              ${extensions}`);
  }

  lines.push(
    `[+] Timeout:                 10s`,
    `===============================================================`,
    `Starting gobuster in directory enumeration mode`,
    `===============================================================`,
    ...discoveredLines,
    `Progress: 4614 / 4615 (99.98%)`,
    `===============================================================`,
    `Finished`,
    `===============================================================`
  );

  return lines.join('\n');
}

/**
 * Formats realistic curl output supporting:
 * - Plain `curl <url>` or `curl -s <url>`: prints response body only
 * - `curl -I <url>`: prints realistic HTTP/1.1 response headers only (HEAD request)
 * - `curl -i <url>` or `curl -v <url>`: prints HTTP headers + blank line + response body
 * - Connection refused error for offline / unknown target IPs
 */
export function formatCurl(
  args: string[],
  labTargetIp: string,
  httpRoutes: Record<string, SimHttpRouteEntry>
): string {
  const urlArg = args.find(a => !a.startsWith('-'));
  if (!urlArg) {
    return `curl: try 'curl --help' for more information`;
  }

  const headOnly = args.includes('-I') || args.includes('--head');
  const includeHeaders = args.includes('-i') || args.includes('--include');
  const verbose = args.includes('-v') || args.includes('--verbose');

  // Parse host and path from URL
  let host = labTargetIp;
  let pathPart = '/';
  try {
    const normalized =
      urlArg.startsWith('http://') || urlArg.startsWith('https://')
        ? urlArg
        : `http://${urlArg}`;
    const parsed = new URL(normalized);
    host = parsed.hostname;
    pathPart = (parsed.pathname || '/') + (parsed.search || '');
  } catch {
    const withoutProto = urlArg.replace(/^https?:\/\//, '');
    const slashIdx = withoutProto.indexOf('/');
    if (slashIdx === -1) {
      host = withoutProto.split(':')[0];
      pathPart = '/';
    } else {
      host = withoutProto.slice(0, slashIdx).split(':')[0];
      pathPart = withoutProto.slice(slashIdx);
    }
  }

  // Validate target host against lab target IP and local aliases
  const validHosts = new Set([
    labTargetIp,
    '127.0.0.1',
    'localhost',
    '10.10.10.15',
    'academy.lab',
    'target.local',
    'unlocked.office',
    'rootforge.lab',
  ]);

  if (host && !validHosts.has(host)) {
    return `curl: (7) Failed to connect to ${host} port 80 after 42 ms: Couldn't connect to server`;
  }

  // Look up route
  let route = httpRoutes[pathPart];
  if (!route && pathPart.length > 1 && pathPart.endsWith('/')) {
    route = httpRoutes[pathPart.slice(0, -1)];
  }

  // Check if the lab even has port 80 / HTTP routes configured
  if (Object.keys(httpRoutes).length === 0) {
    return `curl: (7) Failed to connect to ${host} port 80 after 42 ms: Couldn't connect to server`;
  }

  const status = route ? route.status : 404;
  const statusText =
    status === 200
      ? 'OK'
      : status === 301
      ? 'Moved Permanently'
      : status === 302
      ? 'Found'
      : status === 403
      ? 'Forbidden'
      : status === 404
      ? 'Not Found'
      : 'OK';

  const body = route
    ? route.body
    : `<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">\n<html><head>\n<title>404 Not Found</title>\n</head><body>\n<h1>Not Found</h1>\n<p>The requested URL ${pathPart} was not found on this server.</p>\n<hr>\n<address>Apache/2.4.52 (Ubuntu) Server at ${host} Port 80</address>\n</body></html>`;

  const routeHeaders = route?.headers || {};
  const serverVal = routeHeaders['Server'] || routeHeaders['server'] || 'Apache/2.4.52 (Ubuntu)';
  const contentTypeVal =
    routeHeaders['Content-Type'] || routeHeaders['content-type'] || 'text/html; charset=UTF-8';

  const headerLines: string[] = [
    `HTTP/1.1 ${status} ${statusText}`,
    `Date: Thu, 10 Dec 2026 09:30:00 GMT`,
    `Server: ${serverVal}`,
  ];

  // Include all custom headers from the lab route (e.g., X-Network-Flag, X-Powered-By)
  for (const [k, v] of Object.entries(routeHeaders)) {
    if (k.toLowerCase() !== 'server' && k.toLowerCase() !== 'content-type' && k.toLowerCase() !== 'date' && k.toLowerCase() !== 'content-length') {
      headerLines.push(`${k}: ${v}`);
    }
  }

  headerLines.push(`Content-Length: ${body.length}`);
  headerLines.push(`Content-Type: ${contentTypeVal}`);

  if (headOnly) {
    return headerLines.join('\n');
  }

  if (verbose) {
    const reqLines = [
      `*   Trying ${host}:80...`,
      `* Connected to ${host} (${host}) port 80 (#0)`,
      `> GET ${pathPart} HTTP/1.1`,
      `> Host: ${host}`,
      `> User-Agent: curl/8.5.0`,
      `> Accept: */*`,
      `>`,
      ...headerLines.map(h => `< ${h}`),
      `<`,
      body,
      `* Connection #0 to host ${host} left intact`,
    ];
    return reqLines.join('\n');
  }

  if (includeHeaders) {
    return `${headerLines.join('\n')}\n\n${body}`;
  }

  return body;
}
