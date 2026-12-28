export type CaseStudy = {
  slug: string
  kicker: string
  title: string
  lead: string
  siteUrl: string
  steps: { title: string; text: string }[]
  stack: string[]
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'irenbeauty',
    kicker: 'CLIENTE / BEAUTY STUDIO',
    title: 'IrenBeauty',
    lead: 'Dalla prima richiesta alla conferma dell’appuntamento.',
    siteUrl: 'https://irenbeauty.it/',
    steps: [
      { title: 'La richiesta', text: 'La cliente sceglie la lingua e invia una richiesta dal sito. Il modulo salva i dati e avvisa la professionista su Telegram.' },
      { title: 'La conferma', text: 'La professionista concorda data e ora con la cliente. Conferma la seduta dal bot e ritrova l’appuntamento in Google Calendar.' },
      { title: 'Le modifiche', text: 'Se cambia l’orario, la cliente riceve una nuova email. La professionista può consultare lo storico delle richieste.' },
    ],
    stack: ['React', 'TypeScript', 'Telegram', 'Google Calendar'],
  },
  {
    slug: 'fondamenta',
    kicker: 'DEMO / IMPRESA EDILE',
    title: 'Fondamenta',
    lead: 'Sito in italiano e inglese per un’impresa edile di Porcia, con richiesta di preventivo. Progetto dimostrativo.',
    siteUrl: 'https://fondamenta-ashen.vercel.app',
    steps: [
      { title: 'La richiesta', text: 'Il visitatore chiede un preventivo gratuito. Il modulo controlla i dati, blocca i bot e salva la richiesta nel database.' },
      { title: 'La notifica', text: 'Il titolare riceve la richiesta su Telegram e la conferma o la rifiuta con un tocco. La scelta resta registrata.' },
      { title: 'Il sito', text: 'Pagine in italiano e inglese, tema chiaro e scuro, SEO locale e mappa dell’ufficio caricata solo su richiesta.' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Telegram'],
  },
  {
    slug: 'powerpulse',
    kicker: 'TEAM / FITNESS APP',
    title: 'PowerPulse',
    lead: 'Diario alimentare e catalogo di esercizi in un’unica web app. Progetto di squadra.',
    siteUrl: 'https://kondyan2022.github.io/project-fs191023-fe/',
    steps: [
      { title: 'Il profilo', text: 'L’utente si registra, accede e gestisce il proprio profilo. I moduli controllano i dati prima di inviarli al server.' },
      { title: 'Il diario', text: 'Sceglie i prodotti e indica la quantità: le calorie vengono calcolate subito e le voci finiscono nel diario.' },
      { title: 'Gli esercizi', text: 'Il catalogo è diviso in categorie. Ogni scheda mostra calorie, zona del corpo e muscoli coinvolti.' },
    ],
    stack: ['React', 'Redux Toolkit', 'Vite', 'Formik'],
  },
  {
    slug: 'geekshop',
    kicker: 'DEMO / ONLINE SHOP',
    title: 'GeekShop',
    lead: 'Un negozio online in Django, dal catalogo all’ordine. Progetto didattico.',
    // Публічного демо немає — кнопка веде на репозиторій.
    siteUrl: 'https://github.com/ArIonMark1/DjangoShop_stage2',
    steps: [
      { title: 'Il catalogo', text: 'Il cliente sfoglia i prodotti del negozio e aggiunge al carrello quelli che vuole comprare.' },
      { title: 'L’ordine', text: 'Dal carrello nasce l’ordine. Quantità, totale e stato dell’ordine sono salvati nel database.' },
      { title: 'La gestione', text: 'Gli utenti si registrano anche con Google. Il personale lavora da un pannello di amministrazione dedicato.' },
    ],
    stack: ['Python', 'Django'],
  },
  {
    slug: 'movieworld',
    kicker: 'TEAM / MOVIE CATALOG',
    title: 'MovieWorld',
    lead: 'Un catalogo di film con ricerca e una libreria personale. Progetto di squadra.',
    siteUrl: 'https://arionmark1.github.io/movieworld/',
    steps: [
      { title: 'Le novità', text: 'La home presenta i film di tendenza e le prossime uscite, con scheda dettagliata e trailer.' },
      { title: 'La ricerca', text: 'Nel catalogo si cerca un film per titolo e anno. I risultati sono divisi in pagine.' },
      { title: 'La libreria', text: 'I film preferiti si salvano nel browser e restano disponibili nella pagina personale.' },
    ],
    stack: ['JavaScript', 'Parcel', 'SCSS', 'Swiper'],
  },
]
