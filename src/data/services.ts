/** Єдине джерело цін: і картки головної, і прайс читають звідси. */
export type PriceItem = {
  id: string
  name: string
  description: string
  price: number
  monthly?: boolean
}

export const PRICE_LIST: PriceItem[] = [
  { id: 'landing-start', name: 'Landing Start', description: 'Una pagina con testi, layout responsive e contatti.', price: 249 },
  { id: 'landing-basic', name: 'Landing Basic', description: 'Fino a 6 sezioni, WhatsApp e SEO di base.', price: 349 },
  { id: 'landing-pro', name: 'Landing Pro', description: 'Design su misura, modulo email e animazioni.', price: 549 },
  { id: 'business-website', name: 'Business Website', description: 'Da 4 a 6 pagine, SEO di base e modulo di contatto.', price: 799 },
  { id: 'business-plus', name: 'Business Plus', description: 'Sito multilingue e archivio delle richieste.', price: 1099 },
  { id: 'business-automation', name: 'Business Automation', description: 'Telegram, Google Calendar, database e notifiche email.', price: 1499 },
  { id: 'ecommerce-start', name: 'E-commerce Start', description: 'Negozio online con Shopify o WooCommerce.', price: 899 },
  { id: 'ecommerce-custom', name: 'E-commerce Custom', description: 'Negozio su misura con React o Next.js e API di vendita.', price: 2499 },
  { id: 'web-application', name: 'Web Application', description: 'Applicazione web su misura per la tua azienda.', price: 1499 },
  { id: 'supporto-tecnico', name: 'Supporto tecnico', description: 'Controlli e piccole modifiche ogni mese.', price: 35, monthly: true },
]

export const UNSURE_SERVICE = { id: 'non-so', name: 'Non lo so ancora' } as const

export const SERVICE_IDS: readonly string[] = [UNSURE_SERVICE.id, ...PRICE_LIST.map((item) => item.id)]

export function findPriceItem(id: string): PriceItem {
  const item = PRICE_LIST.find((entry) => entry.id === id)
  if (!item) throw new Error(`Unknown price item: ${id}`)
  return item
}

/** 1099 -> "1.099 €" (Intl не групує 4-значні числа для it-IT, тому вручну). */
export function formatPrice(value: number, monthly = false): string {
  const grouped = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${grouped} €${monthly ? '/mese' : ''}`
}

export type Offer = {
  priceId: string
  kicker: string
  icon: 'columns' | 'grid' | 'rings'
  title: string
  summary: string
  features: string[]
  featured?: boolean
}

export const OFFERS: Offer[] = [
  { priceId: 'landing-start', kicker: '01 / ONE PAGE', icon: 'columns', title: 'Landing page', summary: 'Per presentare un servizio e ricevere richieste dai tuoi clienti.', features: ['Una pagina responsive', 'Testi e contatti', 'Pubblicazione standard'] },
  { priceId: 'business-website', kicker: '02 / BUSINESS', icon: 'grid', title: 'Sito aziendale', summary: 'Per raccontare cosa fai e dare spazio a ogni servizio.', features: ['Da 4 a 6 pagine', 'Modulo di contatto', 'SEO di base'], featured: true },
  { priceId: 'ecommerce-start', kicker: '03 / SHOP', icon: 'rings', title: 'E-commerce', summary: 'Per aprire un negozio online e gestire gli ordini in autonomia.', features: ['Shopify o WooCommerce', 'Layout responsive', 'Test prima del lancio'] },
]

export const AUTOMATION_PRICE_ID = 'business-automation'
