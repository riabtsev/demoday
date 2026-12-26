import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalChoice } from './external-shared.jsx';

export const meta = {
  id: 'external-choice',
  title: 'Добавить',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalChoice} />;
}