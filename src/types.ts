// Animation frame types

export type ArrayCell = {
  value: number
  state: 'default' | 'comparing' | 'pivot' | 'sorted' | 'swapping' | 'found' | 'visiting' | 'visited'
  label?: string
}

export type PointerSet = {
  [name: string]: number  // name -> index
}

export type GraphNode = {
  id: string
  label: string
  x: number  // 0..100 percent
  y: number
  state: 'default' | 'visiting' | 'visited' | 'current' | 'frontier'
}

export type GraphEdge = {
  from: string
  to: string
  weight?: number
  highlighted?: boolean
}

export type AnimationFrame = {
  // Caption shown below the visualization
  caption: string
  // Array visualization (sorting/searching)
  array?: ArrayCell[]
  pointers?: PointerSet
  // Graph / tree visualization
  nodes?: GraphNode[]
  edges?: GraphEdge[]
  // Extra message (e.g. "Swap!" "Found!")
  message?: string
}

export type QuizQuestion = {
  id: string
  category: string           // 'sorting' | 'searching' | 'graph' | 'dp'
  algorithmName: string
  question: string
  frames: AnimationFrame[]
  options: string[]
  correctIndex: number
  explanation: string
}

export type AnswerState = 'unanswered' | 'correct' | 'wrong'

export type QuizSession = {
  questions: QuizQuestion[]
  currentIndex: number
  answers: (number | null)[]  // selected option index per question
  startedAt: Date
  finishedAt?: Date
}

export type ScoreResult = {
  correct: number
  total: number
  timeSeconds: number
  categoryBreakdown: Record<string, { correct: number; total: number }>
}
