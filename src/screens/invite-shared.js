import { chatMessages, tapButton } from '../components/story-step.js';
import { historyProfileInviteReady } from './onboarding-shared.js';
import {
  copyInviteWaiting,
  copySearchAfterConnect,
} from './bot-copy.jsx';
import {
  STORY_INVITE_LINK,
  STORY_INVITE_LINK_ACTIVE,
  STORY_INVITEE,
  T,
} from './invite-story.js';

export const INVITE_LINK = STORY_INVITE_LINK;
export const INVITE_LINK_ACTIVE = STORY_INVITE_LINK_ACTIVE;

export const INVITE_SHARE_MESSAGE = `Собираю сеть знакомых, чтобы находить нужных людей через своих. Присоединяйся:\n${INVITE_LINK}`;

export const INVITE_METHOD_PROMPT = 'Как позвать знакомого — ссылкой или @username в этом чате?';

export const INVITE_FIRST_PROMPT = 'Отправь ссылку знакомому в личный чат.';

export const INVITE_WAITING_NOTE = copyInviteWaiting;

export const INVITE_ACCEPTED_USERNAME = STORY_INVITEE;

export const INVITE_RESPONDED_PROMPT = `${INVITE_ACCEPTED_USERNAME} откликнулась. Добавить в знакомые?`;

export const INVITE_ADD_MARINA_LABEL = 'Добавить Марину';

export const INVITE_USERNAME_PROMPT =
  'Пришли @username знакомого сюда — отправлю приглашение от твоего имени.';

export const INVITE_CONNECTED = `${INVITE_ACCEPTED_USERNAME} теперь в твоей сети.`;

export const NETWORK_GROW_HINT =
  'С одним знакомым в сети путей мало. Позови ещё 2–3 человек из разных кругов — поиск станет полезнее.';

export const historyInviteMethodStep = chatMessages(
  historyProfileInviteReady,
  tapButton('Пригласить', T.nikitaInvite),
  {
    text: INVITE_METHOD_PROMPT,
    time: T.nikitaInvite,
    keyboardRows: [['Ссылка'], ['@username']],
  },
);

export const historyInviteLink = chatMessages(
  historyInviteMethodStep,
  tapButton('Ссылка', T.nikitaInvite),
  { text: INVITE_FIRST_PROMPT, time: T.nikitaInvite },
  { text: INVITE_SHARE_MESSAGE, time: T.nikitaInvite, copyable: true },
  { text: INVITE_LINK, time: T.nikitaInvite, copyable: true },
);

export const historyInviteUsername = chatMessages(
  historyInviteMethodStep,
  tapButton('@username', T.nikitaInvite),
  { text: INVITE_USERNAME_PROMPT, time: T.nikitaInvite },
  { out: true, text: STORY_INVITEE, time: T.nikitaInvite },
  {
    text: `Отправил приглашение ${STORY_INVITEE}. Когда примет — попрошу подтвердить знакомство.`,
    time: T.nikitaInvite,
  },
);

export const historyInviteWaiting = [
  ...historyInviteLink,
  { text: copyInviteWaiting, time: T.nikitaInvite },
];

export const historyOnboardingMenuOpen = historyInviteWaiting;

export const historyInviteRespondedUsername = chatMessages(historyInviteUsername, {
  text: INVITE_RESPONDED_PROMPT,
  time: T.inviteAccepted,
  keyboardRows: [[INVITE_ADD_MARINA_LABEL]],
});

export const historyInviteResponded = [
  ...historyInviteWaiting,
  {
    text: INVITE_RESPONDED_PROMPT,
    time: T.inviteAccepted,
    keyboardRows: [[INVITE_ADD_MARINA_LABEL]],
  },
];

const inviteAcceptedTail = [
  { text: INVITE_CONNECTED, time: T.inviteAccepted },
  { text: NETWORK_GROW_HINT, time: T.inviteAccepted, keyboardRows: [['Пригласить ещё']] },
  { text: copySearchAfterConnect, time: T.inviteAccepted },
];

export const historyInviteAccepted = chatMessages(
  historyInviteResponded,
  tapButton(INVITE_ADD_MARINA_LABEL, T.inviteAccepted),
  ...inviteAcceptedTail,
);

export const historyInviteAcceptedFromUsername = chatMessages(
  historyInviteRespondedUsername,
  tapButton(INVITE_ADD_MARINA_LABEL, T.inviteAccepted),
  ...inviteAcceptedTail,
);