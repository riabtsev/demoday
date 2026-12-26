import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyDisplayNameEdit } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-display-name-edit',
  title: 'Имя — правка',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyDisplayNameEdit} />;
}