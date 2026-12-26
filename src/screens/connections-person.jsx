import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyConnectionsMarina } from './connections-shared.js';

export const meta = {
  id: 'connections-person',
  title: 'Карточка связи',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyConnectionsMarina} />;
}