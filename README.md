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

Каждый **скрин** — отдельный «снимок» чата в момент сценария:

1. **`bot-entry`** — первый заход: пустой чат, системная кнопка «Запустить».
2. **`chat-start`** — после старта: в чате `/start` и ответ бота.
3. Дальше — шаги онбординга, поиска и т.д.

Сценарии и порядок скринов задаются в `src/scenarios/index.js`.

## Как добавить скрин

1. Файл `src/screens/<id>.jsx`:

```jsx
import { TelegramScreen } from '../components/TelegramScreen.jsx';
// или для экрана входа: BotEntryEmpty + BotStartBar из BotStartBar.jsx

export const meta = {
  id: 'my-screen',
  title: 'Подпись над моком',
  notes: 'Коротко для дизайна / PRD.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        { out: true, text: '/start', time: '12:00' },
        { text: 'Ответ бота', time: '12:00' },
      ]}
      keyboardRows={[['Кнопка']]}
    />
  );
}
```

2. Импорт и вставка в `screens[]` нужного сценария в `src/scenarios/index.js`.

**Совет:** на следующих скринах одного сценария показывайте накопленную историю чата (как в `onboarding-about.jsx`), чтобы было видно, что изменилось.

## Экран входа в бота

```jsx
import { BotEntryEmpty, BotStartBar } from '../components/BotStartBar.jsx';

export function Screen() {
  return (
    <>
      <BotEntryEmpty />
      <BotStartBar />
    </>
  );
}
```

## Сценарии (текущие)

| Сценарий | screen ids |
|----------|------------|
| Вход и онбординг | `bot-entry`, `chat-start`, `onboarding-about` |
| Меню и окружение | `home-search`, `graph-empty`, `invite-start` |
| Поиск человека | `search-query`, `search-results`, `person-compact` |
| Прочее | `active-request-teaser` |