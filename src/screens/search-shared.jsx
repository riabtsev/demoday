import { SearchPersonCard, TgBlockquote } from '../components/SearchPersonCard.jsx';
import { chatMessages, tapButton } from '../components/story-step.js';
import {
  copySearchAfterConnect,
  copySearchFooter,
  copySearchFooterRefine,
  copySearchFooterRefineHint,
} from './bot-copy.jsx';
import { INVITE_CONNECTED } from './invite-shared.js';
import { T } from './invite-story.js';
import {
  DIMA_LABEL,
  EXTERNAL_COFFEE_LABEL,
  IGOR_LABEL,
  MARINA_LABEL,
  OLEG_LABEL,
  QUERY_BMW,
  QUERY_COFFEE,
  QUERY_REFINE,
  QUERY_REFINE_EMPTY,
} from './search-story.js';

export const SEARCH_LOOKING = 'Ищу в твоей сети…';

export const OLEG_CONNECTED = `${OLEG_LABEL} теперь в твоей сети.`;

export const NETWORK_READY =
  'В твоей сети Марина и Олег. Напиши, кого ищешь — своими словами.';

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

export const TELEGRAM_MARINA_DIRECT = 'Привет! Хочу кое-что у тебя спросить, есть минутка?';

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
  { text: SEARCH_LOOKING, time: '18:12' },
];

export function resultDima(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={DIMA_LABEL}
        why="Открыл кофейню в Астане с нуля, вёл закупки и подрядчиков, работает с 2023 года."
        paths={['Марина → Дима', 'Олег → Дима']}
        updatedLabel="15 ноября 2026"
      />
    ),
    time,
    keyboardRows: [['Через Марину', 'Через Олега'], ['Не подходит']],
  };
}

export function resultExternal(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={EXTERNAL_COFFEE_LABEL}
        why="Открыла и ведёт кофейни в Алматы."
        paths={['Марина → Дима → его знакомая']}
      />
    ),
    time,
    keyboardRows: [['Спросить через Марину'], ['Не подходит']],
  };
}

export function resultMarinaDirect(time = '18:12') {
  return {
    text: (
      <SearchPersonCard
        name={MARINA_LABEL}
        badge=" — твоя знакомая"
        why="Закупала кофе для сети магазинов. Может подсказать по поставщикам."
        paths={[]}
      />
    ),
    time,
    keyboardRows: [['Написать Марине'], ['Не подходит']],
  };
}

export function resultIgorBmw(time = '18:21') {
  return {
    text: (
      <SearchPersonCard
        name={IGOR_LABEL}
        why="Автомеханик, BMW, Казань. Делает ТО и сложный ремонт."
        paths={['Олег → Игорь']}
      />
    ),
    time,
    keyboardRows: [['Спросить через Олега'], ['Не подходит']],
  };
}

function resultDimaNotFit(time = '18:12') {
  return {
    ...resultDima(time),
    keyboardRows: [['Отмечено'], ['Через Олега']],
  };
}

const searchResultsTail = [
  resultDima(),
  resultExternal(),
  resultMarinaDirect(),
  {
    text: copySearchFooter,
    time: '18:12',
    keyboardRows: [['Показать ещё', 'Уточнить']],
  },
];

export const historySearchResults = [...historySearchQuery.slice(0, -1), ...searchResultsTail];

export const historySearchResultDimaStep = chatMessages(searchQueryOnly, resultDima());

export const historySearchResultExternalStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  resultExternal(),
);

export const historySearchResultMarinaStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  resultExternal(),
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
  resultExternal(),
  resultMarinaDirect(),
  tapButton('Показать ещё', '18:12'),
  { text: SEARCH_MORE_END, time: '18:12', keyboardRows: [['Уточнить']] },
);

const refineFooterContext = [
  ...searchQueryOnly,
  resultDima('18:12'),
  resultExternal(),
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
        <b>Хочу открыть кофейню</b>
        <i> · именно в Алматы</i>
      </>
    ),
    time: '18:14',
  },
  resultExternal('18:14'),
  resultDima('18:14'),
  resultMarinaDirect('18:14'),
  {
    text: (
      <>
        {copySearchFooterRefine}
        {'\n'}
        {copySearchFooterRefineHint}
      </>
    ),
    time: '18:14',
    keyboardRows: [['Показать ещё', 'Уточнить']],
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
    text: 'Добавить в сообщение, зачем тебе Дима?',
    time: '18:13',
    keyboardRows: [['Добавить', 'Без причины'], ['Отмена']],
  },
);

export const historySearchTelegramDraftStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  tapButton('Через Марину', '18:13'),
  tapButton('Добавить', '18:13'),
  {
    text: (
      <>
        Вот текст для Марины. <i>Поправь перед отправкой.</i>
        {'\n\n'}
        <TgBlockquote>{TELEGRAM_VIA_MARINA_WITH_REASON}</TgBlockquote>
        {'\n\n'}
        <i>{TELEGRAM_DIMA_HINT}</i>
      </>
    ),
    time: '18:13',
    keyboardRows: [['Открыть чат с Мариной'], ['Скопировать текст']],
  },
);

export const historySearchTelegramFallbackStep = chatMessages(
  searchQueryOnly,
  resultDima(),
  tapButton('Через Марину', '18:13'),
  tapButton('Без причины', '18:13'),
  {
    text: (
      <>
        У Марины нет username — вставь текст вручную.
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
  resultIgorBmw('18:21'),
);

export const historySearchTelegramLongStep = chatMessages(
  searchQueryOnly,
  resultExternal(),
  tapButton('Спросить через Марину', '18:13'),
  {
    text: (
      <>
        Вот текст для Марины.
        {'\n\n'}
        <TgBlockquote>{TELEGRAM_LONG_PATH}</TgBlockquote>
      </>
    ),
    time: '18:13',
    keyboardRows: [['Открыть чат с Мариной'], ['Скопировать текст']],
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
    keyboardRows: [['Открыть чат с Мариной']],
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