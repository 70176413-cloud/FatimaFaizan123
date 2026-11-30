import { useState } from 'react';
import { Heart, Play, Sparkles } from 'lucide-react';
import {
  FORMATTED_STANZAS,
  IMAGE_ASSETS,
  WIFE_NAME,
} from '../utils/letterContent';

interface BirthdayLetterViewProps {
  onReplayPetals: () => void;
  onReplayIntro: () => void;
}

export default function BirthdayLetterView({
  onReplayPetals,
  onReplayIntro,
}: BirthdayLetterViewProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start animate-fade-up">
      {/* Left/Main Column: Translucent Candlelit Letter Floating Over Fatima's Shared Background */}
      <article className="lg:col-span-7 xl:col-span-8 bg-[#16090D]/68 backdrop-blur-md text-[#FFF9F2] border border-[#F0CFA0]/25 rounded-2xl shadow-lg p-6 sm:p-10">
        {/* Clean unboxed editorial header */}
        <div className="pb-6 border-b border-[#FFF9F2]/18">
          <p className="text-xs font-medium tracking-widest uppercase text-[#F0CFA0] mb-1.5">
            A Birthday Letter · For {WIFE_NAME}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFDF9] leading-tight">
            Meri Pyari Si Jaan
          </h1>
        </div>

        {/* Celebratory greeting ribbon */}
        <div className="py-5 border-b border-[#FFF9F2]/15">
          <p className="font-display italic text-xl sm:text-2xl text-[#FFD6DE] leading-snug">
            Happyyy Birthdayyy Tooo Youuu, Meri Pyari Si Jaan!
          </p>
        </div>

        {/* Formatted Letter Stanzas */}
        <div className="py-8 space-y-8 max-w-prose">
          {FORMATTED_STANZAS.map((stanza, index) => (
            <section key={stanza.id} aria-labelledby={`heading-${stanza.id}`}>
              <h2
                id={`heading-${stanza.id}`}
                className="text-xs font-semibold tracking-widest uppercase text-[#F0CFA0] mb-3"
              >
                {stanza.chapter}
              </h2>

              <div className="space-y-4">
                {stanza.lines.map((line, lineIdx) => {
                  const isDropCap = index === 0 && lineIdx === 0;
                  const isDua = stanza.emphasis === 'dua';
                  const isFinale = stanza.emphasis === 'finale';

                  return (
                    <p
                      key={lineIdx}
                      className={`font-serif leading-[1.82] tracking-[0.01em] ${
                        isFinale
                          ? 'text-xl sm:text-2xl italic text-[#FFD6DE] font-semibold'
                          : isDua
                            ? 'text-base sm:text-[17px] text-[#FFFDF9] font-medium'
                            : 'text-base sm:text-[17px] text-[#FBF2EE]'
                      } ${
                        isDropCap
                          ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-[#FFD6DE] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                          : ''
                      }`}
                    >
                      {line}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Signature & Celebration Actions */}
        <footer className="pt-6 border-t border-[#FFF9F2]/18 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="font-display italic text-2xl text-[#FFFDF9]">Always Yours</p>
            <p className="text-xs text-[#E6D4D7] mt-1">
              Written for {WIFE_NAME} · With All My Love
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayPetals}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8C1D35] hover:bg-[#A3243F] active:scale-[0.98] text-[#FFFDF9] text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all border border-[#F0CFA0]/35 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#16090D]"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Shower Petals</span>
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFF9F2]/10 hover:bg-[#FFF9F2]/20 border border-[#FFF9F2]/25 text-[#FFFDF9] text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0CFA0]"
            >
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>Replay Intro</span>
            </button>
          </div>
        </footer>
      </article>

      {/* Right/Below Column: Meri Begum · Hamesha Ka Sath with Fatima's Photo */}
      <aside className="lg:col-span-5 xl:col-span-4">
        <figure className="overflow-hidden rounded-2xl border border-[#F0CFA0]/25 bg-[#16090D]/72 backdrop-blur-md shadow-lg">
          {!portraitFailed ? (
            <img
              src={IMAGE_ASSETS.fatimaPortrait}
              alt="Fatima smiling under warm fairy lights"
              referrerPolicy="no-referrer"
              onError={() => setPortraitFailed(true)}
              className="w-full aspect-[3/4] object-cover object-top block"
            />
          ) : (
            <div className="w-full aspect-[3/4] bg-[#241016] flex flex-col items-center justify-center p-8 text-center">
              <Heart className="w-9 h-9 text-[#FFD6DE] mb-3" />
              <p className="font-display italic text-xl text-[#FFFDF9]">
                Meri Jaan {WIFE_NAME}
              </p>
            </div>
          )}
          <figcaption className="p-5 border-t border-[#FFF9F2]/15">
            <p className="font-display text-lg text-[#FFFDF9]">
              Meri Begum · Hamesha Ka Sath
            </p>
            <p className="font-serif text-sm text-[#E6D4D7] mt-1.5 leading-relaxed">
              &ldquo;Ham asa hi zindagi ki sari birthdays sath ma manaye aur hamesha khush raha.&rdquo;
            </p>
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
