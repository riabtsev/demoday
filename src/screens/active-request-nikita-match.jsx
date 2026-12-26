import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveNikitaMatchStep } from './active-request-shared.js';

export const meta = {
  id: 'active-request-nikita-match',
  title: 'Олег откликнулся',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveNikitaMatchStep} />;
}
