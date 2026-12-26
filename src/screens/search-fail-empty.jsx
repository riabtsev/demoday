import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFailEmptyNetwork } from './search-fail-shared.js';

export const meta = {
  id: 'search-fail-empty',
  title: 'Пустая сеть',
  clientMode: 'bot-menu',
  notes: 'Некому искать → пригласить.',
};

export function Screen() {
  return <TelegramScreen messages={historyFailEmptyNetwork} />;
}