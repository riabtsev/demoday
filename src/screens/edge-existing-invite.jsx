import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeExistingUserInvite } from './edge-shared.js';

export const meta = {
  id: 'edge-existing-invite',
  title: 'Аккаунт есть',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeExistingUserInvite} />;
}