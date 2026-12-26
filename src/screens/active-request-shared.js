import { HERO_NAME, QUERY_ELBRUS } from './search-story.js';
import { historyFailNoMatch } from './search-fail-shared.js';

export const ACTIVE_PREVIEW = `Знакомые получат:\n«${HERO_NAME} ищет того, кто ходил на Эльбрус».`;

export const ACTIVE_SENT =
  'Запрос отправлен. Закроется сам через 7 дней или когда нажмёшь «Уже нашёл».';

export const ACTIVE_OLEG_INBOX = `${HERO_NAME} ищет того, кто ходил на Эльбрус.`;

export const ACTIVE_FORWARD_PREVIEW = 'Кому переслать из твоей сети?';

export const ACTIVE_FORWARD_INBOX = 'Знакомый Олега ищет того, кто ходил на Эльбрус.';

export const historyActivePreview = [
  ...historyFailNoMatch,
  { out: true, text: 'Спросить знакомых', time: '18:25' },
  {
    text: ACTIVE_PREVIEW,
    time: '18:25',
    keyboardRows: [['Всем · 2', 'Выбрать'], ['Изменить текст', 'Отмена']],
  },
];

export const historyActiveSent = [
  ...historyActivePreview,
  { out: true, text: 'Всем · 2', time: '18:26' },
  {
    text: ACTIVE_SENT,
    time: '18:26',
    keyboardRows: [['Уже нашёл']],
  },
];

export const historyActiveOlegInbox = [
  {
    text: ACTIVE_OLEG_INBOX,
    time: '18:26',
    keyboardRows: [['Могу помочь', 'Передать дальше'], ['Пропустить']],
  },
];

export const historyActiveForward = [
  ...historyActiveOlegInbox,
  { out: true, text: 'Передать дальше', time: '18:27' },
  {
    text: ACTIVE_FORWARD_PREVIEW,
    time: '18:27',
    keyboardRows: [['Дима С.'], ['Отмена']],
  },
];

export const historyActiveForwardInbox = [
  {
    text: ACTIVE_FORWARD_INBOX,
    time: '18:27',
    keyboardRows: [['Могу помочь'], ['Пропустить']],
  },
];