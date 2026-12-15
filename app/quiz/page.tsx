import type { Metadata } from 'next';

import QuizClient from './QuizClient';

export const metadata: Metadata = {
  title: 'Quiz',
  description: 'Ten-question math and logical reasoning quizzes you answer out loud.',
};

export default function QuizPage() {
  return <QuizClient />;
}
