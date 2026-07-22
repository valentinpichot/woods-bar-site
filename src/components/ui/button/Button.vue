<script setup lang="ts">
import { type HTMLAttributes, computed, onBeforeUnmount, onMounted, ref } from "vue"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-default)] text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        default: "neo-btn-primary bg-[var(--color-primary)] text-[var(--color-secondary)] hover:bg-[var(--color-primary-dark)]",
        accent: "neo-btn-accent bg-[var(--color-accent)] text-[var(--color-secondary)] hover:opacity-95",
        outline: "neo neo-hover neo-pressable border border-[var(--color-primary)]/20 text-[var(--color-primary)]",
        ghost: "text-[var(--color-text)] hover:bg-white/10",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-sm",
        lg: "h-13 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonVariants = VariantProps<typeof buttonVariants>

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariants["variant"]
    size?: ButtonVariants["size"]
    class?: HTMLAttributes["class"]
  }>(),
  { variant: "default", size: "default" }
)

const classes = computed(() => cn(buttonVariants({ variant: props.variant, size: props.size }), props.class))

// Bouton magnétique — traitement premium transversal appliqué à tous les CTA
// du site (voir stack-technique-exemple.md § Traitements premium
// transversaux). Attire légèrement le bouton vers le curseur au survol,
// revient à sa place avec un ease élastique au départ. Désactivé sur
// touch/prefers-reduced-motion (pas de mousemove pertinent).
const btnEl = ref<HTMLButtonElement | null>(null)
let setX: ((v: number) => void) | undefined
let setY: ((v: number) => void) | undefined

function onMove(e: MouseEvent) {
  if (!btnEl.value) return
  const rect = btnEl.value.getBoundingClientRect()
  const px = e.clientX - (rect.left + rect.width / 2)
  const py = e.clientY - (rect.top + rect.height / 2)
  setX?.(px * 0.25)
  setY?.(py * 0.35)
}

function onLeave() {
  gsap.to(btnEl.value, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" })
}

onMounted(() => {
  if (!btnEl.value || prefersReducedMotion() || (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches)) return
  setX = gsap.quickTo(btnEl.value, "x", { duration: 0.3, ease: "power3.out" })
  setY = gsap.quickTo(btnEl.value, "y", { duration: 0.3, ease: "power3.out" })
  btnEl.value.addEventListener("mousemove", onMove)
  btnEl.value.addEventListener("mouseleave", onLeave)
})
onBeforeUnmount(() => {
  btnEl.value?.removeEventListener("mousemove", onMove)
  btnEl.value?.removeEventListener("mouseleave", onLeave)
})
</script>

<template>
  <button ref="btnEl" :class="classes">
    <slot />
  </button>
</template>
