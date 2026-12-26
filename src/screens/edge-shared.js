import { MARINA_LABEL } from './search-story.js';
import { STORY_INVITE_LINK, STORY_INVITE_TOKEN } from './invite-story.js';
import { historyAboutExamples, RETURN_ABOUT_NUDGE } from './onboarding-shared.js';
import { INVITE_ARRIVAL_ACCEPT_USER } from './invite-arrival-shared.js';
import { historyAboutOverview } from './about-me-shared.jsx';

export const EDGE_INVITE_DEAD =
  'Эта ссылка уже не работает. Попроси новую — без неё регистрация всё равно возможна.';

export const EDGE_OWN_INVITE = 'Это твоя ссылка. Отправь её знакомому.';

export const EDGE_ALREADY_CONNECTED = `${MARINA_LABEL} уже в твоей сети.`;

export const DELETE_WARN = `Будут удалены:
· профиль и тексты о себе
· связи и внешние карточки
· история поисков
· неиспользованные приглашения

Вернуться можно только с нового аккаунта.`;

export const historyEdgeReturnOnboarding = [
  ...historyAboutExamples,
  { text: RETURN_ABOUT_NUDGE, time: '16:02' },
];

export const historyEdgeInviteDead = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '12:10' },
  { text: EDGE_INVITE_DEAD, time: '12:10' },
];

export const historyEdgeOwnInvite = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '12:11' },
  { text: EDGE_OWN_INVITE, time: '12:11' },
  { text: STORY_INVITE_LINK, time: '12:11', copyable: true },
];

export const historyEdgeAlreadyConnected = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '12:12' },
  { text: EDGE_ALREADY_CONNECTED, time: '12:12' },
];

export const historyEdgeExistingUserInvite = [
  { out: true, text: `/start ${STORY_INVITE_TOKEN}`, time: '14:00' },
  {
    text: 'Осталось принять знакомство с @nikita_l — он добавится в твою сеть.',
    time: '14:00',
    keyboardRows: [['Принять знакомство']],
  },
  { out: true, text: INVITE_ARRIVAL_ACCEPT_USER, time: '14:01' },
  { text: '@nikita_l теперь в твоей сети.', time: '14:01' },
];

export const historyEdgeDeleteAccount = [
  ...historyAboutOverview,
  { out: true, text: 'Удалить аккаунт', time: '20:10' },
  {
    text: DELETE_WARN,
    time: '20:10',
    keyboardRows: [['Удалить навсегда', 'Отмена']],
  },
];