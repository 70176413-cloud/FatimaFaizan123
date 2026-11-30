import { useState } from 'react';
import { IMAGE_ASSETS } from '../utils/letterContent';

interface FatimaBackdropProps {
  mode: 'intro' | 'reading';
}

export default function FatimaBackdrop({ mode }: FatimaBackdropProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#231016] via-[#180A0E] to-[#12060A]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
      {/* Ambient blurred fill for wide desktop screens */}
      <img
        src={IMAGE_ASSETS.fatimaPortrait}
        alt=""
        referrerPolicy="no-referrer"
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-[50%_38%] blur-2xl scale-110 opacity-50"
      />

      {/* Sharp centered Fatima portrait */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={IMAGE_ASSETS.fatimaPortrait}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full md:max-w-2xl object-cover object-[50%_35%] md:[mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] ${
            mode === 'intro' ? 'animate-ken-burns' : ''
          }`}
        />
      </div>

      {/* Measured dark candlelit scrim: brighter during intro, slightly deeper during reading for effortless legibility */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          mode === 'intro'
            ? 'bg-gradient-to-t from-[#12060A]/92 via-[#12060A]/38 to-[#12060A]/30'
            : 'bg-gradient-to-b from-[#14080C]/68 via-[#14080C]/72 to-[#12060A]/84'
        }`}
      />
    </div>
  );
}
