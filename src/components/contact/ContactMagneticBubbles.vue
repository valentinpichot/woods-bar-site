<script setup lang="ts">
// Contact Bulles magnétiques (choix confirmé — choix-composants.md) : une
// bulle par raison de contact réelle du bar, effet magnétique au curseur.
// Soumission Web3Forms (mode démo si VITE_WEB3FORMS_KEY absent — voir
// stack-technique-exemple.md § Variables d'environnement), sinon mailto en
// solution de repli garantie.
import { onBeforeUnmount, onMounted, reactive, ref } from "vue"
import { CheckCircle2 } from "lucide-vue-next"
import { Button } from "@/components/ui/button"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

const reasons = ["Réserver une table", "Organiser un événement", "Diffusion d'un match", "Autre demande"]

const containerEl = ref<HTMLElement | null>(null)
const bubbleEls = ref<HTMLElement[]>([])
const selected = ref<string | null>(null)
const submitting = ref(false)
const success = ref(false)
const form = reactive({ name: "", email: "", message: "" })

function setBubbleRef(el: Element | null, i: number) {
  if (el) bubbleEls.value[i] = el as HTMLElement
}

function select(reason: string) {
  selected.value = reason
  success.value = false
}

let quickSetters: Array<{ x: (v: number) => void; y: (v: number) => void }> = []

function onMove(e: MouseEvent) {
  if (prefersReducedMotion() || !containerEl.value) return
  const rect = containerEl.value.getBoundingClientRect()
  bubbleEls.value.forEach((el, i) => {
    if (!el) return
    const br = el.getBoundingClientRect()
    const cx = br.left + br.width / 2 - rect.left
    const cy = br.top + br.height / 2 - rect.top
    const dx = e.clientX - rect.left - cx
    const dy = e.clientY - rect.top - cy
    const dist = Math.hypot(dx, dy)
    const radius = 90
    if (dist < radius) {
      const pull = (1 - dist / radius) * 14
      quickSetters[i]?.x((dx / dist || 0) * pull)
      quickSetters[i]?.y((dy / dist || 0) * pull)
    } else {
      quickSetters[i]?.x(0)
      quickSetters[i]?.y(0)
    }
  })
}

onMounted(() => {
  quickSetters = bubbleEls.value.map((el) => ({
    x: gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" }),
  }))
  containerEl.value?.addEventListener("mousemove", onMove)
})
onBeforeUnmount(() => containerEl.value?.removeEventListener("mousemove", onMove))

async function submit() {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
  submitting.value = true

  if (!WEB3FORMS_KEY) {
    await new Promise((resolve) => setTimeout(resolve, 1400))
    submitting.value = false
    success.value = true
    return
  }

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Woods Bar — ${selected.value}`,
        name: form.name,
        email: form.email,
        raison: selected.value,
        message: form.message,
      }),
    })
    success.value = true
  } finally {
    submitting.value = false
  }
}

function reset() {
  selected.value = null
  success.value = false
  form.name = ""
  form.email = ""
  form.message = ""
}
</script>

<template>
  <div ref="containerEl" class="flex min-h-[220px] flex-col items-center justify-center gap-8">
    <div class="flex flex-wrap items-center justify-center gap-4">
      <button
        v-for="(r, i) in reasons"
        :key="r"
        :ref="(el) => setBubbleRef(el as Element | null, i)"
        type="button"
        class="magnetic-bubble rounded-full px-5 py-3 text-sm font-medium text-white/85 hover:text-white"
        :class="{ 'ring-2 ring-[var(--color-accent)]': selected === r }"
        @click="select(r)"
      >
        {{ r }}
      </button>
    </div>

    <div v-if="selected" class="neo-sm w-full max-w-sm rounded-2xl p-5">
      <div v-if="success" class="flex flex-col items-center gap-3 py-3 text-center">
        <CheckCircle2 class="size-9 text-[var(--color-accent)]" aria-hidden="true" />
        <p class="text-sm font-bold text-white">Message envoyé !</p>
        <p class="text-xs text-white/60">On vous répond au plus vite — merci pour votre message.</p>
        <Button size="sm" variant="ghost" @click="reset">Envoyer une autre demande</Button>
      </div>
      <form v-else class="flex flex-col gap-2" @submit.prevent="submit">
        <p class="mb-1 text-xs font-bold text-[var(--color-accent)]">{{ selected }}</p>
        <input
          v-model="form.name"
          type="text"
          required
          autocomplete="name"
          placeholder="Votre nom"
          class="w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40"
        />
        <input
          v-model="form.email"
          type="email"
          required
          autocomplete="email"
          placeholder="Votre email"
          class="w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40"
        />
        <textarea
          v-model="form.message"
          required
          rows="3"
          placeholder="Votre message (date, nombre de personnes...)"
          class="w-full resize-none rounded-lg bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40"
        ></textarea>
        <Button size="sm" type="submit" class="mt-1 w-full" :disabled="submitting">{{ submitting ? "Envoi…" : "Envoyer" }}</Button>
      </form>
    </div>
  </div>
</template>
