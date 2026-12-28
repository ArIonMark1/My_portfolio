import { CASE_STUDIES } from './data/case-studies'

export type PageMeta = { path: string; title: string; description: string }

/** Метадані маршрутів: використовуються і застосунком, і пререндером. */
export const PAGES: PageMeta[] = [
  { path: '/', title: 'Andrii Datsenko — Sviluppatore web freelance', description: 'Unisco marketing e sviluppo: creo siti, negozi online e web app pensati per portarti richieste, vendite e prenotazioni. Pordenone, Italia.' },
  { path: '/prezzi', title: 'Prezzi — Andrii Datsenko', description: 'Prezzi di partenza per landing page, siti aziendali, e-commerce, web app e supporto tecnico.' },
  ...CASE_STUDIES.map((study) => ({ path: `/progetti/${study.slug}`, title: `${study.title} — caso studio | Andrii Datsenko`, description: study.lead })),
  { path: '/privacy', title: 'Informativa sulla privacy — Andrii Datsenko', description: 'Come vengono trattati i dati inviati con il modulo di contatto.' },
]

export const NOT_FOUND_META: PageMeta = { path: '/404', title: 'Pagina non trovata — Andrii Datsenko', description: 'La pagina richiesta non esiste.' }

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return PAGES.find((page) => page.path === clean) ?? NOT_FOUND_META
}
