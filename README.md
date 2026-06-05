# КиберЩит Норильск

**КиберЩит Норильск** — статичная интерактивная образовательная платформа по противодействию цифровому мошенничеству.

Подзаголовок проекта: **«Защита от цифрового мошенничества для каждого»**.

## Цель проекта

Проект создан в рамках конкурса по противодействию мошенничеству. Цель — повысить цифровую грамотность жителей Норильска, студентов, взрослых пользователей интернета и пожилых людей через понятный контент и практические тренажеры.

## Ключевые возможности

- Информационные разделы о современных схемах мошенничества.
- Авторский фирменный стиль и SVG-графика.
- Интерактивный квиз на 20 вопросов.
- Симулятор телефонного звонка.
- Симулятор переписки в мессенджере.
- Тренажер фишинговых сайтов.
- Игра “Красный флаг”.
- Чек-лист личной безопасности.
- Генератор памяток для семьи.
- Система достижений и личный прогресс.
- PWA: установка на устройство и offline-кэш.
- Страница 404 в стиле проекта.

## Технологии

- HTML5
- CSS3
- Vanilla JavaScript
- SVG
- LocalStorage
- Service Worker
- Web App Manifest

Проект не использует backend и может работать как обычный статичный сайт.

## Структура проекта

```text
.
├── 404.html
├── README.md
├── browserconfig.xml
├── index.html
├── manifest.json
├── robots.txt
├── service-worker.js
├── sitemap.xml
├── assets
│   ├── apple-touch-icon.svg
│   ├── favicon.svg
│   └── og-image.svg
├── css
│   └── styles.css
├── data
│   └── latest-schemes.json
└── js
    ├── achievements.js
    ├── chatSimulator.js
    ├── checklist.js
    ├── data.js
    ├── latestSchemes.js
    ├── main.js
    ├── memoGenerator.js
    ├── notifications.js
    ├── phishingTrainer.js
    ├── phoneSimulator.js
    ├── progress.js
    ├── quiz.js
    ├── redFlagGame.js
    └── storage.js
```

## Архитектура интерактивных компонентов

Все скрипты подключаются обычными `defer`-скриптами и работают через общий namespace `window.CyberShield`. Это позволяет открывать сайт напрямую через `index.html` без локального сервера.

Данные тренажеров находятся в `js/data.js`:

- `quizQuestions` — 20 вопросов квиза.
- `phoneScenarios` — 5 сценариев звонков.
- `chatCases` — 10 кейсов переписки.
- `phishingSites` — 15 примеров сайтов.
- `redFlagMessages` — 20 сообщений для игры.
- `checklistItems` — пункты чек-листа.
- `memoTemplates` — памятки для разных аудиторий.
- `latestSchemes` — карточки последних схем.

## LocalStorage

Ключ:

```text
cybershield:norilsk:progress:v1
```

Структура:

```json
{
  "completed": 0,
  "bestQuiz": 0,
  "bestRedFlag": 0,
  "checklistPercent": 0,
  "achievements": [],
  "modules": {}
}
```

## Запуск

Можно открыть `index.html` напрямую в браузере.

Для проверки PWA и service worker нужен локальный сервер:

```bash
python -m http.server 5173
```

После запуска открыть:

```text
http://localhost:5173
```

## Публикация

Проект готов к публикации на GitHub Pages, Netlify, Vercel или любом статическом хостинге.

Адрес публикации GitHub Pages: `https://webterr0r.github.io/cybershield-norilsk/`.

## Преимущества

- Не просто информационный сайт, а практическая обучающая платформа.
- Полностью статичная архитектура без backend.
- Собственный бренд и SVG-визуальная система.
- PWA и offline-доступ к основному контенту.
- Личный прогресс без регистрации.
- Подходит для демонстрации жюри и дальнейшего развития.
