import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutOptOutActiveStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-opt-out-active',
  title: 'Без запросов',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutOptOutActiveStep} />;
}
