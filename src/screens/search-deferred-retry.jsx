import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyDeferredRetry } from './search-fail-shared.js';

export const meta = {
  id: 'search-deferred-retry',
  title: 'Повтор после приглашения',
  clientMode: 'bot-menu',
  notes: 'Запрос не потерян, Марина приняла приглашение.',
};

export function Screen() {
  return <TelegramScreen messages={historyDeferredRetry} />;
}