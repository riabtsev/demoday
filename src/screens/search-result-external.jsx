import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResultVeraStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-vera',
  title: 'Результат 2 · Вера',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultVeraStep} />;
}