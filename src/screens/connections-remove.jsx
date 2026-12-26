import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsRemove } from './connections-shared.js';

export const meta = {
  id: 'connections-remove',
  title: 'Удалить из сети',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsRemove} />;
}