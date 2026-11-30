import { useState } from 'react';
import { Heart, MailOpen } from 'lucide-react';
import { IMAGE_ASSETS, WIFE_NAME } from '../utils/letterContent';

interface EnvelopeCoverProps {
  onOpen: () => void;
}

export default function EnvelopeCover({ onOpen }: EnvelopeCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#FAF6F0] text-[#231719] flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Visual Keepsake Frame */}
        <div className="lg:col-span-6 w-full animate-fade-up">
          <figure className="relative overflow-hidden rounded-2xl border border-[#E4D9C8] bg-[#F3ECE1] shadow-sm">
            {!imageFailed ? (
              <img
                src={IMAGE_ASSETS.waxSealBouquet}
                alt="Handcrafted ivory birthday envelope sealed with a crimson rose wax seal beside fresh garden roses"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full aspect-[4/3] object-cover block"
              />
            ) : (
              <div className="w-full aspect-[4/3] bg-[#EFE5D8] flex flex-col items-center justify-center p-8 text-center">
                <Heart className="w-10 h-10 text-[#8C1D35] mb-3" />
                <p className="font-display text-2xl text-[#231719]">For {WIFE_NAME}</p>
              </div>
            )}
            <figcaption className="px-5 py-3.5 border-t border-[#E4D9C8] bg-[#FAF6F0]/95 flex items-center justify-between text-xs text-[#6B575A]">
              <span>A Birthday Keepsake</span>
              <span>Sealed with Love</span>
            </figcaption>
          </figure>
        </div>

        {/* Invitation & Primary CTA */}
        <section className="lg:col-span-6 flex flex-col items-start text-left animate-fade-up">
          <div className="flex items-center gap-2 text-xs font-medium text-[#8C1D35] tracking-wider uppercase mb-3">
            <span>Special Delivery</span>
            <span aria-hidden="true">·</span>
            <span>Birthday Edition</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#231719] leading-[1.15] mb-4">
            Happy Birthday, <span className="italic text-[#8C1D35]">Meri Jaan {WIFE_NAME}</span>
          </h1>

          <p className="font-serif text-base sm:text-lg text-[#4D3A3D] leading-relaxed mb-7 max-w-xl">
            I waited for this day to tell you everything in my heart. Tap the seal below to open
            your birthday letter, our duaa, and a little celebration made only for you.
          </p>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onOpen}
              className="min-h-[48px] px-7 py-3.5 rounded-xl bg-[#8C1D35] hover:bg-[#73152A] active:scale-[0.98] text-[#FAF6F0] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C1D35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MailOpen className="w-4 h-4 shrink-0" />
              <span>Open Your Birthday Letter</span>
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E4D9C8] w-full flex items-center gap-3 text-xs text-[#6B575A]">
            <span>From Your Husband</span>
            <span aria-hidden="true">·</span>
            <span>Always &amp; Forever</span>
          </div>
        </section>
      </div>
    </main>
  );
}
