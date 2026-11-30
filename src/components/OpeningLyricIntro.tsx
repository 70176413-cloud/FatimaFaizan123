import { useEffect, useRef, useState } from 'react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import {
  getActiveLyricIndex,
  getIntroStep,
  getIntroStepIndexForAudioTime,
  getNextIntroIndex,
  INTRO_FINALE,
  INTRO_GREETING,
  INTRO_LYRICS,
  INTRO_STEPS,
} from '../utils/introSequence';
import { WIFE_NAME } from '../utils/letterContent';
import type { SongController } from '../utils/romanticAudio';

interface OpeningLyricIntroProps {
  songController: SongController;
  isMusicPlaying: boolean;
  onStartChorus: (offsetSec?: number) => Promise<boolean>;
  onToggleMusic: () => Promise<void>;
  onComplete: () => void;
  onTriggerPetals: () => void;
}

export default function OpeningLyricIntro({
  songController,
  isMusicPlaying,
  onStartChorus,
  onToggleMusic,
  onComplete,
  onTriggerPetals,
}: OpeningLyricIntroProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [finalePetalsFired, setFinalePetalsFired] = useState(false);
  const introStartTimeRef = useRef<number>(Date.now());

  const currentStep = getIntroStep(stepIndex);
  const activeLyricIndex = getActiveLyricIndex(currentStep);

  // Start song immediately on mount; if browser blocks unmuted autoplay, unlock on first tap anywhere.
  useEffect(() => {
    introStartTimeRef.current = Date.now();
    let cancelled = false;
    let unlocked = false;

    const tryStart = async (useElapsedOffset: boolean) => {
      if (cancelled || unlocked) {
        return;
      }
      const elapsedSec = useElapsedOffset
        ? Math.max(0, (Date.now() - introStartTimeRef.current) / 1000)
        : 0;
      const started = await onStartChorus(elapsedSec);
      if (started) {
        unlocked = true;
      }
    };

    void tryStart(false);

    const handleFirstGesture = () => {
      if (!unlocked) {
        void tryStart(true);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [onStartChorus]);

  // Sync lyrics tightly to audio.currentTime when song is playing.
  useEffect(() => {
    if (!isMusicPlaying) {
      return;
    }
    const unsubscribe = songController.onTimeUpdate((timeSec) => {
      const matched = getIntroStepIndexForAudioTime(timeSec);
      if (matched === null) {
        onComplete();
        return;
      }
      setStepIndex(matched);
    });
    return unsubscribe;
  }, [isMusicPlaying, songController, onComplete]);

  // Fallback timer progression so the intro always flows automatically from frame 1.
  useEffect(() => {
    if (isMusicPlaying || !currentStep) {
      return;
    }
    const timer = window.setTimeout(() => {
      const next = getNextIntroIndex(stepIndex);
      if (next === null) {
        onComplete();
      } else {
        setStepIndex(next);
      }
    }, currentStep.durationMs);

    return () => window.clearTimeout(timer);
  }, [isMusicPlaying, stepIndex, currentStep, onComplete]);

  // Fire rose petals once when finale step arrives.
  useEffect(() => {
    if (currentStep?.kind === 'finale' && !finalePetalsFired) {
      setFinalePetalsFired(true);
      onTriggerPetals();
    }
  }, [currentStep, finalePetalsFired, onTriggerPetals]);

  if (!currentStep) {
    return null;
  }

  const progressPercent = Math.round(((stepIndex + 1) / INTRO_STEPS.length) * 100);

  return (
    <main
      className="relative z-10 min-h-screen w-full text-[#FFFDF9] flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8"
      data-testid="opening-lyric-intro"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 max-w-4xl w-full mx-auto">
        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#F0CFA0] [text-shadow:0_1px_6px_rgba(0,0,0,0.75)] whitespace-nowrap shrink-0">
          <Heart className="w-3.5 h-3.5 text-[#FFD6DE] fill-current shrink-0" />
          <span>For {WIFE_NAME}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void onToggleMusic()}
            aria-pressed={isMusicPlaying}
            className="min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl bg-[#14080C]/55 hover:bg-[#14080C]/75 backdrop-blur-md border border-[#FFF9F2]/25 text-[#FFFDF9] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-[#F0CFA0] shrink-0" />
                <span>Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#FFD6DE] shrink-0" />
                <span>Tap for Sound</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Lower-Center Animated Lyric Stage */}
      <div className="flex-1 flex flex-col justify-end max-w-3xl w-full mx-auto text-center pb-8 sm:pb-12">
        {currentStep.kind === 'greeting' && (
          <div
            key="intro-greeting"
            className="space-y-3 animate-lyric-rise [text-shadow:0_2px_18px_rgba(12,4,7,0.95)]"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#F0CFA0]">
              {INTRO_GREETING.eyebrow}
            </p>
            <h1 className="font-display italic text-5xl sm:text-7xl font-semibold text-[#FFFDF9] leading-tight">
              {INTRO_GREETING.title}
            </h1>
          </div>
        )}

        {currentStep.kind === 'lyrics' && (
          <div
            key="intro-lyrics-stage"
            className="w-full space-y-3 sm:space-y-4 [text-shadow:0_2px_18px_rgba(12,4,7,0.95)]"
            aria-live="polite"
          >
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#F0CFA0] mb-1">
              Dil Ki Baat
            </p>
            <div className="space-y-2.5 sm:space-y-3.5">
              {INTRO_LYRICS.map((line, idx) => {
                if (idx > activeLyricIndex) {
                  return null;
                }
                const isCurrent = idx === activeLyricIndex;
                return (
                  <p
                    key={line}
                    className={`font-display italic transition-all duration-500 animate-lyric-rise leading-snug ${
                      isCurrent
                        ? 'text-2xl sm:text-4xl font-semibold text-[#FFFDF9]'
                        : 'text-base sm:text-xl text-[#FFD6DE]/75'
                    }`}
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        )}

        {currentStep.kind === 'finale' && (
          <div
            key="intro-finale"
            className="space-y-4 animate-lyric-rise [text-shadow:0_2px_20px_rgba(12,4,7,0.95)]"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#F0CFA0]">
              {INTRO_FINALE.eyebrow}
            </p>
            <h1 className="font-display italic text-4xl sm:text-6xl font-semibold text-[#FFD6DE] leading-[1.18]">
              {INTRO_FINALE.title}
            </h1>
          </div>
        )}
      </div>

      {/* Bottom Thin Progress Bar */}
      <div className="max-w-xs w-full mx-auto space-y-2 text-center">
        <div
          className="h-1 w-full rounded-full bg-[#FFF9F2]/25 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Birthday intro progress"
        >
          <div
            className="h-full bg-[#F0CFA0] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-[11px] text-[#F2E3DF]/85 tracking-wide [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">
          Opening your birthday letter...
        </p>
      </div>
    </main>
  );
}
