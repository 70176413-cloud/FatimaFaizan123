import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FORMATTED_STANZAS,
  IMAGE_ASSETS,
  LOVE_NOTES,
  PROMISE_CARDS,
} from './letterContent';
import {
  areAllCandlesBlown,
  blowOutAllCandles,
  countLitCandles,
  createInitialCandles,
  loadPersistedState,
  pickNextLoveNote,
  relightAllCandles,
  savePersistedState,
  toggleSingleCandle,
} from './keepsakeLogic';

test('letter content preserves all core heartfelt phrases and uploaded assets', () => {
  const fullFormatted = FORMATTED_STANZAS.flatMap((s) => s.lines).join(' ').toLowerCase();

  const requiredPhrases = [
    'meri pyari si jaan',
    'zyada wala zyada',
    'meri pyari si zindagi',
    'ladoo raniiii',
    'most amazing person in my life',
    'sab sa khubsorat ehsas',
    'apsa shuru ha, ap pa khatam ha',
    'mera munna ha pyara sa',
    'meri begum',
    'sari birthdays sath ma manaye',
    'ameeeen sum ameenn',
    'i will always love youuuu',
  ];

  for (const phrase of requiredPhrases) {
    assert.ok(fullFormatted.includes(phrase), `Formatted letter missing phrase: ${phrase}`);
  }

  assert.ok(IMAGE_ASSETS.fatimaPortrait.includes('/assets/aistudio/'));
  assert.ok(IMAGE_ASSETS.coupleBackground.includes('/assets/aistudio/'));
  assert.equal(PROMISE_CARDS.length, 4);
  assert.equal(LOVE_NOTES.length, 8);
});

test('pickNextLoveNote selects unopened notes first and resets cleanly after full cycle', () => {
  const sampleNotes = LOVE_NOTES.slice(0, 3);
  const first = pickNextLoveNote(sampleNotes, [], () => 0);
  assert.equal(first.note.id, sampleNotes[0].id);
  assert.equal(first.cycleReset, false);
  assert.deepEqual(first.nextOpenedIds, [sampleNotes[0].id]);

  const second = pickNextLoveNote(sampleNotes, first.nextOpenedIds, () => 0.99);
  assert.equal(second.note.id, sampleNotes[2].id);
  assert.equal(second.cycleReset, false);

  const third = pickNextLoveNote(sampleNotes, second.nextOpenedIds, () => 0);
  assert.equal(third.note.id, sampleNotes[1].id);
  assert.equal(third.cycleReset, false);

  // All 3 opened -> cycle resets
  const fourth = pickNextLoveNote(sampleNotes, third.nextOpenedIds, () => 0);
  assert.equal(fourth.cycleReset, true);
  assert.deepEqual(fourth.nextOpenedIds, [fourth.note.id]);
});

test('candle state transitions work accurately', () => {
  let candles = createInitialCandles(5);
  assert.equal(countLitCandles(candles), 5);
  assert.equal(areAllCandlesBlown(candles), false);

  candles = toggleSingleCandle(candles, 2);
  assert.equal(countLitCandles(candles), 4);
  assert.equal(candles[2], false);

  candles = blowOutAllCandles(candles);
  assert.equal(countLitCandles(candles), 0);
  assert.equal(areAllCandlesBlown(candles), true);

  candles = relightAllCandles(candles);
  assert.equal(countLitCandles(candles), 5);
  assert.equal(areAllCandlesBlown(candles), false);
});

import {
  getActiveLyricIndex,
  getIntroStep,
  getIntroStepIndexForAudioTime,
  getNextIntroIndex,
  INTRO_FINALE,
  INTRO_GREETING,
  INTRO_LYRICS,
  INTRO_STEPS,
  SONG_INTRO_END_SECONDS,
  SONG_LOOP_DURATION_SECONDS,
  SONG_START_SECONDS,
  wrapLoopOffset,
} from './introSequence';

test('persisted state safely handles valid, missing, and corrupted storage values', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => {
      store.set(key, val);
    },
  };

  assert.deepEqual(loadPersistedState(mockStorage), {
    loveCount: 0,
    openedNoteIds: [],
    revealedPromiseIds: [],
  });

  savePersistedState(mockStorage, {
    loveCount: 14,
    openedNoteIds: ['note-1', 'note-3'],
    revealedPromiseIds: ['promise-dua'],
  });

  assert.deepEqual(loadPersistedState(mockStorage), {
    loveCount: 14,
    openedNoteIds: ['note-1', 'note-3'],
    revealedPromiseIds: ['promise-dua'],
  });

  // Corrupted JSON falls back cleanly
  store.set('fatima_birthday_keepsake_v1', '{invalid-json');
  assert.deepEqual(loadPersistedState(mockStorage), {
    loveCount: 0,
    openedNoteIds: [],
    revealedPromiseIds: [],
  });
});

test('introSequence progresses from Happy Birthday through all 4 lyrics to Happiestt Birthday finale and syncs with audio timestamps', () => {
  assert.equal(INTRO_GREETING.title, 'Happy Birthday');
  assert.equal(INTRO_LYRICS.length, 4);
  assert.ok(INTRO_FINALE.title.includes('Happiestt Birthday'));
  assert.equal(INTRO_STEPS.length, 6);

  assert.equal(getIntroStep(0)?.kind, 'greeting');
  assert.equal(getActiveLyricIndex(getIntroStep(0)), -1);

  assert.equal(getIntroStep(1)?.kind, 'lyrics');
  assert.equal(getActiveLyricIndex(getIntroStep(1)), 0);
  assert.equal(getActiveLyricIndex(getIntroStep(4)), 3);

  assert.equal(getIntroStep(5)?.kind, 'finale');
  assert.equal(getNextIntroIndex(5), null);

  // Exact trimmed song.mp3 chorus sync assertions (0.0s - 24.0s)
  assert.equal(getIntroStepIndexForAudioTime(SONG_START_SECONDS), 0);
  assert.equal(getIntroStepIndexForAudioTime(4.0), 1);
  assert.equal(getIntroStepIndexForAudioTime(8.5), 2);
  assert.equal(getIntroStepIndexForAudioTime(12.5), 3);
  assert.equal(getIntroStepIndexForAudioTime(16.5), 4);
  assert.equal(getIntroStepIndexForAudioTime(21.0), 5);
  assert.equal(getIntroStepIndexForAudioTime(SONG_INTRO_END_SECONDS), null);

  // 60-second (1-minute) repeat loop assertions
  assert.equal(SONG_LOOP_DURATION_SECONDS, 60.0);
  assert.equal(wrapLoopOffset(-2), 0);
  assert.equal(wrapLoopOffset(12.5), 12.5);
  assert.equal(wrapLoopOffset(65.0), 5.0);
});
