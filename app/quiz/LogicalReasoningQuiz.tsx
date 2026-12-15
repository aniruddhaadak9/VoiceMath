'use client';

import { useState } from 'react';

import { VoiceQuiz } from '@/components/voice-quiz';
import { generateSequenceQuestions } from '@/lib/questions';
import { STORAGE_KEYS } from '@/lib/storage';

/** Ten number sequences with one missing term. Rendered on the client only. */
export default function LogicalReasoningQuiz() {
  const [round, setRound] = useState(0);
  return <Round key={round} onRestart={() => setRound((r) => r + 1)} />;
}

function Round({ onRestart }: { onRestart: () => void }) {
  const [questions] = useState(() => generateSequenceQuestions());
  return (
    <VoiceQuiz
      title="Logical reasoning"
      instruction="Spot the pattern and say the missing number."
      questions={questions}
      highScoreKey={STORAGE_KEYS.logicHighScore}
      onRestart={onRestart}
    />
  );
}
