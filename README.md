# Rick and Morty — каталог персонажів

Каталог персонажів мультсеріалу «Rick and Morty» на основі відкритого [Rick and Morty API](https://rickandmortyapi.com).

**Демо:** https://besha2vox.github.io/rick-and-morty/

## Можливості

- Список персонажів з пагінацією
- Пошук за іменем
- Модальне вікно з детальною інформацією про персонажа
- Скелетони під час завантаження
- Обробка помилок (немає з'єднання, помилка сервера, нічого не знайдено) з можливістю повторити запит
- Стан у URL (`?page=2&name=rick&char=1`): посиланням можна поділитися, працюють кнопки «Назад» / «Вперед» браузера
- Світла й темна теми (Alucard Classic / Dracula Classic), вибір зберігається в `localStorage`

## Технології

- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [oxlint](https://oxc.rs/docs/guide/usage/linter) — лінтер
- GitHub Actions + GitHub Pages — деплой

Без роутера та сторонніх бібліотек для стану: навігація зроблена на `history` API, запити — на `fetch` з `AbortController`.

## Запуск локально

Потрібен Node.js 24.

```bash
npm ci
npm run dev       # dev-сервер: http://localhost:5173/rick-and-morty/
npm run build     # перевірка типів і збірка в dist/
npm run preview   # перегляд зібраної версії
npm run lint      # oxlint
```

## Структура

```
src/
├── api/          # запити до Rick and Morty API
├── components/   # картка, модалка, скелетон, статус персонажа
├── hooks/        # useCharacters (завантаження даних), useUrlState (стан у URL)
├── page/main/    # головна сторінка та пошук
├── shared/       # layout, спільні компоненти, типи, хелпери
└── themes/       # кольори статусів
```

## Деплой

Кожен push у `main` запускає [workflow](.github/workflows/deploy.yml), який збирає проєкт і публікує його на GitHub Pages.
