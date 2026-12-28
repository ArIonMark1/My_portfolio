export const SITE = {
  name: 'Andrii Datsenko',
  url: 'https://arionmark1.github.io/My_portfolio',
  email: 'andreydatsenko777@gmail.com',
  github: 'https://github.com/ArIonMark1',
} as const

export const NAV_ITEMS = [
  { label: 'Servizi', to: '/#servizi' },
  { label: 'Progetti', to: '/#progetti' },
  { label: 'Prezzi', to: '/prezzi' },
  { label: 'Chi sono', to: '/#profilo' },
  { label: 'FAQ', to: '/#faq' },
] as const

export const TECH_STACK = ['React', 'TypeScript', 'Next.js', 'Node.js', 'Django', 'REST API'] as const
/** Скорочений перелік із мобільного макета. */
export const TECH_STACK_MOBILE: readonly string[] = ['React', 'Next.js', 'Django', 'API']
