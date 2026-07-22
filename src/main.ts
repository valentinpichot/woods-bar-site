import { ViteSSG } from "vite-ssg"
import "./style.css"
import App from "./App.vue"
import { routes, scrollBehavior } from "./router"
import { reveal } from "./directives/reveal"
import { imgFade } from "./directives/imgFade"
import { imgReveal } from "./directives/imgReveal"
import { tilt } from "./directives/tilt"

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app }) => {
  app.directive("reveal", reveal)
  app.directive("img-fade", imgFade)
  app.directive("img-reveal", imgReveal)
  app.directive("tilt", tilt)
})
