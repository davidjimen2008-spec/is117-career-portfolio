import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const progress = document.createElement('div')
    progress.id = 'scroll-progress'
    progress.setAttribute('aria-hidden', 'true')
    document.body.append(progress)

    let progressFrame = 0
    const updateProgress = () => {
      if (progressFrame) return

      progressFrame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        const amount = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
        progress.style.transform = `scaleX(${amount})`
        progressFrame = 0
      })
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    const observer = !reducedMotion && 'IntersectionObserver' in window
      ? new IntersectionObserver((entries, currentObserver) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' })
      : null

    const revealSelector = [
      '.portfolio-home .portfolio-hero-copy > *',
      '.portfolio-home .portfolio-visual',
      '.portfolio-home .portfolio-step',
      '.portfolio-home .portfolio-facts > div',
      '.portfolio-home .portfolio-section-heading > *',
      '.portfolio-home .portfolio-project-card',
      '.portfolio-home .portfolio-bottom-grid > *',
      '.portfolio-home .portfolio-footer > *',
      '.VPDoc .vp-doc h1',
      '.VPDoc .vp-doc h2',
      '.VPDoc .vp-doc h3',
      '.VPDoc .vp-doc p',
      '.VPDoc .vp-doc li',
      '.VPDoc .vp-doc table',
      '.VPDoc .vp-doc blockquote',
      '.VPDoc .vp-doc img'
    ].join(',')

    const revealPage = () => {
      if (!observer) return
      observer.disconnect()

      const siblingOrder = new Map<Element, number>()
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        const parent = element.parentElement
        const order = parent ? siblingOrder.get(parent) ?? 0 : 0
        if (parent) siblingOrder.set(parent, order + 1)

        element.style.setProperty('--reveal-delay', `${Math.min(order, 4) * 70}ms`)
        element.classList.add('motion-reveal')

        if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
          element.classList.add('is-visible')
        } else {
          observer.observe(element)
        }
      })
    }

    let hasNavigated = false
    let routeTimer = 0
    router.onBeforeRouteChange = () => {
      if (!reducedMotion) root.classList.add('route-leaving')
    }
    router.onAfterRouteChanged = () => {
      window.requestAnimationFrame(() => {
        root.classList.remove('route-leaving')
        if (hasNavigated && !reducedMotion) {
          root.classList.add('route-entering')
          window.clearTimeout(routeTimer)
          routeTimer = window.setTimeout(() => root.classList.remove('route-entering'), 360)
        }
        hasNavigated = true
        revealPage()
        updateProgress()
      })
    }

    window.requestAnimationFrame(() => {
      revealPage()
      updateProgress()
    })

    // Handle back-to-top link
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.closest('.back-to-top')) {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })
  }
}
