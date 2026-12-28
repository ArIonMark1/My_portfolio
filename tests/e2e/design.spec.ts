import { expect, open, test } from './helpers'

// Координати верхніх країв блоків і висоти сторінок з SVG-макетів (design/SVG).
const MOCKUPS = [
  { name: '01 Home desktop', path: './', width: 1440, height: 5032, tops: { '#servizi': 927, '#progetti': 1845, '#profilo': 3247, '#faq': 3829 } },
  { name: '02 Home mobile', path: './', width: 390, height: 6301, tops: { '#servizi': 887, '#progetti': 2577, '#profilo': 4115, '#faq': 4863 } },
  { name: '03 Prezzi desktop', path: 'prezzi/', width: 1440, height: 2488, tops: { '#contatti': 1813 } },
  { name: '04 Prezzi mobile', path: 'prezzi/', width: 390, height: 2787, tops: { '#contatti': 1952 } },
  { name: '05 IrenBeauty desktop', path: 'progetti/irenbeauty/', width: 1440, height: 2321, tops: { '#contatti': 1646 } },
  { name: '06 IrenBeauty mobile', path: 'progetti/irenbeauty/', width: 390, height: 2335, tops: { '#contatti': 1500 } },
]

// Допуск на різницю метрик шрифтів між рушіями й ОС.
const TOLERANCE = 30

for (const mockup of MOCKUPS) {
  test(`відповідність макету ${mockup.name}`, async ({ page }) => {
    await open(page, mockup.path, mockup.width)
    // У макетах 4 проєкти без кнопки «Mostra altri progetti»: її висоту віднімаємо від усього, що нижче.
    const more = page.getByRole('button', { name: 'Mostra altri progetti' })
    const extra = (await more.count()) ? await more.evaluate((el) => el.parentElement!.offsetHeight + parseFloat(getComputedStyle(el.parentElement!).marginTop)) : 0

    for (const [selector, top] of Object.entries(mockup.tops)) {
      const actual = await page.locator(selector).evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      const shifted = selector === '#profilo' || selector === '#faq' ? actual - extra : actual
      expect(Math.abs(shifted - top), `${selector}: ${shifted} проти ${top}`).toBeLessThanOrEqual(TOLERANCE)
    }
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    expect(Math.abs(height - extra - mockup.height), `висота ${height - extra} проти ${mockup.height}`).toBeLessThanOrEqual(TOLERANCE)
  })
}
