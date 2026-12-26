import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRefineEmptyStep } from './search-shared.jsx';

export const meta = {
  id: 'search-refine-empty',
  title: 'Уточнение — пусто',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyRefineEmptyStep} />;
}
