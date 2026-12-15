import type { Metadata } from 'next';

import { PageHeader } from '@/components/page-header';
import LeaderboardClient from './LeaderboardClient';

export const metadata: Metadata = {
  title: 'Leaderboard',
  description: 'Your best VoiceMath scores on this device.',
};

export default function LeaderboardPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <PageHeader
        eyebrow="Leaderboard"
        title="Leaderboard"
        description="Your personal bests, saved in this browser, next to a sample of what a shared board will look like."
      />
      <LeaderboardClient />
    </div>
  );
}
