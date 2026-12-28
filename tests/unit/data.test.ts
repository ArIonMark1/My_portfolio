import { describe, expect, it } from 'vitest'
import { CASE_STUDIES } from '../../src/data/case-studies'
import { PROJECTS } from '../../src/data/projects'
import { findPriceItem, formatPrice, OFFERS, PRICE_LIST } from '../../src/data/services'
import { metaFor, PAGES } from '../../src/routes'

describe('прайс', () => {
  it('містить 10 позицій з унікальними id, підтримка — щомісячна', () => {
    expect(PRICE_LIST).toHaveLength(10)
    expect(new Set(PRICE_LIST.map((item) => item.id)).size).toBe(10)
    expect(PRICE_LIST.filter((item) => item.monthly).map((item) => item.price)).toEqual([35])
  })

  it('картки головної беруть ціну з прайсу', () => {
    expect(OFFERS.map((offer) => findPriceItem(offer.priceId).price)).toEqual([249, 799, 899])
  })

  it.each([[249, false, '249 €'], [1099, false, '1.099 €'], [2499, false, '2.499 €'], [35, true, '35 €/mese']])(
    'форматує %i',
    (value, monthly, expected) => expect(formatPrice(value, monthly)).toBe(expected),
  )

  it('кидає помилку на невідомий id', () => expect(() => findPriceItem('nope')).toThrow())
})

describe('проєкти й маршрути', () => {
  it('кожен проєкт має кейс і маршрут', () => {
    for (const project of PROJECTS) {
      expect(CASE_STUDIES.some((study) => study.slug === project.slug), project.slug).toBe(true)
      expect(PAGES.some((page) => page.path === `/progetti/${project.slug}`), project.slug).toBe(true)
    }
  })

  it('кнопка «Visita il sito» веде на демо, а без нього — на репозиторій', () => {
    expect(Object.fromEntries(CASE_STUDIES.map((study) => [study.slug, study.siteUrl]))).toEqual({
      irenbeauty: 'https://irenbeauty.it/',
      fondamenta: 'https://fondamenta-ashen.vercel.app',
      powerpulse: 'https://kondyan2022.github.io/project-fs191023-fe/',
      geekshop: 'https://github.com/ArIonMark1/DjangoShop_stage2',
      movieworld: 'https://arionmark1.github.io/movieworld/',
    })
  })

  it('унікальні title і description; завершальний слеш ігнорується', () => {
    expect(new Set(PAGES.map((page) => page.title)).size).toBe(PAGES.length)
    expect(new Set(PAGES.map((page) => page.description)).size).toBe(PAGES.length)
    expect(metaFor('/prezzi/').path).toBe('/prezzi')
    expect(metaFor('/nope').path).toBe('/404')
  })
})
