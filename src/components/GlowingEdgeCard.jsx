import { useContext, useRef } from 'react'
import { AppContext } from '../context/AppContext'

/**
 * GlowingEdgeCard — interactive pointer-tracking mesh gradient border & edge glow.
 * Adapted cleanly for JSX + Tailwind without extra dependencies.
 */
export default function GlowingEdgeCard({ className = '', children, ...props }) {
  const cardRef = useRef(null)
  const ctx = useContext(AppContext)
  const mode = ctx?.theme === 'light' ? 'light' : 'dark'

  const round = (v, p = 3) => parseFloat(v.toFixed(p))
  const clamp = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = x - cx
    const dy = y - cy

    let deg = 0
    if (dx !== 0 || dy !== 0) {
      deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90
      if (deg < 0) deg += 360
    }

    const kx = dx !== 0 ? cx / Math.abs(dx) : Infinity
    const ky = dy !== 0 ? cy / Math.abs(dy) : Infinity
    const edge = clamp(1 / Math.min(kx, ky), 0, 1)

    el.style.setProperty('--pointer-x', `${round(clamp((100 / rect.width) * x))}%`)
    el.style.setProperty('--pointer-y', `${round(clamp((100 / rect.height) * y))}%`)
    el.style.setProperty('--pointer-deg', `${round(deg)}deg`)
    el.style.setProperty('--pointer-d', `${round(edge * 100)}`)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`glowing-edge-card group relative rounded-2xl ${
        mode === 'light' ? 'glowing-edge-light' : 'glowing-edge-dark'
      } ${className}`}
      {...props}
    >
      <div className="glowing-card-mesh-border" />
      <div className="glowing-card-mesh-bg" />
      <div className="glowing-card-glow" />
      <div className="relative z-10 w-full h-full rounded-[inherit] glass overflow-hidden">
        {children}
      </div>
    </div>
  )
}
