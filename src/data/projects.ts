import beauty from '../assets/images/beauty.webp'
import fondamenta from '../assets/images/fondamenta.webp'
import movie from '../assets/images/movie.webp'
import shop from '../assets/images/shop.webp'
import sport from '../assets/images/sport.webp'

export type Project = {
  slug: string
  name: string
  summary: string
  tag: 'Cliente' | 'Team' | 'Demo'
  cover: {
    theme: 'beauty' | 'build' | 'sport' | 'shop' | 'movie'
    brand: string
    headline: [string, string]
    note: string
    action: string
    image: string
  }
}

/** Скільки карток видно до натискання «Mostra altri progetti» (ТЗ). */
export const VISIBLE_PROJECTS = 4

export const PROJECTS: Project[] = [
  {
    slug: 'irenbeauty',
    name: 'IrenBeauty',
    summary: 'Sito multilingue e prenotazioni',
    tag: 'Cliente',
    cover: { theme: 'beauty', brand: 'IrenBeauty', headline: ['Il tuo tempo,', 'la tua pelle.'], note: 'Trattamenti viso e corpo', action: 'Prenota una visita', image: beauty },
  },
  {
    slug: 'fondamenta',
    name: 'Fondamenta',
    summary: 'Sito bilingue per un’impresa edile',
    tag: 'Demo',
    cover: { theme: 'build', brand: 'Fondamenta', headline: ['Case che', 'durano.'], note: 'Impresa edile a Pordenone', action: 'Preventivo gratuito', image: fondamenta },
  },
  {
    slug: 'powerpulse',
    name: 'PowerPulse',
    summary: 'Web app per il fitness',
    tag: 'Team',
    cover: { theme: 'sport', brand: 'PowerPulse', headline: ['Train at', 'your pace.'], note: 'Exercise diary / Nutrition', action: 'Get started', image: sport },
  },
  {
    slug: 'geekshop',
    name: 'GeekShop',
    summary: 'Negozio online in Django',
    tag: 'Demo',
    cover: { theme: 'shop', brand: 'GeekShop', headline: ['Suono', 'immersivo.'], note: 'Audio / Cuffie wireless', action: 'Vedi prodotto', image: shop },
  },
  {
    slug: 'movieworld',
    name: 'MovieWorld',
    summary: 'Catalogo di film con ricerca',
    tag: 'Team',
    cover: { theme: 'movie', brand: 'MovieWorld', headline: ['Stasera,', 'un altro film.'], note: 'Scopri il catalogo', action: 'Cerca un film', image: movie },
  },
]
