import { useEffect } from 'react'
import '../styles/reveal.css'

/**
 * Scroll reveal for the elements on a page. Call it once in a page component.
 *
 *   data-reveal            the element animates in when it scrolls into view
 *   data-reveal="left"     variants: up (default), left, right, zoom
 *   data-reveal-stagger    its direct children animate in one after another
 *
 * Once revealed, an element gets a `data-in` attribute. React does not manage
 * that attribute, so re-renders (hover state, tabs) never hide it again.
 * Elements rendered later (a filter that swaps a list) are picked up too.
 */
const SELECTOR = '[data-reveal]:not([data-in]), [data-reveal-stagger]:not([data-in])'

export default function useReveal() {
  useEffect(() => {
    const show = (el) => {
      if (el.hasAttribute('data-reveal-stagger')) {
        Array.from(el.children).forEach((child, i) => {
          child.style.setProperty('--rd', `${Math.min(i * 0.09, 0.72)}s`)
        })
      }
      el.setAttribute('data-in', '')
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io =
      reduce || !('IntersectionObserver' in window)
        ? null
        : new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                show(entry.target)
                io.unobserve(entry.target)
              })
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0 },
          )

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => (io ? io.observe(el) : show(el)))
    scan()

    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io?.disconnect()
    }
  }, [])
}
