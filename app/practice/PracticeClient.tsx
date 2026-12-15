'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, Volume2 } from 'lucide-react';
import { toast } from 'sonner';

import { MicOrb, Waveform } from '@/components/mic-orb';
import { Button } from '@/components/ui/button';
import { useIsClient } from '@/hooks/use-is-client';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { parseFirstNumber, parseSpokenNumber } from '@/lib/parse-spoken-number';
import { type Difficulty, generatePracticeQuestion } from '@/lib/questions';
import { speak } from '@/lib/speak';
import { cn } from '@/lib/utils';

const LEVELS: { id: Difficulty; label: string; hint: string }[] = [
  { id: 'easy', label: 'Easy', hint: 'Addition up to 10' },
  { id: 'medium', label: 'Medium', hint: '+ − × up to 50' },
  { id: 'hard', label: 'Hard', hint: '+ − × up to 100' },
];

export default function PracticeClient() {
  // Questions are random, so the card renders in the browser only (no hydration mismatch).
  const isClient = useIsClient();
  if (!isClient) return <div className="glass h-[26rem] animate-pulse rounded-[2rem]" aria-busy="true" aria-label="Loading practice" />;
  return <Practice />;
}

function Practice() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [question, setQuestion] = useState(() => generatePracticeQuestion('easy'));
  const [answer, setAnswer] = useState('');
  const [solved, setSolved] = useState(0);

  const next = (level: Difficulty = difficulty) => {
    setQuestion(generatePracticeQuestion(level));
    setAnswer('');
  };

  const check = (value: number | null, heard?: string) => {
    if (value === null) {
      toast.message(heard ? `I heard “${heard.slice(0, 60)}” but no number. Try again.` : 'Enter a number first.');
      return;
    }
    if (value === question.answer) {
      toast.success('Correct! Here’s another.');
      setSolved((s) => s + 1);
      next();
    } else {
      toast.error(`${value} isn’t it. Try again!`);
    }
  };

  const { status, isSupported, error, interimTranscript, isListening, startListening, stopListening } =
    useSpeechRecognition({
      onResult: (transcript, alternatives) => check(parseFirstNumber(alternatives), transcript),
    });

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Difficulty" className="inline-flex rounded-full border bg-muted/50 p-1">
          {LEVELS.map((level) => (
            <button
              key={level.id}
              type="button"
              aria-pressed={difficulty === level.id}
              title={level.hint}
              onClick={() => {
                setDifficulty(level.id);
                next(level.id);
              }}
              className={cn(
                'cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                difficulty === level.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {level.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Solved this session: <span className="font-mono font-semibold text-foreground tabular-nums">{solved}</span>
        </p>
      </div>

      <div className="py-10 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={question.text}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl"
            aria-live="polite"
          >
            {question.text} <span className="text-muted-foreground">=</span> <span className="text-primary">?</span>
          </motion.p>
        </AnimatePresence>
        <div className="mt-5 flex justify-center gap-2">
          <Button
            variant="ghost"
            onClick={() => !speak(question.spoken) && toast.error('Speech synthesis is not supported in this browser.')}
          >
            <Volume2 aria-hidden /> Read aloud
          </Button>
          <Button variant="ghost" onClick={() => next()}>
            <RefreshCw aria-hidden /> New question
          </Button>
        </div>
      </div>

      <div className="grid items-center gap-8 border-t pt-8 sm:grid-cols-[1fr_auto]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            check(answer.trim() ? parseSpokenNumber(answer) : null);
          }}
          className="space-y-3"
        >
          <label htmlFor="practice-answer" className="text-sm font-medium">
            Your answer
          </label>
          <div className="flex gap-2">
            <input
              id="practice-answer"
              inputMode="numeric"
              autoComplete="off"
              maxLength={8}
              value={answer}
              onChange={(e) => setAnswer(e.target.value.replace(/[^\d-]/g, ''))}
              placeholder="Type a number"
              className="h-12 w-full rounded-full border bg-card px-5 font-mono text-lg outline-none placeholder:font-sans placeholder:text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
            <Button type="submit" size="lg" disabled={!answer.trim()}>
              Check
            </Button>
          </div>
        </form>

        <div className="flex flex-col items-center gap-2">
          <MicOrb size="md" status={status} onToggle={isListening ? stopListening : startListening} disabled={!isSupported} />
          <Waveform status={status} className="h-8" />
        </div>
      </div>

      <p className="mt-4 min-h-5 text-sm text-muted-foreground" aria-live="polite">
        {status === 'hearing' ? interimTranscript || 'Listening…' : status === 'listening' ? 'Listening… say your answer' : !isSupported ? 'Voice input isn’t available in this browser. Typing works everywhere.' : ''}
      </p>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
