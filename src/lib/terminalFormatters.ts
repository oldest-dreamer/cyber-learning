export interface LsLongEntry {
  permissions: string;
  links?: number;
  owner: string;
  group?: string;
  size: number;
  date?: string;
  name: string;
}

export function formatLsLong(entries: LsLongEntry[], includeTotal = true): string {
  if (entries.length === 0) {
    return includeTotal ? 'total 0' : '';
  }

  const maxOwnerLen = Math.max(...entries.map((e) => e.owner.length), 4);
  const maxGroupLen = Math.max(...entries.map((e) => (e.group || e.owner).length), 4);
  const maxSizeLen = Math.max(...entries.map((e) => String(e.size).length), 4);

  const rows = entries.map((entry) => {
    const links = String(entry.links ?? (entry.permissions.startsWith('d') ? 2 : 1)).padStart(2);
    const owner = entry.owner.padEnd(maxOwnerLen);
    const group = (entry.group || entry.owner).padEnd(maxGroupLen);
    const size = String(entry.size).padStart(maxSizeLen);
    const date = entry.date || 'Dec 08 09:15';
    return `${entry.permissions} ${links} ${owner} ${group} ${size} ${date} ${entry.name}`;
  });

  if (!includeTotal) {
    return rows.join('\n');
  }

  const totalBlocks = entries.length * 4;
  return [`total ${totalBlocks}`, ...rows].join('\n');
}

export function formatId(user: string): string {
  const cleanUser = user.trim() || 'kali';
  if (cleanUser === 'root') {
    return 'uid=0(root) gid=0(root) groups=0(root)';
  }
  return `uid=1000(${cleanUser}) gid=1000(${cleanUser}) groups=1000(${cleanUser}),24(cdrom),27(sudo)`;
}

export function formatSudoList(
  user: string,
  host: string,
  rules?: string[] | string
): string {
  if (typeof rules === 'string' && rules.trim().length > 0) {
    if (rules.includes('may run the following commands')) {
      return rules;
    }
    return [
      `Matching Defaults entries for ${user} on ${host}:`,
      `    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin`,
      ``,
      `User ${user} may run the following commands on ${host}:`,
      ...rules
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r) => `    ${r}`)
    ].join('\n');
  }

  const ruleList =
    Array.isArray(rules) && rules.length > 0
      ? rules
      : ['(root) NOPASSWD: /usr/bin/find'];

  return [
    `Matching Defaults entries for ${user} on ${host}:`,
    `    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin`,
    ``,
    `User ${user} may run the following commands on ${host}:`,
    ...ruleList.map((r) => `    ${r}`)
  ].join('\n');
}

export function formatIpAddr(vpnIp = '10.9.1.23/17', ethIp?: string): string {
  const normalizedVpn = vpnIp.includes('/') ? vpnIp : `${vpnIp}/17`;
  const lines: string[] = [
    '1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000',
    '    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00',
    '    inet 127.0.0.1/8 scope host lo',
    '       valid_lft forever preferred_lft forever'
  ];

  if (ethIp) {
    const cleanEth = ethIp.replace(/\/\d+$/, '');
    const octets = cleanEth.split('.');
    const brd =
      octets.length === 4 ? `${octets[0]}.${octets[1]}.${octets[2]}.255` : '10.10.250.255';
    lines.push(
      '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000',
      '    link/ether 02:42:0a:0a:fa:0c brd ff:ff:ff:ff:ff:ff',
      `    inet ${cleanEth}/24 brd ${brd} scope global eth0`,
      '       valid_lft forever preferred_lft forever'
    );
  }

  lines.push(
    '3: tun0: <POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UNKNOWN group default qlen 500',
    '    link/none ',
    `    inet ${normalizedVpn} scope global tun0`,
    '       valid_lft forever preferred_lft forever'
  );

  return lines.join('\n');
}

