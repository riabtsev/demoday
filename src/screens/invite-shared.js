import { chatMessages, tapButton } from '../components/story-step.js';
import { historyAboutReply } from './onboarding-shared.js';
import {
  copyInviteWaiting,
  copySearchAfterConnect,
  copySearchOpenEmpty,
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

export const INVITE_FIRST_PROMPT =
  'Отправь эту ссылку знакомому. Ссылка для одного человека — для следующего сделаю новую.';

export const INVITE_WAITING_NOTE = copyInviteWaiting;

export const INVITE_ACCEPTED_USERNAME = STORY_INVITEE;

export const INVITE_RESPONDED_PROMPT = `${INVITE_ACCEPTED_USERNAME} приняла приглашение. Добавить её в знакомые?`;

export const INVITE_ADD_MARINA_LABEL = 'Добавить Марину';

export const INVITE_WRONG_PERSON_LABEL = 'Это другой человек';

export const INVITE_CONNECTED = `${INVITE_ACCEPTED_USERNAME} теперь в твоей сети.`;

export const NETWORK_GROW_HINT =
  'С одним знакомым в сети путей мало. Позови ещё 2–3 человек из разных кругов — поиск станет полезнее.';

export const historyInviteLink = [
  ...historyAboutReply,
  { text: copySearchOpenEmpty, time: T.nikitaInvite },
  { text: INVITE_FIRST_PROMPT, time: T.nikitaInvite },
  { text: INVITE_SHARE_MESSAGE, time: T.nikitaInvite, copyable: true },
  {
    text: INVITE_LINK,
    time: T.nikitaInvite,
    copyable: true,
    keyboardRows: [['Отправить знакомому'], ['Ещё ссылка']],
  },
];

export const historyInviteWaiting = [
  ...historyInviteLink,
  { text: copyInviteWaiting, time: T.nikitaInvite },
];

export const historyOnboardingMenuOpen = [
  ...historyAboutReply,
  { text: copySearchOpenEmpty, time: T.nikitaInvite },
  { text: INVITE_FIRST_PROMPT, time: T.nikitaInvite },
  { text: INVITE_SHARE_MESSAGE, time: T.nikitaInvite, copyable: true },
  { text: copyInviteWaiting, time: T.nikitaInvite },
];

export const historyInviteResponded = [
  ...historyInviteWaiting,
  {
    text: INVITE_RESPONDED_PROMPT,
    time: T.inviteAccepted,
    keyboardRows: [[INVITE_ADD_MARINA_LABEL], [INVITE_WRONG_PERSON_LABEL]],
  },
];

export const historyInviteAccepted = chatMessages(
  historyInviteResponded,
  tapButton(INVITE_ADD_MARINA_LABEL, T.inviteAccepted),
  { text: INVITE_CONNECTED, time: T.inviteAccepted },
  { text: NETWORK_GROW_HINT, time: T.inviteAccepted, keyboardRows: [['Пригласить ещё']] },
  { text: copySearchAfterConnect, time: T.inviteAccepted },
);