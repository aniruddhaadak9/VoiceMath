'use client';

import { useState } from 'react';

import { VoiceQuiz } from '@/components/voice-quiz';
import { generateMathQuestions } from '@/lib/questions';
import { STORAGE_KEYS } from '@/lib/storage';

/** Ten addition questions. Rendered on the client only. */
export default function MathQuiz() {
  const [round, setRound] = useState(0);
  return <Round key={round} onRestart={() => setRound((r) => r + 1)} />;
}

function Round({ onRestart }: { onRestart: () => void }) {
  const [questions] = useState(() => generateMathQuestions());
  return (
    <VoiceQuiz
      title="Math quiz"
      instruction="Ten quick additions. Answer out loud or type."
      questions={questions}
      highScoreKey={STORAGE_KEYS.mathHighScore}
      onRestart={onRestart}
    />
  );
}
