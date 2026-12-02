# CPS — Услуги и сервисы

Вёрстка страницы «Услуги и сервисы» сервисного центра CPS.

## Стек

- Vite + Vanilla JS
- SCSS (модульная система `@use`)
- PostCSS (autoprefixer + sort-media-queries)
- BEM
- Mobile-first (320 → 768 → 1440)

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Форматирование

```bash
npm run format
```

## Структура

```
├── public/           # статика без обработки (favicon, шрифты)
├── src/
│   ├── assets/
│   │   ├── icons/    # иконки и логотип
│   │   └── img/      # изображения
│   ├── js/
│   │   └── main.js
│   └── styles/
│       ├── components/
│       ├── _base.scss
│       ├── _mixins.scss
│       ├── _variables.scss
│       └── main.scss
├── index.html
├── services.html
├── package.json
├── postcss.config.js
└── vite.config.js
```
