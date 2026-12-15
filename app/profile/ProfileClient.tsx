'use client';

import { useState } from 'react';
import { Activity, Pencil, Star, Trophy } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { EMPTY_STATS, STORAGE_KEYS, usernameSchema, userStatsSchema } from '@/lib/storage';

export default function ProfileClient() {
  const [username, setUsername] = useLocalStorage(STORAGE_KEYS.username, usernameSchema, '');
  const [stats] = useLocalStorage(STORAGE_KEYS.stats, userStatsSchema, EMPTY_STATS);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);

  const startEditing = () => {
    setDraft(username);
    setFieldError(null);
    setIsEditing(true);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const result = usernameSchema.safeParse(draft);
    if (!result.success) {
      setFieldError(result.error.issues[0]?.message ?? 'That name isn’t allowed.');
      return;
    }
    if (setUsername(result.data)) {
      toast.success('Profile saved');
      setIsEditing(false);
    } else {
      setFieldError('Could not save. Is browser storage turned off?');
    }
  };

  const initial = (username || 'Anonymous').trim().charAt(0).toUpperCase();
  const accuracyBase = stats.quizzesTaken * 10;
  const accuracy = accuracyBase ? Math.round((stats.totalCorrect / accuracyBase) * 100) : null;

  return (
    <div className="space-y-6">
      <section className="glass rounded-[2rem] p-6 sm:p-8" aria-labelledby="profile-name">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              aria-hidden
              className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent font-display text-3xl text-white"
            >
              {initial}
            </div>
            <div>
              <h2 id="profile-name" className="text-2xl font-semibold">
                {username || 'Anonymous player'}
              </h2>
              <p className="text-sm text-muted-foreground">Saved in this browser only</p>
            </div>
          </div>
          {!isEditing && (
            <Button variant="secondary" onClick={startEditing}>
              <Pencil aria-hidden /> Edit name
            </Button>
          )}
        </div>

        {isEditing && (
          <form onSubmit={save} className="mt-6 space-y-2" noValidate>
            <label htmlFor="username" className="text-sm font-medium">
              Display name
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="username"
                value={draft}
                maxLength={24}
                autoComplete="nickname"
                onChange={(e) => {
                  setDraft(e.target.value);
                  setFieldError(null);
                }}
                aria-invalid={Boolean(fieldError)}
                aria-describedby="username-help"
                placeholder="e.g. NumberNinja"
                className="h-11 w-full rounded-full border bg-card px-5 outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-danger"
              />
              <div className="flex gap-2">
                <Button type="submit">Save</Button>
                <Button variant="ghost" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
            <p id="username-help" className={fieldError ? 'text-sm text-danger' : 'text-sm text-muted-foreground'}>
              {fieldError ?? 'Up to 24 characters: letters, numbers, spaces and . _ \' -'}
            </p>
          </form>
        )}
      </section>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: 'Best quiz score', value: `${stats.highScore}/10`, Icon: Trophy, tone: 'text-amber-400' },
          { label: 'Quizzes completed', value: stats.quizzesTaken, Icon: Star, tone: 'text-primary' },
          { label: 'Correct answers', value: stats.totalCorrect, Icon: Activity, tone: 'text-success' },
        ].map(({ label, value, Icon, tone }) => (
          <div key={label} className="glass rounded-3xl p-5">
            <Icon aria-hidden className={`size-5 ${tone}`} />
            <dt className="mt-4 text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="glass rounded-[2rem] p-6 sm:p-8" aria-labelledby="activity">
        <h2 id="activity" className="font-display text-2xl">
          Activity
        </h2>
        {stats.quizzesTaken > 0 ? (
          <p className="mt-3 text-muted-foreground">
            You’ve finished {stats.quizzesTaken} {stats.quizzesTaken === 1 ? 'quiz' : 'quizzes'} with{' '}
            {stats.totalCorrect} correct answers{accuracy !== null ? ` (${accuracy}% accuracy)` : ''}.
          </p>
        ) : (
          <p className="mt-3 text-muted-foreground">No quizzes finished yet. Complete one and your stats appear here.</p>
        )}
      </section>
    </div>
  );
}
