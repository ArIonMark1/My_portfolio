import AxeBuilder from '@axe-core/playwright'
import { expect, open, ROUTES, test } from './helpers'

for (const route of ROUTES) {
  for (const width of [390, 1440]) {
    test(`доступність ${route} @ ${width}`, async ({ page }) => {
      await open(page, route, width)
      // Обкладинки — декоративні ілюстрації (текст усередині «картинки»), кольори з макета.
      const { violations } = await new AxeBuilder({ page }).exclude('[data-cover]').analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([])
    })
  }
}

test('пререндерений HTML має контент і SEO-теги без JavaScript', async ({ request }) => {
  const html = await (await request.get('prezzi/')).text()
  expect(html).toContain('<html lang="it">')
  expect(html).toContain('<title>Prezzi — Andrii Datsenko</title>')
  expect(html).toContain('rel="canonical" href="https://arionmark1.github.io/My_portfolio/prezzi/"')
  expect(html).toContain('property="og:title"')
  expect(html).toContain('Business Automation')
  expect((await request.get('sitemap.xml')).ok()).toBe(true)
  expect((await request.get('robots.txt')).ok()).toBe(true)
})
