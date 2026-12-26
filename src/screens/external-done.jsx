import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalDone } from './external-shared.js';

export const meta = {
  id: 'external-done',
  title: 'Карточка сохранена',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalDone} />;
}