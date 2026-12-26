import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveSelectStep } from './active-request-shared.js';

export const meta = {
  id: 'active-request-select',
  title: 'Выбор получателей',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveSelectStep} />;
}
