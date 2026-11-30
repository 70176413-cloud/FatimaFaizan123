import {
  SONG_LOOP_DURATION_SECONDS,
  SONG_START_SECONDS,
  wrapLoopOffset,
} from './introSequence';

export interface SongController {
  startFromChorus: (offsetSec?: number) => Promise<boolean>;
  resumeOrPlay: () => Promise<boolean>;
  pause: () => void;
  getCurrentTime: () => number;
  isPlaying: () => boolean;
  onTimeUpdate: (cb: (timeSec: number) => void) => () => void;
  destroy: () => void;
}

export function createSongController(src = '/song.mp3'): SongController {
  const audio = typeof Audio !== 'undefined' ? new Audio(src) : null;
  const listeners = new Set<(timeSec: number) => void>();

  if (audio) {
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.85;
    audio.load();
  }

  const handleTimeUpdate = () => {
    if (!audio) {
      return;
    }
    if (audio.currentTime >= SONG_LOOP_DURATION_SECONDS) {
      audio.currentTime = 0;
    }
    for (const cb of listeners) {
      cb(audio.currentTime);
    }
  };

  if (audio) {
    audio.addEventListener('timeupdate', handleTimeUpdate);
  }

  const startFromChorus = async (offsetSec = SONG_START_SECONDS): Promise<boolean> => {
    if (!audio) {
      return false;
    }
    try {
      const wrappedOffset = wrapLoopOffset(offsetSec);
      if (wrappedOffset > 0 || audio.currentTime > 0.25) {
        audio.currentTime = wrappedOffset;
      }
      await audio.play();
      return true;
    } catch {
      return false;
    }
  };

  const resumeOrPlay = async (): Promise<boolean> => {
    if (!audio) {
      return false;
    }
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  };

  const pause = () => {
    if (!audio) {
      return;
    }
    audio.pause();
  };

  const getCurrentTime = () => (audio ? audio.currentTime : 0);

  const isPlaying = () => Boolean(audio && !audio.paused && !audio.ended);

  const onTimeUpdate = (cb: (timeSec: number) => void) => {
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  };

  const destroy = () => {
    listeners.clear();
    if (audio) {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.pause();
      audio.src = '';
    }
  };

  return {
    startFromChorus,
    resumeOrPlay,
    pause,
    getCurrentTime,
    isPlaying,
    onTimeUpdate,
    destroy,
  };
}
