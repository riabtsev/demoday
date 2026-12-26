import { TgBlockquote } from '../components/telegram-format.jsx';
import { chatMessages, tapButton } from '../components/story-step.js';
import { resultDima } from './search-shared.jsx';
import { DIMA_LABEL, MARINA_LABEL, QUERY_COFFEE } from './search-story.js';

const searchQueryOnly = [{ out: true, text: QUERY_COFFEE, time: '18:13' }];

export const INTRO_REQUEST_TEXT =
  'Открываю кофейню. Хочу понять, как выбрать первого поставщика кофе. Найдётся 15 минут на разговор?';

const introFromDimaCard = chatMessages(searchQueryOnly, resultDima(), tapButton('Через Марину', '18:13'));

export const historyIntroPathStep = chatMessages(
  introFromDimaCard,
  {
    text: `Ты → Марина → ${DIMA_LABEL}\nЧто передать Диме? Напиши пару фраз о том, зачем хочешь познакомиться. Исходный поисковый запрос останется здесь.`,
    time: '18:13',
    keyboardRows: [['Отмена']],
  },
  { out: true, text: INTRO_REQUEST_TEXT, time: '18:13' },
);

export const historyIntroPreviewStep = chatMessages(historyIntroPathStep, {
  text: (
    <>
      Сначала просьбу увидит {MARINA_LABEL}. Если она согласится, {DIMA_LABEL} получит твоё имя и тот
      же текст.
      {'\n\n'}
      <TgBlockquote>{INTRO_REQUEST_TEXT}</TgBlockquote>
    </>
  ),
  time: '18:13',
  keyboardRows: [['Отправить Марине'], ['Изменить'], ['Отмена']],
});

export const historyIntroWaitingStep = chatMessages(
  historyIntroPreviewStep,
  tapButton('Отправить Марине', '18:20'),
  {
    text: `Знакомство с ${DIMA_LABEL}. Ждём ответ до 29 декабря, 18:20.`,
    time: '18:20',
    keyboardRows: [['Отозвать']],
  },
);

export const historyIntroMarinaStep = chatMessages(
  [
    {
      text: (
        <>
          <b>Никита Л.</b> просит познакомить его с {DIMA_LABEL}.
          {'\n\n'}
          <TgBlockquote>{INTRO_REQUEST_TEXT}</TgBlockquote>
          {'\n\n'}
          Дима увидит, что ты передала просьбу Никиты.
        </>
      ),
      time: '18:21',
      keyboardRows: [['Передать Диме'], ['Не смогу'], ['Пожаловаться']],
    },
  ],
  tapButton('Передать Диме', '18:21'),
  { text: 'Передала просьбу. Дима сам решит, знакомиться ли.', time: '18:21' },
);

export const historyIntroDimaStep = [
  {
    text: (
      <>
        <b>{MARINA_LABEL}</b> предлагает познакомиться с Никитой Л.
        {'\n\n'}
        <TgBlockquote>{INTRO_REQUEST_TEXT}</TgBlockquote>
        {'\n\n'}
        Если согласишься, Никита получит ссылку на твой чат в Telegram и сможет написать первым.
      </>
    ),
    time: '18:22',
    keyboardRows: [['Разрешить написать'], ['Отказаться'], ['Пожаловаться']],
  },
];

export const historyIntroContactStep = chatMessages(
  historyIntroWaitingStep,
  {
    text: `${DIMA_LABEL} готов поговорить о закупках. Можешь написать ему в Telegram.`,
    time: '18:23',
  },
  {
    text: (
      <>
        <TgBlockquote>
          Привет, Дима! Спасибо, что согласился поговорить. Когда тебе удобно?
        </TgBlockquote>
      </>
    ),
    time: '18:23',
    keyboardRows: [['Написать Диме'], ['Скопировать приветствие']],
  },
);

export const historyIntroFeedbackStep = chatMessages(
  historyIntroContactStep,
  tapButton('Написать Диме', '18:24'),
  {
    text: 'Удалось написать Диме?',
    time: '18:24',
    keyboardRows: [['Да'], ['Пока нет'], ['Пропустить']],
  },
);