import { expect, open, test } from './helpers'

test('меню на телефоні: Escape повертає фокус, перехід прокручує до секції', async ({ page }) => {
  await open(page, './', 390)
  const toggle = page.getByRole('button', { name: 'Menu' })
  await toggle.click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(toggle).toBeFocused()

  await toggle.click()
  await page.getByRole('dialog').getByRole('link', { name: 'FAQ' }).click()
  await expect(page.locator('#faq')).toBeInViewport()
})

test('прайс → форма з вибраною послугою; Torna su', async ({ page }) => {
  await open(page, './', 1440)
  await page.getByRole('link', { name: 'Tutti i prezzi' }).click()
  await expect(page).toHaveURL(/\/prezzi$/)
  await page.getByRole('link', { name: /Landing Pro/ }).click()
  await expect(page.locator('#contatti')).toBeInViewport()
  await expect(page.getByLabel('Servizio')).toHaveValue('landing-pro')
  await page.getByRole('button', { name: 'Torna su' }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('кожен проєкт: своя сторінка з картинкою та повернення', async ({ page }) => {
  await open(page, './', 390)
  for (const name of ['IrenBeauty', 'Fondamenta', 'PowerPulse', 'GeekShop', 'MovieWorld']) {
    // П’ятий проєкт захований за кнопкою.
    if (name === 'MovieWorld') await page.getByRole('button', { name: 'Mostra altri progetti' }).click()
    await page.locator('#progetti').getByRole('link', { name }).click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name)
    await expect(page.locator('article [data-cover] img')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Visita il sito' })).toHaveAttribute('href', /^https:/)
    await page.getByRole('link', { name: 'Tutti i progetti' }).click()
    await expect(page.locator('#progetti')).toBeInViewport()
  }
})

test('кейс IrenBeauty і повернення до проєктів', async ({ page }) => {
  await open(page, './', 1440)
  await page.getByRole('link', { name: /IrenBeauty/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('IrenBeauty')
  await page.getByRole('link', { name: 'Tutti i progetti' }).click()
  await expect(page.locator('#progetti')).toBeInViewport()
})

test('форма: помилки, потім демо-відповідь', async ({ page }) => {
  await open(page, './', 390)
  const send = page.getByRole('button', { name: 'Invia richiesta' })
  await send.click()
  await expect(page.getByLabel('Nome')).toBeFocused()
  await page.getByLabel('Nome').fill('Mario')
  await page.getByLabel('Email').fill('mario@example.com')
  await page.getByLabel('Servizio').selectOption('non-so')
  await page.getByLabel('Descrivi il tuo progetto').fill('Mi serve un sito per il mio salone.')
  await send.click()
  await expect(page.getByRole('status')).toContainText('nessun dato è stato inviato')
})
