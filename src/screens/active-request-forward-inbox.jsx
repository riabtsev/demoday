import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveForwardInbox } from './active-request-shared.js';

export const meta = {
  id: 'active-request-forward-inbox',
  title: 'Второй круг',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveForwardInbox} />;
}