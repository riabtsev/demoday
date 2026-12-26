import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySettingsCmd } from './edge-interaction-shared.js';

export const meta = {
  id: 'edge-settings-cmd',
  title: '/settings',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySettingsCmd} />;
}
