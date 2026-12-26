import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyGifBenefits } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-gif-benefits',
  title: 'Гифка: для чего сеть',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyGifBenefits} />;
}
