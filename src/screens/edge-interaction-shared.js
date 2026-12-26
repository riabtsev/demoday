import { chatMessages, tapButton } from '../components/story-step.js';
import { copySearchFooter } from './bot-copy.jsx';
import { BOT_MENU_COMMANDS } from './onboarding-shared.js';
import { historyAboutInterviewStep } from './about-me-shared.jsx';
import { historyConnectionsMarinaStep } from './connections-shared.js';
import { QUERY_COFFEE } from './search-story.js';
import { historySearchResultFooterStep } from './search-shared.jsx';

export const HELP_BODY = `Помощь по боту 64:04–search

Напиши в чат, кого ищешь — своими словами.
Уточнить прошлый поиск можно кнопкой «Уточнить» под выдачей.

Команды:
${BOT_MENU_COMMANDS.map((c) => `· ${c.command} — ${c.title}`).join('\n')}

Поиск работает только по твоей сети знакомых.`;

export const SETTINGS_ROUTER =
  'Настройки — в разделе «О себе» → Настройки: имя, история, запросы знакомых, удаление аккаунта.';

export const SEARCH_WHILE_ASKING =
  'Ты отвечаешь на вопрос обо мне. Это новый поиск или ответ?';

export const STALE_BUTTON =
  'Этот поиск уже завершён. Напиши новый запрос или нажми «Уточнить» под свежей выдачей.';

export const REPORT_PROMPT = 'Что не так? Опиши коротко — передам модератору.';

export const REPORT_SENT = 'Спасибо, принял. Разберёмся.';

export const FEEDBACK_PROMPT =
  'Помог найти? Ответь, только если удобно — для статистики, без напоминаний.';

export const historyHelp = [
  { out: true, text: '/help', time: '21:05' },
  { text: HELP_BODY, time: '21:05' },
];

export const historySettingsCmd = [
  { out: true, text: '/settings', time: '21:06' },
  { text: SETTINGS_ROUTER, time: '21:06', keyboardRows: [['Открыть настройки']] },
];

export const historySearchWhileAskingStep = chatMessages(
  historyAboutInterviewStep,
  { out: true, text: QUERY_COFFEE, time: '20:07' },
  {
    text: SEARCH_WHILE_ASKING,
    time: '20:07',
    keyboardRows: [['Новый поиск', 'Ответ на вопрос']],
  },
);

const staleFooter = {
  text: copySearchFooter,
  time: '18:12',
  keyboardRows: [['Показать ещё', 'Уточнить']],
  keyboardStale: true,
};

export const historyStaleButtonStep = chatMessages(
  [...historySearchResultFooterStep.slice(0, -1), staleFooter],
  { out: true, text: 'Кто знает поставщиков кофе?', time: '18:25' },
  tapButton('Уточнить'),
  { text: STALE_BUTTON, time: '18:26' },
);

export const historyReportStep = chatMessages(
  historyConnectionsMarinaStep,
  tapButton('Пожаловаться', '19:31'),
  { text: REPORT_PROMPT, time: '19:31', keyboardRows: [['Отмена']] },
  { out: true, text: 'В поиске показывают чужие данные без согласия', time: '19:32' },
  { text: REPORT_SENT, time: '19:32' },
);

export const historyFeedbackOptionalStep = chatMessages(
  [
    {
      text: 'Вот текст для Марины. Поправь перед отправкой.',
      time: '18:13',
      keyboardRows: [['Открыть чат с Мариной']],
    },
  ],
  tapButton('Открыть чат с Мариной'),
  {
    text: FEEDBACK_PROMPT,
    time: '18:14',
    keyboardRows: [['Да, написал'], ['Нет, ещё ищу'], ['Не сейчас']],
  },
);