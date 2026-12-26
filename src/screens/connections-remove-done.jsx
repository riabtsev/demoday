import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsRemoveDoneStep } from './connections-shared.js';

export const meta = {
  id: 'connections-remove-done',
  title: 'Удалено',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsRemoveDoneStep} />;
}
