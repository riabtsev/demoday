import { chatMessages, tapButton } from '../components/story-step.js';
import { copyAboutAckMore } from './bot-copy.jsx';
import { T } from './invite-story.js';

export const WELCOME =
  'Привет! Я 64:04–search. Помогу найти человека с нужным опытом и подскажу, кого попросить о знакомстве.';

export const BENEFITS_TEXT =
  'Что здесь можно найти: людей с нужным опытом среди знакомых и их связей и понятный путь, кому написать в Telegram.';

export const NETWORK_WHY = 'Зачем тебе эта сеть?';

/** Вторая гифка: вступление + кейсы по кругу */
export const BENEFIT_LEAD = 'Например, ты можешь узнать, кто из знакомых уже открывал кофейню:';

export const BENEFIT_CASES = [
  'увидеть, кто из окружения подходит под запрос и почему',
  'найти человека с нужным опытом — среди знакомых и их связей',
  'выйти на специалиста через своих, без холодных сообщений',
  'спросить совет у того, кто уже проходил похожий путь',
  'найти путь в нужную компанию цепочкой взаимных знакомств',
  'найти исполнителя или рекомендацию не из интернета, а из сети',
  'понять, какому знакомому написать первым, чтобы дойти до человека',
];

/** Гифка «как устроено» — 3 шага по 3 с */
export const HOW_GIF_STEP_SEC = 3;
export const BENEFIT_GIF_STEP_SEC = 4.5;

export const HOW_GIF_EYEBROW = 'Как это устроено';

export const HOW_GIF_STEPS = [
  { label: 'Профиль', hint: 'Несколько фраз о себе — без длинной анкеты' },
  { label: 'Знакомые', hint: 'Приглашаешь только тех, кого знаешь лично' },
  { label: 'Поиск', hint: 'Пишешь первому знакомому на пути в Telegram' },
];

const BASE = [
  { out: true, text: '/start', time: T.nikitaStart },
  { text: WELCOME, time: T.nikitaStart },
];

export const historyWelcome = BASE;

export const historyBenefits = [...BASE, { text: BENEFITS_TEXT, time: T.nikitaBenefits }];

export const historyYouCan = [...BASE, { text: NETWORK_WHY, time: T.nikitaBenefits }];

export const historyGifBenefits = [
  ...historyYouCan,
  { animation: 'benefits', time: T.nikitaBenefits },
];

export const historyGifHow = [...historyGifBenefits, { animation: 'how', time: T.nikitaHow }];

export const DISPLAY_TG_FIRST = 'Никита';
export const DISPLAY_PUBLIC = 'Никита Л.';

export const displayNamePromptText = (_tgFirst, displayName) =>
  `Так будет выглядеть твоё имя в поиске — ${displayName}. Видеть его смогут знакомые, их знакомые и ещё один круг людей.`;

export const displayNameAckText = (displayName) => `Готово, в поиске ты — ${displayName}`;

export const DISPLAY_CONFIRM_LABEL = 'Оставить имя';
export const DISPLAY_CHANGE_LABEL = 'Изменить';

export function buildDisplayNamePromptHistory(prefix, tgFirst, displayName, time) {
  return [
    ...prefix,
    {
      text: displayNamePromptText(tgFirst, displayName),
      time,
      keyboardRows: [[DISPLAY_CONFIRM_LABEL, DISPLAY_CHANGE_LABEL]],
    },
  ];
}

export function buildDisplayNameDoneHistory(promptHistory, displayName, timeOut, timeIn) {
  return [
    ...promptHistory,
    { tap: DISPLAY_CONFIRM_LABEL, time: timeOut },
    { text: displayNameAckText(displayName), time: timeIn },
  ];
}

const historyDisplayNamePrompt = buildDisplayNamePromptHistory(
  historyGifHow,
  DISPLAY_TG_FIRST,
  DISPLAY_PUBLIC,
  T.nikitaName,
);

