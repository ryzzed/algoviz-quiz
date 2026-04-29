import { useState, useEffect, useCallback } from 'react'
import type { AnimationFrame, ArrayCell, GraphNode, GraphEdge } from '../types'

type Props = {
  frames: AnimationFrame[]
  autoPlay?: boolean
  intervalMs?: number
}

function ArrayViz({ cells, pointers }: { cells: ArrayCell[]; pointers?: Record<string, number> }) {
  const pointerMap: Record<number, string[]> = {}
  if (pointers) {
    for (const [name, idx] of Object.entries(pointers)) {
      if (!pointerMap[idx]) pointerMap[idx] = []
      pointerMap[idx].push(name)
    }
  }

  return (
    <div className="array-viz">
      {cells.map((cell, i) => (
        <div key={i} className="array-cell-wrapper">
          <div className={`array-cell state-${cell.state}`}>
            <span className="cell-value">{cell.value}</span>
            {cell.label && <span className="cell-label">{cell.label}</span>}
          </div>
          <div className="cell-index">{i}</div>
          {pointerMap[i] && (
            <div className="pointer-labels">
              {pointerMap[i].map(p => (
                <span key={p} className="pointer-label">{p}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function GraphViz({ nodes, edges }: { nodes: GraphNode[]; edges: GraphEdge[] }) {
  const nodeMap = new Map(nodes.map(n => [n.id, n]))

  return (
    <div className="graph-viz">
      <svg viewBox="0 0 100 100" className="graph-svg">
        {/* Edges */}
        {edges.map((edge, i) => {
          const from = nodeMap.get(edge.from)
          const to = nodeMap.get(edge.to)
          if (!from || !to) return null
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={`graph-edge${edge.highlighted ? ' highlighted' : ''}`}
              strokeWidth="1.5"
            />
          )
        })}
        {/* Nodes */}
        {nodes.map(node => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="7"
              className={`graph-node state-${node.state}`}
            />
            <text
              x={node.x}
              y={node.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              className="graph-node-label"
              fontSize="5"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function AnimationPlayer({ frames, autoPlay = true, intervalMs = 1400 }: Props) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(autoPlay)

  const frame = frames[current]
  const isFirst = current === 0
  const isLast = current === frames.length - 1

  const next = useCallback(() => {
    setCurrent(c => {
      if (c < frames.length - 1) return c + 1
      setPlaying(false)
      return c
    })
  }, [frames.length])

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(next, intervalMs)
    return () => clearTimeout(id)
  }, [playing, next, current, intervalMs])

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
      {/* Visualization area */}
      <div className="viz-area">
        {frame.array && <ArrayViz cells={frame.array} pointers={frame.pointers} />}
        {frame.nodes && frame.edges && <GraphViz nodes={frame.nodes} edges={frame.edges} />}
        {frame.message && (
          <div className="frame-message">{frame.message}</div>
        )}
      </div>

      {/* Caption */}
      <div className="frame-caption">{frame.caption}</div>

      {/* Progress dots */}
      <div className="frame-dots">
        {frames.map((_, i) => (
          <button
            key={i}
            className={`frame-dot${i === current ? ' active' : ''}`}
            onClick={() => { setCurrent(i); setPlaying(false) }}
            aria-label={`Frame ${i + 1}`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="player-controls">
        <button
          className="ctrl-btn"
          onClick={prev}
          disabled={isFirst}
          aria-label="Previous frame"
        >
          ◀
        </button>
        <button
          className="ctrl-btn play-btn"
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? '⏸' : isLast ? '↺' : '▶'}
        </button>
        <button
          className="ctrl-btn"
          onClick={() => { next(); setPlaying(false) }}
          disabled={isLast}
          aria-label="Next frame"
        >
          ▶
        </button>
        <span className="frame-counter">{current + 1} / {frames.length}</span>
      </div>
    </div>
  )
}
