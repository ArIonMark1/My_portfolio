import { expect, open, ROUTES, test } from './helpers'

const WIDTHS = [320, 390, 768, 1024, 1440]

for (const route of ROUTES) {
  for (const width of WIDTHS) {
    test(`верстка ${route} @ ${width}`, async ({ page }) => {
      await open(page, route, width)

      const problems = await page.evaluate(() => {
        const viewport = document.documentElement.clientWidth
        const found: string[] = []
        if (document.documentElement.scrollWidth > viewport) found.push(`horizontal scroll: ${document.documentElement.scrollWidth}`)

        // Ніщо видиме не виходить за краї екрана.
        for (const el of document.querySelectorAll<HTMLElement>('h1, h2, h3, p, a, button, input, select, textarea, li')) {
          if (el.closest('.skip-link, .visually-hidden, [aria-hidden="true"], dialog')) continue
          const box = el.getBoundingClientRect()
          if (box.width && (box.left < -1 || box.right > viewport + 1)) found.push(`outside: ${el.tagName} ${el.textContent?.slice(0, 40)}`)
          if (el.matches('h1, h2, h3, a, button') && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).display !== 'inline') {
            found.push(`clipped: ${el.tagName} ${el.textContent?.slice(0, 40)}`)
          }
        }
        return found
      })
      expect(problems).toEqual([])
    })
  }
}

test('усі зображення завантажуються', async ({ page }) => {
  await open(page, './', 1440)
  const broken = await page.evaluate(async () => {
    const images = [...document.images]
    images.forEach((img) => (img.loading = 'eager'))
    await Promise.all(images.map((img) => img.decode().catch(() => {})))
    return images.filter((img) => !img.naturalWidth).map((img) => img.src)
  })
  expect(broken).toEqual([])
})

test('активні зони не менші за 44px', async ({ page }) => {
  await open(page, './', 390)
  const small = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('a, button, input, select, textarea')]
      .filter((el) => !el.closest('dialog, .skip-link, p[role="status"]'))
      // Кнопка Menu за макетом 40px; її зону розширює ::after (перевіряється нижче).
      .filter((el) => el.getAttribute('aria-haspopup') !== 'dialog')
      .map((el) => ({ text: el.textContent?.slice(0, 30), box: el.getBoundingClientRect() }))
      .filter(({ box }) => box.width > 0 && (box.height < 43.5 || box.width < 43.5))
      .map(({ text, box }) => `${text} ${Math.round(box.width)}x${Math.round(box.height)}`),
  )
  expect(small).toEqual([])

  const menu = await page.getByRole('button', { name: 'Menu' }).boundingBox()
  await page.mouse.click(menu!.x + menu!.width / 2, menu!.y - 1)
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('колонки карток: 1 / 2 / 3', async ({ page }) => {
  for (const [width, columns] of [[390, 1], [768, 2], [1440, 3]]) {
    await open(page, './', width)
    const lefts = await page.locator('#servizi article').evaluateAll((cards) => cards.map((card) => Math.round(card.getBoundingClientRect().left)))
    expect(new Set(lefts).size, `services @ ${width}`).toBe(columns)
  }
  for (const [width, columns] of [[390, 1], [768, 2], [1440, 2]]) {
    await open(page, './', width)
    const lefts = await page.locator('#progetti li:visible').evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().left)))
    expect(new Set(lefts).size, `projects @ ${width}`).toBe(columns)
  }
})

test('меню: desktop — навігація, нижче 1024 — кнопка', async ({ page }) => {
  await open(page, './', 1440)
  await expect(page.getByRole('navigation', { name: 'Principale' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden()
  await open(page, './', 390)
  await expect(page.getByRole('navigation', { name: 'Principale' })).toBeHidden()
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible()
})

test('бігуча стрічка: рухається, зупиняється кнопкою, не розширює сторінку', async ({ page }) => {
  for (const width of [390, 1440]) {
    await open(page, './', width)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.mouse.move(0, 0) // курсор після попереднього кліку зупинив би стрічку наведенням
    const track = page.getByRole('list', { name: 'Tecnologie' }).locator('..')
    const state = () => track.evaluate((el) => (getComputedStyle(el).animationName === 'none' ? 'none' : getComputedStyle(el).animationPlayState))

    expect(await state()).toBe('running')
    // Один список ширший за екран, інакше на стику циклу була б порожнеча.
    expect(await track.evaluate((el) => el.firstElementChild!.getBoundingClientRect().width)).toBeGreaterThan(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

    await page.getByRole('button', { name: 'Ferma lo scorrimento' }).click()
    expect(await state()).toBe('paused')
  }
})

test('reduced motion: стрічка стоїть, усі інструменти видно, кнопки паузи немає', async ({ page }) => {
  await open(page, './', 390)
  const list = page.getByRole('list', { name: 'Tecnologie' })
  expect(await list.locator('..').evaluate((el) => getComputedStyle(el).animationName)).toBe('none')
  for (const item of await list.getByRole('listitem').all()) await expect(item).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ferma lo scorrimento' })).toBeHidden()
})

test('до 360px кнопки hero стоять одна під одною', async ({ page }) => {
  await open(page, './', 320)
  const quote = await page.getByRole('link', { name: /preventivo$/i }).first().boundingBox()
  const works = await page.getByRole('link', { name: 'Vedi i progetti' }).boundingBox()
  expect(works!.y).toBeGreaterThan(quote!.y + quote!.height - 1)
})
