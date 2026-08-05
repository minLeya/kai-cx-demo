# kai-cx-demo

Демо: один репозиторий → один client extension → три независимых виджета.

## Структура

```
src/
├── shared/
│   ├── defineElement.tsx   # React-компонент → custom element (атрибуты → props)
│   └── Card.tsx            # общий UI-компонент для всех виджетов
└── entries/
    ├── hello.tsx           # <kai-hello name="...">      → hello.js
    ├── counter.tsx         # <kai-counter>               → counter.js
    └── api-list.tsx        # <kai-api-list endpoint="..."> → api-list.js
```

## Локальная проверка

```bash
npm install
npm run dev
```

Открой http://localhost:5173 — на одной странице все три виджета.
`kai-api-list` локально покажет ошибку — это нормально, Liferay-эндпоинта нет.

## Сборка

```bash
npm run build
```

В `dist/` появятся:

- `hello.js`, `counter.js`, `api-list.js` — по бандлу на виджет (меньше 1 КБ каждый)
- `chunks/defineElement-*.js` — общий чанк (react + shared/), грузится один раз

Страница с одним виджетом скачивает свой entry + общий чанк. Остальные
entries не запрашиваются вообще.

## Деплой в Liferay

1. Залей содержимое `dist/` на хостинг бандлов (как делаешь сейчас).
2. В `client-extension.yaml` замени `https://static.example.ru/kai-cx-demo`
   на реальные URL.
3. Задеплой client extension как обычно.
4. В палитре виджетов появятся три элемента: KAI Hello, KAI Counter,
   KAI API List. Расставь на разные страницы.

## Проверка идеи «разные страницы — разные бандлы»

Поставь `kai-hello` на одну тестовую страницу, `kai-counter` — на другую.
Открой DevTools → Network: на первой странице грузится только `hello.js`
(+ общий чанк), на второй — только `counter.js`, а общий чанк берётся из кэша.

## CI/CD (этаж 1): автодеплой на Pages

В `.github/workflows/deploy.yml` настроен пайплайн: пуш в `main` →
GitHub сам делает `npm ci`, `npm run build` и публикует `dist/` на Pages.

Настройка (один раз):

1. Создай новый репозиторий, например `kai-cx-demo`, и запушь туда проект
   (без `node_modules/` и `dist/` — они в .gitignore, CI соберёт сам).
2. В репозитории: **Settings → Pages → Source → GitHub Actions**.
3. Вкладка **Actions** — там виден запуск workflow. Зелёный — задеплоено.

Бандлы будут доступны по адресам:

```
https://minleya.github.io/kai-cx-demo/hello.js
https://minleya.github.io/kai-cx-demo/counter.js
https://minleya.github.io/kai-cx-demo/api-list.js
```

В панели Client Extensions обнови JS URL трёх записей на эти адреса
(один раз — дальше имена файлов не меняются, хэши только у chunks/).

Проверка, что CI/CD живой: поменяй текст в любой карточке в `src/entries/`,
запушь — через ~2 минуты обнови страницу портала с Ctrl+F5.
