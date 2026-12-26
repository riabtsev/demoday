import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchReady } from './search-shared.jsx';

export const meta = {
  id: 'search-ready',
  title: 'После связи',
  clientMode: 'bot-menu',
  notes: 'Марина в сети, подсказка начать поиск.',
};

export function Screen() {
  return <TelegramScreen messages={historySearchReady} />;
}