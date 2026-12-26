import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveOlegHelpStep } from './active-request-shared.js';

export const meta = {
  id: 'active-request-oleg-help',
  title: 'Олег: могу помочь',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveOlegHelpStep} />;
}
