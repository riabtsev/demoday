import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeRepeatStart } from './edge-shared.js';

export const meta = {
  id: 'edge-repeat-start',
  title: 'Повторный /start',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeRepeatStart} />;
}
