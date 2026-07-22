<script setup lang="ts">
// Slider Scroll-Snap Card Carousel (choix confirmé — choix-composants.md) :
// les services réels de Woods Bar (brief.md), pas des photos supplémentaires
// qu'on n'a pas.
import { Beer, UtensilsCrossed, Tv, PartyPopper, Trees } from "lucide-vue-next"

const cards = [
  { icon: Beer, title: "Bières, vins & cocktails", desc: "Mocktails sans alcool disponibles — pour tous les goûts, toute la soirée." },
  { icon: UtensilsCrossed, title: "Snacking", desc: "Planches et petite restauration à partager, pour accompagner un verre." },
  { icon: Tv, title: "Diffusion sportive", desc: "Foot, basket, rugby — l'ambiance d'un vrai bar de sport, écrans grand format." },
  { icon: PartyPopper, title: "Événements & concerts", desc: "Concerts, soirées à thème, fléchettes — le programme change régulièrement." },
  { icon: Trees, title: "Terrasse extérieure", desc: "Le point fort cité par nos clients : chaises longues, auvent, ambiance détendue." },
]
</script>

<template>
  <section id="services" class="w-full py-16">
    <div class="px-6 sm:px-10 lg:px-16">
      <span class="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">Nos services</span>
      <h2 class="mt-3 max-w-lg font-[var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">Un bar à bières complet</h2>
    </div>

    <div
      class="slider-snap-track mt-8 flex gap-5 overflow-x-auto px-6 pb-4 sm:px-10 lg:px-16"
      role="list"
      aria-label="Services de Woods Bar"
    >
      <div class="w-6 shrink-0 sm:hidden" aria-hidden="true" />
      <div
        v-for="c in cards"
        :key="c.title"
        role="listitem"
        class="slider-snap-card flex w-64 shrink-0 flex-col gap-4 rounded-[1.5rem] p-6 sm:w-72"
      >
        <div class="neo-glass flex size-11 items-center justify-center rounded-2xl">
          <component :is="c.icon" class="size-5 text-[var(--color-accent)]" />
        </div>
        <p class="font-[var(--font-heading)] text-base font-bold text-white">{{ c.title }}</p>
        <p class="text-sm text-[var(--color-text-muted)]">{{ c.desc }}</p>
      </div>
      <div class="w-6 shrink-0 sm:hidden" aria-hidden="true" />
    </div>
  </section>
</template>
