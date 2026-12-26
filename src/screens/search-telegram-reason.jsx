import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchTelegramReasonStep } from './search-shared.jsx';

export const meta = {
  id: 'search-telegram-reason',
  title: 'Зачем писать',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchTelegramReasonStep} />;
}
