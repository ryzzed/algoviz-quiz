import { useState, useCallback, useMemo } from 'react'
import type { QuizSession, ScoreResult, FlatQuestion } from './types'
import { ANIMATION_LIST, generateAllQuizQuestions, buildChoices } from './animations'
import { AnimationPlayer } from './components/AnimationPlayer'
import { AnswerOptions } from './components/AnswerOptions'
import { Explanation } from './components/Explanation'
import { ScoreCard } from './components/ScoreCard'

const QUESTIONS_PER_QUIZ = 8

/** Build a flat list of quiz questions from the animation library. */
function buildQuizPool(): FlatQuestion[] {
  const pool: FlatQuestion[] = []
  for (const anim of ANIMATION_LIST) {
    const qs = generateAllQuizQuestions(anim)
    for (const q of qs) {
      const choices = buildChoices(anim, q)
      pool.push({
        animationId: anim.id,
        algorithmName: anim.name,
        category: anim.category,
        prompt: q.prompt,
        choices,
        questionStepIndex: q.correctStepIndex - 1,
        explanation: anim.steps[q.correctStepIndex].description,
      })
    }
  }
  return pool
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

function computeScore(session: QuizSession): ScoreResult {
  const now = session.finishedAt ?? new Date()
  const timeSeconds = Math.round((now.getTime() - session.startedAt.getTime()) / 1000)
  let correct = 0
  const categoryBreakdown: Record<string, { correct: number; total: number }> = {}

  session.questions.forEach((q, i) => {
    const cat = q.category
    if (!categoryBreakdown[cat]) categoryBreakdown[cat] = { correct: 0, total: 0 }
    categoryBreakdown[cat].total++
    const selected = session.answers[i]
    if (selected !== null && q.choices[selected]?.isCorrect) {
      correct++
      categoryBreakdown[cat].correct++
    }
  })

  return { correct, total: session.questions.length, timeSeconds, categoryBreakdown }
}

type Phase = 'start' | 'quiz' | 'results'

function StartScreen({ questionCount, onStart }: { questionCount: number; onStart: () => void }) {
  return (
    <div className="start-screen">
      <div className="logo">⚡</div>
      <h1 className="app-title">AlgoViz Quiz</h1>
      <p className="app-subtitle">
        Watch algorithm animations and test your understanding.<br />
        {questionCount} questions · Sorting, Searching, Graphs
      </p>
      <div className="feature-grid">
        <div className="feature-item"><span className="feature-icon">🎬</span><span>Step-by-step animations</span></div>
        <div className="feature-item"><span className="feature-icon">🧠</span><span>Multiple-choice quiz</span></div>
        <div className="feature-item"><span className="feature-icon">💡</span><span>Detailed explanations</span></div>
        <div className="feature-item"><span className="feature-icon">📊</span><span>Shareable score card</span></div>
      </div>
      <button className="start-btn" onClick={onStart}>Start Quiz</button>
    </div>
  )
}

function QuizScreen({ session, onAnswer, onNext, onFinish }: {
  session: QuizSession
  onAnswer: (choiceIdx: number) => void
  onNext: () => void
  onFinish: () => void
}) {
  const q = session.questions[session.currentIndex]
  const anim = ANIMATION_LIST.find(a => a.id === q.animationId)!
  const selected = session.answers[session.currentIndex] ?? null
  const revealed = selected !== null
  const isLast = session.currentIndex === session.questions.length - 1

  const correctIndex = q.choices.findIndex(c => c.isCorrect)

  return (
    <div className="quiz-screen">
      <header className="quiz-header">
        <div className="algorithm-tag">{q.algorithmName}</div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((session.currentIndex + 1) / session.questions.length) * 100}%` }}
          />
        </div>
        <div className="progress-text">{session.currentIndex + 1} / {session.questions.length}</div>
      </header>

      <main className="quiz-main">
        <h2 className="question-text">{q.prompt}</h2>

        <AnimationPlayer
          steps={anim.steps}
          maxStep={q.questionStepIndex}
          autoPlay={!revealed}
          intervalMs={1200}
        />

        <AnswerOptions
          options={q.choices.map(c => c.text)}
          selected={selected}
          correctIndex={revealed ? correctIndex : null}
          onSelect={onAnswer}
          disabled={revealed}
        />

        {revealed && (
          <Explanation
            correct={q.choices[selected!]?.isCorrect ?? false}
            explanation={q.explanation}
            onNext={isLast ? onFinish : onNext}
            isLast={isLast}
          />
        )}
      </main>
    </div>
  )
}

export function App() {
  const pool = useMemo(() => buildQuizPool(), [])
  const [phase, setPhase] = useState<Phase>('start')
  const [session, setSession] = useState<QuizSession | null>(null)

  const startQuiz = useCallback(() => {
    const questions = shuffle(pool).slice(0, QUESTIONS_PER_QUIZ)
    setSession({
      questions,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      startedAt: new Date(),
    })
    setPhase('quiz')
  }, [pool])

  const handleAnswer = useCallback((choiceIdx: number) => {
    setSession(prev => {
      if (!prev) return prev
      const answers = [...prev.answers]
      answers[prev.currentIndex] = choiceIdx
      return { ...prev, answers }
    })
  }, [])

  const handleNext = useCallback(() => {
    setSession(prev => prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev)
  }, [])

  const handleFinish = useCallback(() => {
    setSession(prev => prev ? { ...prev, finishedAt: new Date() } : prev)
    setPhase('results')
  }, [])

  const handleRestart = useCallback(() => {
    setPhase('start')
    setSession(null)
  }, [])

  if (phase === 'start') {
    return <StartScreen questionCount={Math.min(pool.length, QUESTIONS_PER_QUIZ)} onStart={startQuiz} />
  }

  if (phase === 'quiz' && session) {
    return (
      <QuizScreen
        session={session}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onFinish={handleFinish}
      />
    )
  }

  if (phase === 'results' && session) {
    return (
      <div className="results-screen">
        <ScoreCard score={computeScore(session)} onRestart={handleRestart} />
      </div>
    )
  }

  return null
}
