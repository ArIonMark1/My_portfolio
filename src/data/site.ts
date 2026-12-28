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

/** Основні інструменти з резюме (+ Next.js з кейсу Fondamenta) для бігучої стрічки під hero. */
export const TECH_STACK = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Redux Toolkit', 'Node.js', 'Django', 'Python',
  'REST API', 'MongoDB', 'MySQL', 'SCSS', 'GSAP', 'Vite', 'Git',
] as const
