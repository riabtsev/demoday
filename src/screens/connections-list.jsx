import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsList } from './connections-shared.js';

export const meta = {
  id: 'connections-list',
  title: 'Мои знакомые',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsList} />;
}