import { SearchPersonCard, TgBlockquote } from '../components/SearchPersonCard.jsx';
import { chatMessages, tapButton } from '../components/story-step.js';
import {
  copySearchAfterConnect,
  copySearchFooter,
  copySearchFooterRefine,
} from './bot-copy.jsx';
import { INVITE_CONNECTED } from './invite-shared.js';
import { T } from './invite-story.js';
import {
  DIMA_LABEL,
  MARINA_LABEL,
  OLEG_LABEL,
  VERA_LABEL,
  QUERY_BMW,
  QUERY_COFFEE,
  QUERY_REFINE,
  QUERY_REFINE_EMPTY,
} from './search-story.js';

export const SEARCH_LOOKING = 'Ищу в твоей сети…';

export const OLEG_CONNECTED = `${OLEG_LABEL} теперь в твоей сети.`;

export const NETWORK_READY = 'В твоей сети Марина и Олег. Напиши, кого ищешь.';

export const TELEGRAM_VIA_MARINA_INTRO =
  'Привет! Можешь познакомить меня с Димой? Кажется, вы с Димой знакомы.';

export const TELEGRAM_VIA_MARINA_WITH_REASON =
  'Привет! Ищу человека с опытом открытия кофейни — кажется, вы с Димой знакомы. Можешь познакомить? Если неудобно — ничего страшного.';

export const TELEGRAM_VIA_MARINA_SOFT =
  'Привет! Можешь познакомить меня с Димой? Кажется, вы с Димой знакомы. Если неудобно — ничего страшного.';

export const TELEGRAM_LONG_PATH =
  'Привет! Кажется, через твоего знакомого Диму можно выйти на владелицу кофеен в Алматы. Познакомишь меня с Димой?';

export const TELEGRAM_DIMA_HINT =
  'Совет: если путь через Диму — спроси сначала его, потом Марину.';

export const TELEGRAM_MARINA_DIRECT =
  'Привет! Хочу спросить про закупки кофе. Найдётся несколько минут?';

export const SEARCH_MORE_END = 'Больше никого подходящего не нашёл.';

const searchTime = T.search;

export const historySearchReady = [
  { text: INVITE_CONNECTED, time: searchTime },
  { text: OLEG_CONNECTED, time: searchTime },
  { text: copySearchAfterConnect, time: searchTime },
];

const searchQueryOnly = [{ out: true, text: QUERY_COFFEE, time: '18:12' }];

export const historySearchQuery = [
  ...historySearchReady,
  { out: true, text: QUERY_COFFEE, time: '18:12' },
];

export function resultDima(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={DIMA_LABEL}
        why="Открыл кофейню в Астане. Занимался закупками и работал с подрядчиками."
        paths={['Марина → Дима', 'Олег → Дима']}
        updatedLabel="15 ноября 2026"
      />
    ),
    time,
    keyboardRows: [['Через Марину', 'Через Олега'], ['Не подходит']],
  };
}

export function resultVera(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={VERA_LABEL}
        why="Открыла две кофейни в Алматы. Знает, как выбрать место для второй точки."
        paths={['Марина → Дима → Вера', 'Олег → Дима → Вера']}
      />
    ),
    time,
    keyboardRows: [['Через Марину', 'Через Олега'], ['Не подходит']],
  };
}

export function resultMarinaDirect(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={MARINA_LABEL}
        badge=" — твоя знакомая"
        why="Закупает кофе для сети магазинов. Знает поставщиков."
        paths={[]}
      />
    ),
    time,
    keyboardRows: [['Написать Марине'], ['Не подходит']],
  };
}

export const BMW_OLEG_OFFER =
  'Специалиста по BMW в сети не нашёл. Олег Т. может познакомить со специалистом по ремонту авто.';

function resultDimaNotFit(time = '18:12') {
  return {
    ...resultDima(time),
    keyboardRows: [['Отмечено'], ['Через Олега']],
  };
}

const searchResultsTail = [
  resultDima(),
  resultVera(),
  resultMarinaDirect(),
  {
    text: copySearchFooter,
    time: '18:12',
    keyboardRows: [['Показать ещё', 'Уточнить']],
  },
];

export const historySearchResults = [...historySearchQuery, ...searchResultsTail];

export const historySearchResultDimaStep = chatMessages(searchQueryOnly, resultDima());

export const historySearchResultVeraStep = chatMessages(searchQueryOnly, resultDima(), resultVera());

export const historySearchResultMarinaStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  resultVera(),
  resultMarinaDirect(),
);

export const historySearchResultFooterStep = historySearchResults;

export const historySearchNotFitStep = chatMessages(
  searchQueryOnly,
  resultDimaNotFit('18:12'),
);

export const historySearchMoreStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  resultVera(),
  resultMarinaDirect(),
  tapButton('Показать ещё', '18:12'),
  { text: SEARCH_MORE_END, time: '18:12', keyboardRows: [['Уточнить']] },
);

