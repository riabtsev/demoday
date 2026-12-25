# Социальный граф — mock board

Интерактивная доска состояний Telegram-бота **prototype_64:04** (MVP «Социальный граф»). Только визуальные моки — без API и бэкенда.

## Запуск

```bash
cd mock-board
npm install
npm run dev
```

Откройте URL из терминала (обычно `http://localhost:5173`).

Сборка: `npm run build` · превью билда: `npm run preview`

## Интерфейс

- **Слева** — сценарии и список стейтов (клик переключает экран).
- **По центру** — превью Telegram (тёмная тема, шапка бота, бабблы, inline-клавиатура).
- **Справа** — заголовок, `id` стейта и заметки по PRD.
- **Навигация** — «Назад / Далее», стрелки ← → на клавиатуре; порядок как в `src/states/index.js`.

## Как добавить стейт

1. Создайте файл `src/states/<kebab-id>.jsx`.
2. Экспортируйте объект **`meta`** и компонент **`Screen`**:

```jsx
import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'my-new-state',
  title: 'Заголовок в сайдбаре',
  scenario: 'Поиск', // группа в левой колонке
  notes: 'Заметки для дизайна и PRD.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        { text: 'Текст бота', time: '12:00' },
        { out: true, text: 'Ответ пользователя', time: '12:01' },
      ]}
      keyboardRows={[['Кнопка 1'], ['Кнопка 2', 'Кнопка 3']]}
    />
  );
}
```

3. Импортируйте модуль в `src/states/index.js` и добавьте в массив **`states`** (порядок = prev/next).

Опционально: в `messages[].text` можно передать JSX (карточки, цепочки интро) — см. `search-results.jsx`, `person-compact.jsx`.

## Текущие state id

| id | Сценарий |
|----|----------|
| `onboarding-about` | Онбординг |
| `home-search` | Навигация |
| `graph-empty` | Окружение |
| `search-query` | Поиск |
| `search-results` | Поиск |
| `person-compact` | Поиск |
| `invite-start` | Окружение |
| `active-request-teaser` | Навигация |