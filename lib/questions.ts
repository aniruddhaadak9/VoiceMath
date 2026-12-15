export interface QuizItem {
  id: number;
  /** Text shown on screen. */
  display: string;
  /** Text read aloud by speech synthesis. */
  spoken: string;
  answer: number;
  /** For sequence questions: the visible terms, with null for the missing one. */
  sequence?: (number | null)[];
}

const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

/** Ten addition questions with operands from 1 to 20. */
export function generateMathQuestions(count = 10): QuizItem[] {
  return Array.from({ length: count }, (_, id) => {
    const a = randInt(1, 20);
    const b = randInt(1, 20);
    return { id, display: `${a} + ${b}`, spoken: `What is ${a} plus ${b}?`, answer: a + b };
  });
}

/** Ten arithmetic sequences (4–6 terms, step 1–5) with one missing term. */
export function generateSequenceQuestions(count = 10): QuizItem[] {
  return Array.from({ length: count }, (_, id) => {
    const length = randInt(4, 6);
    const step = randInt(1, 5);
    const start = randInt(1, 10);
    const missing = randInt(0, length - 1);
    const sequence = Array.from({ length }, (_, i) => (i === missing ? null : start + i * step));
    const spokenTerms = sequence.map((n) => (n === null ? 'blank' : String(n))).join(', ');
    return {
      id,
      display: sequence.map((n) => (n === null ? '?' : n)).join(', '),
      spoken: `Find the missing number in the sequence: ${spokenTerms}.`,
      answer: start + missing * step,
      sequence,
    };
  });
}

export type Difficulty = 'easy' | 'medium' | 'hard';

const RANGES: Record<Difficulty, number> = { easy: 10, medium: 50, hard: 100 };
const OPS = [
  { symbol: '+', word: 'plus', fn: (a: number, b: number) => a + b },
  { symbol: '−', word: 'minus', fn: (a: number, b: number) => a - b },
  { symbol: '×', word: 'times', fn: (a: number, b: number) => a * b },
] as const;

/** Practice question: easy is addition only; medium and hard mix +, − and ×. */
export function generatePracticeQuestion(difficulty: Difficulty) {
  const max = RANGES[difficulty];
  const a = randInt(1, max - 1);
  const b = randInt(1, max - 1);
  const op = OPS[difficulty === 'easy' ? 0 : randInt(0, OPS.length - 1)];
  return {
    text: `${a} ${op.symbol} ${b}`,
    spoken: `What is ${a} ${op.word} ${b}?`,
    answer: op.fn(a, b),
  };
}
