import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyCloseFriendsInboxStep } from './close-friends-shared.js';

export const meta = {
  id: 'close-friends-inbox',
  title: 'Марина · близкие',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyCloseFriendsInboxStep} />;
}