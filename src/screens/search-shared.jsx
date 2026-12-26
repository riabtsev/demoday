import { SearchPersonCard } from '../components/SearchPersonCard.jsx';
import { INVITE_CONNECTED, SEARCH_AFTER_CONNECT } from './invite-shared.js';
import {
  DIMA_LABEL,
  EXTERNAL_COFFEE_LABEL,
  MARINA_LABEL,
  QUERY_COFFEE,
  QUERY_REFINE,
} from './search-story.js';

export const SEARCH_LOOKING = 'Ищу в твоей сети…';

export const SEARCH_FOOTER_LEAD = 'Это трое самых подходящих.';

export const TELEGRAM_VIA_MARINA_INTRO =
  'Привет! Можешь познакомить меня с Димой? Увидел, что вы знакомы.';

export const REFINE_CONTEXT_LABEL = 'Хочу открыть кофейню · именно в Алматы';

export const historySearchReady = [
  { text: INVITE_CONNECTED, time: '18:05' },
  { text: SEARCH_AFTER_CONNECT, time: '18:05' },
];

export const historySearchQuery = [
  ...historySearchReady,
  { out: true, text: QUERY_COFFEE, time: '18:12' },
  { text: SEARCH_LOOKING, time: '18:12' },
];

function resultDima() {
  return {
    text: (
      <SearchPersonCard
        name={DIMA_LABEL}
        why="Открыл кофейню в Астане, работает с 2023 года."
        paths={['Марина → Дима', 'Олег → Дима']}
        updated="в ноябре 2026"
      />
    ),
    time: '18:12',
    keyboardRows: [['Через Марину', 'Через Олега'], ['Не подходит']],
  };
}

function resultExternal() {
  return {
    text: (
      <SearchPersonCard
        name={EXTERNAL_COFFEE_LABEL}
        why="Владелица двух кофеен в Алматы."
        paths={['Марина → Дима → его знакомая']}
      />
    ),
    time: '18:12',
    keyboardRows: [['Написать Марине'], ['Не подходит']],
  };
}

function resultMarinaDirect() {
  return {
    text: (
      <SearchPersonCard
        name={MARINA_LABEL}
        badge="— твоя знакомая"
        why="Закупала кофе для сети магазинов. Может подсказать по поставщикам."
        paths={[]}
      />
    ),
    time: '18:12',
    keyboardRows: [['Написать Марине'], ['Не подходит']],
  };
}

export const historySearchResults = [
  ...historySearchQuery.slice(0, -1),
  resultDima(),
  resultExternal(),
  resultMarinaDirect(),
  {
    text: SEARCH_FOOTER_LEAD,
    time: '18:12',
    keyboardRows: [['Показать ещё', 'Уточнить']],
  },
];

export const historySearchTelegramDraft = [
  ...historySearchResults,
  {
    text: (
      <>
        Вот текст для Марины. Его можно поправить перед отправкой:
        <br />
        <br />
        «{TELEGRAM_VIA_MARINA_INTRO}»
      </>
    ),
    time: '18:13',
    keyboardRows: [['Открыть чат с Мариной']],
  },
];

export const historyRefineAsk = [
  ...historySearchResults,
  { text: 'Что уточнить?', time: '18:14', keyboardRows: [['Отмена']] },
];

export const historyRefineResults = [
  ...historySearchResults.slice(0, -1),
  { out: true, text: QUERY_REFINE, time: '18:14' },
  { text: REFINE_CONTEXT_LABEL, time: '18:14' },
  {
    text: (
      <SearchPersonCard
        name={EXTERNAL_COFFEE_LABEL}
        why="Владелица двух кофеен в Алматы."
        paths={['Марина → Дима → его знакомая']}
      />
    ),
    time: '18:14',
    keyboardRows: [['Написать Марине'], ['Не подходит']],
  },
  resultDima(),
  resultMarinaDirect(),
  {
    text: SEARCH_FOOTER_LEAD,
    time: '18:14',
    keyboardRows: [['Показать ещё', 'Уточнить']],
  },
];