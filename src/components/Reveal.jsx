import { useScrollReveal } from '../hooks/useScrollReveal.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

function motionClasses(visible, variant) {
  if (variant === 'scale') {
    return visible
      ? 'translate-y-0 opacity-100 scale-100 blur-none'
      : 'translate-y-6 opacity-0 scale-[0.96] blur-sm'
  }
  if (variant === 'left') {
    return visible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
  }
  return visible ? 'translate-y-0 opacity-100' : 'translate-y-14 opacity-0'
}

export function Reveal({ children, className = '', as: Component = 'div', delay = 0, variant = 'up' }) {
  const reduced = usePrefersReducedMotion()
  const { ref, visible: ioVisible } = useScrollReveal({ disabled: reduced })
  const visible = reduced ? true : ioVisible

  const style = delay && !reduced ? { transitionDelay: `${delay}ms` } : undefined

  return (
    <Component
      ref={ref}
      style={style}
      className={`will-change-transform motion-reduce:!translate-x-0 motion-reduce:!translate-y-0 motion-reduce:!scale-100 motion-reduce:!opacity-100 motion-reduce:!blur-none motion-reduce:!transition-none ${motionClasses(visible, variant)} transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 ${className}`}
    >
      {children}
    </Component>
  )
}