export function formatPing(
  target: string,
  ip: string,
  count = 4,
  isWindows = false
): string {
  const safeCount = Math.max(1, Math.min(10, count));
  const ttl = isWindows ? 127 : 63;
  const baseTimes = [14.3, 13.8, 14.1, 13.9, 14.0, 14.2, 13.7, 14.4, 13.9, 14.1];

  const replyLines: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    const ms = baseTimes[i % baseTimes.length].toFixed(1);
    replyLines.push(
      `64 bytes from ${ip}: icmp_seq=${i + 1} ttl=${ttl} time=${ms} ms`
    );
  }

  const totalTimeMs = Math.max(0, (safeCount - 1) * 1001 + 2);

  return [
    `PING ${target} (${ip}) 56(84) bytes of data.`,
    ...replyLines,
    `--- ${target} ping statistics ---`,
    `${safeCount} packets transmitted, ${safeCount} received, 0% packet loss, time ${totalTimeMs}ms`,
    `rtt min/avg/max/mdev = 13.800/14.025/14.300/0.192 ms`
  ].join('\n');
}

export function formatNslookup(
  domain: string,
  ip: string,
  dnsServer = '127.0.0.53'
): string {
  return [
    `Server:\t\t${dnsServer}`,
    `Address:\t${dnsServer}#53`,
    ``,
    `Non-authoritative answer:`,
    `Name:\t${domain}`,
    `Address: ${ip}`
  ].join('\n');
}

export function formatDig(
  domain: string,
  ip: string,
  shortMode = false
): string {
  const cleanDomain = domain.replace(/\.$/, '');
  if (shortMode) {
    return ip;
  }

  return [
    `; <<>> DiG 9.18.24-Debian <<>> ${cleanDomain}`,
    `;; global options: +cmd`,
    `;; Got answer:`,
    `;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 48219`,
    `;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1`,
    ``,
    `;; OPT PSEUDOSECTION:`,
    `; EDNS: version: 0, flags:; udp: 65494`,
    `;; QUESTION SECTION:`,
    `;${cleanDomain}.\t\t\tIN\tA`,
    ``,
    `;; ANSWER SECTION:`,
    `${cleanDomain}.\t\t300\tIN\tA\t${ip}`,
    ``,
    `;; Query time: 4 msec`,
    `;; SERVER: 127.0.0.53#53(127.0.0.53) (UDP)`,
    `;; WHEN: Tue Dec 09 09:30:00 UTC 2026`,
    `;; MSG SIZE  rcvd: 56`
  ].join('\n');
}

export interface SsPortItem {
  port: number;
  protocol?: 'tcp' | 'udp';
  localAddr?: string;
}

export function formatSsTuln(openPorts: SsPortItem[]): string {
  const portsToRender: SsPortItem[] =
    openPorts.length > 0
      ? openPorts
      : [
          { port: 22, protocol: 'tcp', localAddr: '0.0.0.0' },
          { port: 80, protocol: 'tcp', localAddr: '*' }
        ];

  const rows = portsToRender.map((item) => {
    const netid = (item.protocol || 'tcp').padEnd(6);
    const isUdp = item.protocol === 'udp';
    const state = (isUdp ? 'UNCONN' : 'LISTEN').padEnd(7);
    const recvQ = '0'.padEnd(7);
    const sendQ = (item.port === 80 ? '511' : '128').padEnd(7);
    const defaultBind = item.port === 80 ? '*' : '0.0.0.0';
    const bindAddr = item.localAddr || defaultBind;
    const localCol = `${bindAddr}:${item.port}`.padStart(18);
    const peerCol = (bindAddr === '*' ? '*:*' : '0.0.0.0:*').padStart(16);
    return `${netid}${state}${recvQ}${sendQ}${localCol}${peerCol}`;
  });

  return [
    'Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process',
    ...rows
  ].join('\n');
}

export function formatBashCommandNotFound(cmd: string): string {
  return `bash: ${cmd}: command not found`;
}

export function formatLsNoSuchFile(path: string): string {
  return `ls: cannot access '${path}': No such file or directory`;
}

export function formatCatNoSuchFile(path: string): string {
  return `cat: ${path}: No such file or directory`;
}

export function formatCatIsDirectory(path: string): string {
  return `cat: ${path}: Is a directory`;
}

export function formatCatPermissionDenied(path: string): string {
  return `cat: ${path}: Permission denied`;
}

export function formatBashPermissionDenied(path: string): string {
  return `bash: ${path}: Permission denied`;
}
