let frame = 0

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (t - 1) ** 4)

/**
 * Scrolls the window so `element` sits `offset` px from the top, matching the
 * reference (800ms, easeInOutQuart, -80px). A new call cancels a running one.
 */
export function smoothScrollTo(element: HTMLElement, offset = -80, duration = 800) {
  cancelAnimationFrame(frame)
  const start = window.scrollY
  const target = element.getBoundingClientRect().top + start + offset
  const startTime = performance.now()

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    window.scrollTo(0, start + (target - start) * easeInOutQuart(progress))
    if (progress < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}
