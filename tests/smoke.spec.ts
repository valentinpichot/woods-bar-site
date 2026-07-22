import { test, expect } from "@playwright/test"

// Site mono-page : une seule route réelle ("/"), plus le 404 catch-all.
const routes = ["/", "/une-page-qui-nexiste-pas"]

for (const route of routes) {
  test(`page ${route} : pas d'erreur console, pas d'image cassée, pas de scroll horizontal`, async ({ page }) => {
    const errors: string[] = []
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })
    page.on("pageerror", (err) => errors.push(err.message))

    const response = await page.goto(route)
    expect(response?.status(), `${route} doit répondre 200`).toBeLessThan(400)

    const broken = await page.$$eval("img", (imgs) => imgs.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src))
    expect(broken, `images cassées sur ${route}`).toEqual([])

    await page.setViewportSize({ width: 375, height: 812 })
    const hasHScroll = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
    expect(hasHScroll, `scroll horizontal en mobile sur ${route}`).toBe(false)

    expect(errors, `erreurs console sur ${route}`).toEqual([])
  })
}

test("formulaire de contact : soumission en mode démo", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Refuser" }).click()
  await page.getByRole("button", { name: "Réserver une table" }).click()
  await page.getByPlaceholder("Votre nom").fill("Test Playwright")
  await page.getByPlaceholder("Votre email").fill("test@example.com")
  await page.getByPlaceholder("Votre message (date, nombre de personnes...)").fill("Test automatisé")
  await page.getByRole("button", { name: "Envoyer" }).click()
  await expect(page.getByText("Message envoyé !")).toBeVisible({ timeout: 5000 })
})

test("navigation par ancre : le lien Services scrolle vers la bonne section", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Refuser" }).click()
  await page.getByRole("navigation").getByRole("link", { name: "Services", exact: true }).click()
  await expect(page.locator("#services")).toBeInViewport()
})
