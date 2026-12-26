import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchTelegramStep } from './search-shared.jsx';

export const meta = {
  id: 'search-telegram',
  title: 'Текст для Марины',
  clientMode: 'bot-menu',
  notes: 'Шаблон без исходного запроса, переход в Telegram.',
};

export function Screen() {
  return <TelegramScreen messages={historySearchTelegramStep} />;
}