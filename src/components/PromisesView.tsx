import { ChevronDown, Heart } from 'lucide-react';
import { PROMISE_CARDS, WIFE_NAME } from '../utils/letterContent';

interface PromisesViewProps {
  revealedIds: string[];
  onToggleReveal: (id: string) => void;
}

export default function PromisesView({ revealedIds, onToggleReveal }: PromisesViewProps) {
  const revealedCount = revealedIds.length;

  return (
    <section className="space-y-8 animate-fade-up">
      {/* Editorial Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#FFF9F2]/18">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0] mb-2">
            Prayers &amp; Vows · For {WIFE_NAME}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFDF9]">
            Hamari Dua &amp; Promises
          </h1>
          <p className="font-serif text-base text-[#E6D4D7] mt-2 max-w-2xl leading-relaxed">
            Every prayer I whispered in your birthday letter, kept here so you can open each one
            whenever you want a reminder of how deeply you are loved.
          </p>
        </div>

        <div className="text-sm text-[#F0CFA0] tabular-nums whitespace-nowrap shrink-0">
          {revealedCount} of {PROMISE_CARDS.length} opened
        </div>
      </div>

      {/* 2x2 Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROMISE_CARDS.map((item) => {
          const isRevealed = revealedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-2xl border backdrop-blur-md transition-colors ${
                isRevealed
                  ? 'bg-[#1B0B10]/80 border-[#F0CFA0]/45 shadow-lg'
                  : 'bg-[#16090D]/68 border-[#FFF9F2]/18 hover:border-[#F0CFA0]/35'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleReveal(item.id)}
                aria-expanded={isRevealed}
                className="w-full text-left p-6 sm:p-8 flex flex-col gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] rounded-2xl"
              >
                <div className="flex items-center justify-between gap-4 w-full">
                  <span className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0] tabular-nums">
                    {item.number} · Keepsake Vow
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#FFD6DE] transition-transform duration-200 shrink-0 ${
                      isRevealed ? 'rotate-180' : ''
                    }`}
                  />
                </div>

                <h2 className="font-display text-2xl font-semibold text-[#FFFDF9]">
                  {item.title}
                </h2>

                <p className="font-serif italic text-base sm:text-lg text-[#FFD6DE] leading-relaxed">
                  &ldquo;{item.urduLine}&rdquo;
                </p>

                {isRevealed ? (
                  <div className="pt-4 mt-1 border-t border-[#FFF9F2]/15 flex items-start gap-3">
                    <Heart className="w-4 h-4 text-[#FFD6DE] fill-current shrink-0 mt-1" />
                    <p className="font-serif text-sm sm:text-base text-[#FBF2EE] leading-relaxed">
                      {item.reflection}
                    </p>
                  </div>
                ) : (
                  <span className="text-xs font-medium text-[#D8C4C7] pt-1">
                    Tap to read my note for you
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
