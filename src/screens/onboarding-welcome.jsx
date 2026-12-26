import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyBenefits } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-welcome',
  title: 'Приветствие',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyBenefits} />;
}