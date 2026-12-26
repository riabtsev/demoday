import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchTelegramFallbackStep } from './search-shared.jsx';

export const meta = {
  id: 'search-telegram-fallback',
  title: 'Без username',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchTelegramFallbackStep} />;
}
