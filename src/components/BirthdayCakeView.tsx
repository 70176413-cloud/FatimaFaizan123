import { useState } from 'react';
import { RotateCcw, Sparkles, Wind } from 'lucide-react';
import {
  areAllCandlesBlown,
  blowOutAllCandles,
  countLitCandles,
  createInitialCandles,
  relightAllCandles,
  toggleSingleCandle,
} from '../utils/keepsakeLogic';
import { WIFE_NAME } from '../utils/letterContent';

interface BirthdayCakeViewProps {
  onCelebrate: () => void;
}

const CANDLE_X_POSITIONS = [96, 134, 172, 210, 248];

export default function BirthdayCakeView({ onCelebrate }: BirthdayCakeViewProps) {
  const [candles, setCandles] = useState<boolean[]>(() => createInitialCandles(5));
  const allBlown = areAllCandlesBlown(candles);
  const litCount = countLitCandles(candles);

  const handleToggleCandle = (index: number) => {
    const next = toggleSingleCandle(candles, index);
    setCandles(next);
    if (areAllCandlesBlown(next)) {
      onCelebrate();
    }
  };

  const handleBlowAll = () => {
    setCandles((prev) => blowOutAllCandles(prev));
    onCelebrate();
  };

  const handleRelight = () => {
    setCandles((prev) => relightAllCandles(prev));
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fade-up">
      {/* Left: Interactive Candlelight Cake Stage */}
      <div className="lg:col-span-7 bg-[#16090D]/78 backdrop-blur-md border border-[#F0CFA0]/25 text-[#FAF6F0] rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center shadow-lg">
        <div className="text-center mb-6">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0] mb-1">
            {allBlown ? 'Wish Made · Ameen Sum Ameen' : `${litCount} Candles Lit`}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#FFFDF9]">
            {allBlown ? `Happy Birthday, ${WIFE_NAME}` : 'Tap Each Candle or Blow Them Out'}
          </h2>
        </div>

        {/* Custom Multi-Tier Velvet Rose Birthday Cake SVG */}
        <div className="w-full max-w-[340px] mx-auto">
          <svg
            viewBox="0 0 344 270"
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Birthday cake with ${litCount} of 5 candles lit`}
          >
            {/* Ambient warm glow when candles are lit */}
            {litCount > 0 && (
              <ellipse
                cx="172"
                cy="74"
                rx={70 + litCount * 12}
                ry={34 + litCount * 4}
                fill="#E8B968"
                fillOpacity={0.09 + litCount * 0.025}
              />
            )}

            {/* Cake Platter */}
            <ellipse cx="172" cy="242" rx="132" ry="14" fill="#C59B5F" fillOpacity="0.9" />
            <ellipse cx="172" cy="238" rx="124" ry="10" fill="#E3C48E" />

            {/* Bottom Cake Tier */}
            <rect x="64" y="162" width="216" height="74" rx="14" fill="#8C1D35" />
            <path
              d="M64 176 Q86 190 108 176 T152 176 T196 176 T240 176 T280 176 L280 164 Q280 162 276 162 L68 162 Q64 162 64 164 Z"
              fill="#FAF6F0"
            />

            {/* Top Cake Tier */}
            <rect x="86" y="112" width="172" height="52" rx="12" fill="#A62944" />
            <path
              d="M86 124 Q106 138 128 124 T172 124 T216 124 T258 124 L258 114 Q258 112 254 112 L90 112 Q86 112 86 114 Z"
              fill="#FFFDF9"
            />

            {/* Subtle Gold Floral Dots on Cake */}
            {[98, 135, 172, 209, 246].map((cx) => (
              <circle key={cx} cx={cx} cy="204" r="3" fill="#E3C48E" fillOpacity="0.85" />
            ))}

            {/* 5 Interactive Candles */}
            {CANDLE_X_POSITIONS.map((x, idx) => {
              const isLit = candles[idx];
              return (
                <g
                  key={x}
                  onClick={() => handleToggleCandle(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${idx + 1}: ${isLit ? 'lit, tap to blow out' : 'blown out, tap to relight'}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggleCandle(idx);
                    }
                  }}
                >
                  {/* Invisible wide tap area for accessibility */}
                  <rect x={x - 16} y="32" width="32" height="82" fill="transparent" />

                  {/* Candle Stick */}
                  <rect x={x - 5} y="76" width="10" height="38" rx="3" fill="#FAF6F0" />
                  <rect x={x - 5} y="84" width="10" height="4" fill="#D8B57C" fillOpacity="0.65" />
                  <rect x={x - 5} y="96" width="10" height="4" fill="#D8B57C" fillOpacity="0.65" />

                  {/* Wick */}
                  <line x1={x} y1="70" x2={x} y2="76" stroke="#3B2326" strokeWidth="1.8" />

                  {isLit ? (
                    <g className="animate-candle-flicker">
                      <path
                        d={`M${x} 46 C${x + 8} 56 ${x + 7} 68 ${x} 70 C${x - 7} 68 ${x - 8} 56 ${x} 46 Z`}
                        fill="#F4A236"
                      />
                      <path
                        d={`M${x} 53 C${x + 4} 59 ${x + 3.5} 67 ${x} 68 C${x - 3.5} 67 ${x - 4} 59 ${x} 53 Z`}
                        fill="#FFF3C4"
                      />
                    </g>
                  ) : (
                    <g className="animate-smoke-rise">
                      <path
                        d={`M${x} 66 Q${x - 4} 58 ${x + 2} 50 T${x - 2} 36`}
                        stroke="#D8C9B4"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        fill="none"
                        strokeOpacity="0.65"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Individual Candle Quick Buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {candles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleToggleCandle(idx)}
              aria-pressed={!isLit}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] ${
                isLit
                  ? 'bg-[#3A2127] text-[#FFFDF9] hover:bg-[#4D2C34]'
                  : 'bg-[#FFF9F2]/10 text-[#D8C4C7] hover:bg-[#FFF9F2]/20'
              }`}
            >
              Candle {idx + 1} · {isLit ? 'Lit' : 'Out'}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Birthday Wish Controls & Blessing */}
      <div className="lg:col-span-5 bg-[#16090D]/68 backdrop-blur-md border border-[#F0CFA0]/25 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0] mb-2">
            Birthday Ritual · Make a Wish
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFDF9]">
            Close Your Eyes &amp; Make a Wish
          </h1>
          <p className="font-serif text-base text-[#E6D4D7] leading-relaxed mt-3">
            {allBlown
              ? 'May Allah accept every quiet wish in your heart, keep your smile bright, and let us celebrate every birthday ahead together. Ameeeen Sum Ameenn.'
              : 'Make a silent duaa for all the years we will share together, then blow out the candles to start your celebration.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {!allBlown ? (
            <button
              type="button"
              onClick={handleBlowAll}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[#8C1D35] hover:bg-[#A3243F] active:scale-[0.98] text-[#FFFDF9] border border-[#F0CFA0]/35 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
            >
              <Wind className="w-4 h-4 shrink-0" />
              <span>Blow Out All Candles</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onCelebrate}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#8C1D35] hover:bg-[#A3243F] active:scale-[0.98] text-[#FFFDF9] border border-[#F0CFA0]/35 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Shower Petals Again</span>
              </button>

              <button
                type="button"
                onClick={handleRelight}
                className="min-h-[48px] px-5 py-3 rounded-xl border border-[#FFF9F2]/25 bg-[#FFF9F2]/10 hover:bg-[#FFF9F2]/20 text-[#FFFDF9] text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Relight Candles</span>
              </button>
            </>
          )}
        </div>

        {allBlown && (
          <div className="rounded-xl border border-[#F0CFA0]/30 bg-[#241016]/75 p-5">
            <p className="font-display italic text-xl text-[#FFD6DE]">
              &ldquo;Ham asa hi zindagi ki sari birthdays sath ma manaye aur hamesha khush raha.&rdquo;
            </p>
            <p className="text-xs text-[#E6D4D7] mt-2">
              Love youuu soo soo muchhhhh · I will always love youuuu
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
