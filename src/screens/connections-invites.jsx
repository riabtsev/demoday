import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsInvites } from './connections-shared.js';

export const meta = {
  id: 'connections-invites',
  title: 'Приглашения',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsInvites} />;
}