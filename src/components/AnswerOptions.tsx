type Props = {
  options: string[]
  selected: number | null
  correctIndex: number | null  // null means not yet revealed
  onSelect: (index: number) => void
  disabled?: boolean
}

export function AnswerOptions({ options, selected, correctIndex, onSelect, disabled }: Props) {
  const revealed = correctIndex !== null

  return (
    <div className="answer-options">
      {options.map((option, i) => {
        let cls = 'answer-option'
        if (revealed) {
          if (i === correctIndex) cls += ' correct'
          else if (i === selected && i !== correctIndex) cls += ' wrong'
          else cls += ' dim'
        } else if (i === selected) {
          cls += ' selected'
        }

        return (
          <button
            key={i}
            className={cls}
            onClick={() => !disabled && onSelect(i)}
            disabled={disabled && selected === null}
          >
            <span className="option-letter">{String.fromCharCode(65 + i)}</span>
            <span className="option-text">{option}</span>
            {revealed && i === correctIndex && <span className="option-badge">✓</span>}
            {revealed && i === selected && i !== correctIndex && <span className="option-badge">✗</span>}
          </button>
        )
      })}
    </div>
  )
}
