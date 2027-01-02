import { useContext, useRef, useState } from 'react'
import { AppContext } from '../context/AppContext'

/**
 * MagneticButton — interactive CTA button with subtle magnetic pull
 * and a cursor-position radial glow driven by --glow-x / --glow-y.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  maxOffset = 7,
  disabled = false,
  type = 'button',
  onClick,
  title,
  showArrow = false,
  ...rest
}) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  const ctx = useContext(AppContext)
  const enabled = ctx ? ctx.magneticEnabled : true

  const canMove =
    enabled &&
    !disabled &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const handleMove = (e) => {
    const el = ref.current
    if (!el || disabled) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--glow-x', `${x.toFixed(1)}px`)
    el.style.setProperty('--glow-y', `${y.toFixed(1)}px`)

    if (canMove) {
      const rx = x - rect.width / 2
      const ry = y - rect.height / 2
      const dx = Math.max(-maxOffset, Math.min(maxOffset, rx * strength))
      const dy = Math.max(-maxOffset, Math.min(maxOffset, ry * strength))
      el.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
      el.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
    }
    if (!active) setActive(true)
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--mag-x', '0px')
    el.style.setProperty('--mag-y', '0px')
    setActive(false)
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      title={title}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-active={active}
      className={`magnetic-btn glow-cta-btn ${className}`}
      {...rest}
    >
      <span className="glow-cta-spotlight" aria-hidden="true" />
      <span className="magnetic-inner relative z-10">
        {children}
        {showArrow && (
          <svg
            className="glow-cta-arrow w-3.5 h-3.5 shrink-0"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </button>
  )
}
