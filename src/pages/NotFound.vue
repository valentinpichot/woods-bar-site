<script setup lang="ts">
import { RouterLink } from "vue-router"
import { Home } from "lucide-vue-next"
import { Button } from "@/components/ui/button"
</script>

<template>
  <section class="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-20 pt-40 text-center">
    <span class="font-[var(--font-heading)] text-7xl font-bold text-[var(--color-primary)]">404</span>
    <h1 class="mt-4 font-[var(--font-heading)] text-2xl font-bold text-white md:text-3xl">Page introuvable</h1>
    <p class="mt-3 text-[var(--color-text-muted)]">La page que vous cherchez n'existe pas ou a été déplacée.</p>
    <div class="mt-8 flex flex-col items-center gap-3 sm:flex-row">
      <RouterLink to="/">
        <Button><Home class="size-4" data-icon="inline-start" />Retour à l'accueil</Button>
      </RouterLink>
    </div>
  </section>
</template>
