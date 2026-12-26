import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalDone } from './external-shared.jsx';

export const meta = {
  id: 'external-done',
  title: 'Карточка сохранена',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalDone} />;
}