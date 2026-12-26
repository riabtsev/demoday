import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyYouCan } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-you-can',
  title: 'Зачем сеть',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyYouCan} />;
}