const refineFooterContext = [
  ...searchQueryOnly,
  resultDima('18:12'),
  resultVera(),
  resultMarinaDirect(),
  {
    text: copySearchFooter,
    time: '18:14',
    keyboardRows: [['Показать ещё', 'Уточнить']],
  },
];

export const historyRefineFooterStep = refineFooterContext;

export const historyRefineAskStep = chatMessages(
  refineFooterContext,
  tapButton('Уточнить', '18:14'),
  { text: 'Что уточнить?', time: '18:14', keyboardRows: [['Отмена']] },
);

export const historyRefineUserStep = chatMessages(
  refineFooterContext,
  tapButton('Уточнить', '18:14'),
  { text: 'Что уточнить?', time: '18:14' },
  { out: true, text: QUERY_REFINE, time: '18:14' },
);

export const historyRefineResultsStep = chatMessages(
  [{ out: true, text: QUERY_COFFEE, time: '18:14' }],
  [{ out: true, text: QUERY_REFINE, time: '18:14' }],
  {
    text: (
      <>
        <b>Открытие кофейни</b>
        <i> · Алматы</i>
      </>
    ),
    time: '18:14',
  },
  resultVera('18:14'),
  {
    text: (
      <>
        {copySearchFooterRefine} Показать остальных без ограничения по городу?
      </>
    ),
    time: '18:14',
    keyboardRows: [['Вернуть весь список'], ['Уточнить']],
  },
);

export const historyRefineEmptyStep = chatMessages(
  [{ out: true, text: QUERY_COFFEE, time: '18:15' }],
  [{ out: true, text: QUERY_REFINE_EMPTY, time: '18:15' }],
  {
    text: 'В центре Алматы никого не нашёл. Вернуть прошлый список?',
    time: '18:15',
    keyboardRows: [['Вернуть список'], ['Новый поиск']],
  },
);

export const historySearchTelegramReasonStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  tapButton('Через Марину', '18:13'),
  {
    text: 'Хочешь объяснить Марине, почему хочешь познакомиться с Димой?',
    time: '18:13',
    keyboardRows: [['Добавить пояснение', 'Без пояснения'], ['Отмена']],
  },
);

export const historySearchTelegramDraftStep = chatMessages(
  historySearchTelegramReasonStep,
  tapButton('Добавить пояснение', '18:13'),
  {
    text: (
      <>
        Вот текст для Марины. <i>Поправь перед отправкой.</i>
        {'\n\n'}
        <TgBlockquote>{TELEGRAM_VIA_MARINA_WITH_REASON}</TgBlockquote>
      </>
    ),
    time: '18:13',
    keyboardRows: [['Открыть чат с Мариной'], ['Скопировать текст']],
  },
);

export const historySearchTelegramFallbackStep = chatMessages(
  historySearchTelegramReasonStep,
  tapButton('Без пояснения', '18:13'),
  {
    text: (
      <>
        Не могу открыть чат с Мариной. Скопируй текст и вставь его в вашу переписку.
        {'\n\n'}
        <TgBlockquote>{TELEGRAM_VIA_MARINA_SOFT}</TgBlockquote>
      </>
    ),
    time: '18:13',
    keyboardRows: [['Скопировать текст'], ['← К результатам']],
  },
);

export const historySearchBmwStep = chatMessages(
  [{ out: true, text: QUERY_BMW, time: '18:21' }],
  {
    text: BMW_OLEG_OFFER,
    time: '18:21',
    keyboardRows: [['Спросить Олега'], ['Уточнить']],
  },
);

export const historySearchTelegramMarinaDirectStep = chatMessages(
  searchQueryOnly,
  resultMarinaDirect(),
  tapButton('Написать Марине', '18:13'),
  {
    text: (
      <>
        Вот текст для Марины.
        {'\n\n'}
        <TgBlockquote>{TELEGRAM_MARINA_DIRECT}</TgBlockquote>
      </>
    ),
    time: '18:13',
    keyboardRows: [['Открыть чат'], ['Скопировать текст']],
  },
);

export const historySearchSmallNetworkStep = chatMessages(
  [{ text: INVITE_CONNECTED, time: '17:20' }, { text: copySearchAfterConnect, time: '17:20' }],
  { out: true, text: QUERY_COFFEE, time: '17:21' },
  {
    text: 'В сети пока только Марина — путей мало. Вот кого нашёл:',
    time: '17:21',
  },
  resultMarinaDirect('17:21'),
  {
    text: 'Позови ещё 2–3 знакомых из разных кругов — поиск станет полезнее.',
    time: '17:21',
    keyboardRows: [['Пригласить ещё'], ['Уточнить']],
  },
);

export const historySearchTelegramStep = historySearchTelegramDraftStep;

export const historyRefineAsk = historyRefineAskStep;
export const historyRefineResults = historyRefineResultsStep;