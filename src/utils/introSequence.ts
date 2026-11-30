export type IntroStageKind = 'greeting' | 'lyrics' | 'finale';

export interface IntroStep {
  id: string;
  kind: IntroStageKind;
  durationMs: number;
  startSec: number;
  endSec: number;
  lyricIndex?: number;
}

// public/song.mp3 is trimmed to the exact 60-second (1 minute) chorus loop (0.0s - 60.0s) and repeats cleanly:
// 0.0s - 3.7s: Soft humming lead-in ("De na na na... haaa na na...")
// 3.7s - 7.8s: "Tujhe jo dekhun to dekhun na kisi ko"
// 7.8s - 11.9s: "Shayad mohabbat kehte hain isi ko"
// 11.9s - 15.8s: "Hua na pehle jo abhi ho raha hai"
// 15.8s - 20.0s: "Tera zikar saanson mein ho raha hai"
// 20.0s - 24.0s: Finale ("Happiestt Birthday, Meri Pyarii Sii Jann") -> opens letter while 60s loop repeats
export const SONG_START_SECONDS = 0;
export const SONG_INTRO_END_SECONDS = 24.0;
export const SONG_LOOP_DURATION_SECONDS = 60.0;

export function wrapLoopOffset(offsetSec: number): number {
  if (!Number.isFinite(offsetSec) || offsetSec <= 0) {
    return 0;
  }
  return offsetSec % SONG_LOOP_DURATION_SECONDS;
}

export const INTRO_GREETING = {
  eyebrow: 'For Meri Jaan Fatima',
  title: 'Happy Birthday',
} as const;

export const INTRO_LYRICS: readonly string[] = [
  'Tujha jo dekho, to dekho na kisi ko',
  'Shayad muhabbat kehta ha isi ko',
  'Howa na pehla jo abhi hora',
  'Tera zikar sanso ma hora ha',
];

export const INTRO_FINALE = {
  eyebrow: 'Aaj Ka Din Sirf Tumhara Ha',
  title: 'Happiestt Birthday, Meri Pyarii Sii Jann',
} as const;

export const INTRO_STEPS: readonly IntroStep[] = [
  { id: 'greeting', kind: 'greeting', durationMs: 3700, startSec: 0, endSec: 3.7 },
  { id: 'lyric-0', kind: 'lyrics', lyricIndex: 0, durationMs: 4100, startSec: 3.7, endSec: 7.8 },
  { id: 'lyric-1', kind: 'lyrics', lyricIndex: 1, durationMs: 4100, startSec: 7.8, endSec: 11.9 },
  { id: 'lyric-2', kind: 'lyrics', lyricIndex: 2, durationMs: 3900, startSec: 11.9, endSec: 15.8 },
  { id: 'lyric-3', kind: 'lyrics', lyricIndex: 3, durationMs: 4200, startSec: 15.8, endSec: 20.0 },
  { id: 'finale', kind: 'finale', durationMs: 4000, startSec: 20.0, endSec: 24.0 },
];

export function getIntroStep(stepIndex: number): IntroStep | null {
  if (stepIndex < 0 || stepIndex >= INTRO_STEPS.length) {
    return null;
  }
  return INTRO_STEPS[stepIndex];
}

export function getNextIntroIndex(currentIndex: number): number | null {
  const next = currentIndex + 1;
  if (next >= INTRO_STEPS.length) {
    return null;
  }
  return next;
}

export function getActiveLyricIndex(step: IntroStep | null): number {
  if (!step || step.kind !== 'lyrics' || typeof step.lyricIndex !== 'number') {
    return -1;
  }
  return step.lyricIndex;
}

export function getIntroStepIndexForAudioTime(audioTimeSec: number): number | null {
  if (audioTimeSec >= SONG_INTRO_END_SECONDS) {
    return null;
  }
  for (let i = INTRO_STEPS.length - 1; i >= 0; i -= 1) {
    if (audioTimeSec >= INTRO_STEPS[i].startSec) {
      return i;
    }
  }
  return 0;
}
