import { chatMessages, tapButton } from '../components/story-step.js';
import {
  QUERY_COFFEE,
  QUERY_DEFERRED,
  QUERY_ELBRUS,
  QUERY_WEATHER,
} from './search-story.js';
import {
  copyDeferredRetryOffer,
  copyFailEmptyNetwork,
  copySearchOpenEmpty,
} from './bot-copy.jsx';
import { T } from './invite-story.js';

export const FAIL_NO_MATCH = 'Не нашёл никого подходящего.';

export const FAIL_OFF_TOPIC =
  'Я ищу людей и на общие вопросы не отвечаю. Напиши, кто тебе нужен.';

export const FAIL_ERROR = 'Поиск не сработал. Попробуй ещё раз.';

export const FAIL_PATH_GONE = 'Через Марину к Диме больше не выйти.';

export const historyFailEmptyNetwork = [
  { text: copySearchOpenEmpty, time: '16:50' },
  { out: true, text: QUERY_COFFEE, time: T.emptySearch },
  {
    text: copyFailEmptyNetwork,
    time: '16:51',
    keyboardRows: [['Сохранить', 'Не сохранять'], ['Пригласить знакомого']],
  },
];

export const historyFailNoMatchStep = [
  { out: true, text: QUERY_ELBRUS, time: '18:20' },
  {
    text: FAIL_NO_MATCH,
    time: '18:20',
    keyboardRows: [['Уточнить', 'Спросить знакомых'], ['Попросить подобрать человека']],
  },
];

export const historyFailOffTopic = [
  { out: true, text: QUERY_WEATHER, time: '18:21' },
  { text: FAIL_OFF_TOPIC, time: '18:21' },
];

export const historyFailError = [
  { out: true, text: QUERY_COFFEE, time: '18:22' },
  { text: FAIL_ERROR, time: '18:22', keyboardRows: [['Повторить']] },
];

export const historyFailPathGoneStep = chatMessages(
  [
    { out: true, text: QUERY_COFFEE, time: '18:23' },
    {
      text: 'Дима С.\n\nТы → Марина → Дима',
      time: '18:23',
      keyboardRows: [['Через Марину'], ['Через Олега']],
    },
  ],
  tapButton('Через Марину', '18:23'),
  {
    text: FAIL_PATH_GONE,
    time: '18:23',
    keyboardRows: [['Через Олега'], ['Повторить поиск']],
  },
);

export const DEFERRED_SAVED = 'Сохранил запрос. Напомню, когда в сети появится знакомый.';

export const historyDeferredRetry = chatMessages(
  historyFailEmptyNetwork,
  tapButton('Сохранить', T.emptySearchSave),
  { text: DEFERRED_SAVED, time: T.emptySearchSave },
  {
    text: copyDeferredRetryOffer(QUERY_DEFERRED),
    time: T.inviteAccepted,
    keyboardRows: [['Повторить поиск']],
  },
);

export const historyFailNoMatch = historyFailNoMatchStep;
export const historyFailPathGone = historyFailPathGoneStep;