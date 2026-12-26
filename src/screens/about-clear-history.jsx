import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutClearHistoryStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-clear-history',
  title: 'Очистить историю',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutClearHistoryStep} />;
}
