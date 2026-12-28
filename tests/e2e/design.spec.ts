import { expect, open, test } from './helpers'

// Координати верхніх країв блоків і висоти сторінок з SVG-макетів (design/SVG).
// grown — на скільки тексти з резюме довші за макетні: підзаголовок hero та блок «Chi sono».
const SAME = { hero: 0, about: 0 }
const MOCKUPS = [
  { name: '01 Home desktop', path: './', width: 1440, height: 5032, grown: { hero: 0, about: 71 }, tops: { '#servizi': 927, '#progetti': 1845, '#profilo': 3247, '#faq': 3829 } },
  { name: '02 Home mobile', path: './', width: 390, height: 6301, grown: { hero: 24, about: 98 }, tops: { '#servizi': 887, '#progetti': 2577, '#profilo': 4115, '#faq': 4863 } },
  { name: '03 Prezzi desktop', path: 'prezzi/', width: 1440, height: 2488, grown: SAME, tops: { '#contatti': 1813 } },
  { name: '04 Prezzi mobile', path: 'prezzi/', width: 390, height: 2787, grown: SAME, tops: { '#contatti': 1952 } },
  { name: '05 IrenBeauty desktop', path: 'progetti/irenbeauty/', width: 1440, height: 2321, grown: SAME, tops: { '#contatti': 1646 } },
  { name: '06 IrenBeauty mobile', path: 'progetti/irenbeauty/', width: 390, height: 2335, grown: SAME, tops: { '#contatti': 1500 } },
]

// Допуск на різницю метрик шрифтів між рушіями й ОС.
const TOLERANCE = 30

for (const mockup of MOCKUPS) {
  test(`відповідність макету ${mockup.name}`, async ({ page }) => {
    await open(page, mockup.path, mockup.width)
    // Макет відповідає бігучій стрічці в один рядок; у reduced motion вона переноситься й стає вищою.
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    const { hero, about } = mockup.grown
    // У макетах 4 проєкти без кнопки «Mostra altri progetti»: її висоту віднімаємо від усього, що нижче.
    const more = page.getByRole('button', { name: 'Mostra altri progetti' })
    const extra = (await more.count()) ? await more.evaluate((el) => el.parentElement!.offsetHeight + parseFloat(getComputedStyle(el.parentElement!).marginTop)) : 0

    for (const [selector, top] of Object.entries(mockup.tops)) {
      const actual = await page.locator(selector).evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
      const belowProjects = selector === '#profilo' || selector === '#faq'
      const shifted = actual - hero - (belowProjects ? extra : 0) - (selector === '#faq' ? about : 0)
      expect(Math.abs(shifted - top), `${selector}: ${shifted} проти ${top}`).toBeLessThanOrEqual(TOLERANCE)
    }
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    const comparable = height - extra - hero - about
    expect(Math.abs(comparable - mockup.height), `висота ${comparable} проти ${mockup.height}`).toBeLessThanOrEqual(TOLERANCE)
  })
}
