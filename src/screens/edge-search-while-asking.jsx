import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchWhileAskingStep } from './edge-interaction-shared.js';

export const meta = {
  id: 'edge-search-while-asking',
  title: 'Поиск или ответ',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchWhileAskingStep} />;
}
