import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsUnblockStep } from './connections-shared.js';

export const meta = {
  id: 'connections-unblock',
  title: 'Разблокировка',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsUnblockStep} />;
}
