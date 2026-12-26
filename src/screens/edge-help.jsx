import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyHelp } from './edge-interaction-shared.js';

export const meta = {
  id: 'edge-help',
  title: 'Помощь',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyHelp} />;
}
