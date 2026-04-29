export type ScoreResult = {
  correct: number
  total: number
  timeSeconds: number
  categoryBreakdown: Record<string, { correct: number; total: number }>
}

export type FlatQuestion = {
  animationId: string
  algorithmName: string
  category: string
  prompt: string
  choices: { text: string; isCorrect: boolean }[]
  /** Index into the animation steps to show (inclusive) before asking. */
  questionStepIndex: number
  explanation: string  // correct step description
}

export type QuizSession = {
  questions: FlatQuestion[]
  currentIndex: number
  /** selected choice index per question, null = unanswered */
  answers: (number | null)[]
  startedAt: Date
  finishedAt?: Date
}
