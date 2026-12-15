'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, RotateCcw, Trophy, Volume2, X } from 'lucide-react';
import { toast } from 'sonner';

import { MicOrb, Waveform } from '@/components/mic-orb';
import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { parseFirstNumber, parseSpokenNumber } from '@/lib/parse-spoken-number';
import type { QuizItem } from '@/lib/questions';
import { speak } from '@/lib/speak';
import { EMPTY_STATS, highScoreSchema, STORAGE_KEYS, userStatsSchema } from '@/lib/storage';
import { cn } from '@/lib/utils';

interface Answer {
  heard: string;
  value: number;
  correct: boolean;
}

interface VoiceQuizProps {
  title: string;
  instruction: string;
  questions: QuizItem[];
  highScoreKey: string;
  onRestart: () => void;
}

const FEEDBACK_DELAY_MS = 1600;

export function VoiceQuiz({ title, instruction, questions, highScoreKey, onRestart }: VoiceQuizProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [locked, setLocked] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [newBest, setNewBest] = useState(false);
  const [typed, setTyped] = useState('');

  const [highScore, setHighScore] = useLocalStorage(highScoreKey, highScoreSchema, 0);
  const [, setStats] = useLocalStorage(STORAGE_KEYS.stats, userStatsSchema, EMPTY_STATS);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const total = questions.length;
  const question = questions[index];
  const current = answers[index];
  const correctCount = Object.values(answers).filter((a) => a.correct).length;
  const wrongCount = Object.keys(answers).length - correctCount;

  const finish = (finalAnswers: Record<number, Answer>) => {
    const score = Object.values(finalAnswers).filter((a) => a.correct).length;
    setNewBest(score > highScore);
    setHighScore((prev) => Math.max(prev, score));
    setStats((prev) => ({
      quizzesTaken: prev.quizzesTaken + 1,
      totalCorrect: prev.totalCorrect + score,
      highScore: Math.max(prev.highScore, score),
    }));
    setIsComplete(true);
  };

  const submit = (heard: string, value: number | null) => {
    if (locked || current || isComplete) return;
    if (value === null) {
      toast.message(`I heard “${heard.slice(0, 60)}” but no number. Try again.`);
      return;
    }

    const correct = value === question.answer;
    const nextAnswers = { ...answers, [index]: { heard: heard.slice(0, 60), value, correct } };
    setAnswers(nextAnswers);
    setTyped('');
    setLocked(true);
    if (correct) toast.success('Correct!');
    else toast.error(`Not quite. The answer was ${question.answer}.`);

    timerRef.current = setTimeout(() => {
      setLocked(false);
      // Move to the next unanswered question, wrapping around; finish when none are left.
      for (let step = 1; step <= total; step++) {
        const candidate = (index + step) % total;
        if (!nextAnswers[candidate]) {
          setIndex(candidate);
          return;
        }
      }
      finish(nextAnswers);
    }, FEEDBACK_DELAY_MS);
  };

  const { status, isSupported, error, interimTranscript, startListening, stopListening, isListening } =
    useSpeechRecognition({
      onResult: (transcript, alternatives) => submit(transcript, parseFirstNumber(alternatives)),
    });

  const goTo = (next: number) => {
    if (next < 0 || next >= total || locked) return;
    stopListening();
    setTyped('');
    setIndex(next);
  };

  const readAloud = () => {
    if (!speak(question.spoken)) toast.error('Speech synthesis is not supported in this browser.');
  };

  if (isComplete) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-[2rem] p-6 text-center sm:p-10"
        aria-labelledby="result-heading"
      >
        <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-primary/15 text-primary">
          <Trophy aria-hidden className="size-7" />
        </div>
        <h2 id="result-heading" className="font-display text-4xl sm:text-5xl">
          {newBest ? 'A new personal best' : 'Quiz complete'}
        </h2>
        <p className="mt-3 text-muted-foreground">
          You scored <span className="font-semibold text-foreground">{correctCount}</span> out of {total}.
        </p>

        <dl className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-3">
          {[
            { label: 'Correct', value: correctCount, tone: 'text-success' },
            { label: 'Wrong', value: wrongCount, tone: 'text-danger' },
            { label: 'Best', value: Math.max(highScore, correctCount), tone: 'text-primary' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border bg-card-strong/40 px-3 py-4">
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</dt>
              <dd className={cn('mt-1 font-mono text-3xl font-semibold tabular-nums', s.tone)}>{s.value}</dd>
            </div>
          ))}
        </dl>

        <ol className="mx-auto mt-8 grid max-w-xl gap-2 text-left sm:grid-cols-2">
          {questions.map((q, i) => {
            const a = answers[i];
            return (
              <li key={q.id} className="flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm">
                <span className="truncate font-mono text-muted-foreground">{q.display}</span>
                <span className={cn('flex items-center gap-1 font-mono tabular-nums', a?.correct ? 'text-success' : 'text-danger')}>
                  {a?.correct ? <Check aria-hidden className="size-4" /> : <X aria-hidden className="size-4" />}
                  {a?.correct ? q.answer : `${a?.value ?? '–'} → ${q.answer}`}
                  <span className="sr-only">{a?.correct ? 'correct' : 'incorrect'}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <Button size="lg" className="mt-10" onClick={onRestart}>
          <RotateCcw aria-hidden /> Play again
        </Button>
      </motion.section>
    );
  }

  const progress = (Object.keys(answers).length / total) * 100;

  return (
    <section aria-labelledby="quiz-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="quiz-heading" className="font-display text-3xl sm:text-4xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{instruction}</p>
        </div>
        <div className="flex gap-2 text-sm" aria-label="Score">
          <span className="rounded-full border bg-card px-3 py-1.5">
            <span className="text-muted-foreground">Correct </span>
            <span className="font-mono font-semibold text-success tabular-nums">{correctCount}</span>
          </span>
          <span className="rounded-full border bg-card px-3 py-1.5">
            <span className="text-muted-foreground">Wrong </span>
            <span className="font-mono font-semibold text-danger tabular-nums">{wrongCount}</span>
          </span>
          <span className="rounded-full border bg-card px-3 py-1.5">
            <span className="text-muted-foreground">Best </span>
            <span className="font-mono font-semibold tabular-nums">{highScore}</span>
          </span>
        </div>
      </div>

      <div>
        <div className="mb-2 flex justify-between text-xs text-muted-foreground">
          <span>
            Question {index + 1} of {total}
          </span>
          <span>{Object.keys(answers).length} answered</span>
        </div>
        <div
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={Object.keys(answers).length}
          className="h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
          />
        </div>
      </div>

      <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            className="text-center"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {question.sequence ? 'Find the missing number' : 'What is'}
            </p>
            {question.sequence ? (
              <p className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3" aria-label={question.spoken}>
                {question.sequence.map((n, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className={cn(
                      'grid h-14 min-w-14 place-items-center rounded-2xl border px-3 font-mono text-2xl font-semibold tabular-nums sm:h-16 sm:min-w-16 sm:text-3xl',
                      n === null ? 'border-primary/60 bg-primary/10 text-primary' : 'bg-card-strong/50',
                    )}
                  >
                    {n === null ? (current ? current.value : '?') : n}
                  </span>
                ))}
              </p>
            ) : (
              <p className="mt-4 font-mono text-5xl font-semibold tracking-tight tabular-nums sm:text-7xl">
                {question.display} <span className="text-muted-foreground">=</span>{' '}
                <span className={cn(current ? (current.correct ? 'text-success' : 'text-danger') : 'text-primary')}>
                  {current ? current.value : '?'}
                </span>
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex flex-col items-center gap-4">
          <MicOrb
            status={status}
            onToggle={isListening ? stopListening : startListening}
            disabled={!isSupported || locked || Boolean(current)}
          />
          <Waveform status={status} />
          <p className="min-h-6 text-center text-sm text-muted-foreground" aria-live="polite">
            {current
              ? current.correct
                ? `Correct. You said “${current.heard}”.`
                : `You said “${current.heard}”. The answer is ${question.answer}.`
              : status === 'hearing'
                ? interimTranscript || 'Listening…'
                : status === 'listening'
                  ? 'Listening… say your answer'
                  : isSupported
                    ? 'Tap the mic and say your answer'
                    : 'Voice input isn’t available in this browser. Type your answer below.'}
          </p>
          {error && (
            <p role="alert" className="text-center text-sm text-danger">
              {error}
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => goTo(index - 1)} disabled={index === 0 || locked} aria-label="Previous question">
              <ChevronLeft aria-hidden />
            </Button>
            <Button variant="outline" size="icon" onClick={() => goTo(index + 1)} disabled={index === total - 1 || locked} aria-label="Next question">
              <ChevronRight aria-hidden />
            </Button>
            <Button variant="ghost" onClick={readAloud} aria-label="Read the question aloud">
              <Volume2 aria-hidden /> Read aloud
            </Button>
          </div>

          <form
            className="flex w-full items-center gap-2 sm:w-auto"
            onSubmit={(e) => {
              e.preventDefault();
              if (typed.trim()) submit(typed.trim(), parseSpokenNumber(typed));
            }}
          >
            <label htmlFor={`typed-${highScoreKey}`} className="sr-only">
              Type your answer
            </label>
            <input
              id={`typed-${highScoreKey}`}
              inputMode="numeric"
              autoComplete="off"
              maxLength={8}
              value={typed}
              onChange={(e) => setTyped(e.target.value.replace(/[^\d-]/g, ''))}
              placeholder="or type it"
              disabled={locked || Boolean(current)}
              className="h-10 w-full rounded-full border bg-card px-4 font-mono text-sm outline-none placeholder:font-sans placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring sm:w-36"
            />
            <Button type="submit" variant="secondary" disabled={!typed.trim() || locked || Boolean(current)}>
              Submit
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
