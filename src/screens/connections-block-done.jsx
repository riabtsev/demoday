import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsBlockDoneStep } from './connections-shared.js';

export const meta = {
  id: 'connections-block-done',
  title: 'Заблокировано',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsBlockDoneStep} />;
}
