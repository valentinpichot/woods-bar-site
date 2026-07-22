<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

// Traitement premium transversal — barre de progression de scroll globale,
// indépendante de la variante de Nav utilisée (voir stack-technique-exemple.md
// § Traitements premium transversaux). Montée une fois dans App.vue.
const barEl = ref<HTMLElement | null>(null)
let st: ScrollTrigger | null = null

onMounted(() => {
  if (prefersReducedMotion() || !barEl.value) return
  st = ScrollTrigger.create({
    trigger: document.documentElement,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      gsap.set(barEl.value, { scaleX: self.progress })
    },
  })
})
onBeforeUnmount(() => st?.kill())
</script>

<template>
  <div class="scroll-progress-track fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
    <div ref="barEl" class="scroll-progress-bar h-full w-full origin-left"></div>
  </div>
</template>
