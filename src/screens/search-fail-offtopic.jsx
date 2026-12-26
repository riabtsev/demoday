import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFailOffTopic } from './search-fail-shared.js';

export const meta = {
  id: 'search-fail-offtopic',
  title: 'Не про людей',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyFailOffTopic} />;
}