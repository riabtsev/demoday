import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeInviteDead } from './edge-shared.js';

export const meta = {
  id: 'edge-invite-dead',
  title: 'Ссылка не работает',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeInviteDead} />;
}