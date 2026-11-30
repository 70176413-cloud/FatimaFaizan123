import { useEffect, useState } from 'react';

interface PetalItem {
  id: number;
  leftPercent: number;
  delaySeconds: number;
  durationSeconds: number;
  driftPx: number;
  spinDeg: number;
  sizePx: number;
  variant: 'crimson' | 'blush' | 'gold';
}

interface PetalShowerProps {
  burstKey: number;
}

const PETAL_COLORS: Record<PetalItem['variant'], string> = {
  crimson: '#8C1D35',
  blush: '#C86D7E',
  gold: '#C59B5F',
};

function generatePetals(seed: number): PetalItem[] {
  const variants: PetalItem['variant'][] = ['crimson', 'blush', 'crimson', 'gold', 'blush'];
  return Array.from({ length: 24 }, (_, idx) => {
    const pseudo = ((seed * 31 + idx * 17) % 97) / 97;
    const pseudo2 = ((seed * 19 + idx * 29) % 89) / 89;
    return {
      id: seed * 100 + idx,
      leftPercent: 4 + ((idx * 4.1 + pseudo * 8) % 92),
      delaySeconds: Number((pseudo * 1.4).toFixed(2)),
      durationSeconds: Number((4.5 + pseudo2 * 3.2).toFixed(2)),
      driftPx: Math.round((pseudo - 0.5) * 110),
      spinDeg: Math.round(180 + pseudo2 * 240),
      sizePx: Math.round(12 + pseudo * 10),
      variant: variants[idx % variants.length],
    };
  });
}

export default function PetalShower({ burstKey }: PetalShowerProps) {
  const [activeBurst, setActiveBurst] = useState<{ key: number; petals: PetalItem[] } | null>(null);

  useEffect(() => {
    if (burstKey <= 0) {
      return;
    }
    const petals = generatePetals(burstKey);
    setActiveBurst({ key: burstKey, petals });

    const timer = window.setTimeout(() => {
      setActiveBurst((current) => (current?.key === burstKey ? null : current));
    }, 8200);

    return () => window.clearTimeout(timer);
  }, [burstKey]);

  if (!activeBurst) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      data-testid="petal-shower"
    >
      {activeBurst.petals.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-fall absolute -top-8 block"
          style={
            {
              left: `${petal.leftPercent}%`,
              animationDelay: `${petal.delaySeconds}s`,
              '--petal-duration': `${petal.durationSeconds}s`,
              '--petal-drift': `${petal.driftPx}px`,
              '--petal-spin': `${petal.spinDeg}deg`,
            } as React.CSSProperties
          }
        >
          {petal.variant === 'gold' ? (
            <svg
              width={petal.sizePx * 0.75}
              height={petal.sizePx * 0.75}
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
                fill={PETAL_COLORS.gold}
                fillOpacity="0.85"
              />
            </svg>
          ) : (
            <svg
              width={petal.sizePx}
              height={petal.sizePx * 1.2}
              viewBox="0 0 20 24"
              fill="none"
            >
              <path
                d="M10 1C15 5 19 10.5 18 16.5C17.2 21 13.5 23 10 23C6.5 23 2.8 21 2 16.5C1 10.5 5 5 10 1Z"
                fill={PETAL_COLORS[petal.variant]}
                fillOpacity="0.88"
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
