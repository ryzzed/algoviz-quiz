import type { ScoreResult } from '../types'

type Props = {
  score: ScoreResult
  onRestart: () => void
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

function getRating(pct: number): { label: string; emoji: string; color: string } {
  if (pct === 100) return { label: 'Perfect!', emoji: '🏆', color: '#fbbf24' }
  if (pct >= 80) return { label: 'Excellent', emoji: '🎉', color: '#4ade80' }
  if (pct >= 60) return { label: 'Good', emoji: '👍', color: '#60a5fa' }
  if (pct >= 40) return { label: 'Keep going', emoji: '📚', color: '#c084fc' }
  return { label: 'Keep studying', emoji: '💪', color: '#f87171' }
}

export function ScoreCard({ score, onRestart }: Props) {
  const pct = Math.round((score.correct / score.total) * 100)
  const rating = getRating(pct)

  const shareText = `I scored ${score.correct}/${score.total} (${pct}%) on AlgoViz Quiz! ${rating.emoji}\nTest your algorithm knowledge: ${window.location.href}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'AlgoViz Quiz Score', text: shareText, url: window.location.href })
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(shareText)
      alert('Score copied to clipboard!')
    }
  }

  return (
    <div className="score-card">
      <div className="score-header">
        <span className="score-emoji">{rating.emoji}</span>
        <h2 className="score-rating" style={{ color: rating.color }}>{rating.label}</h2>
      </div>

      <div className="score-big">
        <span className="score-fraction">{score.correct}<span className="score-sep">/{score.total}</span></span>
        <span className="score-pct">{pct}%</span>
      </div>

      <div className="score-ring-wrapper">
        <svg viewBox="0 0 100 100" className="score-ring">
          <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="40"
            fill="none"
            stroke={rating.color}
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - pct / 100)}`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dashoffset 1s ease' }}
          />
        </svg>
      </div>

      <div className="score-meta">
        <div className="meta-item">
          <span className="meta-label">Time</span>
          <span className="meta-value">{formatTime(score.timeSeconds)}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Correct</span>
          <span className="meta-value correct-color">{score.correct}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Wrong</span>
          <span className="meta-value wrong-color">{score.total - score.correct}</span>
        </div>
      </div>

      {Object.keys(score.categoryBreakdown).length > 1 && (
        <div className="category-breakdown">
          <h3>By Category</h3>
          {Object.entries(score.categoryBreakdown).map(([cat, stats]) => (
            <div key={cat} className="category-row">
              <span className="category-name">{cat}</span>
              <div className="category-bar-bg">
                <div
                  className="category-bar-fill"
                  style={{ width: `${Math.round((stats.correct / stats.total) * 100)}%` }}
                />
              </div>
              <span className="category-score">{stats.correct}/{stats.total}</span>
            </div>
          ))}
        </div>
      )}

      <div className="score-actions">
        <button className="share-btn" onClick={handleShare}>
          Share Score
        </button>
        <button className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  )
}
