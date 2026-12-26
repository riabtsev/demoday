import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyFeedbackOptionalStep } from './edge-interaction-shared.js';

export const meta = {
  id: 'search-feedback',
  title: 'Помог найти?',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyFeedbackOptionalStep} />;
}
