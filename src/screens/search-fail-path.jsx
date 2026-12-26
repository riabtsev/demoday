import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFailPathGone } from './search-fail-shared.js';

export const meta = {
  id: 'search-fail-path',
  title: 'Путь недоступен',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyFailPathGone} />;
}