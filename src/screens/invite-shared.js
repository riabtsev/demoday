import { historyAboutReply } from './onboarding-shared.js';
import { STORY_INVITE_LINK, STORY_INVITEE } from './invite-story.js';

export const INVITE_LINK = STORY_INVITE_LINK;

export const SEARCH_OPEN_EMPTY =
  'Поиск уже открыт. Пока в сети никого нет — искать не через кого.';

export const INVITE_FIRST_PROMPT = 'Давай добавим первого знакомого, скинь ему эту ссылку.';

export const INVITE_WAITING =
  'Когда твой знакомый примет инвайт, он добавится в твою сеть и ты получишь доступ к его связям.';

/** Мок: username принявшего приглашение */
export const INVITE_ACCEPTED_USERNAME = STORY_INVITEE;

export const INVITE_CONNECTED = `${INVITE_ACCEPTED_USERNAME} теперь в твоей сети.`;

export const SEARCH_AFTER_CONNECT =
  'Напиши, кого ищешь, — своими словами. Достаточно описать задачу или интерес.';

export const historyInviteLink = [
  ...historyAboutReply,
  { text: SEARCH_OPEN_EMPTY, time: '16:49' },
  { text: INVITE_FIRST_PROMPT, time: '16:49' },
  { text: INVITE_LINK, time: '16:49', copyable: true },
];

/** Ссылка отправлена — висит ожидание */
export const historyInviteWaiting = [...historyInviteLink, { text: INVITE_WAITING, time: '16:49' }];

export const historyInviteAccepted = [
  ...historyInviteWaiting,
  { text: INVITE_CONNECTED, time: '17:18' },
  { text: SEARCH_AFTER_CONNECT, time: '17:18' },
];