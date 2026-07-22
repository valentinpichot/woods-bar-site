<script setup lang="ts">
import { ArrowUpRight, Instagram, Facebook } from "lucide-vue-next"
import Logo from "@/components/layout/Logo.vue"
import { scrollToHash } from "@/composables/useLenis"

// Footer Minimal Sticky (choix confirmé — choix-composants.md) : une ligne,
// logo + liens essentiels + CTA. Coordonnées légales en fine print dessous.
const year = new Date().getFullYear()

const links = [
  { href: "#services", label: "Services" },
  { href: "#avis", label: "Avis" },
  { href: "#infos", label: "Horaires" },
  { href: "#contact", label: "Contact" },
]
</script>

<template>
  <footer class="border-t border-white/10 bg-[var(--color-secondary)] text-white">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 py-8 sm:flex-row sm:justify-between sm:px-10 lg:px-16">
      <a href="#accueil" @click.prevent="scrollToHash('#accueil')"><Logo class="text-base" /></a>

      <ul class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/70">
        <li v-for="(link, i) in links" :key="i">
          <a :href="link.href" class="hover:text-white" @click.prevent="scrollToHash(link.href)">{{ link.label }}</a>
        </li>
      </ul>

      <a
        href="tel:+33243189433"
        class="neo-btn-primary flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-bold text-white"
      >
        Nous appeler <ArrowUpRight class="size-3.5" />
      </a>
    </div>

    <div class="border-t border-white/10 px-6 py-5 text-center text-xs text-white/45">
      <p>
        ZAC des Hunaudières · 388 Route du Petit Bel Oeuvre, 72230 Ruaudin —
        <a href="mailto:woods.bar@outlook.fr" class="hover:underline">woods.bar@outlook.fr</a>
      </p>
      <p class="mt-2 flex items-center justify-center gap-4">
        <a
          href="https://www.facebook.com/profile.php?id=61584704973590"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Woods Bar sur Facebook"
          class="inline-flex items-center gap-1 hover:text-white/80"
        >
          <Facebook class="size-3.5" /> Facebook
        </a>
        <a
          href="https://instagram.com/woods_barlm"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Woods Bar sur Instagram"
          class="inline-flex items-center gap-1 hover:text-white/80"
        >
          <Instagram class="size-3.5" /> Instagram
        </a>
      </p>
      <p class="mt-2">© {{ year }} Woods Bar — Tous droits réservés</p>
    </div>
  </footer>
</template>
