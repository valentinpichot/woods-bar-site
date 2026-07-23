<script setup lang="ts">
import { computed, nextTick, watch } from "vue"
import { useRoute } from "vue-router"
import { useHead } from "@unhead/vue"
import { inject as injectVercelAnalytics } from "@vercel/analytics"
import Navbar from "@/components/layout/Navbar.vue"
import Footer from "@/components/layout/Footer.vue"
import CookieConsent from "@/components/shared/CookieConsent.vue"
import ScrollProgress from "@/components/shared/ScrollProgress.vue"
import CustomCursor from "@/components/shared/CustomCursor.vue"
import Preloader from "@/components/shared/Preloader.vue"
import { useLenis } from "@/composables/useLenis"
import { useCookieConsent } from "@/composables/useCookieConsent"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { SITE_NAME, SITE_URL } from "@/lib/site"

const { lenis } = useLenis()

// Vercel Analytics n'est injecté qu'après consentement explicite (RGPD) —
// jamais au chargement de la page. Voir §6 de workflow-de-creation.md et
// composables/useCookieConsent.ts. Le watch avec immediate:true couvre aussi
// le cas d'un visiteur qui a déjà accepté lors d'une visite précédente
// (consentement lu depuis localStorage dès le montage).
const { consent } = useCookieConsent()
let analyticsInjected = false
watch(
  consent,
  (value) => {
    if (value === "accepted" && !analyticsInjected && typeof window !== "undefined") {
      injectVercelAnalytics()
      analyticsInjected = true
    }
  },
  { immediate: true }
)

const route = useRoute()
watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    // Repositionne Lenis lui-même (pas window.scrollTo) : sinon son état
    // interne désynchronise de la position réelle et le scroll se bloque
    // après une navigation (voir router/index.ts, scrollBehavior désactivé).
    if (lenis.value) {
      lenis.value.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    ScrollTrigger.refresh()
  }
)

// Transition de page — traitement premium transversal (voir
// stack-technique-exemple.md § Traitements premium transversaux). Fade+slide
// piloté en JS (GSAP) plutôt que le saut sec par défaut au changement de
// route. :css="false" sur le <Transition> pour que Vue laisse GSAP gérer
// entièrement le timing (pas de classes CSS transition-* générées).
function onBeforeEnter(el: Element) {
  gsap.set(el, { opacity: 0, y: 16 })
}
function onEnter(el: Element, done: () => void) {
  if (prefersReducedMotion()) {
    done()
    return
  }
  gsap.to(el, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", onComplete: done })
}
function onLeave(el: Element, done: () => void) {
  if (prefersReducedMotion()) {
    done()
    return
  }
  gsap.to(el, { opacity: 0, y: -16, duration: 0.32, ease: "power2.in", onComplete: done })
}

// Fallback générique si une page ne déclare pas de meta.description (§7
// workflow-de-creation.md) — le site n'ayant qu'une route, router/index.ts
// est en pratique la seule source utilisée pour la home.
const DESCRIPTION =
  "Bar à bières à Ruaudin (Sarthe), sur la ligne droite des Hunaudières : bières, cocktails, snacking, diffusion sportive et événements. Ouvert lun-sam, 15h-23h."

const title = computed(() => (route.meta.title as string) ?? SITE_NAME)
const description = computed(() => (route.meta.description as string) ?? DESCRIPTION)

const robots = computed(() => (route.meta.robots as string) ?? "index, follow")
const canonical = computed(() => `${SITE_URL}${route.path}`)
const ogImage = `${SITE_URL}/og-image.jpg`

const businessLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: SITE_NAME,
  description: description.value,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  logo: `${SITE_URL}/icon-512.png`,
  telephone: "+33243189433",
  email: "woods.bar@outlook.fr",
  priceRange: "$",
  inLanguage: "fr-FR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "388 Route du Petit Bel Oeuvre, ZAC des Hunaudières",
    addressLocality: "Ruaudin",
    postalCode: "72230",
    addressCountry: "FR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "15:00",
    closes: "23:00",
  },
  sameAs: ["https://www.facebook.com/profile.php?id=61584704973590", "https://instagram.com/woods_barlm"],
}

useHead({
  htmlAttrs: { lang: "fr" },
  title,
  meta: [
    { name: "description", content: description },
    { name: "robots", content: robots },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "fr_FR" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
    { name: "theme-color", content: "#171310" },
  ],
  link: [{ rel: "canonical", href: canonical }],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(businessLd) }],
})
</script>

<template>
  <div class="woods-bg flex min-h-screen flex-col">
    <Preloader />
    <ScrollProgress />
    <CustomCursor />
    <Navbar />
    <main class="flex-1">
      <RouterView v-slot="{ Component, route: viewRoute }">
        <Transition :css="false" mode="out-in" @before-enter="onBeforeEnter" @enter="onEnter" @leave="onLeave">
          <component :is="Component" :key="viewRoute.path" />
        </Transition>
      </RouterView>
    </main>
    <Footer />
    <CookieConsent />
  </div>
</template>
