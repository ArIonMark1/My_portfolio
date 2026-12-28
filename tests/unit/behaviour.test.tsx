import { screen, waitFor, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CASE_STUDIES } from '../../src/data/case-studies'
import { TECH_STACK } from '../../src/data/site'
import { renderApp } from './render'

const select = () => screen.getByLabelText<HTMLSelectElement>('Servizio')
const submit = (user: UserEvent) => user.click(screen.getByRole('button', { name: /Invia richiesta/ }))

async function fill(user: UserEvent) {
  await user.type(screen.getByLabelText('Nome'), 'Mario')
  await user.type(screen.getByLabelText('Email'), 'mario@example.com')
  await user.selectOptions(select(), 'non-so')
  await user.type(screen.getByLabelText('Descrivi il tuo progetto'), 'Mi serve un sito per il mio salone.')
}

describe('вибір послуги', () => {
  it('картка на головній підставляє пакет у форму, вибір можна змінити', async () => {
    const { user } = renderApp('/')
    await user.click(screen.getByRole('link', { name: 'Chiedi un preventivo: Sito aziendale' }))
    expect(select()).toHaveValue('business-website')
    await user.selectOptions(select(), 'non-so')
    await user.click(screen.getByRole('link', { name: 'Chiedi un preventivo: E-commerce' }))
    expect(select()).toHaveValue('ecommerce-start')
  })

  it('рядок прайсу підставляє точну позицію', async () => {
    const { user } = renderApp('/prezzi')
    await user.click(screen.getByRole('link', { name: /Business Plus/ }))
    expect(select()).toHaveValue('business-plus')
  })
})

describe('FAQ', () => {
  it('перше питання відкрите; кнопка перемикає aria-expanded і відповідь', async () => {
    const { user } = renderApp('/')
    const first = screen.getByRole('button', { name: 'Cosa comprende il prezzo?' })
    const second = screen.getByRole('button', { name: 'Quanto tempo serve?' })
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(second).toHaveAttribute('aria-expanded', 'false')
    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/calendario con le tappe/)).toBeVisible()
    await user.click(first)
    expect(screen.getByText(/si calcolano a parte/)).not.toBeVisible()
  })
})

describe('стрічка технологій', () => {
  it('кожен інструмент озвучується один раз, копія для циклу прихована', () => {
    renderApp('/')
    const items = within(screen.getByRole('list', { name: 'Tecnologie' })).getAllByRole('listitem')
    expect(items.map((item) => item.textContent)).toEqual([...TECH_STACK])
    expect(screen.getAllByRole('list', { name: 'Tecnologie' })).toHaveLength(1)
  })

  it('кнопка паузи перемикає aria-pressed', async () => {
    const { user } = renderApp('/')
    const pause = screen.getByRole('button', { name: 'Ferma lo scorrimento' })
    expect(pause).toHaveAttribute('aria-pressed', 'false')
    await user.click(pause)
    expect(pause).toHaveAttribute('aria-pressed', 'true')
    await user.click(pause)
    expect(pause).toHaveAttribute('aria-pressed', 'false')
  })
})

describe('мобільне меню', () => {
  it('відкривається, а після закриття повертає фокус на кнопку', async () => {
    const { user } = renderApp('/')
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    const dialog = screen.getByRole('dialog', { name: 'Menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(within(dialog).getAllByRole('link')).toHaveLength(6)
    await user.click(within(dialog).getByRole('button', { name: 'Chiudi' }))
    expect(toggle).toHaveFocus()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  it('перехід із меню закриває його', async () => {
    const { user } = renderApp('/')
    await user.click(screen.getByRole('button', { name: 'Menu' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Prezzi' }))
    expect(screen.getByRole('heading', { level: 1, name: /Quanto costa/ })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('форма', () => {
  it('порожня форма показує помилки й фокусує перше поле', async () => {
    const { user } = renderApp('/')
    await submit(user)
    expect(screen.getByLabelText('Nome')).toHaveFocus()
    for (const label of ['Nome', 'Email', 'Servizio', 'Descrivi il tuo progetto']) {
      expect(screen.getByLabelText(label)).toHaveAttribute('aria-invalid', 'true')
      expect(screen.getByLabelText(label)).toHaveAccessibleDescription()
    }
  })

  it('демо-режим чесно повідомляє, що нічого не надіслано', async () => {
    const { user } = renderApp('/')
    await fill(user)
    await submit(user)
    expect(await screen.findByText(/nessun dato è stato inviato/)).toBeInTheDocument()
  })

  it('успіх: показує подяку, очищає форму, передає slug кейсу', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '/api/contatti')
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const { user } = renderApp('/progetti/irenbeauty')
    await fill(user)
    await submit(user)
    expect(await screen.findByText('Grazie! Ho ricevuto la tua richiesta.')).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toHaveValue('')
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).project).toBe('irenbeauty')
  })

  it('збій: дані лишаються, повторна спроба має той самий Idempotency-Key', async () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '/api/contatti')
    const fetchMock = vi.fn().mockRejectedValue(new Error('offline'))
    vi.stubGlobal('fetch', fetchMock)
    const { user } = renderApp('/')
    await fill(user)
    await submit(user)
    expect(await screen.findByText(/Riprova o scrivimi via email/)).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toHaveValue('Mario')
    await submit(user)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
    const keys = fetchMock.mock.calls.map((call) => call[1].headers['Idempotency-Key'])
    expect(keys[0]).toBe(keys[1])
  })
})

it.each(CASE_STUDIES)('картка $title відкриває сторінку проєкту з кнопкою на сайт', async ({ slug, title, siteUrl }) => {
  const { user, container } = renderApp('/')
  await user.click(container.querySelector<HTMLAnchorElement>(`#progetti a[href="/progetti/${slug}"]`)!)
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Visita il sito' })).toHaveAttribute('href', siteUrl)
})

it('видно 4 проєкти, «Mostra altri progetti» відкриває решту', async () => {
  const { user, container } = renderApp('/')
  const visible = () => container.querySelectorAll('#progetti li:not([hidden])')
  expect(visible()).toHaveLength(4)
  expect(visible()[1]).toHaveTextContent('Fondamenta')
  await user.click(screen.getByRole('button', { name: /Mostra altri progetti/ }))
  expect(visible()).toHaveLength(5)
  expect(screen.getByRole('link', { name: /MovieWorld/ })).toHaveFocus()
  expect(screen.queryByRole('button', { name: /Mostra altri progetti/ })).not.toBeInTheDocument()
})

it('невідомий кейс показує 404', () => {
  renderApp('/progetti/unknown')
  expect(screen.getByRole('heading', { level: 1, name: 'Pagina non trovata' })).toBeInTheDocument()
})
