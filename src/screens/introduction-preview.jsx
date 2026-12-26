import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroPreviewStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-preview',
  title: 'Проверка просьбы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroPreviewStep} />;
}