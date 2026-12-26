import { historyAboutReply } from './onboarding-shared.js';
import { STORY_INVITE_LINK, STORY_INVITEE } from './invite-story.js';

export const INVITE_LINK = STORY_INVITE_LINK;

export const INVITE_FIRST_PROMPT = 'Давай добавим твоего знакомого, скинь ему эту ссылку.';

export const INVITE_WAITING =
  'Когда твой знакомый примет инвайт, он добавится в твою сеть и ты получишь доступ к его связям.';

/** Мок: username принявшего приглашение */
export const INVITE_ACCEPTED_USERNAME = STORY_INVITEE;

export const INVITE_CONNECTED = `${INVITE_ACCEPTED_USERNAME} теперь в вашей сети.`;

export const historyInviteLink = [
  ...historyAboutReply,
  { text: INVITE_FIRST_PROMPT, time: '16:49' },
  { text: INVITE_LINK, time: '16:49', copyable: true },
];

/** Ссылка отправлена — висит ожидание */
export const historyInviteWaiting = [...historyInviteLink, { text: INVITE_WAITING, time: '16:49' }];

export const historyInviteAccepted = [...historyInviteWaiting, { text: INVITE_CONNECTED, time: '17:18' }];