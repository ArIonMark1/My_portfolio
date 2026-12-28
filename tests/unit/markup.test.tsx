import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PAGES } from '../../src/routes'
import { renderApp } from './render'

const routes = [...PAGES.map((page) => page.path), '/nope']

describe.each(routes)('розмітка %s', (path) => {
  it('має один h1, основні landmarks і форму', () => {
    const { container } = renderApp(path)
    expect(container.querySelectorAll('h1')).toHaveLength(1)
    expect(container.querySelector(':scope > header')).not.toBeNull()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Principale' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('button', { name: /Invia richiesta/ })).toBeInTheDocument()
  })

  it('не має дублікатів id, пропущених рівнів заголовків і картинок без alt', () => {
    const { container } = renderApp(path)
    const ids = [...container.querySelectorAll('[id]')].map((el) => el.id)
    expect(ids).toEqual([...new Set(ids)])

    const levels = [...container.querySelectorAll('h1, h2, h3, h4')].map((el) => Number(el.tagName[1]))
    levels.reduce((previous, level) => {
      expect(level - previous).toBeLessThanOrEqual(1)
      return level
    }, 0)

    for (const img of container.querySelectorAll('img')) expect(img).toHaveAttribute('alt')
  })

  it('зовнішні посилання відкриваються безпечно', () => {
    const { container } = renderApp(path)
    for (const link of container.querySelectorAll('a[target="_blank"]')) expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'))
  })

  it('оновлює title', () => {
    renderApp(path)
    expect(document.title).toContain('Andrii Datsenko')
  })
})

it('головна містить усі якірні секції', () => {
  const { container } = renderApp('/')
  for (const id of ['servizi', 'progetti', 'profilo', 'faq', 'contatti']) expect(container.querySelector(`section#${id}`)).not.toBeNull()
})
