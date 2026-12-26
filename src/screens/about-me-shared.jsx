import { ABOUT_USER_SAMPLE } from './onboarding-shared.js';

export const ABOUT_CMD = '/about_me';

export const TRAITS_SAMPLE = [
  'Продукт в финтехе',
  'Интерес: бег, настольные игры',
  'Опыт data-driven продуктов',
  'Может помочь с запуском фич и исследованиями',
];

export const INTERVIEW_Q1 =
  'Ты писал про финтех — больше про B2C или B2B? Одно предложение хватит.';

export const INTERVIEW_ADDED = 'Добавил: B2B-платежи, опыт в корпоративном сегменте.';

export const historyAboutOverview = [
  { out: true, text: ABOUT_CMD, time: '20:01' },
  {
    text: (
      <>
        <strong>Твой текст</strong>
        <br />
        {ABOUT_USER_SAMPLE}
        <br />
        <br />
        <strong>Я понял так:</strong>
        <ul className="search-traits">
          {TRAITS_SAMPLE.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </>
    ),
    time: '20:01',
    keyboardRows: [['Изменить текст', 'Поправить список'], ['Ответить на вопросы']],
  },
];

export const historyAboutTraits = [
  ...historyAboutOverview,
  { out: true, text: 'Поправить список', time: '20:02' },
  {
    text: 'Выбери пункт:',
    time: '20:02',
    keyboardRows: [
      ['Продукт в финтехе'],
      ['Интерес: бег, настолки'],
      ['Добавить'],
      ['← Назад'],
    ],
  },
];

export const historyAboutInterview = [
  ...historyAboutOverview,
  { out: true, text: 'Ответить на вопросы', time: '20:03' },
  {
    text: INTERVIEW_Q1,
    time: '20:03',
    keyboardRows: [['Пропустить', 'Закончить']],
  },
];

export const historyAboutInterviewDone = [
  ...historyAboutInterview,
  { out: true, text: 'В основном B2B, платежи для бизнеса.', time: '20:04' },
  {
    text: INTERVIEW_ADDED,
    time: '20:04',
    keyboardRows: [['Ещё вопросы', 'Хватит']],
  },
];