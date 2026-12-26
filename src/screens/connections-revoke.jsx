import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsRevokeStep } from './connections-shared.js';

export const meta = {
  id: 'connections-revoke',
  title: 'Отозвать ссылку',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsRevokeStep} />;
}
