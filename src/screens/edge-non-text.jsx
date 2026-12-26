import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeNonText } from './edge-shared.js';

export const meta = {
  id: 'edge-non-text',
  title: 'Не текст',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeNonText} />;
}
