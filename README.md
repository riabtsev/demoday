# Социальный граф — mock board

**Демо (GitHub Pages):** https://riabtsev.github.io/demoday/

**Флоу-моки** Telegram для бота **64:04–search**: по сценарию — ряд экранов со стрелками, как в дизайн-передаче. Без API и бэкенда.

## Запуск

```bash
cd mock-board
npm install
npm run dev
```

## Формат

Каждый **скрин** — отдельный «снимок» чата в момент сценария. Сценарии и порядок задаются в `src/scenarios/index.js`.

Тексты и истории сообщений — в `src/screens/*-shared.js(x)` и `bot-copy.jsx`.

## Сценарии на доске

| Сценарий | Суть |
|----------|------|
| `first-visit` | Первый запуск, онбординг, меню |
| `invite-arrival` | Пришёл по ссылке |
| `add-acquaintances` | Пригласить знакомого |
| `search-first` | Первый поиск и выход в Telegram |
| `search-refine` | Уточнение запроса |
| `search-fail` | Пустая сеть, отказы, BMW → Игорь |
| `connections` | Мои знакомые, блокировка, приглашения |
| `external-person` | Знакомый без аккаунта |
| `about-me` | Профиль и настройки |
| `profile-suggest` | Дополнить знакомого |
| `active-request` | Спросить знакомых |
| `edge-cases` | Краевые входы и удаление |

Спека сценариев: `docs/superpowers/specs/2026-12-26-bot-scenarios-design.md`  
Аудит и рекомендации: `docs/2026-12-26-scenarios-audit.md`