<script setup lang="ts">
import { type HTMLAttributes, computed } from "vue"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const classes = computed(() => cn("font-[var(--font-heading)] text-xl font-bold text-[var(--color-text)]", props.class))
</script>

<template>
  <h3 :class="classes">
    <slot />
  </h3>
</template>
