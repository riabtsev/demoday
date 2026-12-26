import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroContactStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-contact',
  title: 'Контакт Димы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroContactStep} />;
}