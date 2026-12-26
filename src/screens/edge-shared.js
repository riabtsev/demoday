import { chatMessages, tapButton } from '../components/story-step.js';
import { copyDeleteAccountWarn, copySearchAfterConnect } from './bot-copy.jsx';
import { MARINA_LABEL } from './search-story.js';
import {
  STORY_INVITE_FROM_MARINA,
  STORY_INVITE_LINK,
  STORY_INVITE_LINK_MARINA,
  STORY_INVITE_TOKEN,
  T,
} from './invite-story.js';
import { historyAboutPrompt, RETURN_ABOUT_NUDGE } from './onboarding-shared.js';
import { INVITE_ARRIVAL_ACCEPT_USER } from './invite-arrival-shared.js';
import { historyAboutSettings } from './about-me-shared.jsx';

export const EDGE_INVITE_DEAD =
  'Эта ссылка уже не работает. Начнём без неё, а знакомого добавишь позже.';

export const EDGE_OWN_INVITE = 'Это твоя ссылка. Отправь её знакомому.';

export const EDGE_ALREADY_CONNECTED = `${MARINA_LABEL} уже в твоей сети.`;

export const DELETE_DONE = 'Аккаунт удалён. Захочешь вернуться — нажми /start.';

export const EDGE_REPEAT_START =
  'С возвращением. Поиск открыт — напиши, кого ищешь, или загляни в меню.';

export const EDGE_NON_TEXT =
  'Пока понимаю только текст. Напиши словами, кого ищешь, или выбери команду в меню.';

export const historyEdgeReturnOnboarding = [
  ...historyAboutPrompt,
  { text: RETURN_ABOUT_NUDGE, time: T.edgeReturn },
];

export const historyEdgeInviteDead = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '12:10' },
  { text: EDGE_INVITE_DEAD, time: '12:10', keyboardRows: [['Начать']] },
];

export const historyEdgeInviteDeadStart = chatMessages(historyEdgeInviteDead, tapButton('Начать', '12:11'), {
  out: true,
  text: '/start',
  time: '12:11',
}, {
  text: copySearchAfterConnect,
  time: '12:11',
});

export const historyEdgeOwnInvite = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '12:11' },
  { text: EDGE_OWN_INVITE, time: '12:11' },
  { text: STORY_INVITE_LINK, time: '12:11', copyable: true },
];

export const historyEdgeAlreadyConnected = [
  { out: true, text: `/start ${STORY_INVITE_FROM_MARINA}`, time: '12:12' },
  { text: EDGE_ALREADY_CONNECTED, time: '12:12' },
];

export const historyEdgeExistingUserInvite = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '14:00' },
  {
    text: 'Добавить Никиту в знакомые? После этого вы сможете искать людей через знакомых друг друга.',
    time: '14:00',
    keyboardRows: [['Принять приглашение']],
  },
  { tap: INVITE_ARRIVAL_ACCEPT_USER, time: '14:01' },
  { text: '@nikita_l теперь в твоей сети.', time: '14:01' },
];

export const historyEdgeDeleteAccountStep = chatMessages(
  historyAboutSettings,
  tapButton('Удалить аккаунт', '20:10'),
  {
    text: copyDeleteAccountWarn,
    time: '20:10',
    keyboardRows: [['Удалить навсегда', 'Отмена']],
  },
);

export const historyEdgeDeleteDoneStep = chatMessages(
  historyEdgeDeleteAccountStep,
  tapButton('Удалить навсегда', '20:11'),
  { text: DELETE_DONE, time: '20:11' },
);

export const historyEdgeRepeatStart = [
  { out: true, text: '/start', time: '21:00' },
  { text: EDGE_REPEAT_START, time: '21:00' },
];

export const historyEdgeNonText = [
  { out: true, text: '🎤 Голосовое', time: '18:30' },
  { text: EDGE_NON_TEXT, time: '18:30' },
];

export const historyEdgeDeleteAccount = historyEdgeDeleteAccountStep;