import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyCloseFriendsOfferStep } from './close-friends-shared.js';

export const meta = {
  id: 'close-friends-offer',
  title: 'Предложить близких',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyCloseFriendsOfferStep} />;
}