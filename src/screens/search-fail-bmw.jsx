import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchBmwStep } from './search-shared.jsx';

export const meta = {
  id: 'search-fail-bmw',
  title: 'Запрос про BMW',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchBmwStep} />;
}
