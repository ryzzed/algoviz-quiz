import { useState, useEffect, useCallback } from 'react'
import type { Step, ArrayState, GraphState } from '../animations/types'

type Props = {
  steps: Step[]
  /** Stop auto-play after this step index (inclusive). Used for quiz mode. */
  maxStep?: number
  autoPlay?: boolean
  intervalMs?: number
}

function ArrayViz({ state }: { state: ArrayState }) {
  const pointerMap: Record<number, string[]> = {}
  for (const p of state.pointers ?? []) {
    if (!pointerMap[p.index]) pointerMap[p.index] = []
    pointerMap[p.index].push(p.label)
  }

  return (
    <div className="array-viz">
      {state.elements.map((el, i) => {
        const inRange =
          state.activeRange
            ? i >= state.activeRange[0] && i <= state.activeRange[1]
            : true
        return (
          <div key={i} className="array-cell-wrapper">
            <div className={`array-cell role-${el.role}${!inRange ? ' out-of-range' : ''}`}>
              <span className="cell-value">{el.value}</span>
            </div>
            <div className="cell-index">{el.index}</div>
            {pointerMap[i] && (
              <div className="pointer-labels">
                {pointerMap[i].map(label => (
                  <span key={label} className="pointer-label">{label}</span>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function GraphViz({ state }: { state: GraphState }) {
  // Simple layout: position nodes by spreading them in a circle
  // (In production the animation data would include explicit x/y coords)
  const n = state.nodes.length
  const positions: Record<string, { x: number; y: number }> = {}
  state.nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2
    positions[node.id] = {
      x: 50 + 38 * Math.cos(angle),
      y: 50 + 38 * Math.sin(angle),
    }
  })

  return (
    <div className="graph-viz">
      <svg viewBox="0 0 100 100" className="graph-svg">
        {state.edges.map((edge, i) => {
          const from = positions[edge.from]
          const to = positions[edge.to]
          if (!from || !to) return null
          return (
            <line
              key={i}
              x1={from.x} y1={from.y}
              x2={to.x} y2={to.y}
              className={`graph-edge role-${edge.role}`}
              strokeWidth="1.5"
            />
          )
        })}
        {state.nodes.map(node => {
          const pos = positions[node.id]
          return (
            <g key={node.id}>
              <circle cx={pos.x} cy={pos.y} r="7" className={`graph-node role-${node.role}`} />
              <text
                x={pos.x} y={pos.y + 0.5}
                textAnchor="middle" dominantBaseline="middle"
                className="graph-node-label" fontSize="5"
              >
                {node.label}
              </text>
              {node.distance !== undefined && (
                <text
                  x={pos.x + 8} y={pos.y - 6}
                  textAnchor="middle"
                  className="graph-distance" fontSize="3.5"
                >
                  d={node.distance}
                </text>
              )}
            </g>
          )
        })}
        {/* Frontier label */}
        {state.frontier.length > 0 && (
          <text x="50" y="97" textAnchor="middle" className="frontier-label" fontSize="3.5">
            Queue/Stack: [{state.frontier.join(', ')}]
          </text>
        )}
      </svg>
    </div>
  )
}

export function AnimationPlayer({ steps, maxStep, autoPlay = true, intervalMs = 1400 }: Props) {
  const limit = maxStep !== undefined ? maxStep : steps.length - 1
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(autoPlay)

  // Reset when maxStep changes (new quiz question)
  useEffect(() => {
    setCurrent(0)
    setPlaying(autoPlay)
  }, [maxStep, autoPlay])

  const step = steps[current]
  const isFirst = current === 0
  const isLast = current >= limit

  const next = useCallback(() => {
    setCurrent(c => {
      if (c < limit) return c + 1
      setPlaying(false)
      return c
    })
  }, [limit])

  useEffect(() => {
    if (!playing || isLast) return
    const id = setTimeout(next, intervalMs)
    return () => clearTimeout(id)
  }, [playing, next, current, intervalMs, isLast])

  const prev = () => {
    setCurrent(c => Math.max(0, c - 1))
    setPlaying(false)
  }

  const togglePlay = () => {
    if (isLast && !playing) {
      setCurrent(0)
      setPlaying(true)
    } else {
      setPlaying(p => !p)
    }
  }

  return (
    <div className="animation-player">
      <div className="viz-area">
        {step.state.kind === 'array' && <ArrayViz state={step.state as ArrayState} />}
        {step.state.kind === 'graph' && <GraphViz state={step.state as GraphState} />}
        {step.action.label && (
          <div className="frame-message">{step.action.label}</div>
        )}
      </div>

      <div className="frame-caption">{step.description}</div>

      <div className="frame-dots">
        {Array.from({ length: limit + 1 }, (_, i) => (
          <button
            key={i}
            className={`frame-dot${i === current ? ' active' : ''}`}
            onClick={() => { setCurrent(i); setPlaying(false) }}
            aria-label={`Step ${i + 1}`}
          />
        ))}
      </div>

      <div className="player-controls">
        <button className="ctrl-btn" onClick={prev} disabled={isFirst} aria-label="Previous">◀</button>
        <button className="ctrl-btn play-btn" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? '⏸' : isLast ? '↺' : '▶'}
        </button>
        <button
          className="ctrl-btn"
          onClick={() => { next(); setPlaying(false) }}
          disabled={isLast}
          aria-label="Next"
        >
          ▶
        </button>
        <span className="frame-counter">{current + 1} / {limit + 1}</span>
      </div>
    </div>
  )
}
