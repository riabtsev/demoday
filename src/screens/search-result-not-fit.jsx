import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchNotFitStep } from './search-shared.jsx';

export const meta = {
  id: 'search-result-not-fit',
  title: 'Не подходит',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchNotFitStep} />;
}
