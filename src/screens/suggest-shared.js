import { HERO_NAME, MARINA_LABEL } from './search-story.js';
import { historyConnectionsMarina } from './connections-shared.js';

export const SUGGEST_PROMPT = `Что добавить о ${MARINA_LABEL}?`;

export const SUGGEST_SENT =
  'Отправил Марине. Появится в поиске, если она согласится.';

export const SUGGEST_TEXT = 'Отлично разбирается в закупках.';

export const SUGGEST_INBOX_MARINA = `${HERO_NAME} предлагает добавить о тебе:\n«${SUGGEST_TEXT}»`;

export const SUGGEST_ACCEPTED_NIKITA = 'Марина приняла дополнение.';

export const historySuggestPrompt = [
  ...historyConnectionsMarina,
  { out: true, text: 'Дополнить', time: '19:20' },
  { text: SUGGEST_PROMPT, time: '19:20', keyboardRows: [['Отмена']] },
];

export const historySuggestSent = [
  ...historySuggestPrompt,
  { out: true, text: SUGGEST_TEXT, time: '19:21' },
  { text: SUGGEST_SENT, time: '19:21' },
];

export const historySuggestInboxMarina = [
  {
    text: SUGGEST_INBOX_MARINA,
    time: '19:21',
    keyboardRows: [['Принять', 'Изменить'], ['Отклонить']],
  },
];

export const historySuggestAcceptedNikita = [
  ...historySuggestSent,
  { text: SUGGEST_ACCEPTED_NIKITA, time: '19:22' },
];