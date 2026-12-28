# Сайт-портфоліо Andrii Datsenko (Studio 02)

Односторінковий застосунок із пререндером. Інтерфейс **італійською**, спілкування та документація — українською.
Історія робіт і відкриті питання: `HISTORY.md` — прочитай перед роботою й доповнюй після.
`README.md` — опис для людей: оновлюй разом зі сторінками, командами чи деплоєм.

Живий сайт: https://arionmark1.github.io/My_portfolio/

## Стек
React 19 (React Compiler) · TypeScript · Vite 8 · React Router 8 · CSS Modules.
**Не переходити на Next.js** (хоч ТЗ його рекомендує) — рішення власника.

## Команди
| Команда | Дія |
|---|---|
| `npm run dev` | dev-сервер: http://localhost:5173/My_portfolio/ |
| `npm run build` | типи → клієнт → SSR → пререндер у `dist/` |
| `npm test` | unit/інтеграційні (Vitest + Testing Library) |
| `npm run test:e2e` | Playwright: chromium, firefox, webkit (сам робить build) |
| `npm run test:html` | html-validate для `dist/` (після build) |
| `npm run test:all` | lint + усе вище |

Перший раз: `npx playwright install chromium firefox webkit`.
`test:e2e` впаде, якщо для проєкту вже запущено `vite preview` (блокування Vite).

## Еталони (поза репозиторієм)
- `../design/SVG/` — точні координати; `../design/Anteprime/` — прев'ю; `../design/Assets/` — фото
- `../design/Preview.html` — клікабельний прототип
- `../docs/Datsenko_Studio02_TZ_UA.pdf` — ТЗ

## Структура
```
src/
  main.tsx, entry-server.tsx   клієнт (hydrate) і пререндер
  App.tsx, routes.ts           маршрути та їхні title/description
  data/                        увесь контент: ціни, проєкти, кейси, FAQ, меню
  lib/contact.ts               валідація й надсилання форми
  components/{layout,ui,contact,home,projects,pricing}/
  pages/                       композиція секцій
  styles/global.css            токени кольорів, сітка (.container, .shell)
scripts/prerender.mjs          HTML на маршрут, 404.html, sitemap, robots
tests/{unit,e2e}/
```

## Правила
- Контент і ціни — лише в `src/data/`. Ціни мають єдине джерело (`data/services.ts`), картки посилаються на нього за id.
- Один компонент — один файл; стилі поруч у `*.module.css`. Увага на збіг імен класів у модулі.
- Mobile-first. Брейкпоінти: 768 (планшет), 1024 (desktop-навігація). Макети: 390 і 1440.
- Доступність: один `h1`, видимий фокус, активна зона ≥44px, `prefers-reduced-motion`.
- Нова сторінка: компонент у `pages/`, маршрут в `App.tsx`, запис у `routes.ts`.
- Новий проєкт: запис у `data/projects.ts` (картка й обкладинка) і `data/case-studies.ts` з тим самим `slug`.
  Сторінка, маршрут і пререндер зʼявляться самі (один компонент `CaseStudyPage`). Новій темі обкладинки потрібен клас у `cover.module.css`.
- На головній видно `VISIBLE_PROJECTS` (4) карток, решта за кнопкою «Mostra altri progetti». Порядок — порядок у `PROJECTS`.
- `siteUrl` кейсу: демо з опису репозиторію на GitHub, а якщо його немає — сам репозиторій.
- Після зміни верстки запускати `npm run test:e2e` (`design.spec.ts` звіряє координати з макетами, допуск 30px).

## Деплой
GitHub Pages: push у `main` запускає `.github/workflows/deploy.yml`. База — `/My_portfolio/` (`vite.config.ts`, `SITE.url`).
Workflow виконує лише build (із перевіркою типів, зокрема тестів), самі тести в CI не запускаються —
тому перед push запускай `npm run test:all`. Commit і push — лише на прохання власника.

## Форма
Без `VITE_CONTACT_ENDPOINT` — демо-режим: нічого не надсилається, користувач бачить про це повідомлення.
Із ним — `POST` JSON `{name,email,service,message,project}` із заголовком `Idempotency-Key`.