export const historyDisplayNameDone = buildDisplayNameDoneHistory(
  historyDisplayNamePrompt,
  DISPLAY_PUBLIC,
  T.nikitaName,
  T.nikitaName,
);

export const DISPLAY_CHANGE_PROMPT =
  'Напиши имя и первую букву фамилии. Например, Ник Л.';

export const historyDisplayNameEdit = [
  ...historyDisplayNamePrompt,
  { tap: DISPLAY_CHANGE_LABEL, time: T.nikitaName },
  { text: DISPLAY_CHANGE_PROMPT, time: T.nikitaName, keyboardRows: [['Отмена']] },
  { out: true, text: 'Ник Л.', time: T.nikitaName },
  { text: displayNameAckText('Ник Л.'), time: T.nikitaName },
];

export const ABOUT_PROMPT_LEAD =
  'Расскажи о себе в паре предложений: чем занимаешься и с чем можешь помочь.';

export const ABOUT_PROMPT_VISIBILITY =
  'По этому тексту тебя будут находить. Пиши только о себе. Не указывай телефоны, адреса и личные сведения других людей.';

export const ABOUT_EXAMPLES_STATIC =
  'Например: «Фотограф, снимаю свадьбы, помогу с референсами» или «Учитель, ищу коллег по методикам».';

export const ABOUT_GIF_STEP_SEC = 4.5;
export const ABOUT_EXAMPLE_TEXTS = [];

export const ABOUT_USER_SAMPLE =
  'Организую городские маркеты и ивенты, думаю про свою кофейню. Бегаю и хожу в походы. Ищу людей с опытом HoReCa и могу помочь с продвижением ивентов и поиском площадок.';

export const ABOUT_ACK = 'Спасибо, записал.';

export const ABOUT_TOO_SHORT =
  'Добавь один пример. С каким вопросом к тебе можно обратиться?';

export const historyAboutPrompt = [
  ...historyDisplayNameDone,
  {
    text: `${ABOUT_PROMPT_LEAD}\n\n${ABOUT_PROMPT_VISIBILITY}\n\n${ABOUT_EXAMPLES_STATIC}`,
    time: T.nikitaAbout,
  },
];

export const historyAboutTooShort = [
  ...historyAboutPrompt,
  { out: true, text: 'привет', time: T.nikitaAbout },
  { text: ABOUT_TOO_SHORT, time: T.nikitaAbout },
];

export const historyAboutExamples = historyAboutPrompt;

export const historyAboutReply = [
  ...historyAboutPrompt,
  { out: true, text: ABOUT_USER_SAMPLE, time: T.nikitaDone },
  { text: ABOUT_ACK, time: T.nikitaDone },
  { text: copyAboutAckMore, time: T.nikitaDone },
];

export const PROFILE_READY_LEAD =
  'Профиль готов. Чтобы начать поиск, пригласи первого знакомого.';

export const CARD_PREVIEW_TEXT = `Никита Л.
Организует городские маркеты. Помогает с продвижением и выбором площадок.
Интересы · бег, походы.
Ищет · людей с опытом открытия кофейни.`;

export const historyCardPreview = [
  ...historyAboutReply,
  {
    text: CARD_PREVIEW_TEXT,
    time: T.nikitaDone,
    keyboardRows: [
      ['Изменить карточку', 'Настроить видимость'],
      ['Сохранить профиль', 'Позже'],
    ],
  },
];

export const historyProfileInviteReady = chatMessages(
  historyCardPreview,
  tapButton('Сохранить профиль', T.nikitaInvite),
  {
    text: PROFILE_READY_LEAD,
    time: T.nikitaInvite,
    keyboardRows: [['Пригласить'], ['Открыть меню']],
  },
);

export const BOT_MENU_COMMANDS = [
  { title: 'О себе', command: '/about_me' },
  { title: 'Мои знакомые', command: '/connections' },
  { title: 'Помощь', command: '/help' },
  { title: 'Настройки', command: '/settings' },
];

export const RETURN_ABOUT_NUDGE = 'Остался один шаг: пара предложений о себе.';