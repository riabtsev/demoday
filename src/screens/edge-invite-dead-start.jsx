import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeInviteDeadStart } from './edge-shared.js';

export const meta = {
  id: 'edge-invite-dead-start',
  title: 'Начать без ссылки',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeInviteDeadStart} />;
}
