import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalName } from './external-shared.jsx';

export const meta = {
  id: 'external-name',
  title: 'Проверка темы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalName} />;
}