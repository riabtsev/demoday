import { chatMessages, tapButton } from '../components/story-step.js';
import { copySuggestInbox, copySuggestPrompt } from './bot-copy.jsx';
import { HERO_NAME, MARINA_LABEL } from './search-story.js';
import { historyConnectionsMarinaStep } from './connections-shared.js';

export const SUGGEST_SENT =
  'Отправил Марине. Появится в поиске, если она согласится.';

export const SUGGEST_TEXT = 'Отлично разбирается в закупках.';

export const SUGGEST_ACCEPTED_NIKITA =
  'Марина приняла. Теперь её найдут и по закупкам.';

export const historySuggestPromptStep = chatMessages(
  historyConnectionsMarinaStep,
  tapButton('Дополнить', '19:20'),
  { text: copySuggestPrompt(), time: '19:20', keyboardRows: [['Отмена']] },
);

export const historySuggestSentStep = chatMessages(
  historyConnectionsMarinaStep,
  tapButton('Дополнить', '19:20'),
  { text: copySuggestPrompt(), time: '19:20' },
  { out: true, text: SUGGEST_TEXT, time: '19:21' },
  { text: SUGGEST_SENT, time: '19:21' },
);

export const historySuggestInboxMarina = [
  {
    text: copySuggestInbox(HERO_NAME, SUGGEST_TEXT),
    time: '19:21',
    keyboardRows: [['Принять', 'Изменить'], ['Отклонить']],
  },
];

export const historySuggestInboxEditStep = chatMessages(
  [{ text: copySuggestInbox(HERO_NAME, SUGGEST_TEXT), time: '19:21' }],
  tapButton('Изменить', '19:22'),
  {
    text: 'Как записать?',
    time: '19:22',
    keyboardRows: [['Принять правку', 'Отклонить']],
  },
);

export const historySuggestDeclinedMarinaStep = chatMessages(
  [{ text: copySuggestInbox(HERO_NAME, SUGGEST_TEXT), time: '19:21' }],
  tapButton('Отклонить', '19:22'),
  { text: 'Не добавляю.', time: '19:22' },
);

export const historySuggestAcceptedNikitaStep = chatMessages(historySuggestSentStep, {
  text: SUGGEST_ACCEPTED_NIKITA,
  time: '19:22',
});

export const historySuggestPrompt = historySuggestPromptStep;
export const historySuggestSent = historySuggestSentStep;
export const historySuggestAcceptedNikita = historySuggestAcceptedNikitaStep;