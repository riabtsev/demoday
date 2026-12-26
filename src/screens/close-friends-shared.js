import { chatMessages, tapButton } from '../components/story-step.js';
import { historyConnectionsMarinaStep } from './connections-shared.js';
import { MARINA_LABEL } from './search-story.js';

export const CLOSE_FRIENDS_OFFER =
  'Если Марина согласится, вы сможете отправлять вопросы только близким друзьям. Профили, контакты и пути останутся видны как раньше.';

export const historyCloseFriendsOfferStep = chatMessages(
  historyConnectionsMarinaStep,
  tapButton('Предложить стать близкими', '19:15'),
  {
    text: CLOSE_FRIENDS_OFFER,
    time: '19:15',
    keyboardRows: [['Отправить предложение'], ['Отмена']],
  },
);

export const historyCloseFriendsInboxStep = chatMessages(
  historyCloseFriendsOfferStep,
  tapButton('Отправить предложение', '19:15'),
  {
    text: 'Никита Л. предлагает добавить друг друга в близкие друзья.',
    time: '19:16',
    keyboardRows: [['Принять'], ['Оставить как есть']],
  },
);

export const historyCloseFriendsDoneStep = chatMessages(
  historyCloseFriendsInboxStep,
  tapButton('Принять', '19:16'),
  { text: 'Знакомые (2) · Близкие (1).', time: '19:16' },
);