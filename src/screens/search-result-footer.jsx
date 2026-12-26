import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchResultFooterStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-footer',
  title: 'Итог выдачи',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchResultFooterStep} />;
}