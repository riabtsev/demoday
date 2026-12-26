import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyDisplayNameDone } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-display-name-done',
  title: 'Имя подтверждено',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyDisplayNameDone} />;
}