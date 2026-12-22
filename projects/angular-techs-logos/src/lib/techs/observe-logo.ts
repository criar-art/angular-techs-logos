const listeners = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | undefined

/** Preload one or two rows before they enter the viewport, using a single observer. */
export function observeLogo(element: Element, load: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    load()
    return () => {}
  }

  const tracker = observer ??= new IntersectionObserver((entries, current) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue

      const start = listeners.get(entry.target)
      current.unobserve(entry.target)
      listeners.delete(entry.target)
      start?.()
    }
  }, { rootMargin: '180px 0px' })

  listeners.set(element, load)
  tracker.observe(element)
  return () => {
    listeners.delete(element)
    tracker.unobserve(element)
  }
}
