import type { Metadata } from 'next';

import { PageHeader } from '@/components/page-header';
import PracticeClient from './PracticeClient';

export const metadata: Metadata = {
  title: 'Practice',
  description: 'Untimed arithmetic practice at three difficulty levels. Answer by voice or keyboard.',
};

const TIPS = [
  'Tap the mic and say the number, for example “forty two” or “minus seven”.',
  'Use Read aloud to hear the question.',
  'Move up a level once easy feels easy.',
  'New question skips one you don’t want.',
];

export default function PracticePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <PageHeader
        eyebrow="Practice"
        title="Practice at your own pace"
        description="No timer, no score to lose. Pick a level and answer by voice or keyboard."
      />
      <PracticeClient />
      <ul className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
        {TIPS.map((tip) => (
          <li key={tip} className="rounded-2xl border px-4 py-3">
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
}
