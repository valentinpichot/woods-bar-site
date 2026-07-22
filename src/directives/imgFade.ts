import type { Directive } from "vue"

/**
 * v-img-fade — fondu d'apparition de l'image dès qu'elle est réellement chargée
 * (et non au moment où son conteneur devient visible au scroll). Évite le "pop"
 * d'une image qui termine son chargement après l'animation de reveal du conteneur.
 */
export const imgFade: Directive<HTMLImageElement> = {
  mounted(el) {
    el.classList.add("img-fade")
    const reveal = () => el.classList.add("img-fade-in")
    if (el.complete && el.naturalWidth > 0) {
      reveal()
    } else {
      el.addEventListener("load", reveal, { once: true })
    }
  },
}
