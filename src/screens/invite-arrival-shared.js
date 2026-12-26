import { copyAboutAckMore, copySearchAfterConnect } from './bot-copy.jsx';
import {
  ABOUT_ACK,
  ABOUT_PROMPT_LEAD,
  ABOUT_PROMPT_VISIBILITY,
  ABOUT_EXAMPLES_STATIC,
  ABOUT_USER_SAMPLE,
  BENEFITS_TEXT,
  WELCOME,
  buildDisplayNameDoneHistory,
  buildDisplayNamePromptHistory,
} from './onboarding-shared.js';
import { STORY_INVITE_TOKEN, STORY_INVITER, T } from './invite-story.js';

export const INVITE_START_PARAM = STORY_INVITE_TOKEN;
export const INVITER_USERNAME = STORY_INVITER;

export const INVITEE_ABOUT_SAMPLE =
  'Закупаю кофе для сети магазинов, знаю поставщиков и сезонные лоты. Ищу коллег по HoReCa и могу подсказать по закупкам.';

const arrivalWelcome = `Привет! Я 64:04–search. Тебя позвал ${INVITER_USERNAME}. Помогу найти человека с нужным опытом и подскажу, кого попросить о знакомстве.`;

const BASE_INVITE = [
  { out: true, text: `/start ${INVITE_START_PARAM}`, time: T.marinaStart },
  { text: arrivalWelcome, time: T.marinaStart },
];

export const historyInviteArrivalOpen = BASE_INVITE;

const historyBenefitsMarina = [...BASE_INVITE, { text: BENEFITS_TEXT, time: T.marinaStart }];
const historyGifHowMarina = [...historyBenefitsMarina, { animation: 'how', time: T.marinaStart }];

/** Для совместимости с edge-return */
export const historyInviteArrivalOnboardingMid = historyGifHowMarina;

const INVITEE_TG_FIRST = 'Марина';
const INVITEE_DISPLAY = 'Марина П.';

const historyDisplayNamePrompt = buildDisplayNamePromptHistory(
  historyGifHowMarina,
  INVITEE_TG_FIRST,
  INVITEE_DISPLAY,
  T.marinaStart,
);
const historyDisplayNameDone = buildDisplayNameDoneHistory(
  historyDisplayNamePrompt,
  INVITEE_DISPLAY,
  T.marinaStart,
  T.marinaStart,
);

const aboutBlock = `${ABOUT_PROMPT_LEAD}\n\n${ABOUT_PROMPT_VISIBILITY}\n\n${ABOUT_EXAMPLES_STATIC}`;

export const historyInviteArrivalOnboarding = [
  ...historyDisplayNameDone,
  { text: aboutBlock, time: T.marinaStart },
  { out: true, text: INVITEE_ABOUT_SAMPLE, time: T.marinaDone },
  { text: ABOUT_ACK, time: T.marinaDone },
  { text: copyAboutAckMore, time: T.marinaDone },
];

export const INVITE_ARRIVAL_ACCEPT_PROMPT =
  'Добавить Никиту в знакомые? После этого вы сможете искать людей через знакомых друг друга.';

export const INVITE_ARRIVAL_ACCEPT_USER = 'Добавить';
export const INVITE_ARRIVAL_LATER_USER = 'Позже';
export const INVITE_ARRIVAL_DECLINE_USER = 'Отклонить';

export const INVITE_ARRIVAL_CONNECTED = `${INVITER_USERNAME} теперь в твоей сети.`;

export const INVITE_ARRIVAL_DECLINED =
  'Ок. Знакомство можно принять позже — в разделе «Мои знакомые» появится приглашение.';

export const historyInviteArrivalAccept = [
  ...historyInviteArrivalOnboarding,
  {
    text: INVITE_ARRIVAL_ACCEPT_PROMPT,
    time: T.marinaDone,
    keyboardRows: [[INVITE_ARRIVAL_ACCEPT_USER], [INVITE_ARRIVAL_LATER_USER, INVITE_ARRIVAL_DECLINE_USER]],
  },
];

export const historyInviteArrivalDecline = [
  ...historyInviteArrivalOnboarding,
  {
    text: INVITE_ARRIVAL_ACCEPT_PROMPT,
    time: T.marinaDone,
    keyboardRows: [[INVITE_ARRIVAL_ACCEPT_USER], [INVITE_ARRIVAL_LATER_USER, INVITE_ARRIVAL_DECLINE_USER]],
  },
  { tap: INVITE_ARRIVAL_DECLINE_USER, time: T.marinaAccept },
  { text: INVITE_ARRIVAL_DECLINED, time: T.marinaAccept },
];

export const historyInviteArrivalDone = [
  ...historyInviteArrivalAccept,
  { tap: INVITE_ARRIVAL_ACCEPT_USER, time: T.marinaAccept },
  { text: INVITE_ARRIVAL_CONNECTED, time: T.marinaAccept },
  { text: copySearchAfterConnect, time: T.marinaAccept },
];

export const INVITE_RACE_LOST =
  'Этим приглашением уже воспользовались. Твой профиль сохранён. Попроси у Никиты новую ссылку.';

export const historyInviteArrivalRace = [
  ...historyInviteArrivalOnboarding,
  { text: INVITE_RACE_LOST, time: T.marinaAccept },
];

/** @deprecated */
export const INVITE_ARRIVAL_HI = '';
export const INVITE_ARRIVAL_INVITED = '';