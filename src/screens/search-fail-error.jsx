import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFailError } from './search-fail-shared.js';

export const meta = {
  id: 'search-fail-error',
  title: 'Ошибка',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyFailError} />;
}