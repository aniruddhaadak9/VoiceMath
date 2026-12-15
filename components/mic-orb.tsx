'use client';

import { Mic, Square } from 'lucide-react';

import type { ListeningStatus } from '@/hooks/use-speech-recognition';
import { cn } from '@/lib/utils';

const BARS = [0.45, 0.7, 1, 0.8, 0.55, 0.9, 0.65, 1, 0.5, 0.75, 0.4];

export function Waveform({ status, className }: { status: ListeningStatus; className?: string }) {
  const active = status !== 'idle';
  const hearing = status === 'hearing';
  return (
    <div aria-hidden className={cn('flex h-10 items-center justify-center gap-[5px]', className)}>
      {BARS.map((height, i) => (
        <span
          key={i}
          className={cn(
            'w-[4px] rounded-full bg-gradient-to-b from-primary to-accent transition-[height,opacity] duration-300',
            active ? 'wave-bar opacity-100' : 'opacity-35',
          )}
          style={
            {
              height: active ? `${Math.round(height * (hearing ? 40 : 22))}px` : '6px',
              '--wave-delay': `${(i % 5) * -0.13}s`,
              '--wave-duration': hearing ? `${0.55 + (i % 3) * 0.12}s` : `${1.1 + (i % 4) * 0.15}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

interface MicOrbProps {
  status: ListeningStatus;
  onToggle: () => void;
  disabled?: boolean;
  size?: 'md' | 'lg';
}

export function MicOrb({ status, onToggle, disabled, size = 'lg' }: MicOrbProps) {
  const active = status !== 'idle';
  const dims = size === 'lg' ? 'size-24 sm:size-28' : 'size-16';

  return (
    <div className="relative grid place-items-center">
      {active && (
        <>
          <span aria-hidden className={cn('orb-ring absolute rounded-full bg-primary/30', dims)} />
          <span
            aria-hidden
            className={cn('orb-ring absolute rounded-full bg-accent/25', dims)}
            style={{ animationDelay: '1.1s' }}
          />
        </>
      )}
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        aria-pressed={active}
        aria-label={active ? 'Stop listening' : 'Answer with your voice'}
        className={cn(
          'relative grid cursor-pointer place-items-center rounded-full text-white transition-[transform,box-shadow,filter] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45',
          'bg-[radial-gradient(circle_at_30%_25%,color-mix(in_oklch,var(--accent)_85%,white),var(--primary)_55%,color-mix(in_oklch,var(--primary)_70%,black))]',
          'shadow-[0_0_0_1px_oklch(1_0_0/0.15)_inset,0_18px_50px_-12px_var(--primary)] hover:brightness-110 active:scale-95',
          status === 'hearing' && 'scale-105',
          dims,
        )}
      >
        {active ? (
          <Square aria-hidden className="size-7 fill-current" />
        ) : (
          <Mic aria-hidden className={size === 'lg' ? 'size-9' : 'size-6'} />
        )}
      </button>
    </div>
  );
}
