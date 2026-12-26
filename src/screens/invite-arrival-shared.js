import {
  ABOUT_ACK,
  ABOUT_ACK_MORE,
  ABOUT_PROMPT_HINT,
  ABOUT_PROMPT_LEAD,
  ABOUT_USER_SAMPLE,
  NETWORK_WHY,
  WELCOME,
} from './onboarding-shared.js';
import { STORY_INVITE_TOKEN, STORY_INVITER } from './invite-story.js';
import { SEARCH_AFTER_CONNECT } from './invite-shared.js';

export const INVITE_START_PARAM = STORY_INVITE_TOKEN;
export const INVITER_USERNAME = STORY_INVITER;

export const INVITE_ARRIVAL_HI = 'Привет!';

export const INVITE_ARRIVAL_INVITED = `Тебя пригласил ${INVITER_USERNAME}.`;

const BASE_INVITE = [
  { out: true, text: `/start ${INVITE_START_PARAM}`, time: '12:01' },
  { text: INVITE_ARRIVAL_HI, time: '12:01' },
  { text: WELCOME, time: '12:01' },
  { text: INVITE_ARRIVAL_INVITED, time: '12:01' },
];

export const historyInviteArrivalOpen = BASE_INVITE;

const historyYouCan = [...BASE_INVITE, { text: NETWORK_WHY, time: '12:02' }];
const historyGifBenefits = [...historyYouCan, { animation: 'benefits', time: '12:02' }];
const historyGifHow = [...historyGifBenefits, { animation: 'how', time: '12:03' }];
const historyAboutPrompt = [
  ...historyGifHow,
  { text: ABOUT_PROMPT_LEAD, time: '12:04' },
  { text: ABOUT_PROMPT_HINT, time: '12:04' },
];
const historyAboutExamples = [...historyAboutPrompt, { animation: 'about-examples', time: '12:04' }];

export const historyInviteArrivalAboutReply = [
  ...historyAboutExamples,
  { out: true, text: ABOUT_USER_SAMPLE, time: '12:05' },
  { text: ABOUT_ACK, time: '12:05' },
  { text: ABOUT_ACK_MORE, time: '12:05' },
];

export const INVITE_ARRIVAL_ACCEPT_PROMPT = `Осталось принять знакомство с ${INVITER_USERNAME} — он добавится в твою сеть.`;

export const INVITE_ARRIVAL_ACCEPT_USER = 'Принять знакомство';

export const INVITE_ARRIVAL_CONNECTED = `${INVITER_USERNAME} теперь в твоей сети.`;

export const historyInviteArrivalAccept = [
  ...historyInviteArrivalAboutReply,
  { text: INVITE_ARRIVAL_ACCEPT_PROMPT, time: '12:05' },
];

export const historyInviteArrivalDone = [
  ...historyInviteArrivalAccept,
  { out: true, text: INVITE_ARRIVAL_ACCEPT_USER, time: '12:06' },
  { text: INVITE_ARRIVAL_CONNECTED, time: '12:06' },
  { text: SEARCH_AFTER_CONNECT, time: '12:06' },
];