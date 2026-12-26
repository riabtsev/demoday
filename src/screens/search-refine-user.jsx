import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRefineUserStep } from './search-shared.jsx';

export const meta = {
  id: 'search-refine-user',
  title: 'Текст уточнения',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyRefineUserStep} />;
}