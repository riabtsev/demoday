import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActivePreview } from './active-request-shared.js';

export const meta = {
  id: 'active-request-preview',
  title: 'Перед отправкой',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActivePreview} />;
}