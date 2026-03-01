import { useState, useEffect, type RefObject } from "react"

export function useInView(
  ref: RefObject<HTMLElement | null>,
  options: { threshold?: number } = {}
) {
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: options.threshold ?? 0.1 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, options.threshold])

  return isInView
}
