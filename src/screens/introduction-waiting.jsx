import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroWaitingStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-waiting',
  title: 'Мои запросы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroWaitingStep} />;
}