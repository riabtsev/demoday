import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalListStep } from './external-shared.js';

export const meta = {
  id: 'external-list',
  title: 'Список с карточкой',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalListStep} />;
}
