import { QUERY_BMW, QUERY_COFFEE, QUERY_DEFERRED, QUERY_ELBRUS } from './search-story.js';
import { historySearchReady } from './search-shared.jsx';
import { SEARCH_OPEN_EMPTY } from './invite-shared.js';

export const FAIL_EMPTY_NETWORK =
  'Пока в твоей сети никого нет, искать не через кого. Пригласи знакомого, и я повторю поиск.';

export const FAIL_NO_MATCH = 'Не нашёл никого подходящего.';

export const FAIL_OFF_TOPIC =
  'Я ищу людей и на общие вопросы не отвечаю. Напиши, кто тебе нужен.';

export const FAIL_ERROR = 'Поиск не сработал. Попробуй ещё раз.';

export const FAIL_PATH_GONE = 'Этот путь больше недоступен.';

export const DEFERRED_RETRY_OFFER = `Марина в сети. Искать «${QUERY_DEFERRED}»?`;

const baseWithNetwork = [
  ...historySearchReady,
  { out: true, text: QUERY_COFFEE, time: '18:20' },
];

export const historyFailEmptyNetwork = [
  { text: SEARCH_OPEN_EMPTY, time: '16:50' },
  { out: true, text: QUERY_COFFEE, time: '16:51' },
  { text: FAIL_EMPTY_NETWORK, time: '16:51', keyboardRows: [['Пригласить']] },
];

export const historyFailNoMatch = [
  ...historySearchReady,
  { out: true, text: QUERY_ELBRUS, time: '18:20' },
  { text: FAIL_NO_MATCH, time: '18:20', keyboardRows: [['Уточнить', 'Спросить знакомых']] },
];

export const historyFailOffTopic = [
  ...historySearchReady,
  { out: true, text: QUERY_BMW, time: '18:21' },
  { text: FAIL_OFF_TOPIC, time: '18:21' },
];

export const historyFailError = [
  ...historySearchReady,
  { out: true, text: QUERY_COFFEE, time: '18:22' },
  { text: FAIL_ERROR, time: '18:22', keyboardRows: [['Повторить']] },
];

export const historyFailPathGone = [
  ...historySearchReady,
  { text: FAIL_PATH_GONE, time: '18:23', keyboardRows: [['Повторить поиск']] },
];

export const historyDeferredRetry = [
  ...historyFailEmptyNetwork,
  { text: 'Марина приняла приглашение.', time: '17:20' },
  { text: DEFERRED_RETRY_OFFER, time: '17:20', keyboardRows: [[`Искать «${QUERY_DEFERRED}»`]] },
];