<script setup lang="ts">
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Quote } from "lucide-vue-next"
import HeroVerticalMedia from "@/components/hero/HeroVerticalMedia.vue"
import SliderScrollSnap from "@/components/slider/SliderScrollSnap.vue"
import ContactMagneticBubbles from "@/components/contact/ContactMagneticBubbles.vue"

const reviews = [
  {
    author: "Bruno Hobon",
    quote: "Terrasse extérieur chaise longue une bière une planche c'est parfait.",
  },
  {
    author: "Arnaud Monjalon",
    quote: "Cadre / Ambiance = Très agréable (on adore les terrasses !). Plats / Boissons = Excellent rapport qualité / prix.",
  },
]
</script>

<template>
  <div>
    <HeroVerticalMedia />

    <!-- Histoire / identité 24H Hunaudières -->
    <section class="w-full px-6 py-20 sm:px-10 lg:px-16">
      <div class="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div v-reveal>
          <span class="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">Notre histoire</span>
          <h2 class="mt-3 font-[var(--font-heading)] text-3xl font-bold leading-tight text-white sm:text-4xl">
            Un bar posé sur la ligne droite des Hunaudières
          </h2>
          <p class="mt-5 text-[var(--color-text-muted)]">
            À la ZAC des Hunaudières, à deux pas du tronçon mythique du circuit des 24 Heures du Mans, Woods Bar est le repaire des amateurs
            de bières, de sport et de bonne ambiance. Bières, vins, cocktails et mocktails, snacking, diffusion sportive (foot, basket,
            rugby) et événements réguliers — concerts, soirées fléchettes — le tout dans un cadre convivial et sans prétention.
          </p>
          <div class="mt-6 flex items-center gap-2 text-sm font-medium text-white/80">
            <MapPin class="size-4 text-[var(--color-accent)]" /> ZAC des Hunaudières — Ruaudin (72230)
          </div>
        </div>
        <div v-tilt class="overflow-hidden rounded-[1.75rem]">
          <img
            v-img-reveal="{ direction: 'right' }"
            src="/images/hero-cover.jpg"
            alt="Visuel Woods Bar — votre QG pour les matchs, avec le logo chope de bière"
            class="h-full w-full object-cover"
            loading="lazy"
            width="1640"
            height="924"
          />
        </div>
      </div>
    </section>

    <SliderScrollSnap />

    <!-- Avis clients -->
    <section id="avis" class="w-full px-6 py-16 sm:px-10 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">Ils y étaient</span>
        <h2 class="mt-3 font-[var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">Avis clients</h2>

        <div v-reveal="{ children: true }" class="mt-8 grid gap-5 sm:grid-cols-2">
          <blockquote v-for="r in reviews" :key="r.author" class="neo rounded-[1.5rem] p-6">
            <Quote class="size-6 text-[var(--color-accent)]" aria-hidden="true" />
            <p class="mt-4 text-white/85">{{ r.quote }}</p>
            <cite class="mt-4 block text-sm font-bold not-italic text-white/60">— {{ r.author }}</cite>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- Infos pratiques -->
    <section id="infos" class="w-full px-6 py-16 sm:px-10 lg:px-16">
      <div v-reveal="{ children: true }" class="mx-auto grid max-w-6xl gap-5 sm:grid-cols-3">
        <div class="neo rounded-[1.5rem] p-6">
          <Clock class="size-6 text-[var(--color-accent)]" aria-hidden="true" />
          <p class="mt-4 font-[var(--font-heading)] text-lg font-bold text-white">Horaires</p>
          <p class="mt-2 text-sm text-[var(--color-text-muted)]">Du lundi au samedi<br />15h – 23h<br />Fermé le dimanche</p>
        </div>
        <div class="neo rounded-[1.5rem] p-6">
          <MapPin class="size-6 text-[var(--color-accent)]" aria-hidden="true" />
          <p class="mt-4 font-[var(--font-heading)] text-lg font-bold text-white">Adresse</p>
          <p class="mt-2 text-sm text-[var(--color-text-muted)]">
            ZAC des Hunaudières<br />388 Route du Petit Bel Oeuvre<br />72230 Ruaudin
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=388+Route+du+Petit+Bel+Oeuvre+72230+Ruaudin"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-block text-sm font-semibold text-[var(--color-accent)] hover:underline"
          >
            Itinéraire →
          </a>
        </div>
        <div class="neo rounded-[1.5rem] p-6">
          <Phone class="size-6 text-[var(--color-accent)]" aria-hidden="true" />
          <p class="mt-4 font-[var(--font-heading)] text-lg font-bold text-white">Nous joindre</p>
          <p class="mt-2 flex flex-col gap-1 text-sm text-[var(--color-text-muted)]">
            <a href="tel:+33243189433" class="hover:text-white">02 43 18 94 33</a>
            <a href="mailto:woods.bar@outlook.fr" class="inline-flex items-center gap-1.5 hover:text-white"
              ><Mail class="size-3.5" /> woods.bar@outlook.fr</a
            >
          </p>
          <div class="mt-3 flex items-center gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61584704973590"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woods Bar sur Facebook"
              class="text-[var(--color-text-muted)] hover:text-white"
            >
              <Facebook class="size-5" />
            </a>
            <a
              href="https://instagram.com/woods_barlm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woods Bar sur Instagram"
              class="text-[var(--color-text-muted)] hover:text-white"
            >
              <Instagram class="size-5" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="w-full px-6 py-20 sm:px-10 lg:px-16">
      <div class="mx-auto max-w-3xl text-center">
        <span class="text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]">Contact</span>
        <h2 class="mt-3 font-[var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">Une envie, une question ?</h2>
        <p class="mt-4 text-[var(--color-text-muted)]">
          Choisissez la raison de votre message, ou appelez-nous directement au
          <a href="tel:+33243189433" class="font-semibold text-[var(--color-accent)] hover:underline">02 43 18 94 33</a>.
        </p>
      </div>
      <ContactMagneticBubbles />
    </section>
  </div>
</template>
