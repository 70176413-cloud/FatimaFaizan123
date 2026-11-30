import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_NOTES, type LoveNoteItem, WIFE_NAME } from '../utils/letterContent';
import { pickNextLoveNote } from '../utils/keepsakeLogic';

interface LoveJarViewProps {
  openedNoteIds: string[];
  onNoteOpened: (nextOpenedIds: string[]) => void;
}

export default function LoveJarView({ openedNoteIds, onNoteOpened }: LoveJarViewProps) {
  const [activeNote, setActiveNote] = useState<LoveNoteItem | null>(() => {
    if (openedNoteIds.length === 0) {
      return null;
    }
    const lastId = openedNoteIds[openedNoteIds.length - 1];
    return LOVE_NOTES.find((n) => n.id === lastId) ?? null;
  });

  const handleDrawNote = () => {
    const result = pickNextLoveNote(LOVE_NOTES, openedNoteIds);
    setActiveNote(result.note);
    onNoteOpened(result.nextOpenedIds);
  };

  const discoveredNotes = LOVE_NOTES.filter((n) => openedNoteIds.includes(n.id));

  return (
    <section className="space-y-10 animate-fade-up">
      {/* Top Spotlight: Draw a Note */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#16090D]/72 backdrop-blur-md border border-[#F0CFA0]/25 rounded-2xl p-6 sm:p-10 shadow-lg">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0]">
            Jar of Pyar · For {WIFE_NAME}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFDF9]">
            Little Notes From My Heart
          </h1>
          <p className="font-serif text-base text-[#E6D4D7] leading-relaxed">
            Every sweet name I call you holds a promise. Tap below to pick a note whenever you
            want to smile.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleDrawNote}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[#8C1D35] hover:bg-[#A3243F] active:scale-[0.98] text-[#FFFDF9] border border-[#F0CFA0]/35 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{activeNote ? 'Pick Another Note' : 'Pick a Love Note'}</span>
            </button>

            <span className="text-xs text-[#F0CFA0] tabular-nums">
              {openedNoteIds.length} of {LOVE_NOTES.length} discovered
            </span>
          </div>
        </div>

        {/* Active Drawn Note Card */}
        <div className="lg:col-span-7">
          {activeNote ? (
            <div
              key={activeNote.id}
              className="rounded-2xl border border-[#F0CFA0]/35 bg-[#231016]/85 p-7 sm:p-9 text-center animate-fade-up"
            >
              <div className="flex items-center justify-center gap-2 text-xs font-medium tracking-widest uppercase text-[#F0CFA0] mb-3">
                <Heart className="w-3.5 h-3.5 text-[#FFD6DE] fill-current" />
                <span>{activeNote.tag}</span>
              </div>
              <h2 className="font-display italic text-2xl sm:text-3xl text-[#FFD6DE] mb-3">
                {activeNote.endearment}
              </h2>
              <p className="font-serif text-base sm:text-lg text-[#FFFDF9] leading-relaxed max-w-lg mx-auto">
                &ldquo;{activeNote.message}&rdquo;
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#F0CFA0]/35 bg-[#1D0C12]/65 p-8 sm:p-10 text-center">
              <Heart className="w-8 h-8 text-[#FFD6DE]/80 mx-auto mb-3" />
              <p className="font-display text-xl text-[#FFFDF9]">
                {LOVE_NOTES.length} notes waiting inside for you
              </p>
              <p className="font-serif text-sm text-[#E6D4D7] mt-1.5">
                Tap &ldquo;Pick a Love Note&rdquo; to open your first one.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Discovered Notes Collection */}
      {discoveredNotes.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#FFF9F2]/18 pb-3">
            <h2 className="font-display text-xl font-semibold text-[#FFFDF9]">
              Notes You Have Opened
            </h2>
            <span className="text-xs text-[#F0CFA0] tabular-nums">
              {discoveredNotes.length} saved
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {discoveredNotes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNote(item)}
                className={`text-left rounded-xl border p-5 backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] ${
                  activeNote?.id === item.id
                    ? 'bg-[#231016]/85 border-[#F0CFA0]/55'
                    : 'bg-[#16090D]/68 border-[#FFF9F2]/18 hover:bg-[#231016]/75'
                }`}
              >
                <p className="text-xs font-medium text-[#F0CFA0] mb-1">{item.tag}</p>
                <p className="font-display text-lg text-[#FFFDF9] mb-1.5">
                  {item.endearment}
                </p>
                <p className="font-serif text-xs text-[#E6D4D7] line-clamp-2 leading-relaxed">
                  {item.message}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
