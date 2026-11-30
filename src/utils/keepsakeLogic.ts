import type { LoveNoteItem } from './letterContent';

export interface KeepsakePersistedState {
  loveCount: number;
  openedNoteIds: string[];
  revealedPromiseIds: string[];
}

export const DEFAULT_PERSISTED_STATE: KeepsakePersistedState = {
  loveCount: 0,
  openedNoteIds: [],
  revealedPromiseIds: [],
};

export const STORAGE_KEY = 'fatima_birthday_keepsake_v1';

export function pickNextLoveNote(
  notes: readonly LoveNoteItem[],
  openedIds: readonly string[],
  randomFn: () => number = Math.random,
): { note: LoveNoteItem; nextOpenedIds: string[]; cycleReset: boolean } {
  if (notes.length === 0) {
    throw new Error('Cannot pick a love note from an empty collection.');
  }

  const unopened = notes.filter((n) => !openedIds.includes(n.id));
  const cycleReset = unopened.length === 0;
  const pool = cycleReset ? notes : unopened;
  const rawIndex = Math.floor(randomFn() * pool.length);
  const safeIndex = Math.max(0, Math.min(pool.length - 1, rawIndex));
  const chosen = pool[safeIndex];

  const nextOpenedIds = cycleReset
    ? [chosen.id]
    : Array.from(new Set([...openedIds, chosen.id]));

  return {
    note: chosen,
    nextOpenedIds,
    cycleReset,
  };
}

export function createInitialCandles(count = 5): boolean[] {
  return Array.from({ length: Math.max(1, count) }, () => true);
}

export function toggleSingleCandle(candles: readonly boolean[], index: number): boolean[] {
  if (index < 0 || index >= candles.length) {
    return [...candles];
  }
  return candles.map((lit, idx) => (idx === index ? !lit : lit));
}

export function blowOutAllCandles(candles: readonly boolean[]): boolean[] {
  return candles.map(() => false);
}

export function relightAllCandles(candles: readonly boolean[]): boolean[] {
  return candles.map(() => true);
}

export function areAllCandlesBlown(candles: readonly boolean[]): boolean {
  return candles.length > 0 && candles.every((lit) => !lit);
}

export function countLitCandles(candles: readonly boolean[]): number {
  return candles.filter(Boolean).length;
}

export function loadPersistedState(
  storage: Pick<Storage, 'getItem'> | null | undefined,
): KeepsakePersistedState {
  if (!storage) {
    return { ...DEFAULT_PERSISTED_STATE };
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PERSISTED_STATE };
    }
    const parsed = JSON.parse(raw) as Partial<KeepsakePersistedState>;
    return {
      loveCount:
        typeof parsed.loveCount === 'number' && Number.isFinite(parsed.loveCount) && parsed.loveCount >= 0
          ? Math.floor(parsed.loveCount)
          : 0,
      openedNoteIds: Array.isArray(parsed.openedNoteIds)
        ? parsed.openedNoteIds.filter((id): id is string => typeof id === 'string')
        : [],
      revealedPromiseIds: Array.isArray(parsed.revealedPromiseIds)
        ? parsed.revealedPromiseIds.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return { ...DEFAULT_PERSISTED_STATE };
  }
}

export function savePersistedState(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  state: KeepsakePersistedState,
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully.
  }
}
