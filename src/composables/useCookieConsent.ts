import { ref } from "vue"

export type ConsentStatus = "pending" | "accepted" | "declined"

const STORAGE_KEY = "woods-bar-cookie-consent"

function initialConsent(): ConsentStatus {
  if (typeof window === "undefined") return "pending"
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === "accepted" || saved === "declined" ? saved : "pending"
}

// État partagé au niveau module (singleton) : un seul choix de consentement
// pour tout le site, lu par le bandeau ET par le composable qui charge
// Vercel Analytics — pas besoin de Pinia pour une seule valeur globale (même
// pattern que usePalettePreview).
const consent = ref<ConsentStatus>(initialConsent())

export function useCookieConsent() {
  function setConsent(next: Exclude<ConsentStatus, "pending">) {
    consent.value = next
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }

  return { consent, setConsent }
}
