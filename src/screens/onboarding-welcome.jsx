import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyWelcome } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-welcome',
  title: 'Приветствие',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyWelcome} />;
}