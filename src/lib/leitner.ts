export type LeitnerBoxNumber = 1 | 2 | 3 | 4 | 5;

export interface LeitnerCardState {
  box: LeitnerBoxNumber;
  nextReviewAt: number;
  streak: number;
  reviews: number;
}

export type LeitnerState = Record<string, LeitnerCardState>;

export const LEITNER_STORAGE_KEY = 'cyberforge.leitner';
const LEGACY_FLASHCARD_MASTERY_KEY = 'cyberforge_flashcard_mastery_v1';

const DAY_MS = 24 * 60 * 60 * 1000;

export const BOX_INTERVAL_DAYS: Record<LeitnerBoxNumber, number> = {
  1: 0,
  2: 1,
  3: 3,
  4: 7,
  5: 14
};

export const BOX_BADGE_LABELS: Record<LeitnerBoxNumber, string> = {
  1: 'Box 1 - Learning',
  2: 'Box 2 - Reviewing (1d)',
  3: 'Box 3 - Familiar (3d)',
  4: 'Box 4 - Strong (7d)',
  5: 'Box 5 - Mastered'
};

export function getCardBox(state: LeitnerState, cardId: string): LeitnerBoxNumber {
  const entry = state[cardId];
  if (!entry || entry.box < 1 || entry.box > 5) return 1;
  return entry.box;
}

export function getNextReviewButtonLabel(currentBox: LeitnerBoxNumber): string {
  const nextBox = (currentBox < 5 ? currentBox + 1 : 5) as LeitnerBoxNumber;
  const days = BOX_INTERVAL_DAYS[nextBox];
  return `Got It -> Box ${nextBox} (${days}d)`;
}

function isValidCardState(val: unknown): val is LeitnerCardState {
  if (!val || typeof val !== 'object') return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.box === 'number' &&
    obj.box >= 1 &&
    obj.box <= 5 &&
    typeof obj.nextReviewAt === 'number' &&
    typeof obj.streak === 'number' &&
    typeof obj.reviews === 'number'
  );
}

function saveLeitnerState(state: LeitnerState): void {
  try {
    localStorage.setItem(LEITNER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors (blocked or quota exceeded)
  }
}

export function getLeitnerState(): LeitnerState {
  const result: LeitnerState = {};

  try {
    const raw = localStorage.getItem(LEITNER_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [cardId, entry] of Object.entries(parsed as Record<string, unknown>)) {
          if (isValidCardState(entry)) {
            result[cardId] = entry;
          }
        }
      }
    }
  } catch {
    // Ignore parse/storage errors
  }

  // Migrate from older mastery key ('cyberforge_flashcard_mastery_v1') if any mastered/review cards are not in Leitner state yet
  try {
    const legacyRaw = localStorage.getItem(LEGACY_FLASHCARD_MASTERY_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (legacyParsed && typeof legacyParsed === 'object' && !Array.isArray(legacyParsed)) {
        let migratedAny = false;
        const now = Date.now();
        for (const [cardId, status] of Object.entries(legacyParsed as Record<string, unknown>)) {
          if (!result[cardId]) {
            if (status === 'mastered') {
              result[cardId] = {
                box: 3,
                nextReviewAt: now + BOX_INTERVAL_DAYS[3] * DAY_MS,
                streak: 2,
                reviews: 1
              };
              migratedAny = true;
            } else if (status === 'review') {
              result[cardId] = {
                box: 1,
                nextReviewAt: 0,
                streak: 0,
                reviews: 1
              };
              migratedAny = true;
            }
          }
        }
        if (migratedAny) {
          saveLeitnerState(result);
        }
      }
    }
  } catch {
    // Ignore legacy migration errors
  }

  return result;
}

export function recordCardReview(cardId: string, known: boolean): LeitnerState {
  const state = getLeitnerState();
  const prev = state[cardId] ?? {
    box: 1 as LeitnerBoxNumber,
    nextReviewAt: 0,
    streak: 0,
    reviews: 0
  };

  const now = Date.now();

  if (known) {
    const nextBox = (prev.box < 5 ? prev.box + 1 : 5) as LeitnerBoxNumber;
    const intervalMs = BOX_INTERVAL_DAYS[nextBox] * DAY_MS;
    state[cardId] = {
      box: nextBox,
      nextReviewAt: now + intervalMs,
      streak: prev.streak + 1,
      reviews: prev.reviews + 1
    };
  } else {
    state[cardId] = {
      box: 1,
      nextReviewAt: 0,
      streak: 0,
      reviews: prev.reviews + 1
    };
  }

  saveLeitnerState(state);
  return state;
}

export function resetLeitnerState(): LeitnerState {
  try {
    localStorage.removeItem(LEITNER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function isCardDueNow(cardId: string, state: LeitnerState, now = Date.now()): boolean {
  const entry = state[cardId];
  if (!entry) return true; // Unseen cards start in Box 1 and are due immediately
  if (entry.box === 1) return true;
  return entry.nextReviewAt <= now;
}

export function getDueCards<
  T extends { id: string; category?: string; number?: number }
>(cards: T[], state: LeitnerState, category?: string): T[] {
  const now = Date.now();
  const pool =
    category && category !== 'All'
      ? cards.filter((c) => c.category === category)
      : cards;

  return pool
    .filter((card) => isCardDueNow(card.id, state, now))
    .sort((a, b) => {
      const entryA = state[a.id];
      const entryB = state[b.id];
      const boxA = entryA?.box ?? 1;
      const boxB = entryB?.box ?? 1;

      // Sort Box 1 first, then lower boxes before higher boxes
      if (boxA !== boxB) {
        return boxA - boxB;
      }

      // Within Box 1, prioritize actively missed cards (reviews > 0) before unseen cards
      const revA = entryA && entryA.reviews > 0 ? 0 : 1;
      const revB = entryB && entryB.reviews > 0 ? 0 : 1;
      if (boxA === 1 && revA !== revB) {
        return revA - revB;
      }

      // Then oldest due first (smallest nextReviewAt)
      const dueA = entryA?.nextReviewAt ?? 0;
      const dueB = entryB?.nextReviewAt ?? 0;
      if (dueA !== dueB) {
        return dueA - dueB;
      }

      return (a.number ?? 0) - (b.number ?? 0);
    });
}

export interface LeitnerBoxCounts {
  boxes: Record<LeitnerBoxNumber, number>;
  box1: number;
  box2: number;
  box3: number;
  box4: number;
  box5: number;
  dueCount: number;
}

export function getBoxCounts<T extends { id: string }>(
  cards: T[],
  state: LeitnerState
): LeitnerBoxCounts {
  const now = Date.now();
  const boxes: Record<LeitnerBoxNumber, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
  };
  let dueCount = 0;

  for (const card of cards) {
    const box = getCardBox(state, card.id);
    boxes[box] += 1;
    if (isCardDueNow(card.id, state, now)) {
      dueCount += 1;
    }
  }

  return {
    boxes,
    box1: boxes[1],
    box2: boxes[2],
    box3: boxes[3],
    box4: boxes[4],
    box5: boxes[5],
    dueCount
  };
}
