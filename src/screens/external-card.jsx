import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalCardStep } from './external-shared.jsx';

export const meta = {
  id: 'external-card',
  title: 'Карточка Игоря',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalCardStep} />;
}
