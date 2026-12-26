import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalPreview } from './external-shared.js';

export const meta = {
  id: 'external-preview',
  title: 'Что увидят другие',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalPreview} />;
}