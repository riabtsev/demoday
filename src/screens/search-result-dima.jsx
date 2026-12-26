import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResultDimaStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-dima',
  title: 'Результат 1',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultDimaStep} />;
}