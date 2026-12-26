import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchTelegramMarinaDirectStep } from './search-shared.jsx';

export const meta = {
  id: 'search-telegram-marina',
  title: 'Прямо Марине',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchTelegramMarinaDirectStep} />;
}
