import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchMoreStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-more',
  title: 'Показать ещё',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchMoreStep} />;
}
