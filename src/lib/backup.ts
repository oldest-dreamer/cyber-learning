export const STORAGE_KEYS = {
  COMPLETED_LESSONS: 'cyberforge_completed_lessons_v1',
  SOLVED_CODE_ANALYSIS: 'cyberforge_solved_code_analysis_v1',
  COMPLETED_PROJECT_MILESTONES: 'cyberforge_project_milestones_v1',
  PRACTICE_BEST_STREAK: 'cyberforge_practice_best_streak_v1',
  SOLVED_COMMAND_BUILDER: 'cyberforge_solved_cmd_builder_v1',
  FLASHCARD_MASTERY: 'cyberforge_flashcard_mastery_v1',
  EXAM_RESULTS: 'cyberforge_exam_results_v1',
  LEARNER_NAME: 'cyberforge_learner_name_v1',
  TOTAL_XP: 'cyberforge_total_xp_v1',
  SCRATCHPAD: 'cyberforge_scratchpad_v1',
  TECH_MODE: 'cyberforge_tech_mode_v1',
  BOOKMARKS: 'cyberforge.bookmarks',
  RECENT_SEARCHES: 'cyberforge.recentSearches',
  LEITNER: 'cyberforge.leitner',
  LAST_BACKUP_AT: 'cyberforge.lastBackupAt'
} as const;

export const STORAGE_PREFIXES: readonly string[] = [
  'cyberforge.',
  'cyberforge_'
];

const KNOWN_KEY_SET = new Set<string>(Object.values(STORAGE_KEYS));

export function isBackupKey(key: string): boolean {
  if (KNOWN_KEY_SET.has(key)) return true;
  return STORAGE_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function safeGet(key: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function safeRemove(key: string): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

function getAllMatchingStorageKeys(): string[] {
  const keys = new Set<string>();
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const k = window.localStorage.key(i);
        if (k && isBackupKey(k)) {
          keys.add(k);
        }
      }
    }
  } catch {
    // ignore storage iteration errors
  }

  for (const knownKey of KNOWN_KEY_SET) {
    if (safeGet(knownKey) !== null) {
      keys.add(knownKey);
    }
  }

  return Array.from(keys);
}

export interface CyberForgeBackup {
  app: 'CyberForge Academy';
  schemaVersion: number;
  exportedAt: string;
  data: Record<string, string>;
}

export function exportBackup(): CyberForgeBackup {
  const data: Record<string, string> = {};
  const matchingKeys = getAllMatchingStorageKeys();

  for (const key of matchingKeys) {
    const val = safeGet(key);
    if (val !== null) {
      data[key] = val;
    }
  }

  return {
    app: 'CyberForge Academy',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data
  };
}

export function downloadBackup(): string {
  const nowIso = new Date().toISOString();
  safeSet(STORAGE_KEYS.LAST_BACKUP_AT, nowIso);

  const payload = exportBackup();
  payload.exportedAt = nowIso;
  payload.data[STORAGE_KEYS.LAST_BACKUP_AT] = nowIso;

  const datePart = nowIso.slice(0, 10); // YYYY-MM-DD
  const filename = `cyberforge-backup-${datePart}.json`;
  const jsonText = JSON.stringify(payload, null, 2);

  try {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch {
    // ignore download errors in restricted environments
  }

  return nowIso;
}

export interface ParseBackupResult {
  ok: boolean;
  errors: string[];
  backup: CyberForgeBackup | null;
}

const MAX_BACKUP_BYTES = 2 * 1024 * 1024; // 2 MB

export function parseBackup(text: string): ParseBackupResult {
  const errors: string[] = [];

  if (typeof text !== 'string' || text.trim().length === 0) {
    return {
      ok: false,
      errors: ['The selected file is empty. Please choose a valid CyberForge backup JSON file.'],
      backup: null
    };
  }

  const byteSize = new Blob([text]).size;
  if (byteSize > MAX_BACKUP_BYTES) {
    return {
      ok: false,
      errors: ['The backup file is larger than the 2 MB safety limit.'],
      backup: null
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return {
      ok: false,
      errors: ['This file is not valid JSON. Make sure you selected an unmodified .json backup file.'],
      backup: null
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      errors: ['The backup file structure is invalid (expected a top-level JSON object).'],
      backup: null
    };
  }

  const record = parsed as Record<string, unknown>;

  if (record.app !== 'CyberForge Academy') {
    errors.push(
      'App name does not match "CyberForge Academy". This file may belong to a different application.'
    );
  }

  if (typeof record.schemaVersion !== 'number' || !Number.isFinite(record.schemaVersion)) {
    errors.push('The backup file is missing a numeric schemaVersion.');
  } else if (record.schemaVersion > 1) {
    errors.push(
      `This backup uses schemaVersion ${record.schemaVersion}, which is newer than this version of CyberForge Academy (schemaVersion 1).`
    );
  } else if (record.schemaVersion < 1) {
    errors.push('The backup schemaVersion must be 1.');
  }

  if (!record.data || typeof record.data !== 'object' || Array.isArray(record.data)) {
    errors.push('The backup file is missing a valid "data" object.');
  } else {
    const dataObj = record.data as Record<string, unknown>;
    for (const [k, v] of Object.entries(dataObj)) {
      if (!isBackupKey(k)) {
        errors.push(`Unrecognized storage key "${k}" is not allowed in a CyberForge backup.`);
      }
      if (typeof v !== 'string') {
        errors.push(`The value for key "${k}" must be a string.`);
      }
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors, backup: null };
  }

  const validBackup: CyberForgeBackup = {
    app: 'CyberForge Academy',
    schemaVersion: record.schemaVersion as number,
    exportedAt:
      typeof record.exportedAt === 'string' ? record.exportedAt : new Date().toISOString(),
    data: record.data as Record<string, string>
  };

  return {
    ok: true,
    errors: [],
    backup: validBackup
  };
}

export function resetProgress(): void {
  const matchingKeys = getAllMatchingStorageKeys();
  for (const key of matchingKeys) {
    safeRemove(key);
  }
}

export function applyBackup(backup: CyberForgeBackup): void {
  resetProgress();
  for (const [key, value] of Object.entries(backup.data)) {
    if (isBackupKey(key) && typeof value === 'string') {
      safeSet(key, value);
    }
  }
}

export function shouldShowBackupReminderDot(hasSavedProgress: boolean): boolean {
  if (!hasSavedProgress) return false;
  const lastBackup = safeGet(STORAGE_KEYS.LAST_BACKUP_AT);
  if (!lastBackup) return true;
  const timestamp = Date.parse(lastBackup);
  if (Number.isNaN(timestamp)) return true;
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  return Date.now() - timestamp > sevenDaysMs;
}
