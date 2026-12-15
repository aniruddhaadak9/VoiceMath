'use client';

import { motion } from 'motion/react';
import { Award, Medal, Trophy } from 'lucide-react';

import { useLocalStorage } from '@/hooks/use-local-storage';
import { highScoreSchema, STORAGE_KEYS, usernameSchema } from '@/lib/storage';
import { cn } from '@/lib/utils';

// Illustrative entries only: VoiceMath has no backend, so there is no shared leaderboard yet.
const SAMPLE_LEADERBOARD = [
  { id: 1, username: 'MathWhiz', score: 980, solved: 45 },
  { id: 2, username: 'NumberNinja', score: 850, solved: 38 },
  { id: 3, username: 'QuizMaster', score: 720, solved: 32 },
  { id: 4, username: 'VoiceGenius', score: 690, solved: 30 },
  { id: 5, username: 'MathExplorer', score: 650, solved: 28 },
];

const RANK_ICONS = [
  { Icon: Trophy, className: 'text-amber-400 bg-amber-400/15' },
  { Icon: Medal, className: 'text-slate-300 bg-slate-300/15' },
  { Icon: Award, className: 'text-orange-400 bg-orange-400/15' },
];

export default function LeaderboardClient() {
  const [username] = useLocalStorage(STORAGE_KEYS.username, usernameSchema, '');
  const [mathBest] = useLocalStorage(STORAGE_KEYS.mathHighScore, highScoreSchema, 0);
  const [logicBest] = useLocalStorage(STORAGE_KEYS.logicHighScore, highScoreSchema, 0);

  return (
    <div className="space-y-8">
      <section aria-labelledby="your-best" className="glass rounded-[2rem] p-6 sm:p-8">
        <h2 id="your-best" className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Your best on this device
        </h2>
        <p className="mt-1 text-lg font-semibold">{username || 'You'}</p>
        <dl className="mt-5 grid grid-cols-2 gap-3">
          {[
            { label: 'Math quiz', value: mathBest },
            { label: 'Logical reasoning', value: logicBest },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border bg-card-strong/40 px-4 py-4">
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">
                {s.value}
                <span className="text-base text-muted-foreground"> / 10</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="sample-board">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="sample-board" className="font-display text-2xl">
            Top players
          </h2>
          <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
            Sample data · a shared leaderboard isn’t live yet
          </span>
        </div>
        <ol className="space-y-3">
          {SAMPLE_LEADERBOARD.map((user, index) => {
            const rank = RANK_ICONS[index];
            return (
              <motion.li
                key={user.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="glass flex items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-5"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      'grid size-10 place-items-center rounded-xl font-mono text-sm font-semibold',
                      rank ? rank.className : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {rank ? <rank.Icon aria-hidden className="size-5" /> : index + 1}
                    <span className="sr-only">Rank {index + 1}</span>
                  </span>
                  <div>
                    <p className="font-semibold">{user.username}</p>
                    <p className="text-sm text-muted-foreground">{user.solved} problems solved</p>
                  </div>
                </div>
                <p className="text-right">
                  <span className="font-mono text-xl font-semibold tabular-nums">{user.score}</span>
                  <span className="ml-1 text-sm text-muted-foreground">pts</span>
                </p>
              </motion.li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
