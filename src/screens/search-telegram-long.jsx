import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchTelegramLongStep } from './search-shared.jsx';

export const meta = {
  id: 'search-telegram-long',
  title: 'Длинный путь',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchTelegramLongStep} />;
}
