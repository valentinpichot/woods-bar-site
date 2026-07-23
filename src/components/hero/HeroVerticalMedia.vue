<script setup lang="ts">
// Hero Vertical Media (choix confirmé — choix-composants.md) : la seule
// vraie photo terrain disponible (terrasse avec clients, brief.md) en
// plein cadre portrait, logo/mascotte en reveal via le Preloader, texte en
// overlay. Ancre l'identité "24H Hunaudières" dès la première seconde.
import { ArrowUpRight, MapPin, Clock } from "lucide-vue-next"
import { Button } from "@/components/ui/button"
import { scrollToHash } from "@/composables/useLenis"
</script>

<template>
  <section id="accueil" class="grain-overlay relative flex min-h-[100svh] w-full items-end overflow-hidden">
    <img
      src="/images/terrasse-clients.jpg"
      alt="Clients attablés sur la terrasse extérieure de Woods Bar, sous l'auvent rouge"
      class="hero-kenburns absolute inset-0 h-full w-full object-cover object-[75%_30%]"
      fetchpriority="high"
    />
    <div class="hero-scrim absolute inset-0"></div>

    <div class="relative z-10 w-full px-6 pb-16 sm:px-10 lg:px-16">
      <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">
        <MapPin class="size-3.5" /> Sur la ligne droite des 24H — Ruaudin
      </span>
      <h1 class="mt-4 max-w-xl font-[var(--font-heading)] text-4xl font-bold leading-[1.05] text-white sm:text-5xl">
        Bienvenue chez Woods Bar, votre QG bières &amp; ambiance
      </h1>
      <p class="mt-4 max-w-md text-sm text-white/80">
        Posez vos valises : bières, vins, cocktails &amp; mocktails, snacking et une ambiance chaleureuse, sur la terrasse ou à l'intérieur.
      </p>
      <div class="neo-glass mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white">
        <Clock class="size-4 text-[var(--color-accent)]" /> Lundi – Samedi · 15h – 23h
      </div>
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <Button size="lg" @click="scrollToHash('#contact')"> Nous contacter <ArrowUpRight class="size-4" data-icon="inline-end" /> </Button>
        <Button size="lg" variant="ghost" @click="scrollToHash('#infos')">Horaires &amp; adresse</Button>
      </div>
    </div>
  </section>
</template>
