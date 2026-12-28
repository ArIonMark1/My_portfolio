import { expect, test as base, type Page } from '@playwright/test'

export const ROUTES = ['./', 'prezzi/', 'progetti/irenbeauty/', 'progetti/fondamenta/', 'progetti/powerpulse/', 'progetti/geekshop/', 'progetti/movieworld/', 'privacy/', '404.html']

/** Кожен тест падає на помилках у консолі (зокрема помилках гідрації). */
export const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
      await use()
      expect(errors).toEqual([])
    },
    { auto: true },
  ],
})

export async function open(page: Page, path: string, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path, { waitUntil: 'networkidle' })
}

export { expect }
