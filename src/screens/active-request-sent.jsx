import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveSent } from './active-request-shared.js';

export const meta = {
  id: 'active-request-sent',
  title: 'Запрос в сети',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveSent} />;
}