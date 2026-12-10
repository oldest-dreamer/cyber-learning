import { CURRICULUM_STAGES } from '../data/curriculum';
import { PREFLIGHT_STAGE } from '../data/preflight';
import { GLOSSARY_TERMS, CHEAT_SHEET_ENTRIES } from '../data/glossaryAndCheatsheet';

export interface SearchEntryTarget {
  moduleNumber?: number;
  lessonId?: string;
  glossaryTerm?: string;
  simpleDefinition?: string;
  analogy?: string;
  cheatCommand?: string;
  cheatDescription?: string;
  cheatWhenToUse?: string;
  cheatCategory?: string;
}

export interface SearchIndexEntry {
  kind: 'module' | 'glossary' | 'cheat';
  id: string;
  title: string;
  stage?: string;
  snippet: string;
  textLower: string;
  headingsLower: string;
  target: SearchEntryTarget;
}

const SKIP_KEYS = new Set<string>([
  'id',
  'stageId',
  'moduleId',
  'type',
  'className',
  'icon',
  'role',
  'status',
  'permissions',
  'owner',
  'flagValue',
  'filesystem'
]);

const HEADING_KEYS = new Set<string>([
  'title',
  'subtitle',
  'summary',
  'objectTitle',
  'fullCommand',
  'command',
  'roomName',
  'label'
]);

function extractModuleStrings(
  node: unknown,
  maxChars = 20000
): { bodyText: string; headingsText: string } {
  const bodyChunks: string[] = [];
  const headingChunks: string[] = [];
  let currentLength = 0;

  function walk(val: unknown, keyName?: string) {
    if (currentLength >= maxChars || val === null || val === undefined) return;

    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (!trimmed) return;
      const remaining = maxChars - currentLength;
      const slice = trimmed.length > remaining ? trimmed.slice(0, remaining) : trimmed;
      bodyChunks.push(slice);
      currentLength += slice.length + 1;
      if (keyName && HEADING_KEYS.has(keyName)) {
        headingChunks.push(slice);
      }
      return;
    }

    if (Array.isArray(val)) {
      for (const item of val) {
        if (currentLength >= maxChars) break;
        walk(item, keyName);
      }
      return;
    }

    if (typeof val === 'object') {
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
        if (currentLength >= maxChars) break;
        if (SKIP_KEYS.has(k)) continue;
        walk(v, k);
      }
    }
  }

  walk(node);

  return {
    bodyText: bodyChunks.join(' '),
    headingsText: headingChunks.join(' ')
  };
}

let cachedIndex: SearchIndexEntry[] | null = null;

export function getSearchIndex(): SearchIndexEntry[] {
  if (cachedIndex !== null) {
    return cachedIndex;
  }

  const index: SearchIndexEntry[] = [];

  // 1. Index Pre-Flight (Module 0) + all modules across Stages 0-11 lazily
  const allIndexedStages = [
    PREFLIGHT_STAGE,
    ...(CURRICULUM_STAGES ?? []).filter((s) => s?.id !== PREFLIGHT_STAGE.id)
  ];
  for (const stage of allIndexedStages) {
    const stageLabel = stage?.title ?? `Stage ${stage?.number ?? ''}`;
    for (const mod of stage?.modules ?? []) {
      const modTitle = mod?.title ?? `Module ${mod?.number ?? ''}`;
      const firstLesson = mod?.lessons?.[0];
      const extracted = extractModuleStrings(mod, 20000);
      const baseSnippet =
        mod?.summary ||
        firstLesson?.subtitle ||
        extracted.bodyText.slice(0, 180);

      index.push({
        kind: 'module',
        id: mod?.id ?? `mod-${mod?.number ?? index.length}`,
        title: modTitle,
        stage: stageLabel,
        snippet: baseSnippet,
        textLower: `${modTitle} ${stageLabel} ${extracted.bodyText}`.toLowerCase(),
        headingsLower: `${modTitle} ${mod?.summary ?? ''} ${extracted.headingsText}`.toLowerCase(),
        target: {
          moduleNumber: mod?.number,
          lessonId: firstLesson?.id
        }
      });
    }
  }

  // 2. Index all glossary terms
  for (let i = 0; i < (GLOSSARY_TERMS?.length ?? 0); i += 1) {
    const g = GLOSSARY_TERMS[i];
    const termTitle = g?.term ?? `Term ${i + 1}`;
    const simpleDef = g?.simpleDefinition ?? '';
    const analogy = g?.analogy ?? '';
    const tech = g?.technicalNote ?? '';
    const cat = g?.category ?? '';

    index.push({
      kind: 'glossary',
      id: `glossary-${i}-${termTitle}`,
      title: termTitle,
      stage: `Glossary · ${cat}`,
      snippet: simpleDef,
      textLower: `${termTitle} ${cat} ${simpleDef} ${analogy} ${tech}`.toLowerCase(),
      headingsLower: `${termTitle} ${cat}`.toLowerCase(),
      target: {
        glossaryTerm: termTitle,
        simpleDefinition: simpleDef,
        analogy
      }
    });
  }

  // 3. Index all cheat sheet commands
  for (let i = 0; i < (CHEAT_SHEET_ENTRIES?.length ?? 0); i += 1) {
    const c = CHEAT_SHEET_ENTRIES[i];
    const cmd = c?.command ?? '';
    const desc = c?.plainEnglish ?? '';
    const when = c?.whenToUseInCtf ?? '';
    const cat = c?.category ?? '';

    index.push({
      kind: 'cheat',
      id: `cheat-${i}-${cmd}`,
      title: cmd,
      stage: `Cheat Sheet · ${cat}`,
      snippet: `${desc}${when ? ` (${when})` : ''}`,
      textLower: `${cmd} ${cat} ${desc} ${when}`.toLowerCase(),
      headingsLower: `${cmd} ${cat}`.toLowerCase(),
      target: {
        cheatCommand: cmd,
        cheatDescription: desc,
        cheatWhenToUse: when,
        cheatCategory: cat
      }
    });
  }

  cachedIndex = index;
  return cachedIndex;
}

