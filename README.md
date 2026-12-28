# Andrii Datsenko — сайт-портфоліо

Сайт веброзробника італійською мовою: послуги та ціни, портфоліо, кейси проєктів і форма заявки.

**Сайт:** https://arionmark1.github.io/My_portfolio/

## Сторінки

| Адреса | Зміст |
|---|---|
| `/` | головна: послуги, проєкти, про автора, FAQ, контакти |
| `/prezzi` | повний прайс |
| `/progetti/<slug>` | сторінка проєкту: `irenbeauty`, `fondamenta`, `powerpulse`, `geekshop`, `movieworld` |
| `/privacy` | політика конфіденційності (чернетка) |

## Стек

React 19 · TypeScript · Vite 8 · React Router 8 · CSS Modules · Vitest · Testing Library · Playwright · axe · html-validate

Кожна сторінка під час збірки перетворюється на статичний HTML (пререндер) зі своїми title, description та Open Graph.

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
npm install
npm run dev        # http://localhost:5173/My_portfolio/
npm run build      # продакшн-збірка в dist/
npm run preview    # перегляд збірки
```

## Тести

```bash
npx playwright install chromium firefox webkit   # один раз
npm run test:all
```

| Команда | Що перевіряє |
|---|---|
| `npm run lint` | стиль коду |
| `npm test` | дані, форму, поведінку компонентів і розмітку |
| `npm run test:html` | коректність HTML у `dist/` (після збірки) |
| `npm run test:e2e` | верстку на 320–1440 px, відповідність макетам, сценарії та доступність у трьох браузерах |

## Як змінити вміст

Увесь вміст лежить у `src/data/`:

- ціни та послуги — `services.ts` (зміна ціни оновлює і головну, і прайс);
- картки проєктів — `projects.ts`, їхні описи та посилання — `case-studies.ts`;
- FAQ і етапи роботи — `content.ts`;
- меню, email, GitHub — `site.ts`.

Новий проєкт — це по одному запису в `projects.ts` і `case-studies.ts` з однаковим `slug`.

## Форма заявки

Зараз форма працює в демо-режимі й нічого не надсилає. Щоб підключити сервер, задайте `VITE_CONTACT_ENDPOINT` під час збірки.

## Деплой

Push у `main` запускає GitHub Actions (`.github/workflows/deploy.yml`) і публікує сайт на GitHub Pages.

## Документація

- `CLAUDE.md` — структура проєкту та правила роботи з ним.
- `HISTORY.md` — історія змін і відкриті питання.
