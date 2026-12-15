import type { Metadata } from 'next';

import { PageHeader } from '@/components/page-header';
import ProfileClient from './ProfileClient';

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Your VoiceMath name and progress, stored in your browser.',
};

export default function ProfilePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <PageHeader
        eyebrow="Profile"
        title="Your progress"
        description="Everything here lives in this browser’s local storage. Nothing is sent to a server."
      />
      <ProfileClient />
    </div>
  );
}
