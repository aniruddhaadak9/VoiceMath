import { z } from 'zod';

/** Every key VoiceMath writes to localStorage, with the shape it must have. */
export const highScoreSchema = z.number().int().min(0).max(1000);

export const usernameSchema = z
  .string()
  .trim()
  .max(24, 'Keep it to 24 characters or fewer.')
  .regex(/^[\p{L}\p{N} _.'-]*$/u, 'Use letters, numbers, spaces, and . _ \' - only.');

export const userStatsSchema = z.object({
  quizzesTaken: z.number().int().min(0).max(1_000_000),
  totalCorrect: z.number().int().min(0).max(10_000_000),
  highScore: highScoreSchema,
});

export type UserStats = z.infer<typeof userStatsSchema>;

export const STORAGE_KEYS = {
  mathHighScore: 'quiz-high-score',
  logicHighScore: 'logical-high-score',
  username: 'user-username',
  stats: 'user-stats',
} as const;

export const EMPTY_STATS: UserStats = { quizzesTaken: 0, totalCorrect: 0, highScore: 0 };
