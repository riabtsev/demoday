import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalName } from './external-shared.js';

export const meta = {
  id: 'external-name',
  title: 'Имя (только ты)',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalName} />;
}