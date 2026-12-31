import { useContext, useRef, useState } from 'react'
import { MessContext } from '../context/MessContext'

/**
 * MagneticButton — subtle cursor-attracting CTA button with inner parallax.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  maxOffset = 8,
  disabled = false,
  type = 'button',
  onClick,
  title,
  ...rest
}) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  const ctx = useContext(MessContext)
  const magneticOn = ctx ? ctx.magneticEnabled : true

  const canMagnetize =
    magneticOn &&
    !disabled &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const handleMove = (e) => {
    if (!canMagnetize || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength))
    const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * strength))
    ref.current.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
    ref.current.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
    if (!active) setActive(true)
  }

  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.setProperty('--mag-x', '0px')
    ref.current.style.setProperty('--mag-y', '0px')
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
      className={`magnetic-btn ${className}`}
      {...rest}
    >
      <span className="magnetic-inner">{children}</span>
    </button>
  )
}
