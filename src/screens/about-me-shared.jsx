import { chatMessages, tapButton } from '../components/story-step.js';
import { TgBlockquote } from '../components/SearchPersonCard.jsx';
import { ABOUT_USER_SAMPLE, DISPLAY_PUBLIC } from './onboarding-shared.js';

export const ABOUT_CMD = '/about_me';

export const TRAIT_EVENT_ORG = 'Организует городские ивенты';
export const TRAIT_INTERESTS = 'Интерес: бег, походы';
export const TRAIT_SEEKS_COFFEE = 'Ищет людей с опытом кофеен';
export const TRAIT_HELPS_EVENTS = 'Может помочь с продвижением ивентов';

export const TRAITS_SAMPLE = [
  TRAIT_EVENT_ORG,
  TRAIT_INTERESTS,
  TRAIT_SEEKS_COFFEE,
  TRAIT_HELPS_EVENTS,
];

export const INTERVIEW_Q1 =
  'В рассказе есть кофейня. Ты уже что-то открывал или пока только планируешь?';

export const INTERVIEW_ADDED = 'Добавил: пока планирует, интересуется небольшим форматом у дома.';

const overviewBody = (
  <>
    <b>Имя в поиске:</b> {DISPLAY_PUBLIC}
    {'\n\n'}
    <b>Твой текст</b>
    {'\n'}
    {ABOUT_USER_SAMPLE}
    {'\n\n'}
    <b>По этому тебя будут находить:</b>
    <TgBlockquote>
      {TRAITS_SAMPLE.map((t, index) => (
        <span key={t}>
          {index > 0 ? '\n' : null}
          {t}
        </span>
      ))}
    </TgBlockquote>
  </>
);

export const historyAboutOverview = [
  { out: true, text: ABOUT_CMD, time: '20:01' },
  {
    text: overviewBody,
    time: '20:01',
    keyboardRows: [
      ['Изменить текст', 'Поправить список'],
      ['Ответить на вопросы', 'Настройки'],
    ],
  },
];

export const historyAboutSettings = chatMessages(
  historyAboutOverview,
  tapButton('Настройки', '20:02'),
  {
    text: (
      <>
        <b>Настройки</b>
        {'\n'}
        Имя в поиске: {DISPLAY_PUBLIC}
      </>
    ),
    time: '20:02',
    keyboardRows: [
      ['Изменить имя'],
      ['Заблокированные'],
      ['Очистить историю поисков'],
      ['Не присылать запросы знакомых'],
      ['Удалить аккаунт'],
      ['← Назад'],
    ],
  },
);

export const historyAboutEditTextStep = chatMessages(
  historyAboutOverview,
  tapButton('Изменить текст', '20:03'),
  {
    text: 'Напиши новый текст о себе одним сообщением.',
    time: '20:03',
    keyboardRows: [['Отмена']],
  },
);

export const historyAboutTraitsStep = chatMessages(
  historyAboutOverview,
  tapButton('Поправить список', '20:04'),
  {
    text: 'Выбери пункт:',
    time: '20:04',
    keyboardRows: [
      [TRAIT_EVENT_ORG],
      [TRAIT_INTERESTS],
      [TRAIT_SEEKS_COFFEE],
      [TRAIT_HELPS_EVENTS],
      ['Добавить'],
      ['← Назад'],
    ],
  },
);

export const historyAboutTraitEditStep = chatMessages(
  historyAboutTraitsStep,
  tapButton(TRAIT_EVENT_ORG, '20:05'),
  {
    text: `«${TRAIT_EVENT_ORG}». Что сделать?`,
    time: '20:05',
    keyboardRows: [['Изменить', 'Удалить'], ['← Назад']],
  },
);

export const historyAboutInterviewStep = chatMessages(
  historyAboutOverview,
  tapButton('Ответить на вопросы', '20:06'),
  {
    text: (
      <>
        {INTERVIEW_Q1}
        {'\n\n'}
        <i>Вопрос 1 из 4</i>
      </>
    ),
    time: '20:06',
    keyboardRows: [['Пропустить', 'Закончить']],
  },
);

export const historyAboutInterviewDoneStep = chatMessages(
  historyAboutOverview,
  tapButton('Ответить на вопросы', '20:06'),
  {
    text: (
      <>
        {INTERVIEW_Q1}
        {'\n\n'}
        <i>Вопрос 1 из 4</i>
      </>
    ),
    time: '20:06',
  },
  { out: true, text: 'Пока только планирую, хочу небольшой формат у дома.', time: '20:07' },
  {
    text: INTERVIEW_ADDED,
    time: '20:07',
    keyboardRows: [['Ещё вопросы', 'Хватит']],
  },
);

export const historyAboutChangeNameStep = chatMessages(
  historyAboutSettings,
  tapButton('Изменить имя', '20:08'),
  {
    text: 'Как показывать в поиске? Формат: имя и фамилия с инициалом.',
    time: '20:08',
    keyboardRows: [['Отмена']],
  },
);

export const historyAboutClearHistoryStep = chatMessages(
  historyAboutSettings,
  tapButton('Очистить историю поисков', '20:09'),
  {
    text: 'Удалить историю поисков на сервере? Сообщения в чате останутся.',
    time: '20:09',
    keyboardRows: [['Очистить', 'Отмена']],
  },
  tapButton('Очистить', '20:09'),
  { text: 'История поисков очищена.', time: '20:09' },
);

export const historyAboutOptOutActiveStep = chatMessages(
  historyAboutSettings,
  tapButton('Не присылать запросы знакомых', '20:10'),
  {
    text: 'Не присылать запросы «Спросить знакомых»? Включить снова можно здесь же.',
    time: '20:10',
    keyboardRows: [['Не присылать', 'Отмена']],
  },
  tapButton('Не присылать', '20:10'),
  { text: 'Готово. Запросы знакомых больше не приходят.', time: '20:10' },
);

export const historyAboutTraitAddStep = chatMessages(
  historyAboutTraitsStep,
  tapButton('Добавить', '20:05'),
  {
    text: 'Напиши пункт списка одной фразой — чем занимаешься или чем можешь помочь.',
    time: '20:05',
    keyboardRows: [['Отмена']],
  },
);

export const historyAboutTraits = historyAboutTraitsStep;
export const historyAboutInterview = historyAboutInterviewStep;
export const historyAboutInterviewDone = historyAboutInterviewDoneStep;