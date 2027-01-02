import { useCallback, useEffect, useRef, useState } from 'react'

const DEFAULT_PARTICLE_COUNT = 10
const DEFAULT_SPOTLIGHT_RADIUS = 260
const DEFAULT_GLOW_COLOR = '255, 107, 74' // coral sunset accent

/**
 * MagicBentoCard — Interactive flashcard with spotlight overlay,
 * reactive border glow, floating particle stars, 3D tilt, magnetism,
 * and click ripple effect. Zero external animation dependencies.
 */
export default function MagicBentoCard({
  children,
  className = '',
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  enableTilt = true,
  enableMagnetism = true,
  clickEffect = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  disableAnimations = false,
  ...props
}) {
  const cardRef = useRef(null)
  const particlesRef = useRef([])
  const timeoutsRef = useRef([])
  const isHoveredRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const reduced =
    disableAnimations ||
    isMobile ||
    (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    particlesRef.current.forEach((p) => {
      p.style.opacity = '0'
      p.style.transform = 'scale(0)'
      setTimeout(() => p.remove(), 260)
    })
    particlesRef.current = []
  }, [])

  const spawnParticles = useCallback(() => {
    if (!enableStars || reduced || !cardRef.current || !isHoveredRef.current) return
    const { width, height } = cardRef.current.getBoundingClientRect()

    for (let i = 0; i < particleCount; i++) {
      const tid = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return
        const x = Math.random() * width
        const y = Math.random() * height
        const dx = (Math.random() - 0.5) * 64
        const dy = (Math.random() - 0.5) * 64
        const dur = 2.2 + Math.random() * 1.8

        const dot = document.createElement('div')
        dot.className = 'magic-particle'
        dot.style.left = `${x}px`
        dot.style.top = `${y}px`
        dot.style.setProperty('--p-dx', `${dx}px`)
        dot.style.setProperty('--p-dy', `${dy}px`)
        dot.style.setProperty('--p-dur', `${dur}s`)
        dot.style.background = `rgba(${glowColor}, 0.95)`
        dot.style.boxShadow = `0 0 8px rgba(${glowColor}, 0.65)`

        cardRef.current.appendChild(dot)
        particlesRef.current.push(dot)
        requestAnimationFrame(() => {
          dot.classList.add('active')
        })
      }, i * 65)
      timeoutsRef.current.push(tid)
    }
  }, [enableStars, reduced, particleCount, glowColor])

  useEffect(() => {
    const el = cardRef.current
    if (!el || reduced) return

    const onEnter = () => {
      isHoveredRef.current = true
      spawnParticles()
    }

    const onLeave = () => {
      isHoveredRef.current = false
      clearParticles()
      el.style.transform = ''
    }

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const cx = rect.width / 2
      const cy = rect.height / 2

      el.style.setProperty('--mouse-x', `${x}px`)
      el.style.setProperty('--mouse-y', `${y}px`)
      el.style.setProperty('--spotlight-radius', `${spotlightRadius}px`)
      el.style.setProperty('--bento-glow-rgb', glowColor)

      const parts = []
      if (enableTilt) {
        const rx = ((y - cy) / cy) * -5.5
        const ry = ((x - cx) / cx) * 5.5
        parts.push(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`)
      }
      if (enableMagnetism) {
        const mx = (x - cx) * 0.04
        const my = (y - cy) * 0.04
        parts.push(`translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`)
      }
      if (parts.length) el.style.transform = parts.join(' ')
    }

    const onClick = (e) => {
      if (!clickEffect) return
      const rect = el.getBoundingClientRect()
      const ripple = document.createElement('span')
      ripple.className = 'magic-ripple'
      ripple.style.left = `${e.clientX - rect.left}px`
      ripple.style.top = `${e.clientY - rect.top}px`
      ripple.style.background = `rgba(${glowColor}, 0.35)`
      el.appendChild(ripple)
      setTimeout(() => ripple.remove(), 650)
    }

    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    el.addEventListener('mousemove', onMove)
    el.addEventListener('click', onClick)

    return () => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('click', onClick)
      clearParticles()
    }
  }, [reduced, spawnParticles, clearParticles, enableTilt, enableMagnetism, clickEffect, spotlightRadius, glowColor])

  return (
    <div
      ref={cardRef}
      className={`magic-bento-card glass relative overflow-hidden rounded-2xl ${className}`}
      style={{
        '--spotlight-radius': `${spotlightRadius}px`,
        '--bento-glow-rgb': glowColor,
      }}
      {...props}
    >
      {enableSpotlight && <div className="magic-spotlight" aria-hidden="true" />}
      {enableBorderGlow && <div className="magic-border-glow" aria-hidden="true" />}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  )
}
