<script setup lang="ts">
import { onMounted, ref } from "vue"
import Logo from "@/components/layout/Logo.vue"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

// Preloader — traitement premium transversal (voir stack-technique-exemple.md
// § Traitements premium transversaux). Monté une fois dans App.vue : ne se
// déclenche qu'au premier chargement de la page, jamais sur les navigations
// internes gérées par vue-router (la transition de page §6 s'en charge déjà).
// Logo centré, reveal GSAP, maintenu 2s à l'écran, puis sortie en slide+fade
// vers le haut. Désactivé sur prefers-reduced-motion — le site s'affiche
// directement, jamais d'attente forcée pour un visiteur qui a demandé moins
// de mouvement.
const DISPLAY_MS = 2000

const visible = ref(!prefersReducedMotion())
const overlayEl = ref<HTMLElement | null>(null)
const logoEl = ref<HTMLElement | null>(null)

onMounted(() => {
  if (prefersReducedMotion() || !overlayEl.value || !logoEl.value) return

  document.body.style.overflow = "hidden"

  gsap.set(logoEl.value, { opacity: 0, scale: 0.85 })
  gsap.to(logoEl.value, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" })

  // Overlay toujours pleinement opaque (jamais de fondu) : seule la position
  // (y) anime, pour ne jamais laisser transparaître le contenu en dessous
  // pendant la sortie.
  gsap.to(overlayEl.value, {
    y: "-100%",
    duration: 0.8,
    delay: DISPLAY_MS / 1000,
    ease: "power3.inOut",
    onComplete: () => {
      visible.value = false
      document.body.style.overflow = ""
    },
  })
})
</script>

<template>
  <div v-if="visible" ref="overlayEl" class="preloader fixed inset-0 z-[100] flex items-center justify-center" aria-hidden="true">
    <div ref="logoEl">
      <Logo class="text-3xl sm:text-4xl" />
    </div>
  </div>
</template>