function buildContextualSnippet(entry: SearchIndexEntry, words: string[]): string {
  // For glossary and cheat sheet entries, keep their clean 1-sentence definition / description
  if (entry.kind === 'glossary' || entry.kind === 'cheat') {
    return entry.snippet;
  }

  const baseLower = entry.snippet.toLowerCase();
  if (words.some((w) => baseLower.includes(w))) {
    return entry.snippet;
  }

  // Otherwise locate the first query word in textLower and show a snippet window around it
  for (const w of words) {
    const idx = entry.textLower.indexOf(w);
    if (idx !== -1) {
      const start = Math.max(0, idx - 55);
      const end = Math.min(entry.textLower.length, idx + 125);
      const excerpt = entry.textLower.slice(start, end).trim();
      return `${start > 0 ? '...' : ''}${excerpt}${end < entry.textLower.length ? '...' : ''}`;
    }
  }

  return entry.snippet;
}

export interface SearchResultItem extends SearchIndexEntry {
  score: number;
  displaySnippet: string;
}

export interface GroupedSearchResults {
  all: SearchResultItem[];
  modules: SearchResultItem[];
  glossary: SearchResultItem[];
  cheats: SearchResultItem[];
}

export function searchAcademy(rawQuery: string): GroupedSearchResults {
  const index = getSearchIndex();
  const words = rawQuery
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return { all: [], modules: [], glossary: [], cheats: [] };
  }

  const scored: SearchResultItem[] = [];

  for (const entry of index) {
    const titleLower = entry.title.toLowerCase();
    let matchesAll = true;
    let totalScore = 0;

    for (const word of words) {
      if (!entry.textLower.includes(word)) {
        matchesAll = false;
        break;
      }

      // Score: title match > heading > body (including prefix matching)
      if (titleLower === word || titleLower.startsWith(word)) {
        totalScore += 120;
      } else if (titleLower.includes(` ${word}`) || titleLower.includes(word)) {
        totalScore += 80;
      } else if (entry.headingsLower.includes(word)) {
        totalScore += 35;
      } else {
        totalScore += 10;
      }
    }

    if (matchesAll) {
      scored.push({
        ...entry,
        score: totalScore,
        displaySnippet: buildContextualSnippet(entry, words)
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const top30 = scored.slice(0, 30);

  const modules = top30.filter((r) => r.kind === 'module');
  const glossary = top30.filter((r) => r.kind === 'glossary');
  const cheats = top30.filter((r) => r.kind === 'cheat');

  // Order `all` to match the visual grouping order (Lessons -> Glossary -> Cheat Sheet) for keyboard arrow navigation
  const orderedAll = [...modules, ...glossary, ...cheats];

  return {
    all: orderedAll,
    modules,
    glossary,
    cheats
  };
}
