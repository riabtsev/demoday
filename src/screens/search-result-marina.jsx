import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResultMarinaStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-marina',
  title: 'Результат 3',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultMarinaStep} />;
}