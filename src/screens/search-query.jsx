import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchQuery } from './search-shared.jsx';

export const meta = {
  id: 'search-query',
  title: 'Запрос',
  clientMode: 'bot-menu',
  notes: 'Свободный текст → «Ищу в твоей сети…»',
};

export function Screen() {
  return <TelegramScreen messages={historySearchQuery} />;
}