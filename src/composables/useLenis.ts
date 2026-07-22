import { onMounted, onUnmounted, shallowRef } from "vue"
import Lenis from "lenis"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

/**
 * Smooth scroll (Lenis) synchronisé avec GSAP ScrollTrigger.
 * Voir 06-Agent-Dev/stack-technique-exemple.md pour le pattern de référence.
 *
 * Instance partagée au niveau module (même pattern que useCookieConsent) :
 * ce site mono-page a besoin de scroller vers des ancres depuis la Navbar,
 * pas seulement depuis App.vue — une seconde instance Lenis créée localement
 * désynchroniserait le scroll réel de l'état interne de la première.
 */
const lenis = shallowRef<Lenis | null>(null)

export function useLenis() {
  let tickerFn: ((time: number) => void) | null = null

  onMounted(() => {
    if (prefersReducedMotion()) return

    const instance = new Lenis({ autoRaf: false })
    instance.on("scroll", ScrollTrigger.update)

    tickerFn = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    lenis.value = instance
  })

  onUnmounted(() => {
    if (tickerFn) gsap.ticker.remove(tickerFn)
    lenis.value?.destroy()
    lenis.value = null
  })

  return { lenis }
}

/**
 * Scroll vers une ancre de la page (nav, CTA) via l'instance Lenis partagée.
 * Retombe sur scrollIntoView natif si Lenis est absent (reduced-motion) ou
 * pas encore monté.
 */
export function scrollToHash(hash: string) {
  const id = hash.replace("#", "")
  const target = document.getElementById(id)
  if (!target) return
  if (lenis.value) {
    lenis.value.scrollTo(target, { offset: -88 })
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" })
  }
}
