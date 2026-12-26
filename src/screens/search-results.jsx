import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResults } from './search-shared.jsx';

export const meta = {
  id: 'search-results',
  title: 'Выдача',
  clientMode: 'bot-menu',
  notes: 'До 3 человек, у каждого свой пузырь и кнопки пути.',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResults} />;
}