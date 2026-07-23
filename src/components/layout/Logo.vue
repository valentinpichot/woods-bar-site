<script setup lang="ts">
// "class" est un mot réservé JS : on ne peut pas le référencer comme
// identifiant nu dans le template (`:class="class"` fait planter le parseur
// d'expressions d'ESLint, même si Vue le compile). On le lit via `props.class`
// à la place — l'accès à une propriété après un point accepte les mots réservés.
const props = withDefaults(defineProps<{ class?: string; imgSize?: number }>(), { imgSize: 32 })
</script>

<template>
  <span class="inline-flex items-center gap-2 font-[var(--font-heading)] font-bold tracking-tight" :class="props.class">
    <img
      src="/images/logo-woods-bar.png"
      alt=""
      :width="imgSize"
      :height="imgSize"
      class="shrink-0 rounded-full object-cover"
      :style="{ width: `${imgSize}px`, height: `${imgSize}px` }"
    />
    <span class="text-white">Woods<span class="text-[var(--color-accent)]"> Bar</span></span>
  </span>
</template>
