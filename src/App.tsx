import { useState, useCallback } from 'react'
import type { QuizSession, ScoreResult } from './types'
import { QUESTIONS } from './data/questions'
import { AnimationPlayer } from './components/AnimationPlayer'
import { AnswerOptions } from './components/AnswerOptions'
import { Explanation } from './components/Explanation'
import { ScoreCard } from './components/ScoreCard'

type Phase = 'start' | 'quiz' | 'results'

function computeScore(session: QuizSession): ScoreResult {
  const now = session.finishedAt ?? new Date()
  const timeSeconds = Math.round((now.getTime() - session.startedAt.getTime()) / 1000)
  let correct = 0
  const categoryBreakdown: Record<string, { correct: number; total: number }> = {}

  session.questions.forEach((q, i) => {
    const cat = q.category
    if (!categoryBreakdown[cat]) categoryBreakdown[cat] = { correct: 0, total: 0 }
    categoryBreakdown[cat].total++
    if (session.answers[i] === q.correctIndex) {
      correct++
      categoryBreakdown[cat].correct++
    }
  })

  return { correct, total: session.questions.length, timeSeconds, categoryBreakdown }
}

function QuizScreen({ session, onAnswer, onNext, onFinish }: {
  session: QuizSession
  onAnswer: (idx: number) => void
  onNext: () => void
  onFinish: () => void
}) {
  const q = session.questions[session.currentIndex]
  const selected = session.answers[session.currentIndex] ?? null
  const revealed = selected !== null
  const isLast = session.currentIndex === session.questions.length - 1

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
        <div className="progress-text">
          {session.currentIndex + 1} / {session.questions.length}
        </div>
      </header>

      <main className="quiz-main">
        <h2 className="question-text">{q.question}</h2>

        <AnimationPlayer frames={q.frames} autoPlay={!revealed} />

        <AnswerOptions
          options={q.options}
          selected={selected}
          correctIndex={revealed ? q.correctIndex : null}
          onSelect={onAnswer}
          disabled={revealed}
        />

        {revealed && (
          <Explanation
            correct={selected === q.correctIndex}
            explanation={q.explanation}
            onNext={isLast ? onFinish : onNext}
            isLast={isLast}
          />
        )}
      </main>
    </div>
  )
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="start-screen">
      <div className="logo">⚡</div>
      <h1 className="app-title">AlgoViz Quiz</h1>
      <p className="app-subtitle">
        Watch algorithm animations and test your knowledge.<br />
        {QUESTIONS.length} questions · Sorting, Searching, Graphs
      </p>
      <div className="feature-grid">
        <div className="feature-item">
          <span className="feature-icon">🎬</span>
          <span>Step-by-step animations</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🧠</span>
          <span>Multiple choice quiz</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💡</span>
          <span>Detailed explanations</span>
        </div>
        <div className="feature-item">
          <span className="feature-icon">📊</span>
          <span>Shareable score card</span>
        </div>
      </div>
      <button className="start-btn" onClick={onStart}>
        Start Quiz
      </button>
    </div>
  )
}

export function App() {
  const [phase, setPhase] = useState<Phase>('start')
  const [session, setSession] = useState<QuizSession | null>(null)

  const startQuiz = useCallback(() => {
    setSession({
      questions: [...QUESTIONS].sort(() => Math.random() - 0.5),
      currentIndex: 0,
      answers: new Array(QUESTIONS.length).fill(null),
      startedAt: new Date(),
    })
    setPhase('quiz')
  }, [])

  const handleAnswer = useCallback((idx: number) => {
    setSession(prev => {
      if (!prev) return prev
      const answers = [...prev.answers]
      answers[prev.currentIndex] = idx
      return { ...prev, answers }
    })
  }, [])

  const handleNext = useCallback(() => {
    setSession(prev => {
      if (!prev) return prev
      return { ...prev, currentIndex: prev.currentIndex + 1 }
    })
  }, [])

  const handleFinish = useCallback(() => {
    setSession(prev => {
      if (!prev) return prev
      return { ...prev, finishedAt: new Date() }
    })
    setPhase('results')
  }, [])

  const handleRestart = useCallback(() => {
    setPhase('start')
    setSession(null)
  }, [])

  if (phase === 'start') {
    return <StartScreen onStart={startQuiz} />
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
    const score = computeScore(session)
    return (
      <div className="results-screen">
        <ScoreCard score={score} onRestart={handleRestart} />
      </div>
    )
  }

  return null
}
