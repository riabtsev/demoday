import { HELP_BODY } from './edge-interaction-shared.js';

export const historyHelpHub = [
  { out: true, text: '/help', time: '21:05' },
  {
    text: HELP_BODY,
    time: '21:05',
    keyboardRows: [
      ['Как это работает', 'Частые вопросы'],
      ['Написать в поддержку', 'Сообщить о своих данных'],
    ],
  },
];

export const historySupportTicket = [
  { out: true, text: '/help', time: '21:06' },
  {
    text: 'Выбери тему обращения.',
    time: '21:06',
    keyboardRows: [['Знакомство'], ['Баллы и поиски'], ['Мои данные'], ['Другое']],
  },
  { tap: 'Баллы и поиски', time: '21:07' },
  {
    out: true,
    text: 'Запрос закрыт, а баллы не вернулись',
    time: '21:07',
  },
  {
    text: 'Обращение № 104 принято. Следующий ответ — до 3 января, 18:00 по Москве.',
    time: '21:07',
    keyboardRows: [['Статус обращения'], ['Дополнить'], ['Сохранить ссылку']],
  },
];