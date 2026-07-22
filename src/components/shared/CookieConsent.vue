<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { useCookieConsent } from "@/composables/useCookieConsent"

const { consent, setConsent } = useCookieConsent()
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 translate-y-4"
  >
    <div
      v-if="consent === 'pending'"
      class="neo-glass fixed inset-x-4 bottom-4 z-[70] mx-auto flex max-w-lg flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      role="dialog"
      aria-live="polite"
      aria-label="Consentement aux cookies de mesure d'audience"
    >
      <p class="text-xs text-white/80 sm:text-sm">
        Ce site utilise des cookies de mesure d'audience (Vercel Analytics) uniquement avec votre accord. Aucune donnée personnelle n'est
        vendue ni partagée.
      </p>
      <div class="flex shrink-0 items-center gap-2">
        <Button variant="ghost" size="sm" @click="setConsent('declined')">Refuser</Button>
        <Button size="sm" @click="setConsent('accepted')">Accepter</Button>
      </div>
    </div>
  </Transition>
</template>
