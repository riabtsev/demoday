import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsRevokeDoneStep } from './connections-shared.js';

export const meta = {
  id: 'connections-revoke-done',
  title: 'Ссылка отозвана',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsRevokeDoneStep} />;
}
