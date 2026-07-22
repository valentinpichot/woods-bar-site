import type { Directive } from "vue"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

interface RevealOptions {
  children?: boolean
  y?: number
  duration?: number
  stagger?: number
  delay?: number
}

/**
 * v-reveal — révèle un élément (fade + translateY) quand il entre dans le
 * viewport au scroll. v-reveal="{ children: true }" anime les enfants directs
 * en stagger (utile pour des grilles de cards).
 * Respecte prefers-reduced-motion (aucune animation, contenu visible direct).
 */
export const reveal: Directive<HTMLElement, RevealOptions | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return

    const opts = binding.value ?? {}
    const targets = opts.children ? Array.from(el.children) : [el]
    if (targets.length === 0) return

    gsap.set(targets, { opacity: 0, y: opts.y ?? 28 })

    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: opts.duration ?? 0.7,
          delay: opts.delay ?? 0,
          stagger: opts.stagger ?? 0.12,
          ease: "power3.out",
        })
      },
    })
  },
  unmounted(el) {
    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === el) st.kill()
    })
  },
}
