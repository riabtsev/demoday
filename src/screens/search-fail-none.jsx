import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFailNoMatch } from './search-fail-shared.js';

export const meta = {
  id: 'search-fail-none',
  title: 'Нет совпадений',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyFailNoMatch} />;
}