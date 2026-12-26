import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveEditStep } from './active-request-shared.js';

export const meta = {
  id: 'active-request-edit',
  title: 'Текст запроса',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveEditStep} />;
}
