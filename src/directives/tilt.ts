import type { Directive } from "vue"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

interface TiltOptions {
  /** Amplitude max de la rotation en degrés (défaut 10). */
  intensity?: number
}

const isCoarsePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches

/**
 * v-tilt — tilt 3D léger qui suit le curseur + spotlight radial (.tilt-card
 * en CSS gère le halo et la bordure en dégradé, cette directive pilote
 * uniquement la rotation GSAP et les variables --spot-x/--spot-y).
 * Généralisation du pattern déjà utilisé dans HeroInteractiveDemo.vue.
 * Désactivée sur touch (pointer: coarse) et prefers-reduced-motion.
 */
export const tilt: Directive<HTMLElement, TiltOptions | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion() || isCoarsePointer()) return

    const intensity = binding.value?.intensity ?? 10
    el.classList.add("tilt-card")

    const setRotateX = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power3.out" })
    const setRotateY = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power3.out" })

    function onMove(e: MouseEvent) {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      setRotateY((px - 0.5) * intensity)
      setRotateX((0.5 - py) * intensity)
      el.style.setProperty("--spot-x", `${px * 100}%`)
      el.style.setProperty("--spot-y", `${py * 100}%`)
    }

    function onLeave() {
      setRotateX(0)
      setRotateY(0)
    }

    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseleave", onLeave)

    // Nettoyage stocké sur l'élément pour le hook unmounted (évite une closure
    // par instance perdue lors du re-render du binding).
    ;(el as HTMLElement & { __tiltCleanup?: () => void }).__tiltCleanup = () => {
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseleave", onLeave)
    }
  },
  unmounted(el) {
    ;(el as HTMLElement & { __tiltCleanup?: () => void }).__tiltCleanup?.()
  },
}
