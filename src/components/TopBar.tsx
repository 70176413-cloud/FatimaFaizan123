import { Volume2, VolumeX } from 'lucide-react';
import { WIFE_NAME } from '../utils/letterContent';

export type ActiveTab = 'letter' | 'dua' | 'cake' | 'jar';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'letter', label: 'The Letter' },
  { id: 'dua', label: 'Our Dua' },
  { id: 'cake', label: 'Make a Wish' },
  { id: 'jar', label: 'Love Jar' },
];

export default function TopBar({
  activeTab,
  onSelectTab,
  isMusicPlaying,
  onToggleMusic,
}: TopBarProps) {
  return (
    <header className="w-full border-b border-[#FFF9F2]/15 bg-[#14080C]/75 backdrop-blur-md md:sticky md:top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title (single text element) */}
        <button
          type="button"
          onClick={() => onSelectTab('letter')}
          className="font-display text-xl font-semibold text-[#FFFDF9] tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] rounded"
        >
          For {WIFE_NAME}
        </button>

        {/* Zone 2: 4 single-line nav links on desktop */}
        <nav aria-label="Birthday keepsake sections" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] px-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] ${
                  isActive
                    ? 'border-[#F0CFA0] text-[#F0CFA0]'
                    : 'border-transparent text-[#E6D4D7] hover:text-[#FFFDF9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Music Play/Pause across the whole app) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className="min-h-[40px] md:min-h-[44px] px-4 py-2 rounded-lg bg-[#8C1D35] hover:bg-[#A3243F] active:scale-[0.98] text-[#FFFDF9] border border-[#F0CFA0]/30 text-xs sm:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14080C]"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#F0CFA0] shrink-0" />
                <span>Music On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#FFD6DE] shrink-0" />
                <span>Play Song</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
