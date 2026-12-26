import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResultExternalStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-external',
  title: 'Результат 2',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultExternalStep} />;
}