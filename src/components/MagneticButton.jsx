import { useContext, useRef, useState } from 'react'
import { AppContext } from '../context/AppContext'

export default function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  maxOffset = 7,
  disabled = false,
  type = 'button',
  onClick,
  title,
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
    if (!canMove || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const rx = e.clientX - (rect.left + rect.width / 2)
    const ry = e.clientY - (rect.top + rect.height / 2)
    const dx = Math.max(-maxOffset, Math.min(maxOffset, rx * strength))
    const dy = Math.max(-maxOffset, Math.min(maxOffset, ry * strength))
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
