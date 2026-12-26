import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyStaleButtonStep } from './edge-interaction-shared.js';

export const meta = {
  id: 'edge-stale-button',
  title: 'Старая кнопка',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyStaleButtonStep} />;
}
