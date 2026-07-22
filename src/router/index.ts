import type { RouteRecordRaw } from "vue-router"

// Site mono-page : une seule route "/", toutes les sections (services, avis,
// infos, contact) vivent en ancres sur Home.vue (voir Navbar.vue).
export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/Home.vue"),
    meta: {
      title: "Woods Bar — Bar à bières à Ruaudin, sur la ligne droite des 24H",
      description:
        "Bières, vins, cocktails, snacking, diffusion sportive et événements. Ouvert du lundi au samedi, 15h-23h, ZAC des Hunaudières à Ruaudin (72230).",
    },
  },
  {
    path: "/404",
    name: "not-found",
    component: () => import("@/pages/NotFound.vue"),
    meta: { title: "Page introuvable", robots: "noindex, nofollow" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found-catchall",
    component: () => import("@/pages/NotFound.vue"),
    meta: { title: "Page introuvable", robots: "noindex, nofollow" },
  },
]

/**
 * Le repositionnement du scroll au changement de route est géré dans
 * App.vue via lenis.scrollTo() (pas ici) : un window.scrollTo natif
 * déclenché par vue-router désynchronise l'état interne de Lenis de la
 * position réelle et bloque le scroll après la navigation suivante.
 */
export function scrollBehavior(): false {
  return false
}
