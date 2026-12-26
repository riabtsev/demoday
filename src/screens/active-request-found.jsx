import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveFoundStep } from './active-request-shared.js';

export const meta = {
  id: 'active-request-found',
  title: 'Уже нашёл',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveFoundStep} />;
}
