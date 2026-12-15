'use client';

import { useState } from 'react';
import { Brain, Calculator } from 'lucide-react';

import { useIsClient } from '@/hooks/use-is-client';
import { cn } from '@/lib/utils';
import LogicalReasoningQuiz from './LogicalReasoningQuiz';
import MathQuiz from './MathQuiz';

const MODES = [
  { id: 'math', label: 'Math quiz', icon: Calculator },
  { id: 'logical', label: 'Logical reasoning', icon: Brain },
] as const;

type Mode = (typeof MODES)[number]['id'];

export default function QuizClient() {
  const [mode, setMode] = useState<Mode>('math');
  // Questions are random, so they are generated in the browser only (no hydration mismatch).
  const isClient = useIsClient();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="mb-8 flex justify-center">
        <div role="group" aria-label="Quiz type" className="glass inline-flex rounded-full p-1">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5',
                mode === id
                  ? 'bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_var(--primary)]'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {!isClient ? (
        <div className="glass h-[32rem] animate-pulse rounded-[2rem]" aria-busy="true" aria-label="Loading quiz" />
      ) : mode === 'math' ? (
        <MathQuiz />
      ) : (
        <LogicalReasoningQuiz />
      )}
    </div>
  );
}
