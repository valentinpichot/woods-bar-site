<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

// Curseur custom global — traitement premium transversal (voir
// stack-technique-exemple.md § Traitements premium transversaux). Remplace le
// curseur natif sur desktop (pointer: fine) uniquement, grossit sur les
// éléments interactifs. Désactivé sur touch et prefers-reduced-motion — le
// curseur natif reste alors inchangé, aucune classe body appliquée.
const HOVER_SELECTOR = "a, button, input, textarea, select, [role='button'], [data-cursor-hover], .tilt-card"
const isCoarsePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches

const cursorEl = ref<HTMLElement | null>(null)
const active = ref(false)
const hovering = ref(false)
let setX: ((v: number) => void) | undefined
let setY: ((v: number) => void) | undefined

function onMove(e: MouseEvent) {
  setX?.(e.clientX)
  setY?.(e.clientY)
  if (!active.value) active.value = true
  const target = e.target as HTMLElement | null
  hovering.value = !!target?.closest?.(HOVER_SELECTOR)
}

function onLeaveWindow() {
  active.value = false
}

onMounted(() => {
  if (prefersReducedMotion() || isCoarsePointer() || !cursorEl.value) return
  document.body.classList.add("custom-cursor-active")
  setX = gsap.quickTo(cursorEl.value, "x", { duration: 0.15, ease: "power3.out" })
  setY = gsap.quickTo(cursorEl.value, "y", { duration: 0.15, ease: "power3.out" })
  window.addEventListener("mousemove", onMove)
  document.documentElement.addEventListener("mouseleave", onLeaveWindow)
})
onBeforeUnmount(() => {
  document.body.classList.remove("custom-cursor-active")
  window.removeEventListener("mousemove", onMove)
  document.documentElement.removeEventListener("mouseleave", onLeaveWindow)
})
</script>

<template>
  <div
    ref="cursorEl"
    class="custom-cursor pointer-events-none fixed left-0 top-0 z-[70]"
    :class="{ 'is-active': active, 'is-hovering': hovering }"
    aria-hidden="true"
  ></div>
</template>
