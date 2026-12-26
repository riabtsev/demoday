import { chatMessages, tapButton } from '../components/story-step.js';
import {
  copyActiveForwardInbox,
  copyActiveOlegInbox,
  copyActiveRequestPreview,
  copyActiveRequestQuote,
} from './bot-copy.jsx';
import { HERO_NAME, MARINA_LABEL, OLEG_LABEL } from './search-story.js';
import { historyFailNoMatchStep } from './search-fail-shared.js';

export const ACTIVE_CLOSE_LABEL = 'Закрыть вопрос';

export const ACTIVE_SENT =
  `Запрос отправлен. Закроется сам через 7 дней или когда нажмёшь «${ACTIVE_CLOSE_LABEL}».`;

export const ACTIVE_FORWARD_PREVIEW = 'Кому переслать из твоей сети?';

export const ACTIVE_NIKITA_MATCH = 'Олег может помочь с Эльбрусом.';

export const ACTIVE_SEND_ALL = 'Марине и Олегу';

export const historyActivePreviewStep = chatMessages(
  historyFailNoMatchStep,
  tapButton('Спросить знакомых', '18:25'),
  {
    text: copyActiveRequestPreview(),
    time: '18:25',
    keyboardRows: [[ACTIVE_SEND_ALL], ['Выбрать'], ['Изменить текст', 'Отмена']],
  },
);

export const historyActiveSelectStep = chatMessages(
  historyActivePreviewStep,
  tapButton('Выбрать', '18:25'),
  {
    text: 'Кому отправить?',
    time: '18:25',
    keyboardRows: [[MARINA_LABEL, OLEG_LABEL], ['Готово', 'Отмена']],
  },
);

export const historyActiveEditStep = chatMessages(
  historyActivePreviewStep,
  tapButton('Изменить текст', '18:25'),
  {
    text: 'Напиши вопрос одним сообщением. Перед отправкой я покажу, кто его получит.',
    time: '18:25',
    keyboardRows: [['Отмена']],
  },
);

export const historyActiveSentStep = chatMessages(
  historyActivePreviewStep,
  tapButton(ACTIVE_SEND_ALL, '18:26'),
  {
    text: ACTIVE_SENT,
    time: '18:26',
    keyboardRows: [[ACTIVE_CLOSE_LABEL]],
  },
);

export const historyActiveOlegInbox = [
  {
    text: copyActiveOlegInbox(),
    time: '18:26',
    keyboardRows: [['Могу помочь'], ['Пропустить']],
  },
];

export const historyActiveOlegHelpStep = chatMessages(
  historyActiveOlegInbox,
  tapButton('Могу помочь', '18:27'),
  {
    text: `Сообщил ${HERO_NAME}, что ты можешь помочь.`,
    time: '18:27',
  },
);

export const historyActiveNikitaMatchStep = chatMessages(historyActiveSentStep, {
  text: `${ACTIVE_NIKITA_MATCH}\n\nОткрытый запрос: ${copyActiveRequestQuote()}`,
  time: '18:27',
  keyboardRows: [['Написать Олегу'], [ACTIVE_CLOSE_LABEL]],
});

export const historyActiveForwardStep = chatMessages(
  historyActiveOlegInbox,
  tapButton('Передать дальше', '18:27'),
  {
    text: ACTIVE_FORWARD_PREVIEW,
    time: '18:27',
    keyboardRows: [['Дима С.'], ['Отмена']],
  },
);

export const historyActiveForwardInbox = [
  {
    text: copyActiveForwardInbox(),
    time: '18:27',
    keyboardRows: [['Могу помочь'], ['Пропустить']],
  },
];

export const historyActiveFoundStep = chatMessages(
  historyActiveSentStep,
  tapButton(ACTIVE_CLOSE_LABEL, '18:28'),
  { text: 'Запрос закрыт. Если понадобится снова — создай новый.', time: '18:28' },
);

export const historyActivePreview = historyActivePreviewStep;
export const historyActiveSent = historyActiveSentStep;
export const historyActiveForward = historyActiveForwardStep;