import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveOlegInbox } from './active-request-shared.js';

export const meta = {
  id: 'active-request-oleg',
  title: 'У Олега',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveOlegInbox} />;
}