<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue"
import { Menu, X, Phone } from "lucide-vue-next"
import Logo from "@/components/layout/Logo.vue"
import { Button } from "@/components/ui/button"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { scrollToHash } from "@/composables/useLenis"

// Nav Glass Pill (choix confirmé — choix-composants.md) : pill flottante en
// glassmorphism, ancres de page (site mono-page) plutôt que des routes.
const open = ref(false)

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#avis", label: "Avis" },
  { href: "#infos", label: "Infos & horaires" },
  { href: "#contact", label: "Contact" },
]

function go(href: string) {
  open.value = false
  scrollToHash(href)
}

// Indicateur actif glissant — traitement premium transversal (voir
// stack-technique-exemple.md § Traitements premium transversaux). Suit la
// section visible via IntersectionObserver (site mono-page, pas de route à
// observer) et anime une pastille de fond derrière le lien actif.
const listEl = ref<HTMLElement | null>(null)
const indicatorEl = ref<HTMLElement | null>(null)
const activeIndex = ref(0)

async function moveIndicator() {
  await nextTick()
  if (!listEl.value || !indicatorEl.value) return
  // Ne pas utiliser `.children[activeIndex]` directement : le <div> indicateur
  // est lui-même le premier enfant du <ul>, ce qui décale tous les index de 1
  // (index 0 récupérait l'indicateur au lieu du premier <li>). On ne cible que
  // les <li> réels.
  const items = listEl.value.querySelectorAll(":scope > li")
  const activeLi = items[activeIndex.value] as HTMLElement | undefined
  if (!activeLi) return
  const x = activeLi.offsetLeft
  const width = activeLi.offsetWidth
  if (prefersReducedMotion()) {
    gsap.set(indicatorEl.value, { x, width, opacity: 1 })
  } else {
    gsap.to(indicatorEl.value, { x, width, opacity: 1, duration: 0.5, ease: "power3.out" })
  }
}

onMounted(() => {
  moveIndicator()
  const sections = links.map((l) => document.getElementById(l.href.replace("#", ""))).filter((el): el is HTMLElement => !!el)
  if (sections.length === 0) return
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((e) => e.isIntersecting)
      if (!visible) return
      const idx = sections.findIndex((s) => s === visible.target)
      if (idx !== -1) {
        activeIndex.value = idx
        moveIndicator()
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  )
  sections.forEach((s) => observer.observe(s))
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 w-full px-4 pt-4 sm:px-6 sm:pt-5">
    <nav class="neo-glass flex h-16 items-center justify-between rounded-[2rem] px-4 sm:px-6">
      <a href="#accueil" aria-label="Woods Bar — accueil" class="relative z-10 shrink-0" @click.prevent="go('#accueil')">
        <Logo class="text-base sm:text-lg" :img-size="88" />
      </a>

      <ul ref="listEl" class="relative hidden items-center gap-0.5 lg:flex">
        <div
          ref="indicatorEl"
          class="nav-active-indicator absolute inset-y-1 left-0 rounded-full bg-white/15"
          style="width: 0; opacity: 0"
        ></div>
        <li v-for="(link, i) in links" :key="i" class="relative z-10">
          <a
            :href="link.href"
            class="block rounded-full px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
            @click.prevent="go(link.href)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <a href="tel:+33243189433">
          <Button size="sm" class="hidden lg:inline-flex"><Phone class="size-4" data-icon="inline-start" />Appeler</Button>
        </a>

        <button
          class="neo-glass neo-glass-pressable flex size-10 cursor-pointer items-center justify-center rounded-2xl lg:hidden"
          aria-label="Ouvrir le menu"
          @click="open = !open"
        >
          <Menu v-if="!open" class="size-5 text-white" />
          <X v-else class="size-5 text-white" />
        </button>
      </div>
    </nav>

    <div v-if="open" class="neo-glass-solid mt-2 rounded-[2rem] px-6 py-5 lg:hidden">
      <ul class="flex flex-col gap-1">
        <li v-for="(link, i) in links" :key="i">
          <a
            :href="link.href"
            class="block rounded-full px-4 py-3 text-base font-medium text-white/90 hover:bg-white/10 hover:text-white"
            @click.prevent="go(link.href)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>
