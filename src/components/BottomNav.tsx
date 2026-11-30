import { Cake, Heart, Mail, Sparkles } from 'lucide-react';
import type { ActiveTab } from './TopBar';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const MOBILE_TABS: { id: ActiveTab; label: string; icon: typeof Mail }[] = [
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'dua', label: 'Our Dua', icon: Heart },
  { id: 'cake', label: 'Wish', icon: Cake },
  { id: 'jar', label: 'Love Jar', icon: Sparkles },
];

export default function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#14080C]/88 backdrop-blur-md border-t border-[#FFF9F2]/15"
    >
      <div className="grid grid-cols-4 items-center h-16 px-1">
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] w-full flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] ${
                isActive ? 'text-[#F0CFA0]' : 'text-[#D8C4C7] hover:text-[#FFFDF9]'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap shrink-0">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
