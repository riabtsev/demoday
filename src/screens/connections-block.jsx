import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsBlock } from './connections-shared.js';

export const meta = {
  id: 'connections-block',
  title: 'Заблокировать',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsBlock} />;
}