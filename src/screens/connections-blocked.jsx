import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsBlockedStep } from './connections-shared.js';

export const meta = {
  id: 'connections-blocked',
  title: 'Заблокированные',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsBlockedStep} />;
}
