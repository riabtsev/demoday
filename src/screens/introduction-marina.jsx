import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroMarinaStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-marina',
  title: 'Марина · передать просьбу',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroMarinaStep} />;
}