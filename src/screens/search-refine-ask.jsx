import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRefineAsk } from './search-shared.jsx';

export const meta = {
  id: 'search-refine-ask',
  title: 'Уточнить',
  clientMode: 'bot-menu',
  notes: 'Только после кнопки «Уточнить», не свободным текстом.',
};

export function Screen() {
  return <TelegramScreen messages={historyRefineAsk} />;
}