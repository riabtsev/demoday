import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeDeleteAccount } from './edge-shared.js';

export const meta = {
  id: 'edge-delete-account',
  title: 'Удалить аккаунт',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeDeleteAccount} />;
}