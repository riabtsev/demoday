import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsList } from './connections-shared.js';

export const meta = {
  id: 'connections-list',
  title: '/connections',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsList} />;
}