import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

export function CursorGlow() {
  const reducedMotion = usePrefersReducedMotion()
  const [pos, setPos] = useState({ x: -1000, y: -1000 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden
    >
      <div
        className="absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(20_184_166_/_0.12)_0%,rgb(99_102_241_/_0.05)_40%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(45_212_191_/_0.11)_0%,rgb(139_92_246_/_0.05)_42%,transparent_70%)]"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
    </div>
  )
}
