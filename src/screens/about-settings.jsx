import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutSettings } from './about-me-shared.jsx';

export const meta = {
  id: 'about-settings',
  title: 'Настройки',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutSettings} />;
}
