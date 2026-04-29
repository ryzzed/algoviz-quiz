type Props = {
  correct: boolean
  explanation: string
  onNext: () => void
  isLast: boolean
}

export function Explanation({ correct, explanation, onNext, isLast }: Props) {
  return (
    <div className={`explanation-panel${correct ? ' correct' : ' wrong'}`}>
      <div className="explanation-verdict">
        {correct ? '✓ Correct!' : '✗ Not quite'}
      </div>
      <p className="explanation-text">{explanation}</p>
      <button className="next-btn" onClick={onNext}>
        {isLast ? 'See Results' : 'Next Question →'}
      </button>
    </div>
  )
}
