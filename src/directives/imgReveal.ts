import type { Directive } from "vue"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

interface ImgRevealOptions {
  direction?: "left" | "right" | "up" | "down"
  duration?: number
}

const CLIP_FROM: Record<NonNullable<ImgRevealOptions["direction"]>, string> = {
  left: "inset(0 0 0 100%)",
  right: "inset(0 100% 0 0)",
  up: "inset(100% 0 0 0)",
  down: "inset(0 0 100% 0)",
}

/**
 * v-img-reveal — balayage en clip-path (wipe) quand l'élément entre dans le
 * viewport, au lieu d'un simple fade. Complète v-img-fade (fondu au
 * chargement de l'image) — les deux sont combinables sur le même <img>.
 * Traitement premium transversal, voir stack-technique-exemple.md.
 * Respecte prefers-reduced-motion (image visible directement, sans clip).
 */
export const imgReveal: Directive<HTMLElement, ImgRevealOptions | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion()) return

    const opts = binding.value ?? {}
    const from = CLIP_FROM[opts.direction ?? "left"]

    gsap.set(el, { clipPath: from })
    el.style.willChange = "clip-path"

    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          clipPath: "inset(0 0 0 0)",
          duration: opts.duration ?? 1.1,
          ease: "power4.inOut",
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
