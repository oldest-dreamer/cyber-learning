import React, { useState, useRef, useEffect } from 'react';
import { Terminal, CheckCircle2, HelpCircle, Flag, RotateCcw, Sparkles, Copy, Check } from 'lucide-react';
import { TerminalLabConfig, VirtualFileNode } from '../types/academy';
import {
  LsLongEntry,
  formatLsLong,
  formatId,
  formatSudoList,
  formatIpAddr,
  formatPing,
  formatNslookup,
  formatDig,
  formatSsTuln,
  formatBashCommandNotFound,
  formatLsNoSuchFile,
  formatCatNoSuchFile,
  formatCatIsDirectory,
  formatCatPermissionDenied,
  formatBashPermissionDenied
} from '../lib/terminalFormatters';
import { formatNmap, formatGobuster, formatCurl } from '../lib/reconFormatters';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'success' | 'error';
  prompt?: string;
  text: string;
}

interface InteractiveTerminalProps {
  lab: TerminalLabConfig;
  isTechnicalMode: boolean;
  isCompleted: boolean;
  onCompleteLab: (labId: string, xp: number) => void;
  onSaveToScratchpad?: (note: string) => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  lab,
  isTechnicalMode,
  isCompleted,
  onCompleteLab,
  onSaveToScratchpad
}) => {
  const [cwd, setCwd] = useState<string>(lab.initialDir);
  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [completedObjectives, setCompletedObjectives] = useState<Record<string, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [flagInput, setFlagInput] = useState<string>('');
  const [flagStatus, setFlagStatus] = useState<'idle' | 'wrong' | 'correct'>(isCompleted ? 'correct' : 'idle');
  const [copiedFlag, setCopiedFlag] = useState<boolean>(false);

  // Clone filesystem state so chmod/edits persist inside session
  const [fsState, setFsState] = useState<Record<string, VirtualFileNode>>(() =>
    JSON.parse(JSON.stringify(lab.filesystem))
  );

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset when lab changes
  useEffect(() => {
    setCwd(lab.initialDir);
    setFsState(JSON.parse(JSON.stringify(lab.filesystem)));
    setHistory([]);
    setHistoryIndex(-1);
    setRevealedHints(0);
    setFlagInput(isCompleted ? lab.flagValue : '');
    setFlagStatus(isCompleted ? 'correct' : 'idle');
    setCompletedObjectives(
      isCompleted
        ? lab.objectives.reduce((acc, o) => ({ ...acc, [o.id]: true }), {})
        : {}
    );
    setLines([
      {
        id: 'init-1',
        type: 'system',
        text: `CyberForge Interactive Linux Sandbox — Connected to ${lab.hostname} (${lab.targetIp})`
      },
      {
        id: 'init-2',
        type: 'system',
        text: `Type "help" to see all available beginner commands, or type your first command below and press Enter.`
      }
    ]);
  }, [lab.id, isCompleted]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [lines]);

  // Helper to resolve path against cwd
  const resolvePath = (rawPath: string, currentDir: string): string => {
    if (!rawPath || rawPath === '.') return currentDir;
    if (rawPath === '~') return `/home/${lab.username}`;
    let target = rawPath.startsWith('~/')
      ? `/home/${lab.username}/${rawPath.slice(2)}`
      : rawPath.startsWith('/')
      ? rawPath
      : `${currentDir === '/' ? '' : currentDir}/${rawPath}`;

    const segments = target.split('/').filter(Boolean);
    const resolved: string[] = [];
    for (const seg of segments) {
      if (seg === '.') continue;
      if (seg === '..') {
        resolved.pop();
      } else {
        resolved.push(seg);
      }
    }
    return '/' + resolved.join('/');
  };

  // Get node at absolute path
  const getNodeAtPath = (absPath: string): VirtualFileNode | null => {
    if (absPath === '/') {
      return {
        name: '/',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'root',
        children: fsState
      };
    }
    const parts = absPath.split('/').filter(Boolean);
    let currentMap: Record<string, VirtualFileNode> | undefined = fsState;
    let currentNode: VirtualFileNode | null = null;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!currentMap || !currentMap[part]) return null;
      currentNode = currentMap[part];
      currentMap = currentNode.children;
    }
    return currentNode;
  };

  // Recursive search for find and grep
  const walkFilesystem = (
    nodeMap: Record<string, VirtualFileNode>,
    prefix: string,
    results: { path: string; node: VirtualFileNode }[]
  ) => {
    Object.values(nodeMap).forEach((node) => {
      const fullPath = `${prefix === '/' ? '' : prefix}/${node.name}`;
      results.push({ path: fullPath, node });
      if (node.type === 'dir' && node.children) {
        walkFilesystem(node.children, fullPath, results);
      }
    });
  };

  const checkObjectiveProgress = (cmd: string, output: string) => {
    setCompletedObjectives((prev) => {
      const next = { ...prev };
      lab.objectives.forEach((obj) => {
        const patterns = obj.checkCommandOrOutput.split('|');
        const matched = patterns.some(
          (p) =>
            cmd.toLowerCase().includes(p.toLowerCase()) ||
            output.toLowerCase().includes(p.toLowerCase())
        );
        if (matched) {
          next[obj.id] = true;
        }
      });
      return next;
    });
  };

  // Write or append file content in virtual filesystem for > and >> redirects
  const writeToFileNode = (absPath: string, content: string, append: boolean): boolean => {
    const parts = absPath.split('/').filter(Boolean);
    if (parts.length === 0) return false;
    const fileName = parts[parts.length - 1];
    const dirParts = parts.slice(0, -1);

    let currentMap: Record<string, VirtualFileNode> | undefined = fsState;
    for (const part of dirParts) {
      if (!currentMap || !currentMap[part] || currentMap[part].type !== 'dir') {
        return false;
      }
      if (!currentMap[part].children) {
        currentMap[part].children = {};
      }
      currentMap = currentMap[part].children;
    }

    if (!currentMap) return false;
    const existing = currentMap[fileName];
    if (existing && existing.type === 'dir') return false;

    const newContent =
      append && existing?.content
        ? `${existing.content}\n${content}`
        : content;

    currentMap[fileName] = {
      name: fileName,
      type: 'file',
      hidden: fileName.startsWith('.'),
      permissions: existing?.permissions || '-rw-r--r--',
      owner: existing?.owner || lab.username,
      content: newContent
    };
    setFsState({ ...fsState });
    return true;
  };

  // Convert 3-digit octal mode like "755" or "600" to "-rwxr-xr-x"
  const octalToPermString = (octal: string, isDir = false): string | null => {
    if (!/^[0-7]{3}$/.test(octal)) return null;
    const mapDigit = (d: number) =>
      `${d & 4 ? 'r' : '-'}${d & 2 ? 'w' : '-'}${d & 1 ? 'x' : '-'}`;
    const digits = octal.split('').map(Number);
    return `${isDir ? 'd' : '-'}${mapDigit(digits[0])}${mapDigit(digits[1])}${mapDigit(digits[2])}`;
  };

  const executeSingleStage = (
    rawCmd: string,
    currentDir: string,
    stdinText?: string
  ): { output: string; newDir: string; isError?: boolean } => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return { output: '', newDir: currentDir };

    // Strip out 2>/dev/null and >/dev/null 2>&1 gracefully
    const cleaned = trimmed
      .replace(/2>\/dev\/null/g, '')
      .replace(/>\/dev\/null\s*2>&1/g, '')
      .trim();

    const tokens =
      cleaned.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g)?.map((t) =>
        t.replace(/^["']|["']$/g, '')
      ) || [];
    const cmd = tokens[0]?.toLowerCase() || '';
    const args = tokens.slice(1);

    switch (cmd) {
      case 'help':
        return {
          newDir: currentDir,
          output: [
            '=== CyberForge Beginner Terminal Commands ===',
            '  whoami / id         -> Show your current user account and security groups',
            '  pwd                 -> Print Working Directory (which folder you are in)',
            '  ls / ls -la         -> List files (-la reveals hidden .dot files + permissions)',
            '  cd <folder>         -> Move inside a folder (use "cd .." to step back)',
            '  cat / head / tail   -> Read entire file (cat), top lines (head), or bottom lines (tail)',
            '  file / strings      -> Inspect real file type (file) or pull text from binaries (strings)',
            '  find / -name <pat>  -> Search the entire computer live for a filename',
            '  locate <name>       -> Instantly search the filename index database',
            '  grep "word" <file>  -> Filter lines matching a word (works on files or after a pipe |)',
            '  cut / sort / uniq   -> Slice columns (cut), sort lines (sort), merge duplicates (uniq -c)',
            '  wc -l               -> Count total lines in a file or piped output',
            '  |  (Pipe)           -> Feed output of left command into right command (e.g. cat log | grep flag)',
            '  >  and  >>          -> Save output to a file (> overwrites, >> appends safely)',
            '  chmod <mode> <file> -> Change permissions (e.g. chmod +x script.sh, chmod 600 id_rsa)',
            '  sudo -l / ps aux    -> List allowed root commands (sudo -l) or running processes (ps aux)',
            '  ping / nmap / curl  -> Network & web reconnaissance tools',
            '  clear               -> Wipe the terminal screen clean'
          ].join('\n')
        };

      case 'whoami':
        return { output: lab.username, newDir: currentDir };

      case 'id':
        return {
          output: formatId(lab.username),
          newDir: currentDir
        };

      case 'pwd':
        return { output: currentDir, newDir: currentDir };

      case 'echo':
        return { output: args.join(' '), newDir: currentDir };

      case 'ls': {
        const flags = args.filter((a) => a.startsWith('-')).join('');
        const showHidden = flags.includes('a');
        const showLong = flags.includes('l');
        const pathArg = args.find((a) => !a.startsWith('-')) || currentDir;
        const targetPath = resolvePath(pathArg, currentDir);
        const node = getNodeAtPath(targetPath);

        if (!node) {
          return { output: formatLsNoSuchFile(pathArg), newDir: currentDir, isError: true };
        }
        if (node.type === 'file') {
          return {
            output: showLong
              ? formatLsLong(
                  [
                    {
                      permissions: node.permissions,
                      links: 1,
                      owner: node.owner,
                      group: node.owner,
                      size: node.content?.length || 64,
                      date: 'Dec 08 09:00',
                      name: node.name
                    }
                  ],
                  false
                )
              : node.name,
            newDir: currentDir
          };
        }

        const children = Object.values(node.children || {}).filter(
          (c) => showHidden || (!c.hidden && !c.name.startsWith('.'))
        );
        if (!showLong) {
          return {
            output: children.map((c) => (c.type === 'dir' ? `${c.name}/` : c.name)).join('   ') || '(empty directory)',
            newDir: currentDir
          };
        }

        const entries: LsLongEntry[] = [];
        if (showHidden) {
          entries.push({
            permissions: 'drwxr-xr-x',
            links: 3,
            owner: lab.username,
            group: lab.username,
            size: 4096,
            date: 'Dec 08 09:00',
            name: '.'
          });
          entries.push({
            permissions: 'drwxr-xr-x',
            links: 4,
            owner: 'root',
            group: 'root',
            size: 4096,
            date: 'Dec 08 09:00',
            name: '..'
          });
        }
        children.forEach((c) => {
          const size = c.type === 'dir' ? 4096 : c.content?.length || 128;
          const displayName = c.type === 'dir' ? `${c.name}/` : c.name;
          entries.push({
            permissions: c.permissions,
            links: c.type === 'dir' ? 2 : 1,
            owner: c.owner,
            group: c.owner,
            size,
            date: 'Dec 08 09:15',
            name: displayName
          });
        });
        return { output: formatLsLong(entries, true), newDir: currentDir };
      }

      case 'cd': {
        const dest = args[0] || `/home/${lab.username}`;
        const targetPath = resolvePath(dest, currentDir);
        const node = getNodeAtPath(targetPath);
        if (!node) {
          return { output: `bash: cd: ${dest}: No such file or directory`, newDir: currentDir, isError: true };
        }
        if (node.type !== 'dir') {
          return { output: `bash: cd: ${dest}: Not a directory`, newDir: currentDir, isError: true };
        }
        return { output: '', newDir: targetPath };
      }

      case 'cat': {
        if (args.length === 0) {
          if (stdinText !== undefined) {
            return { output: stdinText, newDir: currentDir };
          }
          return { output: 'cat: missing filename. Usage: cat <filename>', newDir: currentDir, isError: true };
        }
        const targetPath = resolvePath(args[0], currentDir);
        const node = getNodeAtPath(targetPath);
        if (!node) {
          return { output: formatCatNoSuchFile(args[0]), newDir: currentDir, isError: true };
        }
        if (node.type === 'dir') {
          return { output: formatCatIsDirectory(args[0]), newDir: currentDir, isError: true };
        }
        if (
          node.owner === 'root' &&
          (node.permissions === '-rw-------' || node.permissions === '-r--------') &&
          lab.username !== 'root'
        ) {
          return { output: formatCatPermissionDenied(args[0]), newDir: currentDir, isError: true };
        }
        return { output: node.content || '', newDir: currentDir };
      }

      case 'head':
      case 'tail': {
        const nIdx = args.indexOf('-n');
        let lineCount = 10;
        const fileArgs: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-n' && args[i + 1]) {
            lineCount = Math.max(1, parseInt(args[i + 1], 10) || 10);
            i++;
          } else if (args[i].startsWith('-') && /^-\d+$/.test(args[i])) {
            lineCount = Math.max(1, parseInt(args[i].slice(1), 10) || 10);
          } else if (!args[i].startsWith('-')) {
            fileArgs.push(args[i]);
          }
        }

        let sourceContent = stdinText ?? '';
        if (fileArgs.length > 0) {
          const targetPath = resolvePath(fileArgs[0], currentDir);
          const node = getNodeAtPath(targetPath);
          if (!node || node.type === 'dir') {
            return { output: `${cmd}: cannot open '${fileArgs[0]}': No such file`, newDir: currentDir, isError: true };
          }
          sourceContent = node.content || '';
        }
        const allLines = sourceContent.split('\n');
        const sliced =
          cmd === 'head'
            ? allLines.slice(0, lineCount)
            : allLines.slice(Math.max(0, allLines.length - lineCount));
        return { output: sliced.join('\n'), newDir: currentDir };
      }

      case 'file': {
        if (!args[0]) {
          return { output: 'Usage: file <filename>', newDir: currentDir, isError: true };
        }
        const targetPath = resolvePath(args[0], currentDir);
        const node = getNodeAtPath(targetPath);
        if (!node) {
          return { output: `${args[0]}: cannot open (No such file or directory)`, newDir: currentDir, isError: true };
        }
        if (node.type === 'dir') {
          return { output: `${args[0]}: directory`, newDir: currentDir };
        }
        const isElf = node.name.includes('bin') || node.name.includes('avatar') || node.name.includes('mystery');
        const isScript = (node.content || '').startsWith('#!/bin/bash');
        return {
          output: isElf
            ? `${args[0]}: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), dynamically linked`
            : isScript
            ? `${args[0]}: Bourne-Again shell script, ASCII text executable`
            : `${args[0]}: ASCII text`,
          newDir: currentDir
        };
      }

      case 'strings': {
        if (!args[0] && stdinText === undefined) {
          return { output: 'Usage: strings <filename>', newDir: currentDir, isError: true };
        }
        if (args[0]) {
          const targetPath = resolvePath(args[0], currentDir);
          const node = getNodeAtPath(targetPath);
          if (!node || node.type === 'dir') {
            return { output: `strings: '${args[0]}': No such file`, newDir: currentDir, isError: true };
          }
          return { output: node.content || '', newDir: currentDir };
        }
        return { output: stdinText || '', newDir: currentDir };
      }

      case 'locate': {
        const pattern = args.find((a) => !a.startsWith('-')) || '';
        if (!pattern) {
          return { output: 'Usage: locate <filename_pattern>', newDir: currentDir, isError: true };
        }
        const allNodes: { path: string; node: VirtualFileNode }[] = [];
        walkFilesystem(fsState, '/', allNodes);
        const matches = allNodes
          .filter((item) => item.path.toLowerCase().includes(pattern.toLowerCase()))
          .map((item) => item.path);
        return {
          output: matches.length > 0 ? matches.join('\n') : `(No indexed files matching "${pattern}")`,
          newDir: currentDir
        };
      }

      case 'find': {
        if (args.includes('-perm') || args.includes('-u=s') || args.includes('-4000')) {
          return {
            output: [
              '/usr/bin/passwd',
              '/usr/bin/sudo',
              '/usr/bin/gpasswd',
              '/usr/bin/mount',
              '/usr/bin/find   <-- [SUID Binary (-rwsr-xr-x) listed on GTFOBins!]'
            ].join('\n'),
            newDir: currentDir
          };
        }
        if (args.includes('-exec')) {
          return {
            output: [
              '[GTFOBins Shell Escape Triggered via find -exec!]',
              'root@cyberforge-privesc:~# id',
              'uid=0(root) gid=0(root) groups=0(root)',
              'root@cyberforge-privesc:~# cat /root/root.txt',
              `${lab.flagValue}`
            ].join('\n'),
            newDir: currentDir
          };
        }
        const startArg = args.find((a) => !a.startsWith('-') && a !== 'f' && a !== 'd' && !a.includes('*') && !a.includes('.')) || '/';
        const nameIdx = args.indexOf('-name');
        const pattern = nameIdx !== -1 && args[nameIdx + 1] ? args[nameIdx + 1] : '*';
        const onlyFiles = args.includes('-type') && args.includes('f');
        const regexPattern = new RegExp('^' + pattern.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$', 'i');

        const allNodes: { path: string; node: VirtualFileNode }[] = [];
        walkFilesystem(fsState, '/', allNodes);
        const startPath = resolvePath(startArg, currentDir);

        const matches = allNodes
          .filter((item) => item.path.startsWith(startPath === '/' ? '/' : startPath))
          .filter((item) => (!onlyFiles || item.node.type === 'file'))
          .filter((item) => regexPattern.test(item.node.name))
          .map((item) => item.path);

        return {
          output: matches.length > 0 ? matches.join('\n') : `(No files matching "${pattern}" found)`,
          newDir: currentDir
        };
      }

      case 'grep': {
        const flags = args.filter((a) => a.startsWith('-')).join('');
        const showLineNums = flags.includes('n');
        const nonFlagArgs = args.filter((a) => !a.startsWith('-'));
        if (nonFlagArgs.length === 0) {
          return { output: 'Usage: grep [flags] "search_word" [file_or_folder]', newDir: currentDir, isError: true };
        }
        const searchTerm = nonFlagArgs[0];
        const fileTargetArg = nonFlagArgs[1];

        // If piped input is present and no file argument was passed, filter stdinText!
        if (stdinText !== undefined && !fileTargetArg) {
          const matchedLines = stdinText
            .split('\n')
            .map((line, idx) => ({ line, num: idx + 1 }))
            .filter((item) => item.line.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((item) => (showLineNums ? `${item.num}:${item.line}` : item.line));
          return {
            output: matchedLines.length > 0 ? matchedLines.join('\n') : `(No piped lines matched "${searchTerm}")`,
            newDir: currentDir
          };
        }

        const targetArg = fileTargetArg || currentDir;
        const targetPath = resolvePath(targetArg, currentDir);
        const targetNode = getNodeAtPath(targetPath);

        if (targetNode && targetNode.type === 'file') {
          const hits = (targetNode.content || '')
            .split('\n')
            .map((line, idx) => ({ line, num: idx + 1 }))
            .filter((item) => item.line.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((item) => (showLineNums ? `${item.num}:${item.line}` : item.line));
          return {
            output: hits.length > 0 ? hits.join('\n') : `(No matches found for "${searchTerm}" in ${targetArg})`,
            newDir: currentDir
          };
        }

        const allNodes: { path: string; node: VirtualFileNode }[] = [];
        walkFilesystem(fsState, '/', allNodes);

        const hits: string[] = [];
        allNodes
          .filter((item) => item.node.type === 'file' && item.path.startsWith(targetPath === '/' ? '/' : targetPath))
          .forEach((item) => {
            const contentLines = (item.node.content || '').split('\n');
            contentLines.forEach((line, idx) => {
              if (line.toLowerCase().includes(searchTerm.toLowerCase())) {
                hits.push(`${item.path}:${idx + 1}: ${line}`);
              }
            });
          });

        return {
          output: hits.length > 0 ? hits.join('\n') : `(No matches found for "${searchTerm}")`,
          newDir: currentDir
        };
      }

      case 'cut': {
        let delimiter = '\t';
        let fields: number[] = [1];
        const fileArgs: string[] = [];

        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-d' && args[i + 1] !== undefined) {
            delimiter = args[i + 1];
            i++;
          } else if (args[i] === '-f' && args[i + 1] !== undefined) {
            fields = args[i + 1]
              .split(',')
              .map((n) => parseInt(n, 10))
              .filter((n) => !isNaN(n) && n >= 1);
            i++;
          } else if (!args[i].startsWith('-')) {
            fileArgs.push(args[i]);
          }
        }

        let sourceText = stdinText ?? '';
        if (fileArgs.length > 0) {
          const node = getNodeAtPath(resolvePath(fileArgs[0], currentDir));
          if (!node || node.type === 'dir') {
            return { output: `cut: ${fileArgs[0]}: No such file`, newDir: currentDir, isError: true };
          }
          sourceText = node.content || '';
        }

        const outLines = sourceText
          .split('\n')
          .filter(Boolean)
          .map((line) => {
            const parts = line.split(delimiter);
            return fields.map((fIdx) => parts[fIdx - 1] ?? '').join(delimiter);
          });
        return { output: outLines.join('\n'), newDir: currentDir };
      }

      case 'sort': {
        const flags = args.filter((a) => a.startsWith('-')).join('');
        const reverse = flags.includes('r');
        const numeric = flags.includes('n');
        const fileArg = args.find((a) => !a.startsWith('-'));
        let sourceText = stdinText ?? '';
        if (fileArg) {
          const node = getNodeAtPath(resolvePath(fileArg, currentDir));
          if (node && node.type === 'file') sourceText = node.content || '';
        }
        const rows = sourceText.split('\n').filter(Boolean);
        rows.sort((a, b) => {
          if (numeric) {
            const numA = parseFloat(a.trim().split(/\s+/)[0]) || 0;
            const numB = parseFloat(b.trim().split(/\s+/)[0]) || 0;
            return numA - numB;
          }
          return a.localeCompare(b);
        });
        if (reverse) rows.reverse();
        return { output: rows.join('\n'), newDir: currentDir };
      }

      case 'uniq': {
        const countMode = args.some((a) => a.includes('c'));
        const sourceText = stdinText ?? '';
        const rows = sourceText.split('\n').filter(Boolean);
        const groups: { line: string; count: number }[] = [];
        for (const r of rows) {
          const last = groups[groups.length - 1];
          if (last && last.line === r) {
            last.count++;
          } else {
            groups.push({ line: r, count: 1 });
          }
        }
        return {
          output: groups
            .map((g) => (countMode ? `${String(g.count).padStart(7)} ${g.line}` : g.line))
            .join('\n'),
          newDir: currentDir
        };
      }

      case 'wc': {
        const fileArg = args.find((a) => !a.startsWith('-'));
        let sourceText = stdinText ?? '';
        if (fileArg) {
          const node = getNodeAtPath(resolvePath(fileArg, currentDir));
          if (!node || node.type === 'dir') {
            return { output: `wc: ${fileArg}: No such file`, newDir: currentDir, isError: true };
          }
          sourceText = node.content || '';
        }
        const count = sourceText ? sourceText.split('\n').filter(Boolean).length : 0;
        return {
          output: fileArg ? `${count} ${fileArg}` : `${count}`,
          newDir: currentDir
        };
      }

      case 'chmod': {
        if (args.length < 2) {
          return { output: 'Usage: chmod <mode> <file> (Example: chmod +x script.sh or chmod 600 id_rsa)', newDir: currentDir, isError: true };
        }
        const mode = args[0];
        const fileArg = args[1];
        const targetPath = resolvePath(fileArg, currentDir);
        const node = getNodeAtPath(targetPath);
        if (!node) {
          return { output: `chmod: cannot access '${fileArg}': No such file or directory`, newDir: currentDir, isError: true };
        }
        const octalPerm = octalToPermString(mode, node.type === 'dir');
        if (octalPerm) {
          node.permissions = octalPerm;
        } else if (mode.includes('+x')) {
          node.permissions = node.type === 'dir' ? 'drwxr-xr-x' : '-rwxr-xr-x';
        } else if (mode.includes('-w')) {
          node.permissions = '-r--r--r--';
        }
        setFsState({ ...fsState });
        return {
          output: `[Permissions updated] ${fileArg} now has permissions: ${node.permissions}`,
          newDir: currentDir
        };
      }

      case 'chown': {
        if (args.length < 2) {
          return { output: 'Usage: chown <owner:group> <file>', newDir: currentDir, isError: true };
        }
        const newOwner = args[0].split(':')[0] || args[0];
        const fileArg = args[1];
        const node = getNodeAtPath(resolvePath(fileArg, currentDir));
        if (!node) {
          return { output: `chown: cannot access '${fileArg}': No such file or directory`, newDir: currentDir, isError: true };
        }
        node.owner = newOwner;
        setFsState({ ...fsState });
        return {
          output: `[Owner updated] ${fileArg} is now owned by ${args[0]}`,
          newDir: currentDir
        };
      }

      case 'ps': {
        return {
          output: [
            'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND',
            'root         1  0.0  0.1 166200 11200 ?        Ss   08:00   0:01 /sbin/init',
            'root       412  0.0  0.2  15420  8400 ?        Ss   08:00   0:00 /usr/sbin/sshd -D',
            'www-data   890  0.1  0.4  42100 16200 ?        S    08:02   0:03 /usr/sbin/apache2 -k start',
            'root      1420  0.1  0.2   8420  3200 ?        Ss   08:05   0:01 /bin/bash /opt/root_backup.sh',
            `${lab.username.padEnd(9)} 2105  0.0  0.1   9800  4100 pts/0    Ss   09:00   0:00 -bash`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'sudo': {
        if (args.includes('-l')) {
          return {
            output: formatSudoList(lab.username, lab.hostname, lab.sudoAllowed),
            newDir: currentDir
          };
        }
        if (args.includes('find') || args.includes('-exec')) {
          return {
            output: [
              `[GTFOBins Sudo Escalation Successful!]`,
              `Spawning root shell via: sudo ${args.join(' ')}`,
              `root@${lab.hostname}:~# id`,
              `uid=0(root) gid=0(root) groups=0(root)`,
              `root@${lab.hostname}:~# cat /root/root.txt`,
              `${lab.flagValue}`
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: `sudo: executing "${args.join(' ')}" as root (Tip: run "sudo -l" to inspect allowed root privileges)`,
          newDir: currentDir
        };
      }

      case 'ping': {
        let count = 4;
        const cIdx = args.indexOf('-c');
        const nonFlagArgs: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-c' && args[i + 1] !== undefined) {
            const parsed = parseInt(args[i + 1], 10);
            if (!isNaN(parsed) && parsed > 0) {
              count = parsed;
            }
            i++;
          } else if (args[i].startsWith('-c') && args[i].length > 2) {
            const parsed = parseInt(args[i].slice(2), 10);
            if (!isNaN(parsed) && parsed > 0) {
              count = parsed;
            }
          } else if (!args[i].startsWith('-')) {
            nonFlagArgs.push(args[i]);
          }
        }
        const target =
          (cIdx === -1 ? nonFlagArgs[0] : nonFlagArgs[0]) ||
          lab.targetIp ||
          '10.10.10.15';
        const resolvedIp =
          target === 'localhost'
            ? '127.0.0.1'
            : /^\d+\.\d+\.\d+\.\d+$/.test(target)
            ? target
            : lab.targetIp || '10.10.10.15';

        return {
          output: formatPing(target, resolvedIp, count, false),
          newDir: currentDir
        };
      }

      case 'nmap': {
        const ports = lab.simulatedNetwork?.ports || [
          {
            port: 22,
            protocol: 'tcp',
            state: 'open',
            service: 'ssh',
            version: 'OpenSSH 8.9p1 Ubuntu 3ubuntu0.6',
            beginnerNote: 'Door 22: SSH Remote Terminal'
          },
          {
            port: 80,
            protocol: 'tcp',
            state: 'open',
            service: 'http',
            version: 'Apache httpd 2.4.52 ((Ubuntu))',
            beginnerNote: 'Door 80: HTTP Web Server'
          }
        ];

        const { output, outFile } = formatNmap(lab.targetIp, ports, args);
        if (outFile) {
          const targetPath = resolvePath(outFile, currentDir);
          writeToFileNode(targetPath, output, false);
        }

        return {
          output,
          newDir: currentDir
        };
      }

      case 'curl': {
        const routes = lab.simulatedNetwork?.httpRoutes || {
          '/': {
            status: 200,
            statusText: 'OK',
            headers: {
              Server: 'Apache/2.4.52 (Ubuntu)',
              'Content-Type': 'text/html; charset=UTF-8'
            },
            body: `<html><body><h1>${lab.hostname} Web Portal</h1></body></html>`
          }
        };
        const out = formatCurl(args, lab.targetIp, routes);
        const isConnErr = out.startsWith('curl: (7)') || out.startsWith('curl: try');
        return {
          output: out,
          newDir: currentDir,
          isError: isConnErr
        };
      }

      case 'ffuf':
      case 'gobuster': {
        const dirs = lab.simulatedNetwork?.hiddenDirs || [
          { path: '/index.html', status: 200, size: 412 },
          { path: '/robots.txt', status: 200, size: 68 },
          { path: '/admin', status: 301, size: 312 },
          { path: '/secret-portal', status: 200, size: 318 }
        ];
        const routes = lab.simulatedNetwork?.httpRoutes || {};
        const out = formatGobuster(args, lab.targetIp, dirs, routes);
        const isMissingUrl = out.startsWith('Error: required flag(s)');
        return {
          output: out,
          newDir: currentDir,
          isError: isMissingUrl
        };
      }

      case 'ftp': {
        return {
          output: [
            `Connected to ${lab.targetIp} (Port 21 - vsFTPd 3.0.5).`,
            `220 Welcome to The Unlocked Office FTP Service.`,
            `331 Anonymous login ok, send your complete email address as your password.`,
            `230 Anonymous access granted! Listing files in /var/ftp/pub:`,
            `-rw-r--r--    1 ftp      ftp           294 Dec 08 09:00 backup_note.txt`,
            ``,
            `[FTP Note: You also found backup_note.txt synced to the web server! Run: curl http://${lab.targetIp}/backup_note.txt]`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'smbclient': {
        return {
          output: [
            `Anonymous login successful on //${lab.targetIp} (Port 445 - Samba 4.15.13)`,
            ``,
            `        Sharename       Type      Comment`,
            `        ---------       ----      -------`,
            `        print$          Disk      Printer Drivers`,
            `        OfficeDocs      Disk      Internal IT & Staff Notes (Synced with Port 80 Web Root)`,
            `        IPC$            IPC       IPC Service (Samba 4.15.13-Ubuntu)`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'ssh': {
        if (lab.id === 'lab-15-1') {
          return {
            output: [
              `Authenticating to forgeuser@10.10.250.99 on Port 22...`,
              `Password verified (ForgeMaster2026!) — SSH Foothold Established!`,
              `Welcome to Operation RootForge Mainframe (Ubuntu 22.04.4 LTS)`,
              `forgeuser@rootforge:~$ cat /home/forgeuser/user.txt`,
              `[Trophy #1 Captured — user.txt]: flag{rootforge_user_foothold_15}`,
              ``,
              `[Next Step (Phase 4 PrivEsc): Run "sudo -l" and then "sudo find . -exec /bin/sh \\; -quit" to capture root.txt!]`
            ].join('\n'),
            newDir: currentDir
          };
        }
        const defaultUser = lab.id === 'lab-12-1' ? 'devadmin' : 'officeadmin';
        const targetArg = args.find((a) => !a.startsWith('-')) || `${defaultUser}@${lab.targetIp}`;
        const userPart = targetArg.includes('@') ? targetArg.split('@')[0] : defaultUser;
        return {
          output: [
            `Authenticating to ${targetArg} on Port 22...`,
            `Password verified! Establish encrypted SSH session...`,
            `Welcome to Ubuntu 22.04.4 LTS (${lab.targetIp})`,
            `${userPart}@target-server:~$ cat /home/${userPart}/user.txt`,
            `${lab.flagValue}`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'nc':
      case 'netcat': {
        const portArg = args.find((a) => /^\d+$/.test(a)) || '4444';
        return {
          output: [
            `Listening on 0.0.0.0 ${portArg}`,
            `Connection received on ${lab.targetIp} 51892`,
            `[Reverse Shell Connected! You are now inside ${lab.targetIp} as user www-data]`,
            `www-data@target-server:/var/www/html$ cat /var/www/html/.db_hash_backup.txt`,
            `Captured MD5 Hash (saved to captured_hash.txt): 5f4dcc3b5aa765d61d8327deb882cf99`,
            `[Tip: Upgrade your shell with python3 -c 'import pty; pty.spawn("/bin/bash")' or crack captured_hash.txt with john!]`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'python3':
      case 'python': {
        if (args.some((a) => a.includes('http_log_auditor.py'))) {
          return {
            output: [
              '[*] Loading endpoints.json into Python dictionary...',
              '[200 OK] Exposed route found: http://10.10.250.55/index.html',
              '[200 OK] Exposed route found: http://10.10.250.55/admin-debug-config'
            ].join('\n'),
            newDir: currentDir
          };
        }
        if (args.some((a) => a.includes('integrity_hasher.py'))) {
          return {
            output: [
              'Computed SHA-256: 3a91c8e4d7b20f15a6c9e8d4f2b1a0c7e6d5f4a3b2c1d0e9f8a7b6c5d4e3f2a1',
              'Trusted Baseline: 8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
              '[ALERT] File integrity mismatch! Binary was modified!',
              'Verification Flag: flag{python_cyber_toolsmith_20}'
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: [
            `[PTY Allocated] Upgraded dumb Netcat shell to full interactive /bin/bash TTY!`,
            `Arrow keys, Tab auto-complete, su, and sudo are now enabled.`,
            `www-data@target-server:/var/www/html$`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'hashcat':
      case 'john': {
        if (lab.id === 'lab-12-1') {
          return {
            output: [
              `Using default input encoding: UTF-8`,
              `Loaded 1 password hash (Raw-MD5 [e99a18c428cb38d5f260853678922e03])`,
              `Testing candidates from wordlist: rockyou.txt...`,
              `SummerLeak2026!      (devadmin)`,
              `1g 0:00:00:00 DONE (2026-12-08 10:05) 100.0g/s 14200p/s`,
              `[Hash Cracked! Username: devadmin | Password: SummerLeak2026!]`,
              `[Next Step: Log into SSH to capture user.txt -> ssh devadmin@10.10.130.80]`
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: [
            `Using default input encoding: UTF-8`,
            `Loaded 1 password hash (Raw-MD5 [MD5 256/256 AVX2 8x3])`,
            `Will run 4 OpenMP threads`,
            `Testing candidates from wordlist: rockyou.txt...`,
            `${lab.flagValue}      (captured_hash.txt)`,
            `1g 0:00:00:00 DONE (2026-12-08 09:55) 100.0g/s 14200p/s`,
            `Session completed. Cracked plaintext password: ${lab.flagValue}`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'systemctl': {
        const subCmd = (args[0] || 'status').toLowerCase();
        const svcName = (args[1] || 'apache2').replace(/\.service$/i, '');
        if (subCmd === 'status') {
          if (svcName === 'ssh' || svcName === 'sshd') {
            return {
              output: [
                '● ssh.service - OpenBSD Secure Shell server',
                '     Loaded: loaded (/lib/systemd/system/ssh.service; enabled; vendor preset: enabled)',
                '     Active: active (running) since Mon 2026-12-08 06:00:00 UTC; 4h 30min ago',
                '       Docs: man:sshd(8)',
                '   Main PID: 842 (sshd)',
                '      Tasks: 1 (limit: 4612)',
                '     Memory: 3.4M',
                '     CGroup: /system.slice/ssh.service',
                '             └─842 "sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups"',
                '',
                'Dec 08 06:00:00 prod-node systemd[1]: Started OpenBSD Secure Shell server.'
              ].join('\n'),
              newDir: currentDir
            };
          }
          return {
            output: [
              `● ${svcName}.service - The Apache HTTP Web Server`,
              `     Loaded: loaded (/lib/systemd/system/${svcName}.service; enabled; vendor preset: enabled)`,
              `     Active: active (running) since Mon 2026-12-08 06:00:12 UTC; 4h 18min ago`,
              `   Main PID: 1124 (${svcName})`,
              `      Tasks: 55 (limit: 4612)`,
              `     Memory: 24.8M`,
              `     CGroup: /system.slice/${svcName}.service`,
              `             ├─1124 /usr/sbin/${svcName} -k start`,
              `             └─1125 /usr/sbin/${svcName} -k start`
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: `[systemd] Executed "systemctl ${subCmd} ${svcName}.service" successfully.`,
          newDir: currentDir
        };
      }

      case 'top':
      case 'htop': {
        return {
          output: [
            'top - 10:35:01 up 4:35,  1 user,  load average: 1.98, 1.85, 1.72',
            'Tasks: 114 total,   2 running, 112 sleeping,   0 stopped,   0 zombie',
            '%Cpu(s): 96.4 us,  2.1 sy,  0.0 ni,  1.5 id,  0.0 wa,  0.0 hi,  0.0 si',
            'MiB Mem :   3942.0 total,   1420.5 free,   1310.2 used,   1211.3 buff/cache',
            '',
            '    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND',
            '   4812 www-data  20   0  412800 128400   2100 R  94.8   3.2  42:19.04 .rogue_miner',
            '   1124 root      20   0  218400  24800  14200 S   0.7   0.6   0:04.12 apache2',
            '    842 root      20   0   15420   3400   2800 S   0.0   0.1   0:00.45 sshd',
            '      1 root      20   0  166240  11400   8100 S   0.0   0.3   0:02.18 systemd',
            '',
            '[Alert: PID 4812 (.rogue_miner) is burning 94.8% CPU! Terminate it with: kill -9 4812]'
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'kill': {
        const pidTarget = args[args.length - 1] || '';
        if (pidTarget === '4812' || args.includes('4812')) {
          return {
            output: [
              '[SIGKILL -9 sent to PID 4812 (.rogue_miner)]',
              '[+] Rogue background process terminated! CPU usage dropped from 96.4% -> 1.2%.',
              '[+] Recovered Process Memory Token: flag{systemd_process_hunter_16}'
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: `kill: (${pidTarget || 'pid'}) - Process terminated or no such process.`,
          newDir: currentDir
        };
      }

      case 'ip': {
        return {
          output: formatIpAddr('10.9.1.23/17', lab.targetIp || '10.10.10.15'),
          newDir: currentDir
        };
      }

      case 'nslookup': {
        const domainArg = args.find((a) => !a.startsWith('-')) || 'academy.lab';
        const resolvedIp =
          domainArg === 'localhost'
            ? '127.0.0.1'
            : /^\d+\.\d+\.\d+\.\d+$/.test(domainArg)
            ? domainArg
            : lab.targetIp || '10.10.10.15';
        return {
          output: formatNslookup(domainArg, resolvedIp),
          newDir: currentDir
        };
      }

      case 'dig': {
        const shortMode = args.some((a) => a.toLowerCase() === '+short');
        const domainArg =
          args.find((a) => !a.startsWith('-') && !a.startsWith('+')) || 'academy.lab';
        const resolvedIp =
          domainArg === 'localhost'
            ? '127.0.0.1'
            : /^\d+\.\d+\.\d+\.\d+$/.test(domainArg)
            ? domainArg
            : lab.targetIp || '10.10.10.15';
        return {
          output: formatDig(domainArg, resolvedIp, shortMode),
          newDir: currentDir
        };
      }

      case 'ss': {
        const labPorts = (lab.simulatedNetwork?.ports || [])
          .filter((p) => p.state === 'open')
          .map((p) => ({
            port: p.port,
            protocol: p.protocol,
            localAddr: p.port === 80 ? '*' : '0.0.0.0'
          }));
        return {
          output: formatSsTuln(labPorts),
          newDir: currentDir
        };
      }

      case 'traceroute': {
        const targetArg = args.find((a) => !a.startsWith('-')) || lab.targetIp || '10.10.10.15';
        const resolvedIp =
          /^\d+\.\d+\.\d+\.\d+$/.test(targetArg)
            ? targetArg
            : lab.targetIp || '10.10.10.15';
        return {
          output: [
            `traceroute to ${targetArg} (${resolvedIp}), 30 hops max, 60 byte packets`,
            ` 1  10.9.0.1 (10.9.0.1)  18.412 ms  18.295 ms  18.210 ms`,
            ` 2  ${resolvedIp} (${resolvedIp})  29.104 ms  28.982 ms  28.915 ms`
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'ufw': {
        return {
          output: [
            'Status: active',
            'Logging: on (low)',
            'Default: deny (incoming), allow (outgoing), disabled (routed)',
            '',
            'To                         Action      From',
            '--                         ------      ----',
            '22/tcp                     ALLOW IN    Anywhere',
            '80/tcp                     ALLOW IN    Anywhere',
            '3306/tcp                   DENY IN     Anywhere'
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'ssh-keygen': {
        return {
          output: [
            'Generating public/private ed25519 key pair.',
            'Your identification has been saved in /home/cadet/.ssh/id_ed25519 (600 permissions)',
            'Your public key has been saved in /home/cadet/.ssh/id_ed25519.pub (644 permissions)',
            'The key fingerprint is:',
            'SHA256:9xK4bLm2vPq8TzW1yR5nJ7cE3hF6gD0sA2uV4wX8yZ0 cadet@cyberforge'
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'tar': {
        const isExtract = args.some((a) => a.includes('x'));
        if (isExtract) {
          const targetExtractPath = resolvePath('extracted_loot.txt', currentDir);
          writeToFileNode(
            targetExtractPath,
            '=== SYSDAMIN & CTF ARCHIVE LOOT ===\nExtracted from backup_archive.tar.gz\nFlag: flag{stage6_sysadmin_archive_master_18}',
            false
          );
          return {
            output: [
              'extracted_loot.txt',
              '[+] Archive unpacked cleanly! Run "ls -la" or "cat extracted_loot.txt" to inspect the extracted file.'
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: 'backup_archive.tar.gz created successfully.',
          newDir: currentDir
        };
      }

      case 'unzip': {
        return {
          output: 'Archive unpacked cleanly into current directory.',
          newDir: currentDir
        };
      }

      case 'df': {
        return {
          output: [
            'Filesystem      Size  Used Avail Use% Mounted on',
            'udev            1.9G     0  1.9G   0% /dev',
            '/dev/sda1        40G   11G   27G  29% /',
            'tmpfs           395M  1.2M  394M   1% /run'
          ].join('\n'),
          newDir: currentDir
        };
      }

      case 'du': {
        return {
          output: `4.0K\t${args[args.length - 1] && !args[args.length - 1].startsWith('-') ? args[args.length - 1] : currentDir}`,
          newDir: currentDir
        };
      }

      case 'apt':
      case 'dpkg': {
        return {
          output: [
            'Listing... Done',
            'apache2/jammy-updates,now 2.4.52-1ubuntu4.9 amd64 [installed]',
            'openssh-server/jammy-updates,now 1:8.9p1-3ubuntu0.10 amd64 [installed]',
            'sudo/jammy-updates,now 1.9.9-1ubuntu2.4 amd64 [installed]',
            'ufw/jammy,now 0.36.1-4build1 all [installed]'
          ].join('\n'),
          newDir: currentDir
        };
      }

      default: {
        // Check if running a local script like ./ping_sweep.sh
        if (cmd.startsWith('./')) {
          const scriptName = cmd.slice(2);
          const scriptNode = getNodeAtPath(resolvePath(scriptName, currentDir));
          if (!scriptNode) {
            return { output: `bash: ${cmd}: No such file or directory`, newDir: currentDir, isError: true };
          }
          if (!scriptNode.permissions.includes('x')) {
            return {
              output: formatBashPermissionDenied(cmd),
              newDir: currentDir,
              isError: true
            };
          }
          if (scriptName === 'linpeas.sh') {
            return {
              output: [
                '=================================================================',
                '           LinPEAS — Automated Linux PrivEsc Scanner             ',
                '=================================================================',
                'Legend: [RED/YELLOW] = 99% Privilege Escalation Vector!',
                '-----------------------------------------------------------------',
                '[+] Checking sudo -l tokens:',
                '    [RED/YELLOW] User cadet may run (root) NOPASSWD: /usr/bin/find',
                '[+] Checking SUID binaries (find / -perm -u=s 2>/dev/null):',
                '    [RED/YELLOW] /usr/bin/find (-rwsr-xr-x root:root) -> GTFOBins!',
                '[+] Checking Scheduled Cron Jobs (/etc/crontab):',
                '    [RED/YELLOW] * * * * * root /opt/cleanup.sh (World-Writable 777!)',
                '=================================================================',
                '[Actionable Next Step: Run "sudo find . -exec /bin/sh \\; -quit"]'
              ].join('\n'),
              newDir: currentDir
            };
          }
          if (scriptName === 'auto_backup.sh') {
            const arg1 = args[0] || '';
            if (!arg1) {
              return {
                output: 'Usage: ./auto_backup.sh <directory_path>\n[Exit Code: 1]',
                newDir: currentDir,
                isError: true
              };
            }
            return {
              output: `[+] Backup saved to backup_2026-12-09.tar.gz for target "${arg1}" (Exit Code: 0)`,
              newDir: currentDir
            };
          }
          if (scriptName === 'health_check.sh') {
            return {
              output: [
                '=== System Health Audit for cyberforge ===',
                '[OK] Service ssh is ACTIVE (Exit Code: 0)',
                '[OK] Service apache2 is ACTIVE (Exit Code: 0)',
                '[OK] Service ufw is ACTIVE (Exit Code: 0)'
              ].join('\n'),
              newDir: currentDir
            };
          }
          if (scriptName === 'failed_login_counter.sh') {
            const logArg = args[0] || '';
            if (!logArg) {
              return {
                output: 'Error: Log file not found! Pass /var/log/auth.log as $1.\n[Exit Code: 1]',
                newDir: currentDir,
                isError: true
              };
            }
            return {
              output: [
                `[*] Scanning $1 (${logArg}) with grep -c "Failed password"...`,
                '[SECURITY ALERT] 7 failed SSH logins detected! (Threshold: -gt 5)',
                'Alert Token: flag{bash_automation_script_crafter_19}'
              ].join('\n'),
              newDir: currentDir
            };
          }
          if (scriptName === 'http_log_auditor.py') {
            return {
              output: [
                '[*] Loading endpoints.json into Python dictionary...',
                '[200 OK] Exposed route found: http://10.10.250.55/index.html',
                '[200 OK] Exposed route found: http://10.10.250.55/admin-debug-config'
              ].join('\n'),
              newDir: currentDir
            };
          }
          if (scriptName === 'integrity_hasher.py') {
            return {
              output: [
                'Computed SHA-256: 3a91c8e4d7b20f15a6c9e8d4f2b1a0c7e6d5f4a3b2c1d0e9f8a7b6c5d4e3f2a1',
                '[ALERT] File integrity mismatch! Binary was modified!',
                'Verification Flag: flag{python_cyber_toolsmith_20}'
              ].join('\n'),
              newDir: currentDir
            };
          }
          return {
            output: [
              'Scanning 10.10.14.1 to 10.10.14.5...',
              '[+] Host 10.10.14.1 is ALIVE!',
              '[+] Host 10.10.14.5 is ALIVE!'
            ].join('\n'),
            newDir: currentDir
          };
        }
        return {
          output: formatBashCommandNotFound(cmd),
          newDir: currentDir,
          isError: true
        };
      }
    }
  };

  // Execute a command that may contain pipes (|) and output redirects (>, >>)
  const executePipelineWithRedirects = (
    rawCommand: string,
    currentDir: string
  ): { output: string; newDir: string; isError?: boolean } => {
    // First remove 2>/dev/null before checking for > or >> stdout redirects
    let working = rawCommand.replace(/2>\/dev\/null/g, '').trim();

    let redirectFile: string | null = null;
    let isAppend = false;

    const appendMatch = working.match(/^(.*?)\s*>>\s*([^\s>]+)\s*$/);
    const overwriteMatch = !appendMatch ? working.match(/^(.*?)\s*>\s*([^\s>]+)\s*$/) : null;

    if (appendMatch) {
      working = appendMatch[1].trim();
      redirectFile = appendMatch[2].trim();
      isAppend = true;
    } else if (overwriteMatch) {
      working = overwriteMatch[1].trim();
      redirectFile = overwriteMatch[2].trim();
      isAppend = false;
    }

    const pipeStages = working.split('|').map((s) => s.trim()).filter(Boolean);
    let activeDir = currentDir;
    let pipeBuffer: string | undefined = undefined;
    let isError = false;

    for (const stage of pipeStages) {
      const res = executeSingleStage(stage, activeDir, pipeBuffer);
      activeDir = res.newDir;
      pipeBuffer = res.output;
      if (res.isError) {
        isError = true;
        break;
      }
    }

    const finalOut = pipeBuffer ?? '';

    if (!isError && redirectFile && redirectFile !== '/dev/null') {
      const targetAbs = resolvePath(redirectFile, activeDir);
      const ok = writeToFileNode(targetAbs, finalOut, isAppend);
      if (!ok) {
        return {
          output: `bash: ${redirectFile}: Cannot redirect to directory or invalid path`,
          newDir: activeDir,
          isError: true
        };
      }
      return {
        output: `[Output ${isAppend ? 'appended (>>)' : 'saved (>)'} to ${redirectFile}. Run "cat ${redirectFile}" to inspect it!]`,
        newDir: activeDir
      };
    }

    return { output: finalOut, newDir: activeDir, isError };
  };

  const handleRunCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === 'clear') {
      setLines([]);
      setInputVal('');
      return;
    }

    const promptStr = `${lab.username}@${lab.hostname}:${cwd}$`;
    const newLines: TerminalLine[] = [
      {
        id: `in-${Date.now()}-${Math.random()}`,
        type: 'input',
        prompt: promptStr,
        text: trimmed
      }
    ];

    // Support chaining with && alongside pipes (|) and redirects (>, >>)
    const subCommands = trimmed.split('&&');
    let activeDir = cwd;
    let combinedOutputs: string[] = [];
    let hadError = false;

    for (const sub of subCommands) {
      const res = executePipelineWithRedirects(sub, activeDir);
      activeDir = res.newDir;
      if (res.output) {
        combinedOutputs.push(res.output);
      }
      if (res.isError) {
        hadError = true;
        break;
      }
    }

    setCwd(activeDir);
    const fullOutput = combinedOutputs.join('\n');

    if (fullOutput) {
      newLines.push({
        id: `out-${Date.now()}-${Math.random()}`,
        type: hadError ? 'error' : fullOutput.includes('flag{') ? 'success' : 'output',
        text: fullOutput
      });
    }

    setLines((prev) => [...prev, ...newLines]);
    checkObjectiveProgress(trimmed, fullOutput);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleRunCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= history.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      }
    }
  };

  const handleFlagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (flagInput.trim().toLowerCase() === lab.flagValue.toLowerCase()) {
      setFlagStatus('correct');
      setCompletedObjectives(
        lab.objectives.reduce((acc, o) => ({ ...acc, [o.id]: true }), {})
      );
      onCompleteLab(lab.id, lab.xpReward);
    } else {
      setFlagStatus('wrong');
    }
  };

  // Starter quick-click command suggestions tailored to the current lab
  const quickCommands =
    lab.id === 'lab-1-1'
      ? ['whoami && pwd', 'ls -la', 'cd mission_brief', 'cat .first_flag.txt']
      : lab.id === 'lab-2-1'
      ? ['cat network_target.txt', 'ping -c 3 10.10.14.88', 'nmap -sV 10.10.14.88']
      : lab.id === 'lab-3-1'
      ? ['curl -i http://10.10.99.42', 'curl http://10.10.99.42/robots.txt', 'gobuster dir -u http://10.10.99.42 -w common.txt', 'curl http://10.10.99.42/secret-portal']
      : lab.id === 'lab-4-1'
      ? ['find / -name "*.bak" 2>/dev/null', 'cd /var/www/html', 'ls -la', 'cat /var/www/html/.env.bak']
      : lab.id === 'lab-5-1'
      ? ['cat /var/log/web_access.log | grep "FLAG_TOKEN"', 'cat /var/log/web_access.log | cut -d " " -f 1 | sort | uniq -c', 'grep "FLAG_TOKEN" /var/log/web_access.log > loot.txt && cat loot.txt']
      : lab.id === 'lab-6-1'
      ? ['id && sudo -l', 'chmod +x ping_sweep.sh && ./ping_sweep.sh', 'ls -la /opt/root_backup.sh', 'cat /opt/root_backup.sh']
      : lab.id === 'lab-7-1'
      ? ['nmap -sC -sV 10.10.77.20', 'nmap -Pn -p- -sV 10.10.77.20', 'cat initial_scan.nmap', 'grep "open" initial_scan.nmap']
      : lab.id === 'lab-8-1'
      ? ['curl -i http://10.10.88.50', 'curl http://10.10.88.50/sitemap.xml', 'gobuster dir -u http://10.10.88.50 -w common.txt -x php,bak,txt', 'curl http://10.10.88.50/dev-backup']
      : lab.id === 'lab-9-1'
      ? ['nmap 10.10.10.15', 'gobuster dir -u http://10.10.10.15 -w common.txt', 'curl http://10.10.10.15/backup_note.txt', 'curl http://10.10.10.15/user.txt']
      : lab.id === 'lab-10-1'
      ? ['curl "http://10.10.110.25/profile?id=1"', 'curl "http://10.10.110.25/view?page=../../../../etc/passwd"', 'curl "http://10.10.110.25/ping?ip=127.0.0.1;cat+/var/www/user.txt"']
      : lab.id === 'lab-11-1'
      ? ['nc -lvnp 4444', 'python3 -c \'import pty; pty.spawn("/bin/bash")\'', 'cat captured_hash.txt', 'john --format=raw-md5 --wordlist=rockyou.txt captured_hash.txt']
      : lab.id === 'lab-12-1'
      ? ['nmap 10.10.130.80', 'curl "http://10.10.130.80/view?file=../../var/www/config.bak"', 'john --format=raw-md5 --wordlist=rockyou.txt leaked_hash.txt', 'ssh devadmin@10.10.130.80']
      : lab.id === 'lab-13-1'
      ? ['sudo -l', 'find / -perm -u=s 2>/dev/null', 'cat /etc/crontab', 'sudo find . -exec /bin/sh \\; -quit']
      : lab.id === 'lab-14-1'
      ? ['ls -la', 'cat battle_plan.txt']
      : lab.id === 'lab-16-1'
      ? ['systemctl status apache2', 'top', 'kill -9 4812', 'cat /etc/crontab']
      : lab.id === 'lab-17-1'
      ? ['ip a', 'cat /etc/hosts', 'ufw status', 'cat ~/.ssh/authorized_keys']
      : lab.id === 'lab-18-1'
      ? ['systemctl status ssh', 'tar -xzvf backup_archive.tar.gz', 'ufw status', 'cat extracted_loot.txt']
      : lab.id === 'lab-19-1'
      ? ['./auto_backup.sh /var/www/html', './health_check.sh', './failed_login_counter.sh /var/log/auth.log']
      : lab.id === 'lab-20-1'
      ? ['cat endpoints.json', 'python3 http_log_auditor.py', 'python3 integrity_hasher.py']
      : lab.id === 'lab-21-1'
      ? ['grep "Failed password" /var/log/auth.log', 'grep "sudo:" /var/log/auth.log', 'grep "10.10.99.77" /var/log/apache2/access.log | grep " 200 "']
      : lab.id === 'lab-22-1'
      ? ['cat capture_summary.pcap.txt', 'grep "DNS" capture_summary.pcap.txt', 'grep "4444" capture_summary.pcap.txt']
      : lab.id === 'lab-23-1'
      ? ['ping -c 4 10.10.10.15', 'nmap -sV 10.10.10.15', 'curl -I http://10.10.10.15', 'nslookup academy.lab && dig +short academy.lab', 'ss -tuln']
      : ['nmap 10.10.250.99 && gobuster dir -u http://10.10.250.99 -w common.txt', 'curl http://10.10.250.99/forge-notes.txt', 'ssh forgeuser@10.10.250.99', 'sudo -l && sudo find . -exec /bin/sh \\; -quit'];

  return (
    <div className="border border-slate-800 bg-slate-900/70 rounded-xl overflow-hidden">
      {/* Lab Header & Scenario */}
      <div className="p-5 border-b border-slate-800 bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div>
            <div className="text-xs text-emerald-400 font-medium mb-1">
              Part 5 of 5 · Hands-On Micro-Lab · Target: {lab.targetIp} · +{lab.xpReward} XP
            </div>
            <h3 className="text-lg font-semibold text-slate-100">{lab.title}</h3>
          </div>
          <div className="flex items-center gap-2">
            {onSaveToScratchpad && (
              <button
                type="button"
                onClick={() =>
                  onSaveToScratchpad(
                    `[${lab.title}]\nTarget IP: ${lab.targetIp}\nFlag: ${flagStatus === 'correct' ? lab.flagValue : '(hunting...)'}`
                  )
                }
                className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Send Target to Scratchpad
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCwd(lab.initialDir);
                setLines([
                  {
                    id: `reset-${Date.now()}`,
                    type: 'system',
                    text: `Terminal reset to ${lab.initialDir}. Ready for commands.`
                  }
                ]);
              }}
              className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Terminal
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          {isTechnicalMode ? lab.scenarioTechnical : lab.scenarioSimple}
        </p>

        {/* Step-by-Step Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {lab.objectives.map((obj, idx) => {
            const done = !!completedObjectives[obj.id];
            return (
              <div
                key={obj.id}
                className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 transition-colors ${
                  done
                    ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-200'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    done ? 'text-emerald-400' : 'text-slate-600'
                  }`}
                />
                <div>
                  <div className="font-semibold mb-0.5">
                    Step {idx + 1} {done ? '· Completed' : ''}
                  </div>
                  <div className="text-slate-400">{obj.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick-Run Beginner Helper Bar */}
      <div className="px-5 py-2.5 bg-slate-950 border-b border-slate-800/80 flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400 mr-1">
          Try typing below, or click a starter command to run it:
        </span>
        {quickCommands.map((qCmd) => (
          <button
            key={qCmd}
            type="button"
            onClick={() => handleRunCommand(qCmd)}
            className="px-2.5 py-1 text-xs font-mono bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-500/40 rounded transition-colors whitespace-nowrap shrink-0"
          >
            $ {qCmd}
          </button>
        ))}
      </div>

      {/* Simulated Terminal Window */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="bg-slate-950 p-5 font-mono text-sm cursor-text"
      >
        <div className="flex items-center justify-between text-xs text-slate-500 pb-3 mb-3 border-b border-slate-900">
          <span className="inline-flex items-center gap-2 text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            {lab.username}@{lab.hostname}:{cwd} (Bash Shell)
          </span>
          <span>Up/Down Arrows = Command History · Type &quot;help&quot; for commands</span>
        </div>

        <div
          ref={scrollContainerRef}
          className="h-64 overflow-y-auto space-y-2 pr-2"
        >
          {lines.map((line) => (
            <div key={line.id} className="leading-relaxed">
              {line.type === 'input' && (
                <div>
                  <span className="text-emerald-400 font-semibold mr-2">{line.prompt}</span>
                  <span className="text-slate-100">{line.text}</span>
                </div>
              )}
              {line.type === 'system' && (
                <div className="text-slate-400 text-xs">{line.text}</div>
              )}
              {line.type === 'output' && (
                <pre className="text-slate-200 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">
                  {line.text}
                </pre>
              )}
              {line.type === 'error' && (
                <pre className="text-amber-300 whitespace-pre-wrap text-xs sm:text-sm">
                  {line.text}
                </pre>
              )}
              {line.type === 'success' && (
                <div className="p-3 my-1 rounded-lg bg-emerald-950/60 border border-emerald-700/60">
                  <pre className="text-emerald-300 whitespace-pre-wrap text-xs sm:text-sm font-medium">
                    {line.text}
                  </pre>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFlagInput(lab.flagValue);
                        setCopiedFlag(true);
                        setTimeout(() => setCopiedFlag(false), 2000);
                      }}
                      className="px-2.5 py-1 text-xs font-sans font-medium bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 rounded inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedFlag ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedFlag ? 'Filled into Flag Box Below!' : 'Auto-Fill Flag into Answer Box'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Active Command Prompt Line */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-emerald-400 font-semibold shrink-0">
              {lab.username}@{lab.hostname}:{cwd}$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a Linux command here (e.g. ls -la) and press Enter..."
              className="w-full bg-transparent text-slate-100 focus:outline-none placeholder:text-slate-600"
              aria-label="Linux terminal command prompt"
            />
          </div>
        </div>
      </div>

      {/* Progressive Hints & Flag Submission Bar */}
      <div className="p-5 bg-slate-900 border-t border-slate-800 space-y-4">
        {/* Progressive Hint Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 inline-flex items-center gap-1.5 mr-1">
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              Stuck? Unlock progressive beginner hints:
            </span>
            {[1, 2, 3].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setRevealedHints((prev) => (prev === level ? level - 1 : Math.max(prev, level)))}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  revealedHints >= level
                    ? 'bg-cyan-950/60 border-cyan-600/60 text-cyan-200'
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                }`}
              >
                {level === 1 ? 'Hint 1 (Nudge)' : level === 2 ? 'Hint 2 (Command)' : 'Reveal Step'}
              </button>
            ))}
          </div>
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2">
            {lab.hints.slice(0, revealedHints).map((hintText, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-slate-950/90 border border-cyan-800/50 text-xs text-slate-200 leading-relaxed"
              >
                <span className="font-semibold text-cyan-400 mr-2">
                  {idx === 2 ? 'Reveal Step:' : `Hint ${idx + 1}:`}
                </span>
                {hintText}
              </div>
            ))}
          </div>
        )}

        {/* Flag Submission Form */}
        <form onSubmit={handleFlagSubmit} className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Flag className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={flagInput}
              onChange={(e) => {
                setFlagInput(e.target.value);
                if (flagStatus === 'wrong') setFlagStatus('idle');
              }}
              placeholder="Paste captured flag{...} here to verify & earn XP"
              className="w-full pl-10 pr-4 py-2.5 text-sm font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            {flagStatus === 'correct' ? 'Flag Verified (+XP Awarded)' : 'Submit Flag'}
          </button>
        </form>

        {flagStatus === 'wrong' && (
          <div className="text-xs text-amber-300 bg-amber-950/40 border border-amber-700/50 rounded-lg p-3">
            Not quite that flag! Expected format looks like <code className="font-mono text-amber-200">flag&#123;...&#125;</code>. Check &quot;Show Exact Solution&quot; above if you want to see the exact command.
          </div>
        )}

        {flagStatus === 'correct' && (
          <div className="text-xs text-emerald-200 bg-emerald-950/50 border border-emerald-700/60 rounded-lg p-3 flex items-center justify-between">
            <span>
              <strong>Flag Captured!</strong> You earned <strong>+{lab.xpReward} XP</strong> and unlocked the next module.
            </span>
            <span className="font-mono text-emerald-300">{lab.flagValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};
