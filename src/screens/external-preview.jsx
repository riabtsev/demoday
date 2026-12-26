import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalPreview } from './external-shared.jsx';

export const meta = {
  id: 'external-preview',
  title: 'Олег · спросить знакомого',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalPreview} />;
}