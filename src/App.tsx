import { useCallback, useEffect, useMemo, useState } from 'react';
import BirthdayCakeView from './components/BirthdayCakeView';
import BirthdayLetterView from './components/BirthdayLetterView';
import BottomNav from './components/BottomNav';
import FatimaBackdrop from './components/FatimaBackdrop';
import LoveJarView from './components/LoveJarView';
import OpeningLyricIntro from './components/OpeningLyricIntro';
import PetalShower from './components/PetalShower';
import PromisesView from './components/PromisesView';
import TopBar, { type ActiveTab } from './components/TopBar';
import {
  type KeepsakePersistedState,
  loadPersistedState,
  savePersistedState,
} from './utils/keepsakeLogic';
import { WIFE_NAME } from './utils/letterContent';
import { createSongController } from './utils/romanticAudio';

function getInitialOpenedState(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(getInitialOpenedState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('letter');
  const [burstKey, setBurstKey] = useState<number>(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [persisted, setPersisted] = useState<KeepsakePersistedState>(() =>
    loadPersistedState(typeof window !== 'undefined' ? window.localStorage : null),
  );

  // Persistent song controller so audio starts in sync during the intro and continues uninterrupted across all views.
  const songController = useMemo(() => createSongController('/song.mp3'), []);

  useEffect(() => {
    return () => {
      songController.destroy();
    };
  }, [songController]);

  useEffect(() => {
    savePersistedState(typeof window !== 'undefined' ? window.localStorage : null, persisted);
  }, [persisted]);

  const triggerPetals = useCallback(() => {
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleStartChorus = useCallback(async (offsetSec?: number) => {
    const started = await songController.startFromChorus(offsetSec);
    setIsMusicPlaying(started);
    return started;
  }, [songController]);

  const handleToggleMusic = useCallback(async () => {
    if (songController.isPlaying()) {
      songController.pause();
      setIsMusicPlaying(false);
    } else {
      const started = await songController.resumeOrPlay();
      setIsMusicPlaying(started);
    }
  }, [songController]);

  const handleCompleteIntro = useCallback(() => {
    setIsIntroComplete(true);
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setActiveTab('letter');
    setIsIntroComplete(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePromise = (id: string) => {
    setPersisted((prev) => {
      const exists = prev.revealedPromiseIds.includes(id);
      return {
        ...prev,
        revealedPromiseIds: exists
          ? prev.revealedPromiseIds.filter((item) => item !== id)
          : [...prev.revealedPromiseIds, id],
      };
    });
  };

  const handleNoteOpened = (nextOpenedIds: string[]) => {
    setPersisted((prev) => ({
      ...prev,
      openedNoteIds: nextOpenedIds,
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#14080C] text-[#FFFDF9] overflow-x-hidden">
      {/* Shared Fatima Fairy-Lights Background Across Intro & All App Views */}
      <FatimaBackdrop mode={isIntroComplete ? 'reading' : 'intro'} />

      <PetalShower burstKey={burstKey} />

      {!isIntroComplete ? (
        <OpeningLyricIntro
          songController={songController}
          isMusicPlaying={isMusicPlaying}
          onStartChorus={handleStartChorus}
          onToggleMusic={handleToggleMusic}
          onComplete={handleCompleteIntro}
          onTriggerPetals={triggerPetals}
        />
      ) : (
        <div className="relative z-10 min-h-screen flex flex-col">
          <TopBar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={() => void handleToggleMusic()}
          />

          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 md:pb-14">
            {activeTab === 'letter' && (
              <BirthdayLetterView
                onReplayPetals={triggerPetals}
                onReplayIntro={handleReplayIntro}
              />
            )}

            {activeTab === 'dua' && (
              <PromisesView
                revealedIds={persisted.revealedPromiseIds}
                onToggleReveal={handleTogglePromise}
              />
            )}

            {activeTab === 'cake' && <BirthdayCakeView onCelebrate={triggerPetals} />}

            {activeTab === 'jar' && (
              <LoveJarView
                openedNoteIds={persisted.openedNoteIds}
                onNoteOpened={handleNoteOpened}
              />
            )}
          </main>

          <footer className="border-t border-[#FFF9F2]/15 py-6 px-4 text-center text-xs text-[#E6D4D7] pb-24 md:pb-6 flex items-center justify-center gap-2 flex-wrap">
            <span>Written with all my heart for {WIFE_NAME}</span>
            <span aria-hidden="true">·</span>
            <span>Ameeeen Sum Ameenn</span>
          </footer>

          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
        </div>
      )}
    </div>
  );
}
