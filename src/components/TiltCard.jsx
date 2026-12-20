import { useRef } from 'react'

/**
 * Pointer-driven 3D tilt. Disabled for touch pointers and for users who ask
 * for reduced motion, so it never fights accessibility or performance.
 */
export default function TiltCard({ children, className = '', strength = 7 }) {
  const ref = useRef(null)
  const frame = useRef(0)

  const reset = () => {
    const node = ref.current
    if (!node) return
    node.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)'
  }

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      node.style.transform = `perspective(1100px) rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(
        px * strength
      ).toFixed(2)}deg)`
    })
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`tilt-card transition-transform duration-500 ease-silk ${className}`}
    >
      {children}
    </div>
  )
}
