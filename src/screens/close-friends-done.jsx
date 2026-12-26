import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyCloseFriendsDoneStep } from './close-friends-shared.js';

export const meta = {
  id: 'close-friends-done',
  title: 'Близкие (1)',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyCloseFriendsDoneStep} />;
}