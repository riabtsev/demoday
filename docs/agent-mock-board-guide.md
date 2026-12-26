# Инструкция для агента: mock-board (экраны и тексты)

Проект: статичная **доска сценариев** Telegram-бота 64:04–search. Нет бэкенда, нет интерактива на доске — только снимки чата в цепочке «как storyboard».

## Карта репозитория

| Путь | Роль |
|------|------|
| `src/scenarios/index.js` | **Единственный источник порядка:** ветки сценариев и список экранов слева направо |
| `src/screens/<name>.jsx` | Один **экран доски** = тонкая обёртка: `meta` + `Screen()` |
| `src/screens/*-shared.js(x)` | **Истории чата:** массивы сообщений, склейка шагов, константы ветки |
| `src/screens/bot-copy.jsx` | Переиспользуемые куски текста (JSX), цитаты, предупреждения |
| `src/screens/invite-story.js`, `search-story.js` | Сквозные константы сюжета (ники, запросы, метки людей, время `T`) |
| `src/components/TelegramScreen.jsx` | Рендер ленты: пузыри, клавиатуры, `resolveStoryMessages` |
| `src/components/telegram-ui.jsx` | Плейсхолдеры гифок онбординга, `InlineKeyboard` |
| `src/components/story-step.js` | `chatMessages(...)`, `tapButton(label)` для цепочек |
| `src/App.jsx` | Вёрстка доски: ветка → ряд телефонов со стрелками |
| `docs/2026-12-26-bot-scenarios-final.md` | **Целевые сценарии доски** (приоритет при расхождении) |
| `docs/superpowers/specs/2026-12-26-bot-scenarios-design.md` | Продуктовый черновик |
| `docs/2026-12-26-scenarios-audit.md` | Аудит и решения по копирайту |

## Как устроен один экран

Файл `src/screens/search-result-dima.jsx`:

```jsx
export const meta = {
  id: 'search-result-dima',      // уникальный id, scrollKey
  title: 'Результат 1',          // подпись под телефоном на доске
  clientMode: 'bot-menu',          // опционально: 'chat' | 'pre-start' | 'bot-menu' | 'bot-menu-open'
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultDimaStep} />;
}
```

**Правило:** менять **текст и кнопки** — в `*-shared` / `bot-copy`, не раздувать `.jsx`-экран.

## Формат сообщения в истории

Элемент массива `messages`:

| Поле | Значение |
|------|----------|
| `text` | Строка или JSX (карточки, blockquote) |
| `time` | Время в углу пузыря, напр. `'18:12'` |
| `out: true` | Исходящее сообщение пользователя |
| `keyboardRows` | `[['Кнопка 1', 'Кнопка 2'], ['Вторая строка']]` |
| `copyable: true` | Моноширинный блок (ссылка) |
| `animation: 'how'` | Плейсхолдер гифки в онбординге |
| `{ tap: 'Метка' }` | Не рендерится; помечает нажатую inline-кнопку на предыдущем бот-сообщении (D-1) |

Склейка шагов:

```js
export const historyFooStep = chatMessages(
  historyBarStep,           // предыдущая история (контекст)
  tapButton('Спросить', '18:20'),
  { text: '...', time: '18:20', keyboardRows: [...] },
);
```

## Как найти контент экрана по коду

1. **Сценарий на доске** — открыть `src/scenarios/index.js`, найти объект `{ id, title, screens: [...] }`.
2. **Импорт экрана** — имя модуля совпадает с файлом: `searchFailNone` → `search-fail-none.jsx`.
3. **Данные ленты** — в `.jsx` смотреть импорт `history...` из `*-shared`.
4. **Поиск по тексту** — ripgrep по фразе из UI:
   ```bash
   rg "Похоже, по такому" mock-board/src
   ```
5. **Поиск экрана по id** — `rg "id: 'external-preview-warn'" mock-board/src/screens`.
6. **Кнопка на доске** — искать строку кнопки в `keyboardRows` или `tapButton('...')`.

## Добавить / переставить экран

1. Создать `src/screens/my-step.jsx` (паттерн `meta` + `Screen`).
2. Добавить или расширить `historyMyStep` в соответствующем `*-shared`.
3. Импортировать модуль в `src/scenarios/index.js` и вставить в `screens` нужной ветки.
4. `npm run build` в `mock-board/`.

Удаление с доски: убрать из `scenarios/index.js` (файл экрана можно оставить или удалить, если нигде не импортируется).

## clientMode (оболочка Telegram)

Задаётся в `meta.clientMode`, читается в `TelegramClient.jsx`:

- `chat` — обычный чат с композером (по умолчанию)
- `pre-start` — пустой чат, кнопка **ЗАПУСТИТЬ** (`bot-entry.jsx`)
- `bot-menu` / `bot-menu-open` — чат с кнопкой «Меню» и sheet команд

## Что не путать

- **Экран доски** ≠ шаг в продуктовом флоу 1:1: один экран = снимок ленты **после** цепочки `chatMessages` до этого момента.
- Параллельные ветки (например варианты «Через Марину» / «Через Олега») — **отдельные экраны** в одной или разных ветках `scenarios`.
- Интерактивной синхронизации пользователей на доске **нет** (была экспериментальная секция — снята).

## Проверка

```bash
cd mock-board && npm run dev   # локально
cd mock-board && npm run build # перед пушем
```

Демо: https://riabtsev.github.io/demoday/ (ветка `main`, GitHub Pages).

## Типичные задачи агента

| Задача | Куда смотреть |
|--------|----------------|
| Поменять copy на экране | `*-shared` / `bot-copy.jsx` |
| Переименовать подпись под телефоном | `meta.title` в `.jsx` |
| Новая ветка сценария | блок в `scenarios/index.js` + экраны |
| Согласовать с продуктом | `docs/superpowers/specs/...` |
| Кнопка «нажата» на скрине | `tapButton` сразу перед следующим бот-сообщением |
| Карточка человека в поиске | `SearchPersonCard` в `search-shared.jsx` |